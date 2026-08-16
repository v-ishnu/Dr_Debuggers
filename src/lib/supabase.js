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
 * Submit a project inquiry to Supabase
 * @param {Object} data
 */
export async function submitProjectInquiry(data) {
  // Validate basic payload
  if (!data.name || !data.email || !data.message || !data.project_type) {
    return { success: false, error: 'Please fill in all required fields.' };
  }

  // If Supabase is not yet configured, provide a graceful fallback for local development
  if (!supabase) {
    console.warn('⚠️ Supabase credentials not configured in .env. Simulating successful submission locally.');
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { 
      success: true, 
      simulated: true,
      message: 'Brief stored (local simulation mode - configure VITE_SUPABASE_URL in .env for production database storage).'
    };
  }

  try {
    const { error } = await supabase.from('project_inquiries').insert([
      {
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
      },
    ]);

    if (error) {
      console.error('Supabase project inquiry error:', error);
      return { 
        success: false, 
        error: 'Unable to submit your project brief at this time. Please try again or contact us directly via email.' 
      };
    }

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

  // Graceful fallback for local development if unconfigured
  if (!supabase) {
    console.warn('⚠️ Supabase credentials not configured in .env. Simulating successful submission locally.');
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { 
      success: true, 
      simulated: true, 
      message: 'Message stored (local simulation mode - configure VITE_SUPABASE_URL in .env for production database storage).'
    };
  }

  try {
    const { error } = await supabase.from('contact_submissions').insert([
      {
        name: data.name.trim(),
        email: data.email.trim(),
        company: data.company ? data.company.trim() : null,
        subject: data.subject.trim(),
        message: data.message.trim(),
        status: 'new',
        source: 'website_contact',
      },
    ]);

    if (error) {
      console.error('Supabase contact submission error:', error);
      return { 
        success: false, 
        error: 'Unable to send your message right now. Please try again or reach out directly to contact@drdebuggers.com.' 
      };
    }

    return { success: true };
  } catch (err) {
    console.error('Unexpected contact submission error:', err);
    return { 
      success: false, 
      error: 'A network error occurred. Please check your connection and try again.' 
    };
  }
}
