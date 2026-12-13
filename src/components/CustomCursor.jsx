import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const visibleRef = useRef(false);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    document.documentElement.classList.add('has-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;
    let activeMagnetic = null;

    const resetMagnetic = (el) => {
      if (!el) return;
      el.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)';
      el.style.transform = 'translate3d(0, 0, 0)';
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target?.closest?.('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');

      const magnetic = e.target?.closest?.('[data-magnetic="true"]');
      if (activeMagnetic && activeMagnetic !== magnetic) {
        resetMagnetic(activeMagnetic);
      }
      activeMagnetic = magnetic || null;

      if (activeMagnetic) {
        const rect = activeMagnetic.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        activeMagnetic.style.transition = 'none';
        activeMagnetic.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      resetMagnetic(activeMagnetic);
      activeMagnetic = null;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      resetMagnetic(activeMagnetic);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div aria-hidden="true" className="cursor-layer pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={ringRef}
        className={`cursor-ring absolute left-0 top-0 grid place-items-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          label
            ? 'h-16 w-16 border-chalk bg-chalk text-chalk-ink shadow-lg'
            : 'h-9 w-9 border-ink/70 bg-transparent'
        }`}
      >
        {label ? (
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em]">{label}</span>
        ) : null}
      </div>
      {!label && (
        <div
          ref={dotRef}
          className="cursor-dot absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-ink"
        />
      )}
    </div>
  );
}
