import { useEffect, useState } from 'react';
import { ArrowUp, Check, Copy, Send, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: ignore clipboard error
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', message: '' });
      onClose();
    }, 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[520px] rounded-[28px] border border-rule bg-surface p-6 text-ink shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="t-sm font-mono uppercase tracking-[0.14em] text-chalk">
              Direct Message
            </p>
            <h3 id="contact-modal-title" className="t-h2 mt-1">
              Let&apos;s build something.
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="grid h-9 w-9 place-items-center rounded-full border border-rule text-ink-2 transition-colors hover:bg-canvas hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-rule bg-canvas px-4 py-2.5">
          <span className="truncate font-mono text-[13px] text-ink">{PROFILE.links.email}</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rule bg-surface px-3 py-1 text-[12px] font-medium text-ink transition-colors hover:border-ink"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-chalk" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-chalk/40 bg-chalk/10 p-6 text-center">
            <p className="font-semibold text-ink">Message queued!</p>
            <p className="t-sm mt-1 text-ink-2">
              Thanks for reaching out — you can also email directly at {PROFILE.links.email}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="contact-name" className="t-sm block text-ink-2">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="mt-1.5 w-full rounded-xl border border-rule bg-canvas px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-chalk"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="t-sm block text-ink-2">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@company.com"
                className="mt-1.5 w-full rounded-xl border border-rule bg-canvas px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-chalk"
              />
            </div>

            <div>
              <label htmlFor="contact-msg" className="t-sm block text-ink-2">
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, system, or problem you're building..."
                className="mt-1.5 w-full resize-y rounded-xl border border-rule bg-canvas px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-chalk"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.links.email}?subject=Hello%20Ayush`}
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-rule px-4 text-[14px] font-medium text-ink-2 hover:text-ink"
              >
                Open Mail App
                <ArrowUp className="h-3.5 w-3.5 rotate-45" />
              </a>
              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-chalk px-6 text-[14px] font-semibold text-chalk-ink transition-transform hover:scale-[1.02]"
              >
                <Send className="h-3.5 w-3.5" />
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
