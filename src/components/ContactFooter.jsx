import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, FileText } from 'lucide-react';
import profileImg from '../assets/profile.jpeg';
import { PROFILE } from '../data/profile';
import { scrollToSection } from '../utils/scroll';

const FOOTER_MARQUEE_TERMS = [
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'Redis',
  'Docker',
  'AWS EC2',
  'Nginx',
  'PM2',
  'System Design',
  'Distributed Systems',
  'React',
  'Tailwind CSS',
  'LangGraph',
  'LangChain',
  'Ollama',
];

function formatIstTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export default function ContactFooter({ onOpenContact }) {
  const [istTime, setIstTime] = useState(formatIstTime);

  useEffect(() => {
    const id = setInterval(() => {
      setIstTime(formatIstTime());
    }, 30000);
    return () => clearInterval(id);
  }, []);

  const scrollToTop = () => {
    scrollToSection('top');
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-band text-band-ink">
      <div className="mx-auto max-w-[1248px] px-4 pb-12 pt-28 sm:px-6 sm:pt-36">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
          <img
            src={profileImg}
            alt={PROFILE.name}
            width={88}
            height={88}
            className="h-16 w-16 shrink-0 rounded-full border border-band-rule object-cover object-top sm:h-[88px] sm:w-[88px]"
          />
          <div>
            <h2 className="text-[clamp(42px,7.5vw,112px)] font-semibold leading-[0.94] tracking-[-0.055em]">
              Have something interesting to build?
            </h2>
            <p className="t-lg mt-6 max-w-[38rem] text-band-ink-2">
              I&apos;m always interested in solving challenging engineering problems and connecting with people building impactful products.
            </p>
          </div>
        </div>

        {/* Overlapping Signature Circular Magnetic CTA */}
        <div className="relative mt-16 border-t border-band-rule sm:mt-20">
          <button
            type="button"
            onClick={onOpenContact}
            data-magnetic="true"
            data-cursor="Write"
            className="absolute right-4 top-0 grid h-[116px] w-[116px] -translate-y-1/2 place-items-center rounded-full bg-chalk text-[14px] font-semibold text-chalk-ink shadow-[0_24px_60px_-15px_rgba(76,195,138,0.45)] transition-transform hover:scale-105 sm:right-[10%] sm:h-[176px] sm:w-[176px] sm:text-[17px]"
          >
            Get in touch
          </button>
        </div>

        {/* Direct Links Pill Bar */}
        <div className="mt-20 flex flex-wrap gap-2.5 sm:gap-3">
          <a
            href={`mailto:${PROFILE.links.email}`}
            data-magnetic="true"
            className="inline-flex h-12 max-w-full items-center truncate rounded-full border border-band-rule px-5 text-[14px] font-medium transition-colors hover:border-band-ink sm:h-14 sm:px-6 sm:text-[16px]"
          >
            {PROFILE.links.email}
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="inline-flex h-12 items-center gap-1.5 rounded-full border border-band-rule px-5 text-[14px] font-medium transition-colors hover:border-band-ink sm:h-14 sm:px-6 sm:text-[16px]"
          >
            GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="inline-flex h-12 items-center gap-1.5 rounded-full border border-band-rule px-5 text-[14px] font-medium transition-colors hover:border-band-ink sm:h-14 sm:px-6 sm:text-[16px]"
          >
            LinkedIn
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-band-rule px-5 text-[14px] font-medium transition-colors hover:border-band-ink sm:h-14 sm:px-6 sm:text-[16px]"
          >
            <FileText className="h-4 w-4 text-band-glow" />
            Résumé
          </a>
          <a
            href={PROFILE.links.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="inline-flex h-12 items-center gap-1.5 rounded-full border border-band-rule px-5 text-[14px] font-medium transition-colors hover:border-band-ink sm:h-14 sm:px-6 sm:text-[16px]"
          >
            Download PDF
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Footer Marquee */}
      <div className="overflow-hidden border-y border-band-rule py-5" aria-hidden="true">
        <div className="footer-marquee flex w-max gap-8 whitespace-nowrap text-[clamp(22px,2.5vw,34px)] font-semibold tracking-[-0.03em]">
          {['a', 'b'].flatMap((copy) =>
            FOOTER_MARQUEE_TERMS.map((term, idx) => (
              <span
                key={`${term}-${copy}`}
                className={idx % 2 === 1 ? 'text-band-ink-2' : 'text-band-ink'}
              >
                {term}
              </span>
            ))
          )}
        </div>
      </div>

      {/* Bottom Meta & Back to Top */}
      <div className="mx-auto grid max-w-[1248px] gap-8 px-4 py-10 sm:grid-cols-[1fr_1.4fr_auto] sm:px-6">
        <div>
          <p className="t-sm text-band-ink-2">Local time</p>
          <p className="mt-1 font-medium tabular-nums">
            {PROFILE.timezoneLabel} {istTime ? `· ${istTime}` : ''}
          </p>
        </div>

        <div>
          <p className="t-sm text-band-ink-2">Status</p>
          <p className="mt-1 flex items-center gap-2.5 font-medium">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chalk opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-chalk" />
            </span>
            {PROFILE.availability}
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6 sm:justify-end">
          <div>
            <p className="t-sm text-band-ink-2">Copyright</p>
            <p className="mt-1 text-[14px] text-band-ink-2">© 2026 {PROFILE.name}</p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            data-magnetic="true"
            data-cursor="Top"
            aria-label="Back to top"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-band-rule bg-band-node px-4 text-[14px] font-medium text-band-ink transition-colors hover:border-band-glow hover:text-band-glow"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
