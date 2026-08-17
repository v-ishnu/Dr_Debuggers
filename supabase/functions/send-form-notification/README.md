# Supabase Edge Function: `send-form-notification`

Dispatches transactional email notifications to the Dr. Debuggers team upon form submission via [Resend](https://resend.com).

---

## 1. Required Secrets Configuration

Configure the server-side secrets in your Supabase project (via CLI or Supabase Dashboard -> Project Settings -> Edge Functions -> Secrets):

```bash
# Set your Resend API Key
supabase secrets set RESEND_API_KEY=re_your_api_key_here

# Set the notification recipient email
supabase secrets set NOTIFICATION_EMAIL=contact@drdebuggers.com

# Set your verified sending domain address
supabase secrets set FROM_EMAIL="Dr. Debuggers <noreply@drdebuggers.com>"
```

---

## 2. Deploy the Edge Function

```bash
supabase functions deploy send-form-notification --no-verify-jwt
```

---

## 3. Invocation Model

The frontend invokes this Edge Function asynchronously after successfully inserting the submission into Supabase tables:

```javascript
supabase.functions.invoke('send-form-notification', {
  body: {
    type: 'project_inquiry', // or 'contact'
    recordId: 'uuid-of-inserted-row',
    submission: { ...formData }
  }
});
```

- If email dispatch encounters an issue, the database insertion remains successful so no client lead is ever lost.
- Resend API keys are strictly kept server-side inside Supabase and never exposed to client-side bundles.
