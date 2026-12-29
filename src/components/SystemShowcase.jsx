import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Database, Globe, Layers, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { SHOWCASE_SLIDES } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { target: 1000, suffix: '+', label: 'algorithmic problems solved across platforms' },
  { target: 2000, suffix: '+', label: 'students served by IIIT Bhagalpur Gymkhana' },
  { target: 15, suffix: '+', label: 'reusable UI components built at Young Thames' },
  { target: 30, suffix: '%', label: 'reduction in component duplication' },
];

export default function SystemShowcase() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-cycle slides gently unless hovered
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4200);
    return () => clearInterval(id);
  }, [paused]);

  // Animate numeric counters on scroll
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const counters = sectionRef.current.querySelectorAll('[data-stat-target]');
      counters.forEach((el) => {
        const target = Number(el.getAttribute('data-stat-target'));
        const suffix = el.getAttribute('data-stat-suffix') || '';
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(obj.val);
            el.textContent =
              (rounded >= 1000 ? rounded.toLocaleString('en-IN') : rounded) + suffix;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeSlide = SHOWCASE_SLIDES[activeIdx];

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-labelledby="showcase-title"
      className="relative border-b border-rule"
    >
      <div className="mx-auto grid max-w-[1248px] items-center gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:min-h-[92svh] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-14">
        {/* Left Title & Animated Stats */}
        <div className="min-w-0">
          <p className="t-sm font-mono uppercase tracking-[0.14em] text-chalk">
            Systems &amp; Craft
          </p>
          <h2 id="showcase-title" className="t-h1 mt-3">
            Real systems, inspected up close.
          </h2>
          <p className="t-lg mt-5 max-w-[30rem] text-ink-2">
            Switch between the execution engine, the IIIT Bhagalpur Gymkhana platform, and RAG pipeline experiments. Hover the frame to pause.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt
                  data-stat-target={stat.target}
                  data-stat-suffix={stat.suffix}
                  className="text-[clamp(30px,3.3vw,46px)] font-semibold leading-none tracking-[-0.04em] tabular-nums"
                >
                  {stat.target >= 1000 ? stat.target.toLocaleString('en-IN') : stat.target}
                  {stat.suffix}
                </dt>
                <dd className="t-sm mt-2 text-ink-2">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Center Phone/Compact Viewport Frame */}
        <div
          className="mx-auto [perspective:1400px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          data-cursor={paused ? 'Paused' : 'Inspect'}
        >
          <div className="relative w-[min(82vw,310px)] rounded-[46px] bg-[#0f1110] p-[10px] shadow-[0_50px_100px_-30px_rgb(16_17_20/0.55),inset_0_0_0_1.5px_rgb(255_255_255/0.08)] lg:w-[310px]">
            <div className="relative aspect-[390/760] overflow-hidden rounded-[36px] bg-[#0b1511] text-[#e8efe9]">
              {/* Top status bar inside device */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#12221b] px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-[#4cc38a]" />
                <span className="max-w-[190px] truncate font-mono text-[10px] text-[#a8b8ae]">
                  {activeSlide.url}
                </span>
                <span className="font-mono text-[10px] text-[#4cc38a]">LIVE</span>
              </div>

              {/* Screen 01: Judge Engine */}
              <div
                aria-hidden={activeIdx !== 0}
                className={`absolute inset-x-0 bottom-0 top-10 overflow-hidden p-4 transition-opacity duration-500 ${
                  activeIdx === 0 ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#2a4135] bg-[#13251d] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4cc38a]">
                        <Terminal className="h-3.5 w-3.5" />
                        VERDICT: ACCEPTED
                      </span>
                      <span className="font-mono text-[10px] text-[#a8b8ae]">34ms · 11.8MB</span>
                    </div>
                    <p className="mt-2 text-[13px] font-medium">
                      Docker container torn down cleanly after 12/12 assertions.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#2a4135] bg-white/[0.03] p-3.5 font-mono text-[11px]">
                    <p className="text-[#a8b8ae]">QUEUE TOPOLOGY</p>
                    <div className="mt-2.5 space-y-2">
                      {['API Server → Redis LPUSH', 'Worker BRPOP → Semaphore', 'Docker --memory=128m', 'PostgreSQL Commit'].map(
                        (row) => (
                          <div
                            key={row}
                            className="flex items-center justify-between rounded-lg bg-black/25 px-2.5 py-1.5"
                          >
                            <span>{row}</span>
                            <Check className="h-3.5 w-3.5 text-[#4cc38a]" />
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#2a4135] bg-[#16291f] p-3.5">
                    <p className="font-mono text-[10px] text-[#4cc38a]">AWS + NGINX + PM2</p>
                    <p className="mt-1 text-[12px] text-[#a8b8ae]">
                      Isolated execution server separated from public API tier for predictable latency.
                    </p>
                  </div>
                </div>
              </div>

              {/* Screen 02: Gymkhana IIIT Bhagalpur */}
              <div
                aria-hidden={activeIdx !== 1}
                className={`absolute inset-x-0 bottom-0 top-10 overflow-hidden bg-[#f8faf9] p-4 text-[#101114] transition-opacity duration-500 ${
                  activeIdx === 1 ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <div className="space-y-3">
                  <div className="rounded-2xl bg-[#10201a] p-4 text-[#e8efe9]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4cc38a]">
                        <Globe className="h-3.5 w-3.5" />
                        IIIT BHAGALPUR
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">
                        2,000+ Students
                      </span>
                    </div>
                    <p className="mt-2 text-[17px] font-semibold leading-tight">
                      Student Gymkhana Official Portal
                    </p>
                    <p className="mt-1 text-[11.5px] text-[#a8b8ae]">
                      Councils, Technical Clubs, Cultural Fests &amp; Campus Updates
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-[#e2e4e9] bg-white p-3">
                      <Layers className="h-4 w-4 text-[#1f6b4a]" />
                      <p className="mt-2 text-[12px] font-semibold">Reusable UI</p>
                      <p className="text-[10.5px] text-[#5b6170]">Modular React blocks</p>
                    </div>
                    <div className="rounded-xl border border-[#e2e4e9] bg-white p-3">
                      <ShieldCheck className="h-4 w-4 text-[#1f6b4a]" />
                      <p className="mt-2 text-[12px] font-semibold">Cloudinary</p>
                      <p className="text-[10.5px] text-[#5b6170]">Optimized media CDN</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#e2e4e9] bg-white p-3.5">
                    <p className="text-[11px] font-semibold text-[#1f6b4a]">WEB3FORMS INQUIRY</p>
                    <div className="mt-2 space-y-1.5">
                      <div className="h-6 rounded-md bg-[#f3f4f6] px-2 text-[10px] leading-6 text-[#5b6170]">
                        club-proposal@iiitbh.ac.in
                      </div>
                      <div className="h-6 rounded-md bg-[#1f6b4a] text-center text-[10px] font-semibold leading-6 text-white">
                        Submit to Gymkhana Council
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Screen 03: AI / RAG Experiments */}
              <div
                aria-hidden={activeIdx !== 2}
                className={`absolute inset-x-0 bottom-0 top-10 overflow-hidden bg-[#0e1518] p-4 text-[#e8efe9] transition-opacity duration-500 ${
                  activeIdx === 2 ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <div className="space-y-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4cc38a]">
                        <Sparkles className="h-3.5 w-3.5" />
                        LANGGRAPH EXPERIMENT
                      </span>
                      <span className="font-mono text-[10px] text-[#a8b8ae]">Ollama Local</span>
                    </div>
                    <p className="mt-2 text-[13px] font-medium">
                      Stateful retrieval graph with query rewrite → vector search → grounded answer.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5 font-mono text-[11px]">
                    <div className="flex items-center gap-2 text-[#4cc38a]">
                      <Database className="h-3.5 w-3.5" />
                      <span>VECTOR CHUNKS (TOP-K=4)</span>
                    </div>
                    <div className="mt-2.5 space-y-2 text-[10.5px] text-[#a8b8ae]">
                      <div className="rounded-lg border border-white/10 p-2">
                        score: 0.91 · chunk_os_scheduling.md
                      </div>
                      <div className="rounded-lg border border-white/10 p-2">
                        score: 0.87 · chunk_redis_streams.md
                      </div>
                      <div className="rounded-lg border border-white/10 p-2">
                        model: ollama/llama3.1 · temp=0.2
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="absolute -left-[3px] top-[120px] h-12 w-[3px] rounded-l bg-[#0f1110]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[3px] top-[150px] h-16 w-[3px] rounded-r bg-[#0f1110]"
            />
          </div>
        </div>

        {/* Right Interactive Selector List */}
        <div>
          <ol className="space-y-2.5" aria-label="System previews">
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIdx;
              return (
                <li key={slide.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-rule bg-surface shadow-[0_12px_32px_-16px_rgb(16_17_20/0.25)]'
                        : 'border-transparent opacity-60 hover:bg-surface/50 hover:opacity-100'
                    }`}
                  >
                    <span className="t-sm w-7 font-mono tabular-nums text-chalk">
                      {slide.num}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold tracking-[-0.01em]">
                        {slide.title}
                      </span>
                      <span className="t-sm block text-ink-2">{slide.subtitle}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
