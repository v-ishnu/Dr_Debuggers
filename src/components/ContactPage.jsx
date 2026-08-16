import React, { useState } from 'react';
import { submitContactMessage } from '../lib/supabase';

export default function ContactPage({ onOpenProjectModal }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  // Anti-spam honeypot
  const [honeypot, setHoneypot] = useState('');
  
  // State handling
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'contact@drdebuggers.com';
  const telegramHandle = import.meta.env.VITE_TELEGRAM_HANDLE || 'drdebuggers';

  const validate = () => {
    const errors = {};
    if (!name.trim()) errors.name = 'Name is required';
    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!subject.trim()) errors.subject = 'Subject is required';
    if (!message.trim()) errors.message = 'Message is required';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Spam check
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const result = await submitContactMessage({
      name,
      email,
      company,
      subject,
      message,
    });

    setIsSubmitting(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setErrorMessage(result.error || 'Something went wrong. Please try again or contact us directly.');
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setCompany('');
    setSubject('');
    setMessage('');
    setHoneypot('');
    setSubmitted(false);
    setErrorMessage('');
    setValidationErrors({});
  };

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-bg border-b border-ink-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Number / Label */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-xs font-bold text-signal-orange">08</span>
          <div className="h-[1px] w-12 bg-ink-border" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Direct Communication
          </span>
        </div>

        {/* Header Block */}
        <div className="max-w-4xl mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.08] mb-6">
            Let's solve something.
          </h1>
          <p className="text-lg sm:text-xl text-ink-muted leading-relaxed font-normal">
            Have a project, technical problem, or idea you want to discuss? Tell us what you're working on, 
            or reach out to our engineering desk directly.
          </p>
        </div>

        {/* 2-Column Split: Contact Information + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-bg-card border border-ink-border p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-ink-border">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Direct Inquiries
                </span>
                <span className="w-2 h-2 rounded-full bg-signal-green status-beacon inline-block" />
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <span className="text-ink-faint uppercase block mb-1">Primary Email</span>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-sm font-bold text-ink hover:text-signal-orange transition-colors block"
                  >
                    {contactEmail}
                  </a>
                </div>

                <div className="pt-3 border-t border-ink-border">
                  <span className="text-ink-faint uppercase block mb-1">Response SLA</span>
                  <span className="text-ink font-medium block">
                    Under 24 business hours for all engineering queries.
                  </span>
                </div>

                <div className="pt-3 border-t border-ink-border">
                  <span className="text-ink-faint uppercase block mb-1">Location & Coverage</span>
                  <span className="text-ink font-medium block">
                    Remote-First • Global client collaboration across North America, Europe & APAC.
                  </span>
                </div>

                {telegramHandle && (
                  <div className="pt-3 border-t border-ink-border">
                    <span className="text-ink-faint uppercase block mb-1">Instant Messaging</span>
                    <a
                      href={`https://t.me/${telegramHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink font-bold hover:text-signal-orange transition-colors inline-flex items-center gap-1"
                    >
                      <span>Telegram: @{telegramHandle}</span>
                      <span>↗</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Project CTA Banner */}
            <div className="p-6 bg-dark-bg text-dark-text border border-dark-border space-y-4 font-mono text-xs">
              <div className="flex items-center gap-2 text-signal-orange font-bold uppercase tracking-wider">
                <span>⚡</span>
                <span>Need a Detailed Project Estimate?</span>
              </div>
              <p className="text-dark-muted font-sans text-xs leading-relaxed">
                If you have structured scope, budget, or timeline requirements, use our dedicated project scope builder.
              </p>
              <button
                type="button"
                onClick={() => onOpenProjectModal()}
                className="w-full py-2.5 px-4 bg-white text-dark-bg hover:bg-signal-orange hover:text-white font-bold uppercase tracking-wider transition-colors text-center block"
              >
                Open Project Builder →
              </button>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-bg-card border border-ink-border p-6 sm:p-10 shadow-sm">
            
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-ink-border">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-signal-orange font-bold block mb-1">
                  SECURE FORM DISPATCH
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-ink">
                  Send a Direct Message
                </h2>
              </div>
              <span className="font-mono text-xs text-ink-faint uppercase">
                ENCRYPTED
              </span>
            </div>

            {submitted ? (
              /* Success State */
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-ink text-signal-green mx-auto flex items-center justify-center text-3xl font-mono border border-ink-border">
                  ✓
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-ink">Message sent.</h3>
                  <p className="text-sm font-mono text-ink-muted max-w-md mx-auto">
                    Thanks for reaching out. Our engineering team has received your message and will get back to you soon.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-signal-orange transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-300 text-red-700 font-mono text-xs">
                    {errorMessage}
                  </div>
                )}

                {/* Hidden Spam Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact_hp">Do not fill</label>
                  <input
                    id="contact_hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      placeholder="e.g. Jordan Lee"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (validationErrors.name) setValidationErrors({ ...validationErrors, name: null });
                      }}
                      className={`w-full p-2.5 bg-bg border text-sm font-sans text-ink focus:outline-none focus:border-ink ${
                        validationErrors.name ? 'border-red-500' : 'border-ink-border'
                      }`}
                    />
                    {validationErrors.name && (
                      <span className="font-mono text-[11px] text-red-600 mt-1 block">{validationErrors.name}</span>
                    )}
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={120}
                      placeholder="jordan@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (validationErrors.email) setValidationErrors({ ...validationErrors, email: null });
                      }}
                      className={`w-full p-2.5 bg-bg border text-sm font-sans text-ink focus:outline-none focus:border-ink ${
                        validationErrors.email ? 'border-red-500' : 'border-ink-border'
                      }`}
                    />
                    {validationErrors.email && (
                      <span className="font-mono text-[11px] text-red-600 mt-1 block">{validationErrors.email}</span>
                    )}
                  </div>
                </div>

                {/* Company & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                      Company / Organization (Optional)
                    </label>
                    <input
                      type="text"
                      maxLength={100}
                      placeholder="e.g. Apex Corp"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full p-2.5 bg-bg border border-ink-border text-sm font-sans text-ink focus:outline-none focus:border-ink"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={150}
                      placeholder="e.g. API Integration / Performance Audit"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (validationErrors.subject) setValidationErrors({ ...validationErrors, subject: null });
                      }}
                      className={`w-full p-2.5 bg-bg border text-sm font-sans text-ink focus:outline-none focus:border-ink ${
                        validationErrors.subject ? 'border-red-500' : 'border-ink-border'
                      }`}
                    />
                    {validationErrors.subject && (
                      <span className="font-mono text-[11px] text-red-600 mt-1 block">{validationErrors.subject}</span>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    maxLength={3000}
                    placeholder="Tell us about what you're trying to solve or build..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (validationErrors.message) setValidationErrors({ ...validationErrors, message: null });
                    }}
                    className={`w-full p-2.5 bg-bg border text-sm font-sans text-ink focus:outline-none focus:border-ink ${
                      validationErrors.message ? 'border-red-500' : 'border-ink-border'
                    }`}
                  />
                  {validationErrors.message && (
                    <span className="font-mono text-[11px] text-red-600 mt-1 block">{validationErrors.message}</span>
                  )}
                </div>

                {/* Submit Action */}
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ink-border">
                  <span className="font-mono text-[11px] text-ink-muted">
                    🔒 No sales spam. Directly reviewed by technical staff.
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 bg-ink text-white font-mono text-xs uppercase font-bold tracking-wider hover:bg-signal-orange transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-signal-orange animate-ping" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
