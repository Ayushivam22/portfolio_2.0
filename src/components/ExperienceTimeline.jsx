import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';
import { TIMELINE_ITEMS } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-item', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="border-t border-rule">
      <div className="mx-auto max-w-[1248px] px-4 py-24 sm:px-6 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="t-sm font-mono uppercase tracking-[0.14em] text-chalk">
              Career &amp; Leadership
            </p>
            <h2 className="t-h1 mt-2">Experience &amp; timeline</h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link font-medium"
            >
              View résumé
            </a>
            <a
              href={PROFILE.links.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="link font-medium"
            >
              Download as PDF
            </a>
          </div>
        </div>

        <ol className="mt-12">
          {TIMELINE_ITEMS.map((item) => (
            <li
              key={`${item.title}-${item.period}`}
              className="exp-item grid gap-4 border-t border-rule py-8 md:grid-cols-[240px_1fr] md:gap-8"
            >
              <div className="pt-1">
                <p className="t-sm font-mono text-ink-2">{item.period}</p>
                <span className="mt-2 inline-block rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-chalk">
                  {item.type}
                </span>
              </div>

              <div>
                <h3 className="t-h3">{item.title}</h3>
                <p className="mt-0.5 font-medium text-ink-2">{item.role}</p>

                <ul className="mt-4 max-w-[68ch] space-y-2">
                  {item.highlights.map((point) => (
                    <li key={point} className="relative pl-5 text-ink">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.72em] h-1.5 w-1.5 rounded-full bg-chalk"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="t-sm rounded-full border border-rule bg-surface px-3 py-0.5 text-ink-2"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}

          {/* Engineering Interests & Education Summary Row */}
          <li className="exp-item grid gap-4 border-t border-rule py-8 md:grid-cols-[240px_1fr] md:gap-8">
            <p className="t-sm pt-1 font-mono text-ink-2">Core Focus</p>
            <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="font-semibold">Education</dt>
                <dd className="text-ink-2">
                  {PROFILE.education.degree}, {PROFILE.education.institute} ({PROFILE.education.period})
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Engineering Interests</dt>
                <dd className="text-ink-2">{PROFILE.interests.join(', ')}</dd>
              </div>
            </dl>
          </li>
        </ol>
      </div>
    </section>
  );
}
