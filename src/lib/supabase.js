import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if credentials are validly configured
export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://your-project-id.supabase.co' &&
  !supabaseUrl.includes('your-project')
);

// Create Supabase client singleton if configured
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

/**
 * Asynchronously triggers email dispatch via Supabase Edge Function without blocking user UX.
 * @param {'project_inquiry' | 'contact'} type
 * @param {Object} submission
 * @param {string} recordId
 */
async function triggerEmailNotification(type, submission, recordId) {
  if (!supabase) return;
  try {
    const { error } = await supabase.functions.invoke('send-form-notification', {
      body: {
        type,
        submission,
        recordId,
      },
    });

    if (error) {
      console.warn('[Notification Warning]: Edge Function dispatch returned non-blocking notice:', error);
    }
  } catch (notifyErr) {
    // Non-blocking catch to ensure database lead remains validly registered
    console.warn('[Notification Notice]: Notification function execution deferred/offline:', notifyErr);
  }
}

/**
 * Submit a project inquiry to Supabase
 * @param {Object} data
 */
export async function submitProjectInquiry(data) {
  if (!data.name || !data.email || !data.message || !data.project_type) {
    return { success: false, error: 'Please fill in all required fields.' };
  }

  // If Supabase is unconfigured, provide simulation for local testing
  if (!supabase) {
    console.warn('⚠️ Supabase credentials not configured. Simulating successful submission.');
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { 
      success: true, 
      simulated: true,
      message: 'Brief stored (local simulation mode - configure VITE_SUPABASE_URL in .env for production database storage).'
    };
  }

  try {
    const recordId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : undefined;
    const insertPayload = {
      ...(recordId ? { id: recordId } : {}),
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone ? data.phone.trim() : null,
      company: data.company ? data.company.trim() : null,
      project_type: data.project_type,
      project_stage: data.project_stage || null,
      budget: data.budget || null,
      timeline: data.timeline || null,
      message: data.message.trim(),
      status: 'new',
      source: 'website_project_inquiry',
    };

    const { error } = await supabase
      .from('project_inquiries')
      .insert([insertPayload]);

    if (error) {
      console.error('Supabase project inquiry error:', error);
      return { 
        success: false, 
        error: 'Unable to submit your project brief at this time. Please try again or contact us directly via email.' 
      };
    }

    // Asynchronously trigger team notification email via Edge Function
    triggerEmailNotification('project_inquiry', {
      name: insertPayload.name,
      email: insertPayload.email,
      phone: insertPayload.phone,
      company: insertPayload.company,
      projectType: insertPayload.project_type,
      projectStage: insertPayload.project_stage,
      budget: insertPayload.budget,
      timeline: insertPayload.timeline,
      message: insertPayload.message,
    }, recordId);

    return { success: true };
  } catch (err) {
    console.error('Unexpected inquiry submission error:', err);
    return { 
      success: false, 
      error: 'A network error occurred. Please verify your connection and try again.' 
    };
  }
}

/**
 * Submit a general contact form message to Supabase
 * @param {Object} data
 */
export async function submitContactMessage(data) {
  if (!data.name || !data.email || !data.subject || !data.message) {
    return { success: false, error: 'Please fill in all required fields.' };
  }

  if (!supabase) {
    console.warn('⚠️ Supabase credentials not configured. Simulating successful submission.');
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { 
      success: true, 
      simulated: true, 
      message: 'Message stored (local simulation mode - configure VITE_SUPABASE_URL in .env for production database storage).'
    };
  }

  try {
    const recordId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : undefined;
    const insertPayload = {
      ...(recordId ? { id: recordId } : {}),
      name: data.name.trim(),
      email: data.email.trim(),
      company: data.company ? data.company.trim() : null,
      subject: data.subject.trim(),
      message: data.message.trim(),
      status: 'new',
      source: 'website_contact',
    };

    const { error } = await supabase
      .from('contact_submissions')
      .insert([insertPayload]);

    if (error) {
      console.error('Supabase contact submission error:', error);
      return { 
        success: false, 
        error: 'Unable to send your message right now. Please try again or reach out directly to contact@drdebuggers.com.' 
      };
    }

    // Asynchronously trigger team notification email via Edge Function
    triggerEmailNotification('contact', {
      name: insertPayload.name,
      email: insertPayload.email,
      company: insertPayload.company,
      subject: insertPayload.subject,
      message: insertPayload.message,
    }, recordId);

    return { success: true };
  } catch (err) {
    console.error('Unexpected contact submission error:', err);
    return { 
      success: false, 
      error: 'A network error occurred. Please check your connection and try again.' 
    };
  }
}
