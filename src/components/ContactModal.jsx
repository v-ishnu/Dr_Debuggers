import React, { useState, useEffect } from 'react';
import { submitProjectInquiry } from '../lib/supabase';

export default function ContactModal({ isOpen, onClose, initialService = '' }) {
  // Mode: 'select' (choose between Chat vs Form) or 'form' (inquiry form) or 'chat'
  const [activeTab, setActiveTab] = useState(initialService ? 'form' : 'select');
  const [selectedService, setSelectedService] = useState(initialService || 'Web Development');
  const [projectStage, setProjectStage] = useState('New Project from Scratch');
  const [budget, setBudget] = useState('$5k - $15k');
  const [timeline, setTimeline] = useState('1 - 2 Months');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  
  // Anti-spam honeypot
  const [honeypot, setHoneypot] = useState('');
  
  // Status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
      setActiveTab('form');
    } else {
      setActiveTab('select');
    }
  }, [initialService, isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const validateForm = () => {
    const errors = {};
    if (!name.trim()) errors.name = 'Name is required';
    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!message.trim()) errors.message = 'Please provide details about your project';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Spam honeypot detection
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const result = await submitProjectInquiry({
      name,
      email,
      phone,
      company,
      project_type: selectedService,
      project_stage: projectStage,
      budget,
      timeline,
      message,
    });

    setIsSubmitting(false);

    if (result.success) {
      setSubmitted(true);
    } else {
      setErrorMessage(result.error || 'Something went wrong. Please try again.');
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
    setHoneypot('');
    setErrorMessage('');
    setValidationErrors({});
    setActiveTab('select');
    onClose();
  };

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'contact@drdebuggers.com';
  const telegramHandle = import.meta.env.VITE_TELEGRAM_HANDLE || 'drdebuggers';

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-bg border border-ink-border w-full max-w-3xl shadow-2xl relative text-ink my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header Bar */}
        <div className="bg-ink text-white p-4 sm:p-6 flex items-center justify-between border-b border-dark-border">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-xs bg-signal-orange px-2 py-0.5 text-white">
              START A PROJECT
            </span>
            <h2 id="modal-title" className="font-mono text-sm uppercase tracking-wider text-white">
              Dr. Debuggers Client Engagement
            </h2>
          </div>
          <button
            type="button"
            onClick={resetForm}
            className="text-dark-muted hover:text-white font-mono text-lg p-1 px-2 border border-dark-border hover:border-white transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* View 1: Two Options Selection */}
        {activeTab === 'select' && !submitted && (
          <div className="p-6 sm:p-10 space-y-8">
            <div className="space-y-2 border-b border-ink-border pb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-signal-orange font-semibold">
                Engagement Method
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-ink">
                How would you like to connect?
              </h3>
              <p className="text-sm font-mono text-ink-muted">
                Choose the direct communication channel that best fits your timeline and requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Option 1: Chat with Team */}
              <div className="border border-ink-border bg-bg-card p-6 flex flex-col justify-between hover:border-ink transition-colors group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-signal-orange">01</span>
                    <span className="w-2 h-2 rounded-full bg-signal-green status-beacon inline-block" />
                  </div>
                  <h4 className="text-xl font-bold text-ink group-hover:text-signal-orange transition-colors">
                    Chat with Team
                  </h4>
                  <p className="text-sm text-ink-muted font-sans leading-relaxed">
                    Discuss your project directly with our team. Ideal for fast feasibility checks, urgent questions, or informal discussions.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-ink-border space-y-2">
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent('Project Discussion — Dr. Debuggers')}`}
                    className="w-full text-center text-xs font-mono font-bold uppercase tracking-wider px-4 py-3 bg-ink text-white hover:bg-signal-orange transition-colors inline-block"
                  >
                    Start a Conversation →
                  </a>
                  {telegramHandle && (
                    <a
                      href={`https://t.me/${telegramHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center text-xs font-mono tracking-wider px-4 py-2 border border-ink-border text-ink hover:bg-bg transition-colors inline-block"
                    >
                      Telegram: @{telegramHandle} ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Option 2: Project Inquiry Form */}
              <div className="border border-ink-border bg-bg-card p-6 flex flex-col justify-between hover:border-ink transition-colors group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-signal-orange">02</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">STRUCTURED BRIEF</span>
                  </div>
                  <h4 className="text-xl font-bold text-ink group-hover:text-signal-orange transition-colors">
                    Submit Project Inquiry
                  </h4>
                  <p className="text-sm text-ink-muted font-sans leading-relaxed">
                    Tell us about your project scope, budget, and timeline. Our senior engineering leads will review your specs and send a formal response.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-ink-border">
                  <button
                    type="button"
                    onClick={() => setActiveTab('form')}
                    className="w-full text-center text-xs font-mono font-bold uppercase tracking-wider px-4 py-3 border border-ink text-ink hover:bg-ink hover:text-white transition-colors"
                  >
                    Fill Project Form →
                  </button>
                </div>
              </div>

            </div>

            <div className="text-center pt-2">
              <span className="font-mono text-xs text-ink-muted">
                ⚡ Typical response time across all channels: under 24 business hours.
              </span>
            </div>
          </div>
        )}

        {/* View 2: Submission Success View */}
        {submitted && (
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-ink text-signal-green mx-auto flex items-center justify-center text-3xl font-mono border border-ink-border">
              ✓
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-ink">Project Brief Received</h3>
              <p className="text-sm font-mono text-ink-muted max-w-md mx-auto">
                Thank you, {name || 'there'}. Your inquiry has been securely stored and routed to our senior engineering leads. We will review your architecture requirements and reply within 24 business hours.
              </p>
            </div>
            <div className="p-4 bg-bg-card border border-ink-border max-w-md mx-auto text-left font-mono text-xs space-y-1.5 text-ink-muted">
              <div><strong className="text-ink">Service:</strong> {selectedService}</div>
              <div><strong className="text-ink">Target Scope:</strong> {projectStage}</div>
              <div><strong className="text-ink">Budget:</strong> {budget} ({timeline})</div>
              <div><strong className="text-ink">Contact:</strong> {email}</div>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-signal-orange transition-colors"
              >
                Close & Return to Site
              </button>
            </div>
          </div>
        )}

        {/* View 3: Project Inquiry Form */}
        {activeTab === 'form' && !submitted && (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Top Back link */}
            <div className="flex items-center justify-between border-b border-ink-border pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('select')}
                className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1.5"
              >
                <span>←</span>
                <span>Back to Options</span>
              </button>
              <span className="font-mono text-xs text-ink-faint uppercase">
                Step 2 of 2: Technical Brief
              </span>
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-300 text-red-700 font-mono text-xs">
                {errorMessage}
              </div>
            )}

            {/* Hidden Spam Honeypot Field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="hp_field">Do not fill this field</label>
              <input
                id="hp_field"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            
            {/* Service Selection */}
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-2">
                1. Select Primary Service Area
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Web Development',
                  'Mobile Applications',
                  'Backend & APIs',
                  'Cloud & DevOps',
                  'Security & Optimization',
                  'Ongoing Maintenance'
                ].map((svc) => (
                  <button
                    type="button"
                    key={svc}
                    onClick={() => setSelectedService(svc)}
                    className={`p-2.5 text-left border text-xs font-mono transition-colors ${
                      selectedService === svc
                        ? 'bg-ink text-white border-ink font-bold'
                        : 'bg-bg-card border-ink-border text-ink hover:border-ink'
                    }`}
                  >
                    {svc}
                  </button>
                ))}
              </div>
            </div>

            {/* Scope / Stage Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-2">
                  2. Project Stage
                </label>
                <select
                  value={projectStage}
                  onChange={(e) => setProjectStage(e.target.value)}
                  className="w-full p-2.5 bg-bg-card border border-ink-border text-xs font-mono text-ink focus:outline-none focus:border-ink"
                >
                  <option>New Project from Scratch (Greenfield)</option>
                  <option>Overhaul / Refactor Existing Codebase</option>
                  <option>Urgent Bug & Performance Rescue</option>
                  <option>Infrastructure / Cloud Migration</option>
                  <option>Dedicated Monthly Engineering Retainer</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-2">
                  3. Target Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full p-2.5 bg-bg-card border border-ink-border text-xs font-mono text-ink focus:outline-none focus:border-ink"
                >
                  <option>Immediate / ASAP (1-2 Weeks)</option>
                  <option>1 - 2 Months</option>
                  <option>3 - 6 Months</option>
                  <option>Flexible / Ongoing Retainer</option>
                </select>
              </div>
            </div>

            {/* Budget Brackets */}
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-2">
                4. Estimated Budget Bracket
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['< $5,000', '$5k - $15k', '$15k - $40k', '$40k+ / Enterprise'].map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`p-2 text-center border text-xs font-mono transition-colors ${
                      budget === b
                        ? 'bg-ink text-white border-ink font-bold'
                        : 'bg-bg-card border-ink-border text-ink hover:border-ink'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-ink-border">
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="e.g. Alex Morgan"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (validationErrors.name) setValidationErrors({ ...validationErrors, name: null });
                  }}
                  className={`w-full p-2.5 bg-bg-card border text-sm font-sans text-ink focus:outline-none focus:border-ink ${
                    validationErrors.name ? 'border-red-500' : 'border-ink-border'
                  }`}
                />
                {validationErrors.name && (
                  <span className="font-mono text-[11px] text-red-600 mt-1 block">{validationErrors.name}</span>
                )}
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  maxLength={120}
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (validationErrors.email) setValidationErrors({ ...validationErrors, email: null });
                  }}
                  className={`w-full p-2.5 bg-bg-card border text-sm font-sans text-ink focus:outline-none focus:border-ink ${
                    validationErrors.email ? 'border-red-500' : 'border-ink-border'
                  }`}
                />
                {validationErrors.email && (
                  <span className="font-mono text-[11px] text-red-600 mt-1 block">{validationErrors.email}</span>
                )}
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                  Company / Organization (Optional)
                </label>
                <input
                  type="text"
                  maxLength={100}
                  placeholder="e.g. Acme Corp"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full p-2.5 bg-bg-card border border-ink-border text-sm font-sans text-ink focus:outline-none focus:border-ink"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  type="tel"
                  maxLength={40}
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 bg-bg-card border border-ink-border text-sm font-sans text-ink focus:outline-none focus:border-ink"
                />
              </div>
            </div>

            {/* Message / Brief */}
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-ink font-bold mb-1.5">
                Technical Details / Problem Statement *
              </label>
              <textarea
                required
                rows={3}
                maxLength={3000}
                placeholder="Briefly describe what you're looking to build, fix, or optimize (technologies, system bottlenecks, current issues)..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (validationErrors.message) setValidationErrors({ ...validationErrors, message: null });
                }}
                className={`w-full p-2.5 bg-bg-card border text-sm font-sans text-ink focus:outline-none focus:border-ink ${
                  validationErrors.message ? 'border-red-500' : 'border-ink-border'
                }`}
              />
              {validationErrors.message && (
                <span className="font-mono text-[11px] text-red-600 mt-1 block">{validationErrors.message}</span>
              )}
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ink-border">
              <div className="text-[11px] font-mono text-ink-muted">
                🔒 Direct NDA-protected communication with engineering leads.
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-1/2 sm:w-auto px-4 py-2.5 border border-ink-border font-mono text-xs uppercase hover:bg-bg-card transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-1/2 sm:w-auto px-6 py-2.5 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-signal-orange transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-2 h-2 rounded-full bg-signal-orange animate-ping" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <span>→</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
