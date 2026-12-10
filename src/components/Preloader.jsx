import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/profile';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const containerRef = useRef(null);
  const barRef = useRef(null);
  const wordsRef = useRef([]);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (done) {
      onCompleteRef.current?.();
      return;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setDone(true);
      onCompleteRef.current?.();
    };

    const fallbackTimer = setTimeout(finish, 2600);
    const counter = { val: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });

      tl.fromTo(
        wordsRef.current.filter(Boolean),
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: 'power3.out' }
      )
        .to(
          counter,
          {
            val: 100,
            duration: 0.75,
            ease: 'power2.inOut',
            onUpdate: () => setCount(Math.round(counter.val)),
          },
          '-=0.3'
        )
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.6,
          ease: 'power4.inOut',
          delay: 0.08,
        });
    }, containerRef);

    return () => {
      clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, [done]);

  if (done) return null;

  const nameParts = PROFILE.name.split(' ');

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 text-canvas sm:p-10"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <p className="t-sm font-mono uppercase tracking-[0.14em] opacity-60">{PROFILE.label}</p>
        <p className="t-sm font-mono opacity-60">{PROFILE.education.institute}</p>
      </div>

      <div>
        <p className="flex flex-wrap gap-x-4 overflow-hidden text-[clamp(44px,8.5vw,132px)] font-semibold leading-[0.94] tracking-[-0.05em]">
          {nameParts.map((word, idx) => (
            <span key={word} className="block overflow-hidden">
              <span
                ref={(el) => (wordsRef.current[idx] = el)}
                className={`block ${idx === nameParts.length - 1 ? 'text-chalk' : ''}`}
              >
                {word}
              </span>
            </span>
          ))}
        </p>

        <div className="mt-8 flex items-end justify-between gap-6">
          <div className="h-px flex-1 bg-canvas/20">
            <div ref={barRef} className="h-px origin-left scale-x-0 bg-chalk" />
          </div>
          <span className="text-[clamp(32px,4vw,56px)] font-semibold tabular-nums tracking-[-0.04em]">
            {String(count).padStart(3, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}
