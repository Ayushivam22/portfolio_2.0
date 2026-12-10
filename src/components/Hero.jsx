import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero({ ready, onOpenContact }) {
  const heroRef = useRef(null);
  const bgCanvasRef = useRef(null);
  const codeCanvasRef = useRef(null);
  const portraitRef = useRef(null);

  // Subtle interactive dot-matrix background canvas
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const baseColor = isDark ? 'rgba(236, 239, 234, 0.08)' : 'rgba(16, 17, 20, 0.08)';
      const activeColor = isDark ? 'rgba(76, 195, 138, 0.55)' : 'rgba(31, 107, 74, 0.48)';
      const gap = 36;

      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - dist / 160);
          const r = 1 + influence * 1.6;
          ctx.fillStyle = influence > 0.15 ? activeColor : baseColor;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduced) draw();
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      if (reduced) draw();
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Split portrait live systems code canvas + cursor reveal
  useEffect(() => {
    const canvas = codeCanvasRef.current;
    const container = portraitRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let frame = 0;

    const lines = [
      '// judge-worker/semaphore.js',
      'const PERMITS = Number(process.env.MAX_WORKERS || 4);',
      'const waitingQueue = [];',
      'let active = 0;',
      '',
      'async function acquirePermit() {',
      '  if (active < PERMITS) { active++; return; }',
      '  await new Promise((res) => waitingQueue.push(res));',
      '}',
      '',
      'async function executeInDocker(job) {',
      '  await acquirePermit();',
      '  try {',
      '    return await spawnSandbox(job, {',
      '      cpus: "0.5",',
      '      memory: "128m",',
      '      network: "none",',
      '      timeoutMs: 2000',
      '    });',
      '  } finally {',
      '    active--;',
      '    if (waitingQueue.length) waitingQueue.shift()();',
      '  }',
      '}',
      '',
      '// redis-queue: BRPOP submissions:queue',
      '// status: QUEUED -> COMPILING -> ACCEPTED',
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawCode = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = '#0e1814';
      ctx.fillRect(0, 0, w, h);

      // Subtle grid lines inside code view
      ctx.strokeStyle = 'rgba(76, 195, 138, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      ctx.font = '11.5px "JetBrains Mono", monospace';
      const lineH = 17;
      const startY = 26;
      const offset = (frame * 0.25) % (lines.length * lineH);

      for (let pass = 0; pass < 2; pass++) {
        lines.forEach((line, idx) => {
          const y = startY + idx * lineH + pass * (lines.length * lineH) - offset;
          if (y < -20 || y > h + 20) return;

          if (line.startsWith('//')) {
            ctx.fillStyle = '#4cc38a';
          } else if (line.includes('async') || line.includes('const') || line.includes('try') || line.includes('finally')) {
            ctx.fillStyle = '#e8efe9';
          } else if (line.includes('"')) {
            ctx.fillStyle = '#f5c542';
          } else {
            ctx.fillStyle = '#9db4a8';
          }
          ctx.fillText(line, 18, y);
        });
      }

      frame += 1;
      rafId = requestAnimationFrame(drawCode);
    };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const pct = Math.max(12, Math.min(88, (x / rect.width) * 100));
      container.style.setProperty('--split', `${pct.toFixed(1)}%`);
      container.style.setProperty('--mx', `${x}px`);
      container.style.setProperty('--my', `${y}px`);
      container.style.setProperty('--r', '86px');
    };

    const handlePointerLeave = () => {
      container.style.setProperty('--split', '54%');
      container.style.setProperty('--r', '0px');
    };

    resize();
    drawCode();
    window.addEventListener('resize', resize);
    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  // GSAP entrance once preloader completes
  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-side', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });
      gsap.from('.hero-portrait', {
        scale: 0.94,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24"
    >
      <div className="absolute inset-0 -z-10">
        <canvas ref={bgCanvasRef} aria-hidden="true" className="h-full w-full" />
      </div>

      <div className="mx-auto grid w-full max-w-[1248px] flex-1 items-center gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_minmax(300px,420px)_1fr] lg:gap-12">
        {/* Left Editorial Column */}
        <div className="hero-side order-2 lg:order-1 lg:text-right">
          <p className="t-sm font-mono uppercase tracking-[0.14em] text-ink-2">
            {PROFILE.label}
          </p>
          <h1 className="mt-3 text-[clamp(30px,3.3vw,46px)] font-semibold leading-[1.06] tracking-[-0.04em]">
            {PROFILE.headline}
          </h1>
          <p className="mt-4 text-ink-2 lg:ml-auto lg:max-w-[24rem]">
            {PROFILE.subheadline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-ink-2 lg:justify-end">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <MapPin className="h-3.5 w-3.5 text-chalk" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chalk opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-chalk" />
              </span>
              {PROFILE.availability}
            </span>
          </div>
        </div>

        {/* Center Split Portrait Placeholder + Live Execution Canvas */}
        <div className="hero-portrait order-1 mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-2 lg:max-w-[420px]">
          <div
            ref={portraitRef}
            data-cursor="Inspect"
            className="split-portrait relative aspect-square w-full overflow-hidden rounded-[36px] border border-rule bg-surface shadow-[var(--tile-shadow)]"
          >
            {/* Editorial Portrait Placeholder Layer */}
            <div className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(155deg,var(--surface)_0%,var(--canvas)_100%)] p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2">
                  Portrait / 01
                </span>
                <span className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[10px] text-ink-2">
                  IIITB &apos;27
                </span>
              </div>

              {/* Minimal Geometric Portrait Silhouette */}
              <div className="relative mx-auto flex w-44 flex-col items-center justify-center sm:w-52">
                <svg
                  viewBox="0 0 220 220"
                  className="h-full w-full text-ink"
                  aria-label="Profile photograph placeholder for Ayush Kumar Shivam"
                  role="img"
                >
                  <circle cx="110" cy="110" r="96" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="4 6" />
                  <circle cx="110" cy="82" r="34" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
                  <path
                    d="M46 186 C46 144 74 128 110 128 C146 128 174 144 174 186"
                    fill="currentColor"
                    fillOpacity="0.08"
                    stroke="currentColor"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />
                  <text
                    x="110"
                    y="88"
                    textAnchor="middle"
                    className="fill-current font-mono text-[18px] font-semibold"
                    fillOpacity="0.8"
                  >
                    AKS
                  </text>
                </svg>
              </div>

              <div className="flex items-center justify-between border-t border-rule pt-3">
                <span className="text-[12px] font-medium text-ink">Ayush Kumar Shivam</span>
                <span className="font-mono text-[11px] text-ink-2">Photo Placeholder</span>
              </div>
            </div>

            {/* Live Systems Code Layer */}
            <canvas ref={codeCanvasRef} aria-hidden="true" className="split-code absolute inset-0 h-full w-full" />

            {/* Interactive Split Divider */}
            <span
              aria-hidden="true"
              className="split-divider pointer-events-none absolute inset-y-0 w-px bg-chalk transition-[left] duration-75"
              style={{ left: 'var(--split)' }}
            />
          </div>
          <p className="mt-2.5 text-center font-mono text-[11px] text-ink-2">
            Move cursor across frame to inspect internals
          </p>
        </div>

        {/* Right Positioning & CTAs */}
        <div className="hero-side order-3">
          <p className="t-sm font-mono text-chalk">{PROFILE.systemsTag}</p>
          <p className="mt-3 text-[clamp(26px,2.8vw,38px)] font-semibold leading-[1.08] tracking-[-0.04em]">
            {PROFILE.systemsHeadline}
          </p>
          <p className="mt-4 max-w-[26rem] text-ink-2">{PROFILE.systemsNote}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {PROFILE.interests.slice(0, 5).map((item) => (
              <span
                key={item}
                className="rounded-full border border-rule bg-surface/70 px-3 py-1 text-[12px] font-medium text-ink-2"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#judge"
              data-magnetic="true"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-canvas transition-transform hover:scale-[1.02]"
            >
              Explore my work
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              data-magnetic="true"
              className="inline-flex h-12 items-center rounded-full border border-rule bg-surface/70 px-6 text-[15px] font-medium text-ink backdrop-blur transition-colors hover:border-ink"
            >
              Contact me
            </button>
          </div>
        </div>
      </div>

      {/* Oversized Hero Marquee matching reference */}
      <div className="marquee-wrap pointer-events-none mt-6 select-none overflow-hidden pb-4" aria-hidden="true">
        <div className="marquee-track">
          <span className="whitespace-nowrap pr-[0.3em] text-[clamp(64px,12.5vw,196px)] font-semibold leading-[1.02] tracking-[-0.05em]">
            {PROFILE.heroMarquee} {PROFILE.heroMarquee}
          </span>
          <span className="whitespace-nowrap pr-[0.3em] text-[clamp(64px,12.5vw,196px)] font-semibold leading-[1.02] tracking-[-0.05em]">
            {PROFILE.heroMarquee} {PROFILE.heroMarquee}
          </span>
        </div>
      </div>

      <p className="sr-only">
        {PROFILE.name}, {PROFILE.role} in {PROFILE.location}.
      </p>
    </section>
  );
}
