import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS_HIGHLIGHTS, ACHIEVEMENTS_LIST } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const nums = sectionRef.current.querySelectorAll('[data-ach-target]');
      nums.forEach((el) => {
        const target = Number(el.getAttribute('data-ach-target'));
        const decimals = Number(el.getAttribute('data-ach-decimals') || 0);
        const suffix = el.getAttribute('data-ach-suffix') || '';
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${decimals ? obj.val.toFixed(decimals) : Math.round(obj.val)}${suffix}`;
          },
        });
      });

      gsap.from('.ach-row', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ach-list',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-labelledby="achievements-title"
      className="bg-band text-band-ink"
    >
      <div className="mx-auto max-w-[1248px] px-4 py-24 sm:px-6 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="t-sm font-mono uppercase tracking-[0.14em] text-band-glow">
              Milestones &amp; Credentials
            </p>
            <h2 id="achievements-title" className="t-h1 mt-2 max-w-[16ch]">
              Achievements &amp; certifications
            </h2>
          </div>
          <p className="t-sm max-w-[26rem] text-band-ink-2">
            Competitive programming consistency, national engineering competitions, and verified platform certifications.
          </p>
        </div>

        {/* Large Numerical Typography Strip */}
        <div className="mt-14 grid gap-6 border-y border-band-rule py-10 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="space-y-2">
              {item.numericTarget !== null ? (
                <p
                  data-ach-target={item.numericTarget}
                  data-ach-decimals={item.decimals || 0}
                  data-ach-suffix={item.suffix || ''}
                  className="text-[clamp(44px,5.2vw,76px)] font-semibold leading-none tracking-[-0.05em] text-band-glow tabular-nums"
                >
                  {item.value}
                </p>
              ) : (
                <p className="text-[clamp(44px,5.2vw,76px)] font-semibold leading-none tracking-[-0.05em] text-band-glow">
                  {item.value}
                </p>
              )}
              <p className="t-sm text-band-ink-2">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Editorial Index Rows */}
        <ul className="ach-list mt-8">
          {ACHIEVEMENTS_LIST.map((row) => (
            <li
              key={row.title}
              data-cursor="Verified"
              className="ach-row group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-band-rule py-6 transition-[padding] duration-300 hover:px-3 md:grid-cols-[1.2fr_240px_90px_28px]"
            >
              <div>
                <span className="block text-[clamp(22px,2.8vw,36px)] font-semibold leading-[1.1] tracking-[-0.035em] transition-colors group-hover:text-band-glow">
                  {row.title}
                </span>
                <span className="mt-1 block text-[14px] text-band-ink-2">{row.detail}</span>
              </div>
              <span className="t-sm col-start-1 text-band-ink-2 md:col-start-auto">
                {row.category}
              </span>
              <span className="t-sm hidden font-mono tabular-nums text-band-ink-2 md:block">
                {row.year}
              </span>
              <span className="row-span-2 row-start-1 flex justify-end md:row-span-1 md:row-start-auto">
                <Award className="h-5 w-5 text-band-glow opacity-70 transition-transform duration-300 group-hover:scale-110 group-hover:opacity-100" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
