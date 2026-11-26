import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
  Github,
  Linkedin,
  Youtube,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SpatialCard from './SpatialCard';
import MagneticButton from './MagneticButton';
import ScrambleText from './ScrambleText';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

async function fetchWithTimeout(url, options, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '',
  });
  const reducedMotion = useReducedMotion();

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildMailtoUrl = () =>
    `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject || `Portfolio Inquiry from ${form.name}`
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return;

    setStatus('sending');
    setFeedback('');

    try {
      const web3Key =
        import.meta.env.VITE_WEB3FORMS_KEY || 'd1772af4-a1e1-4b5b-9644-b39af177ec7f';

      if (web3Key) {
        const res = await fetchWithTimeout(
          'https://api.web3forms.com/submit',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: web3Key,
              from_name: 'Portfolio Contact',
              name: form.name,
              email: form.email,
              replyto: form.email,
              subject: `[Portfolio] ${form.subject}`,
              message: form.message,
            }),
          },
          10000
        );
        const data = await res.json();
        if (!data.success) {
          throw new Error(data.message || 'Failed to send message via Web3Forms.');
        }
      } else {
        const res = await fetchWithTimeout(
          '/api/contact',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
          },
          12000
        );

        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data.ok) {
          if (res.status === 503 && data.fallbackRequired) {
            throw new Error(
              'Gmail SMTP not configured yet: add GMAIL_APP_PASSWORD in .env (local) or Vercel Environment Variables.'
            );
          }
          throw new Error(data.error || `Server responded with ${res.status}`);
        }
      }

      setStatus('success');
      setFeedback(`Message sent! Delivered directly to ${PROFILE.email}.`);
      setForm({ name: '', email: '', subject: '', message: '', botcheck: '' });
    } catch (err) {
      setStatus('error');
      const msg =
        err?.name === 'AbortError'
          ? 'Request timed out. Please try again or use your email app.'
          : err?.message || 'Unable to send message right now.';
      setFeedback(msg);
    }
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
            06 // INITIATE CONNECTION
          </span>
          <h2 className="mt-2 font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
            <ScrambleText text="Let's Engineer Together" />
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-[#77828C]">
            Open to Java Backend, Spring Boot, and Full-Stack Engineering roles or technical collaborations.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5 min-w-0">
            <SpatialCard className="p-6 h-full">
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#E9EDF0] mb-4">
                    Direct Channels
                  </h3>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-3 rounded-lg bg-[#090B0D] p-3.5 border border-white/[0.08]">
                      <div className="flex items-center gap-3 min-w-0">
                        <Mail className="h-4 w-4 text-[#C6FF5E] shrink-0" />
                        <span className="truncate font-mono text-xs text-[#E9EDF0]">{PROFILE.email}</span>
                      </div>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1 rounded bg-[#C6FF5E]/15 border border-[#C6FF5E]/30 px-2.5 py-1 font-mono text-[11px] font-medium text-[#C6FF5E] hover:bg-[#C6FF5E]/25 shrink-0"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-3 rounded-lg bg-[#090B0D] p-3.5 border border-white/[0.08] hover:border-[#C6FF5E]/40 transition"
                    >
                      <Phone className="h-4 w-4 text-[#C6FF5E] shrink-0" />
                      <span className="font-mono text-xs text-[#E9EDF0]">{PROFILE.phone}</span>
                    </a>

                    <div className="flex items-center gap-3 rounded-lg bg-[#090B0D] p-3.5 border border-white/[0.08]">
                      <MapPin className="h-4 w-4 text-[#77828C] shrink-0" />
                      <span className="font-mono text-xs text-[#E9EDF0]">{PROFILE.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center gap-2.5">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#090B0D] border border-white/[0.08] py-2.5 font-mono text-xs text-[#E9EDF0] hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E] transition"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#090B0D] border border-white/[0.08] py-2.5 font-mono text-xs text-[#E9EDF0] hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E] transition"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                  <a
                    href={PROFILE.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#090B0D] border border-white/[0.08] py-2.5 font-mono text-xs text-[#E9EDF0] hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E] transition"
                  >
                    <Youtube className="h-4 w-4" /> YouTube
                  </a>
                </div>
              </div>
            </SpatialCard>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 min-w-0">
            <SpatialCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form.botcheck}
                  onChange={(e) => setForm({ ...form, botcheck: e.target.value })}
                  className="hidden"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#090B0D] px-4 py-3 text-sm text-[#E9EDF0] placeholder-[#77828C] focus:border-[#C6FF5E] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#090B0D] px-4 py-3 text-sm text-[#E9EDF0] placeholder-[#77828C] focus:border-[#C6FF5E] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-lg border border-white/[0.08] bg-[#090B0D] px-4 py-3 text-sm text-[#E9EDF0] placeholder-[#77828C] focus:border-[#C6FF5E] focus:outline-none"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-lg border border-white/[0.08] bg-[#090B0D] px-4 py-3 text-sm text-[#E9EDF0] placeholder-[#77828C] focus:border-[#C6FF5E] focus:outline-none resize-none"
                />

                {status === 'success' && (
                  <div className="flex items-center gap-2.5 rounded-lg border border-[#C6FF5E]/35 bg-[#C6FF5E]/10 px-4 py-3 text-xs font-mono text-[#C6FF5E]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-mono text-rose-300">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                    <a
                      href={buildMailtoUrl()}
                      className="underline text-[#E9EDF0] hover:text-[#C6FF5E]"
                    >
                      Open Email App
                    </a>
                  </div>
                )}

                <MagneticButton
                  type="submit"
                  disabled={status === 'sending'}
                  strength={0.14}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#C6FF5E] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#090B0D] transition-all hover:brightness-105 disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Delivering Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </MagneticButton>
              </form>
            </SpatialCard>
          </div>
        </div>
      </div>
    </section>
  );
}
