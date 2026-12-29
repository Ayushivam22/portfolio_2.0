import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, MapPin } from 'lucide-react';
import profileImg from '../assets/profile.jpeg';
import { PROFILE } from '../data/profile';
import { renderAsciiPortrait } from '../utils/asciiPortrait';
import { scrollToSection } from '../utils/scroll';

export default function Hero({ ready, onOpenContact }) {
  const heroRef = useRef(null);
  const bgCanvasRef = useRef(null);
  const asciiCanvasRef = useRef(null);
  const portraitRef = useRef(null);
  const imgRef = useRef(null);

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

  // Split portrait ASCII character canvas + 80% default slider + cursor reveal
  useEffect(() => {
    const canvas = asciiCanvasRef.current;
    const container = portraitRef.current;
    const img = imgRef.current;
    if (!canvas || !container || !img) return;

    const drawAscii = () => {
      const isDark = document.documentElement.classList.contains('dark');
      renderAsciiPortrait(canvas, img, { isDark });
    };

    const updateAtPoint = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const pct = Math.max(6, Math.min(94, (x / rect.width) * 100));
      container.style.setProperty('--split', `${pct.toFixed(1)}%`);
      container.style.setProperty('--mx', `${x}px`);
      container.style.setProperty('--my', `${y}px`);
      container.style.setProperty('--r', '88px');
    };

    const handlePointerMove = (e) => {
      updateAtPoint(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      updateAtPoint(touch.clientX, touch.clientY);
    };

    const handlePointerLeave = () => {
      container.style.setProperty('--split', '80%');
      container.style.setProperty('--r', '0px');
    };

    img.addEventListener('load', drawAscii, { once: true });
    if (img.complete) {
      drawAscii();
    }

    const themeObserver = new MutationObserver(drawAscii);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('resize', drawAscii);
    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('mouseleave', handlePointerLeave);
    container.addEventListener('touchstart', handleTouchMove, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handlePointerLeave);

    return () => {
      img.removeEventListener('load', drawAscii);
      themeObserver.disconnect();
      window.removeEventListener('resize', drawAscii);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mouseleave', handlePointerLeave);
      container.removeEventListener('touchstart', handleTouchMove);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handlePointerLeave);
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
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 sm:pt-24"
    >
      <div className="absolute inset-0 -z-10">
        <canvas ref={bgCanvasRef} aria-hidden="true" className="h-full w-full" />
      </div>

      <div className="mx-auto grid w-full max-w-[1248px] flex-1 items-center gap-6 px-4 py-4 sm:gap-8 sm:px-6 sm:py-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)_minmax(0,1fr)] lg:gap-12">
        {/* Left Editorial Column */}
        <div className="hero-side order-2 min-w-0 lg:order-1 lg:text-right">
          <p className="t-sm font-mono uppercase tracking-[0.14em] text-ink-2">
            {PROFILE.label}
          </p>
          <h1 className="mt-3 text-[clamp(30px,3.3vw,46px)] font-semibold leading-[1.06] tracking-[-0.04em]">
            {PROFILE.headline}
          </h1>
          <p className="mt-4 text-ink-2 lg:ml-auto lg:max-w-[24rem]">
            {PROFILE.subheadline}
          </p>

          <div className="mt-6 flex flex-col gap-2 text-[13px] font-medium text-ink-2 lg:items-end">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <MapPin className="h-3.5 w-3.5 text-chalk" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface/70 px-3 py-1 text-[12px] text-ink">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chalk opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-chalk" />
              </span>
              {PROFILE.availability}
            </span>
          </div>
        </div>

        {/* Center Split Portrait + ASCII Character Canvas */}
        <div className="hero-portrait order-1 mx-auto w-full max-w-[260px] sm:max-w-[340px] lg:order-2 lg:max-w-[420px]">
          <div
            ref={portraitRef}
            data-cursor="ASCII"
            className="split-portrait relative aspect-square w-full touch-pan-y overflow-hidden rounded-[28px] border border-rule bg-surface shadow-[var(--tile-shadow)] sm:rounded-[36px]"
          >
            {/* Profile Portrait Layer */}
            <img
              ref={imgRef}
              src={profileImg}
              alt={PROFILE.name}
              className="absolute inset-0 h-full w-full object-cover object-top"
              fetchPriority="high"
            />

            {/* ASCII Portrait Layer */}
            <canvas ref={asciiCanvasRef} aria-hidden="true" className="split-code absolute inset-0 h-full w-full" />

            {/* Interactive Split Divider */}
            <span
              aria-hidden="true"
              className="split-divider pointer-events-none absolute inset-y-0 w-px bg-chalk transition-[left] duration-75"
              style={{ left: 'var(--split)' }}
            />
          </div>
          <p className="mt-2.5 text-center font-mono text-[11px] text-ink-2">
            Hover or slide across portrait to reveal ASCII layer
          </p>
        </div>

        {/* Right Positioning & CTAs */}
        <div className="hero-side order-3 min-w-0">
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
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('judge');
              }}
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
