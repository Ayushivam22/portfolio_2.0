import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function TechStack() {
  const sectionRef = useRef(null);
  const [selectedCat, setSelectedCat] = useState('all');

  const totalTools = SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const countEl = sectionRef.current.querySelector('[data-stack-count]');
      if (!countEl) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: totalTools,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: countEl,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          countEl.textContent = String(Math.round(obj.val));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [totalTools]);

  const handleTileMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const visibleCategories =
    selectedCat === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCat);

  return (
    <section id="stack" ref={sectionRef} className="border-t border-rule">
      <div className="mx-auto max-w-[1248px] px-4 pt-24 sm:px-6 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="t-sm font-mono uppercase tracking-[0.14em] text-chalk">
              Technical Skills
            </p>
            <h2 className="t-h1 mt-2">The stack</h2>
            <p className="mt-4 text-[20px] leading-[1.55] text-ink-2">
              Technologies and engineering fundamentals I use to architect reliable backends, cloud deployments, and interactive interfaces.
            </p>
          </div>

          <p className="t-sm flex items-center gap-2 text-ink-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chalk opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-chalk" />
            </span>
            <span>
              <span data-stack-count className="font-semibold text-ink tabular-nums">
                {totalTools}
              </span>{' '}
              core tools &amp; concepts
            </span>
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            aria-pressed={selectedCat === 'all'}
            className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors ${
              selectedCat === 'all'
                ? 'border-ink bg-ink text-canvas'
                : 'border-rule bg-surface text-ink-2 hover:text-ink'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              aria-pressed={selectedCat === cat.id}
              className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors ${
                selectedCat === cat.id
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-rule bg-surface text-ink-2 hover:text-ink'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Marquee Rows when showing All, or clean inspectable row when filtered */}
      <div className="mt-10 space-y-5 pb-24 sm:pb-32">
        {selectedCat === 'all' ? (
          SKILL_CATEGORIES.map((cat) => {
            // Repeat items smoothly so wide viewports never show gaps in infinite scroll
            const repeated = [...cat.skills, ...cat.skills, ...cat.skills, ...cat.skills];
            return (
              <div key={cat.id} className="space-y-1.5">
                <div className="mx-auto max-w-[1248px] px-4 sm:px-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2">
                    {cat.label}
                  </span>
                </div>
                <div className="stack-row" role="group" aria-label={cat.label}>
                  <ul className="stack-track" data-dir={cat.direction}>
                    {repeated.map((skill, idx) => (
                      <li
                        key={`${skill.name}-${idx}`}
                        aria-hidden={idx >= cat.skills.length}
                        onMouseMove={handleTileMouseMove}
                        className={`stack-tile ${idx >= cat.skills.length ? 'stack-dup' : ''}`}
                        style={{ '--c': skill.color }}
                      >
                        <span aria-hidden="true" className="stack-glow" />
                        <Cpu className="stack-icon h-4 w-4 shrink-0" />
                        <span className="relative whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em]">
                          {skill.name}
                        </span>
                        <span className="relative whitespace-nowrap rounded-full border border-rule px-2 py-0.5 font-mono text-[10.5px] text-ink-2">
                          {skill.tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })
        ) : (
          <div className="mx-auto max-w-[1248px] px-4 sm:px-6">
            {visibleCategories.map((cat) => (
              <div key={cat.id}>
                <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-ink-2">
                  {cat.label}
                </p>
                <ul className="flex flex-wrap gap-3.5">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill.name}
                      onMouseMove={handleTileMouseMove}
                      className="stack-tile"
                      style={{ '--c': skill.color }}
                    >
                      <span aria-hidden="true" className="stack-glow" />
                      <Cpu className="stack-icon h-4 w-4 shrink-0" />
                      <span className="relative whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em]">
                        {skill.name}
                      </span>
                      <span className="relative whitespace-nowrap rounded-full border border-rule px-2 py-0.5 font-mono text-[10.5px] text-ink-2">
                        {skill.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
