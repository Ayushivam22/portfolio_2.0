import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Box, Database, FileCode2, FolderGit2, Layers, Sparkles } from 'lucide-react';
import { SELECTED_PROJECTS } from '../data/projects';
import { scrollToSection } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

function ProjectVisual({ type }) {
  if (type === 'judge') {
    return (
      <div className="w-full max-w-[540px] text-[#e8efe9]">
        <div className="rounded-2xl border border-white/15 bg-[#0a1410]/90 p-3 shadow-2xl sm:p-4">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 sm:pb-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#4cc38a] sm:gap-2 sm:text-[11px]">
              <Box className="h-3.5 w-3.5 shrink-0" />
              EXECUTION PIPELINE
            </span>
            <span className="rounded-full bg-[#4cc38a]/20 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#4cc38a] sm:px-2.5 sm:text-[10px]">
              ISOLATED
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5 font-mono text-[10px] sm:mt-4 sm:gap-2 sm:text-[11px]">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2 sm:p-3">
              <span className="block text-[9px] text-[#a8b8ae] sm:text-[10px]">QUEUE</span>
              <span className="mt-0.5 block font-semibold">Redis BRPOP</span>
            </div>
            <div className="rounded-xl border border-[#4cc38a]/40 bg-[#4cc38a]/15 p-2 sm:p-3">
              <span className="block text-[9px] text-[#4cc38a] sm:text-[10px]">CONCURRENCY</span>
              <span className="mt-0.5 block font-semibold">Semaphore</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2 sm:p-3">
              <span className="block text-[9px] text-[#a8b8ae] sm:text-[10px]">STORAGE</span>
              <span className="mt-0.5 block font-semibold">PostgreSQL</span>
            </div>
          </div>
          <div className="mt-2.5 truncate rounded-xl bg-black/40 p-2 font-mono text-[10px] text-[#a8b8ae] sm:mt-3 sm:p-3 sm:text-[11px]">
            $ docker run --rm --cpus=0.5 --memory=128m --network=none judge-runner
          </div>
        </div>
      </div>
    );
  }

  if (type === 'gymkhana') {
    return (
      <div className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-white/15 bg-[#f7f9f8] text-[#101114] shadow-2xl">
        <div className="flex items-center justify-between gap-2 border-b border-[#e2e4e9] bg-[#eef2ef] px-3 py-2 sm:px-4 sm:py-2.5">
          <div className="flex shrink-0 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57] sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e] sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 rounded-full bg-[#28c840] sm:h-2.5 sm:w-2.5" />
          </div>
          <span className="truncate rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#5b6170] sm:px-3 sm:text-[11px]">
            gymkhana.iiitbh.ac.in
          </span>
          <span className="shrink-0 font-mono text-[9.5px] font-semibold text-[#1f6b4a] sm:text-[10px]">
            2K+ USERS
          </span>
        </div>

        <div className="p-3 sm:p-5">
          <div className="rounded-xl bg-[#10201a] p-3 text-[#e8efe9] sm:p-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#4cc38a] sm:text-[10px]">
              IIIT Bhagalpur · Student Body
            </p>
            <p className="mt-1 text-[16px] font-semibold tracking-tight sm:text-[20px]">
              Student Gymkhana Portal
            </p>
            <p className="mt-1 hidden text-[12px] text-[#a8b8ae] sm:block">
              Technical, Cultural &amp; Sports Councils unified under one responsive web platform.
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:mt-3 sm:gap-2.5">
            <div className="rounded-xl border border-[#e2e4e9] bg-white p-2 sm:p-3">
              <Layers className="h-3.5 w-3.5 text-[#1f6b4a] sm:h-4 sm:w-4" />
              <p className="mt-1 text-[11px] font-semibold sm:mt-1.5 sm:text-[12px]">Reusable UI</p>
              <p className="hidden text-[10.5px] text-[#5b6170] sm:block">React + Tailwind</p>
            </div>
            <div className="rounded-xl border border-[#e2e4e9] bg-white p-2 sm:p-3">
              <FileCode2 className="h-3.5 w-3.5 text-[#1f6b4a] sm:h-4 sm:w-4" />
              <p className="mt-1 text-[11px] font-semibold sm:mt-1.5 sm:text-[12px]">Cloudinary</p>
              <p className="hidden text-[10.5px] text-[#5b6170] sm:block">Fast Media CDN</p>
            </div>
            <div className="rounded-xl border border-[#e2e4e9] bg-white p-2 sm:p-3">
              <FolderGit2 className="h-3.5 w-3.5 text-[#1f6b4a] sm:h-4 sm:w-4" />
              <p className="mt-1 text-[11px] font-semibold sm:mt-1.5 sm:text-[12px]">Web3Forms</p>
              <p className="hidden text-[10.5px] text-[#5b6170] sm:block">Direct Inquiries</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[540px] text-[#e8efe9]">
      <div className="rounded-2xl border border-white/15 bg-[#0f171b]/95 p-3 shadow-2xl sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 sm:pb-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#4cc38a] sm:gap-2 sm:text-[11px]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            R&amp;D EXPERIMENTS
          </span>
          <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[9.5px] text-[#a8b8ae] sm:px-2.5 sm:text-[10px]">
            EXPLORATION LAB
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] sm:mt-4 sm:gap-2 sm:text-[11px]">
          {['Query', 'LangGraph', 'Vector DB', 'Ollama', 'Output'].map((step, idx, arr) => (
            <div key={step} className="flex items-center gap-1.5 sm:gap-2">
              <span className="rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1 sm:px-2.5 sm:py-1.5">
                {step}
              </span>
              {idx < arr.length - 1 && <span className="text-[#4cc38a]">→</span>}
            </div>
          ))}
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2 font-mono text-[10.5px] sm:mt-4 sm:gap-2.5 sm:text-[11px]">
          <div className="rounded-xl border border-white/10 bg-black/30 p-2.5 sm:p-3">
            <Database className="h-3.5 w-3.5 text-[#4cc38a]" />
            <p className="mt-1 font-semibold sm:mt-1.5">Embeddings &amp; Chunks</p>
            <p className="hidden text-[#a8b8ae] sm:block">Semantic retrieval tuning</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/30 p-2.5 sm:p-3">
            <Sparkles className="h-3.5 w-3.5 text-[#4cc38a]" />
            <p className="mt-1 font-semibold sm:mt-1.5">Local Models</p>
            <p className="hidden text-[#a8b8ae] sm:block">Ollama + LangChain flows</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SelectedProjects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.work-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const shade = card.querySelector('.card-shade');
        if (!shade) return;

        gsap.to(shade, {
          opacity: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: cards[i + 1],
            start: 'top 88%',
            end: 'top 20%',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="mx-auto max-w-[1248px] px-4 pb-24 pt-24 sm:px-6 sm:pt-32"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
        <div>
          <p className="t-sm font-mono uppercase tracking-[0.14em] text-chalk">
            Selected Work
          </p>
          <h2 className="t-h1 mt-2 max-w-[14ch]">Projects &amp; systems</h2>
        </div>
        <p className="t-lg max-w-[32rem] text-ink-2">
          Production web platforms, distributed infrastructure, and focused AI experiments built to understand systems end-to-end.
        </p>
      </div>

      <div className="flex flex-col gap-10 pb-6 sm:gap-12 lg:gap-8 lg:pb-0">
        {SELECTED_PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className="work-card sticky grid overflow-hidden rounded-[24px] border border-rule bg-surface shadow-[var(--tile-shadow)] top-[calc(76px+var(--card-idx)*10px)] sm:rounded-[32px] lg:top-[calc(92px+var(--card-idx)*16px)] lg:min-h-[min(640px,calc(100svh-120px))] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            style={{ '--card-idx': idx, zIndex: idx + 1 }}
          >
            <div
              aria-hidden="true"
              className="card-shade pointer-events-none absolute inset-0 z-10 rounded-[24px] bg-black opacity-0 sm:rounded-[32px]"
            />

            <div className="flex min-w-0 flex-col justify-between gap-4 p-4 sm:gap-6 sm:p-8 lg:gap-8 lg:p-10">
              <div>
                <p className="t-sm flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-ink-2 sm:gap-x-3 sm:text-[14px]">
                  <span className="font-mono tabular-nums text-ink">{project.num}</span>
                  <span>{project.category}</span>
                  <span className="text-chalk">{project.highlight}</span>
                </p>

                <h3 className="mt-2.5 text-[clamp(22px,5.2vw,48px)] font-semibold leading-[1.06] tracking-[-0.04em] sm:mt-4 sm:leading-[1.03] sm:tracking-[-0.045em]">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-[15px] font-medium leading-snug text-ink sm:mt-3 sm:text-[20px] sm:leading-[1.45]">
                  {project.tagline}
                </p>
                <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-ink-2 sm:mt-4 sm:text-[16px]">
                  {project.description}
                </p>
              </div>

              <div>
                <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-rule px-2.5 py-0.5 text-[12px] font-medium text-ink-2 sm:px-3 sm:py-1 sm:text-[14px]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <ul className="mt-3.5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
                  {project.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={
                          link.internal
                            ? (e) => {
                                e.preventDefault();
                                scrollToSection(link.href);
                              }
                            : undefined
                        }
                        target={link.internal ? undefined : '_blank'}
                        rel={link.internal ? undefined : 'noopener noreferrer'}
                        data-magnetic="true"
                        data-cursor={link.internal ? 'Inspect' : 'Open'}
                        className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-transform hover:scale-[1.02] sm:h-11 sm:px-5 sm:text-[14px] ${
                          link.primary
                            ? 'bg-ink text-canvas'
                            : 'border border-rule text-ink hover:border-ink'
                        }`}
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="relative order-first flex min-w-0 items-center justify-center overflow-hidden p-3.5 sm:p-8 lg:order-none lg:p-10"
              style={{ background: project.accentBg }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_70%_20%,rgb(255_255_255/0.22),transparent_55%)]"
              />
              <div className="relative flex w-full items-center justify-center">
                <ProjectVisual type={project.previewType} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
