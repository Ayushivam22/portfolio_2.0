import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeScrollTween = null;

export function scrollToSection(hrefOrId) {
  const id = String(hrefOrId || '').replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return;

  if (activeScrollTween) {
    activeScrollTween.kill();
    activeScrollTween = null;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const rawTarget = Math.round(el.getBoundingClientRect().top + window.scrollY);
  const targetY = Math.min(maxScroll, Math.max(0, rawTarget));

  if (prefersReduced) {
    window.scrollTo({ top: targetY, behavior: 'instant' });
    return;
  }

  const state = { y: window.scrollY };
  const distance = Math.abs(targetY - state.y);
  const duration = Math.min(1.0, Math.max(0.42, distance / 4500));

  activeScrollTween = gsap.to(state, {
    y: targetY,
    duration,
    ease: 'power3.inOut',
    onUpdate: () => {
      window.scrollTo({ top: state.y, behavior: 'instant' });
    },
    onComplete: () => {
      const updatedMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const finalTarget = Math.min(
        updatedMax,
        Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY))
      );
      window.scrollTo({ top: finalTarget, behavior: 'instant' });
      ScrollTrigger.refresh();
      activeScrollTween = null;
    },
  });
}
