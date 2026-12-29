import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Copy, Loader2, Send, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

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
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: ignore clipboard error
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const accessKey = PROFILE.links.web3formsKey?.trim();
      if (!accessKey) {
        throw new Error('Contact form key is not configured.');
      }

      const formData = new FormData(e.target);
      formData.append('access_key', accessKey);
      formData.append('subject', `Portfolio inquiry from ${form.name}`);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      closeTimerRef.current = setTimeout(() => {
        setStatus('idle');
        onClose();
      }, 2200);
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : 'Could not send right now. Please try email directly.'
      );
    }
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
      <div className="relative max-h-[90svh] w-full max-w-[520px] overflow-y-auto rounded-[28px] border border-rule bg-surface p-5 text-ink shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] sm:p-8">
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

        {status === 'success' ? (
          <div className="mt-6 rounded-2xl border border-chalk/40 bg-chalk/10 p-6 text-center">
            <p className="font-semibold text-ink">Message sent!</p>
            <p className="t-sm mt-1 text-ink-2">
              Delivered via Web3Forms to {PROFILE.links.email}. Thanks for reaching out.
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
                name="name"
                type="text"
                required
                disabled={status === 'submitting'}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="mt-1.5 w-full rounded-xl border border-rule bg-canvas px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-chalk disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="t-sm block text-ink-2">
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={status === 'submitting'}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@company.com"
                className="mt-1.5 w-full rounded-xl border border-rule bg-canvas px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-chalk disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="contact-msg" className="t-sm block text-ink-2">
                Message
              </label>
              <textarea
                id="contact-msg"
                name="message"
                rows={4}
                required
                disabled={status === 'submitting'}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, system, or problem you're building..."
                className="mt-1.5 w-full resize-y rounded-xl border border-rule bg-canvas px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors focus:border-chalk disabled:opacity-60"
              />
            </div>

            {status === 'error' && (
              <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-[13px] text-red-500">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.links.email}?subject=Hello%20Ayush`}
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-rule px-4 text-[14px] font-medium text-ink-2 hover:text-ink"
              >
                Open Mail App
                <ArrowUp className="h-3.5 w-3.5 rotate-45" />
              </a>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-chalk px-6 text-[14px] font-semibold text-chalk-ink transition-transform hover:scale-[1.02] disabled:opacity-70"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
