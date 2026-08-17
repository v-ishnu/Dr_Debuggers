// Supabase Edge Function: send-form-notification
// Triggered on successful form submission to notify Dr. Debuggers team via Resend.
// Deploy command: npx supabase functions deploy send-form-notification --no-verify-jwt

// Ambient type declaration for IDE type checking (Deno provides this globally at runtime)
declare const Deno: {
  env: {
    get(key: string): string | undefined;
  };
  serve(handler: (req: Request) => Response | Promise<Response>): void;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Helper: Escape untrusted HTML input
function escapeHtml(str: unknown): string {
  if (typeof str !== "string") {
    return str ? String(str) : "";
  }
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

Deno.serve(async (req: Request) => {
  // Handle CORS Preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const toEmail = Deno.env.get("NOTIFICATION_EMAIL") || "vishnu.praaksh@gmail.com";
    const fromEmail = Deno.env.get("FROM_EMAIL") || "Dr. Debuggers <onboarding@resend.dev>";

    if (!resendApiKey) {
      console.error("[Email Error]: RESEND_API_KEY secret is not configured in Supabase Edge Function.");
      return new Response(
        JSON.stringify({ success: false, message: "Email service unconfigured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const payload = await req.json();
    const { type, submission, recordId } = payload;

    if (!type || !submission) {
      return new Response(
        JSON.stringify({ error: "Invalid payload: 'type' and 'submission' are required." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let subject = "";
    let htmlContent = "";
    let textContent = "";
    let replyTo = "";

    const timestamp = new Date().toUTCString();

    if (type === "project_inquiry") {
      const name = escapeHtml(submission.name || "Anonymous");
      const email = escapeHtml(submission.email || "Not provided");
      const phone = escapeHtml(submission.phone || "Not provided");
      const company = escapeHtml(submission.company || "Individual / Not specified");
      const projectType = escapeHtml(submission.projectType || "General Engineering");
      const projectStage = escapeHtml(submission.projectStage || "Not specified");
      const budget = escapeHtml(submission.budget || "Not specified");
      const timeline = escapeHtml(submission.timeline || "Flexible");
      const message = escapeHtml(submission.message || "").replace(/\n/g, "<br/>");

      replyTo = submission.email && submission.email.includes("@") ? submission.email : "";
      subject = `[New Project Inquiry] ${submission.company ? submission.company + " — " : ""}${submission.name}`;

      htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.5; color: #111111; background-color: #F7F7F7; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 4px; overflow: hidden; }
    .header { background: #0A0A0A; color: #FFFFFF; padding: 24px; border-bottom: 2px solid #FF3E00; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.5px; }
    .header .tag { font-family: monospace; font-size: 11px; color: #FF3E00; text-transform: uppercase; margin-top: 4px; display: block; }
    .content { padding: 24px; }
    .field-group { margin-bottom: 16px; }
    .label { font-family: monospace; font-size: 11px; text-transform: uppercase; color: #666666; margin-bottom: 4px; }
    .value { font-size: 15px; color: #0A0A0A; font-weight: 500; }
    .message-box { background: #F9F9F9; border-left: 3px solid #0A0A0A; padding: 16px; margin-top: 8px; font-size: 14px; color: #222222; }
    .footer { background: #FAFAFA; border-top: 1px solid #EAEAEA; padding: 16px 24px; font-family: monospace; font-size: 11px; color: #888888; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="tag">01 // NEW PROJECT INQUIRY</span>
      <h1>Dr. Debuggers Dispatch</h1>
    </div>
    <div class="content">
      <div class="field-group">
        <div class="label">Client / Sender</div>
        <div class="value">${name} (${email})</div>
      </div>
      <div class="field-group">
        <div class="label">Phone / WhatsApp</div>
        <div class="value">${phone}</div>
      </div>
      <div class="field-group">
        <div class="label">Company / Organization</div>
        <div class="value">${company}</div>
      </div>
      <hr style="border: 0; border-top: 1px solid #EAEAEA; margin: 20px 0;" />
      <div class="field-group">
        <div class="label">Primary Requirement</div>
        <div class="value">${projectType}</div>
      </div>
      <div class="field-group">
        <div class="label">Project Stage</div>
        <div class="value">${projectStage}</div>
      </div>
      <div class="field-group">
        <div class="label">Budget Bracket</div>
        <div class="value" style="color: #FF3E00; font-weight: bold;">${budget}</div>
      </div>
      <div class="field-group">
        <div class="label">Estimated Timeline</div>
        <div class="value">${timeline}</div>
      </div>
      <hr style="border: 0; border-top: 1px solid #EAEAEA; margin: 20px 0;" />
      <div class="field-group">
        <div class="label">Project Scope & Technical Details</div>
        <div class="message-box">${message}</div>
      </div>
    </div>
    <div class="footer">
      <div>Source: Website Project Inquiry Desk</div>
      <div>Record ID: ${escapeHtml(recordId || "N/A")} | Received: ${timestamp}</div>
    </div>
  </div>
</body>
</html>
      `;

      textContent = `
DR. DEBUGGERS — NEW PROJECT INQUIRY
===================================
Name: ${submission.name}
Email: ${submission.email}
Phone: ${submission.phone || "N/A"}
Company: ${submission.company || "N/A"}

Project Type: ${submission.projectType}
Project Stage: ${submission.projectStage || "N/A"}
Budget: ${submission.budget}
Timeline: ${submission.timeline}

Message:
${submission.message}

===================================
Record ID: ${recordId || "N/A"}
Received: ${timestamp}
      `;
    } else if (type === "contact") {
      const name = escapeHtml(submission.name || "Anonymous");
      const email = escapeHtml(submission.email || "Not provided");
      const company = escapeHtml(submission.company || "Individual / Not specified");
      const userSubject = escapeHtml(submission.subject || "General Inquiry");
      const message = escapeHtml(submission.message || "").replace(/\n/g, "<br/>");

      replyTo = submission.email && submission.email.includes("@") ? submission.email : "";
      subject = `[Contact Message] ${submission.subject ? submission.subject + " — " : ""}${submission.name}`;

      htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.5; color: #111111; background-color: #F7F7F7; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 4px; overflow: hidden; }
    .header { background: #0A0A0A; color: #FFFFFF; padding: 24px; border-bottom: 2px solid #FF3E00; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.5px; }
    .header .tag { font-family: monospace; font-size: 11px; color: #FF3E00; text-transform: uppercase; margin-top: 4px; display: block; }
    .content { padding: 24px; }
    .field-group { margin-bottom: 16px; }
    .label { font-family: monospace; font-size: 11px; text-transform: uppercase; color: #666666; margin-bottom: 4px; }
    .value { font-size: 15px; color: #0A0A0A; font-weight: 500; }
    .message-box { background: #F9F9F9; border-left: 3px solid #0A0A0A; padding: 16px; margin-top: 8px; font-size: 14px; color: #222222; }
    .footer { background: #FAFAFA; border-top: 1px solid #EAEAEA; padding: 16px 24px; font-family: monospace; font-size: 11px; color: #888888; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="tag">02 // DIRECT CONTACT MESSAGE</span>
      <h1>Dr. Debuggers Dispatch</h1>
    </div>
    <div class="content">
      <div class="field-group">
        <div class="label">Sender Name</div>
        <div class="value">${name}</div>
      </div>
      <div class="field-group">
        <div class="label">Email Address</div>
        <div class="value">${email}</div>
      </div>
      <div class="field-group">
        <div class="label">Company</div>
        <div class="value">${company}</div>
      </div>
      <hr style="border: 0; border-top: 1px solid #EAEAEA; margin: 20px 0;" />
      <div class="field-group">
        <div class="label">Subject</div>
        <div class="value" style="font-weight: bold;">${userSubject}</div>
      </div>
      <div class="field-group">
        <div class="label">Message</div>
        <div class="message-box">${message}</div>
      </div>
    </div>
    <div class="footer">
      <div>Source: Website Contact Desk</div>
      <div>Record ID: ${escapeHtml(recordId || "N/A")} | Received: ${timestamp}</div>
    </div>
  </div>
</body>
</html>
      `;

      textContent = `
DR. DEBUGGERS — NEW CONTACT MESSAGE
===================================
Name: ${submission.name}
Email: ${submission.email}
Company: ${submission.company || "N/A"}
Subject: ${submission.subject}

Message:
${submission.message}

===================================
Record ID: ${recordId || "N/A"}
Received: ${timestamp}
      `;
    } else {
      return new Response(
        JSON.stringify({ error: `Unsupported notification type: ${type}` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Call Resend REST API
    const emailPayload: Record<string, unknown> = {
      from: fromEmail,
      to: [toEmail],
      subject: subject,
      html: htmlContent,
      text: textContent,
    };

    if (replyTo) {
      emailPayload["reply_to"] = replyTo;
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    const resendData = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("[Resend Error]:", resendData);
      return new Response(
        JSON.stringify({ success: false, error: "Failed to dispatch email via Resend" }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, emailId: resendData.id }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Internal Server Error";
    console.error("[Edge Function Error]:", errorMsg);
    return new Response(
      JSON.stringify({ success: false, error: "Internal processing error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
