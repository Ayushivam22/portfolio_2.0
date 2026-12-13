import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import profileImg from '../assets/profile.jpeg';
import { PROFILE } from '../data/profile';
import { scrollToSection } from '../utils/scroll';

export default function Navbar({ theme, toggleTheme, onOpenContact }) {
  const [activeId, setActiveId] = useState('');
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navListRef = useRef(null);
  const itemMapRef = useRef({});
  const lastYRef = useRef(0);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const ids = PROFILE.navItems.map((item) => item.id);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Update sliding active pill indicator
  useEffect(() => {
    const activeEl = itemMapRef.current[activeId];
    if (!activeEl || !navListRef.current) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      opacity: 1,
    });
  }, [activeId]);

  // Subtle hide-on-scroll-down, show-on-scroll-up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120) {
        setHidden(false);
      } else if (y > lastYRef.current + 12 && !menuOpen) {
        setHidden(true);
      } else if (y < lastYRef.current - 8) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-4 z-50 flex flex-col items-center px-3 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
        hidden ? '-translate-y-24' : 'translate-y-0'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="relative flex w-full max-w-[900px] items-center justify-between gap-2 rounded-full border border-rule bg-surface/80 p-1.5 shadow-[0_10px_40px_-12px_rgb(16_17_20/0.22)] backdrop-blur-xl"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('top');
          }}
          data-magnetic="true"
          className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 transition-opacity hover:opacity-85"
        >
          <img
            src={profileImg}
            alt={PROFILE.name}
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover object-top"
          />
          <span className="hidden text-[15px] font-semibold tracking-[-0.02em] sm:inline">
            {PROFILE.shortName}
          </span>
        </a>

        <ul ref={navListRef} className="relative hidden items-center lg:flex">
          <span
            aria-hidden="true"
            className="absolute top-0 h-full rounded-full bg-ink transition-[left,width,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
            style={{
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
          />
          {PROFILE.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li
                key={item.id}
                ref={(el) => (itemMapRef.current[item.id] = el)}
                className="relative"
              >
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`block whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-300 ${
                    isActive ? 'text-canvas' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-9 w-9 place-items-center rounded-full border border-rule text-ink-2 transition-colors hover:bg-canvas hover:text-ink"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            data-magnetic="true"
            className="hidden h-9 items-center whitespace-nowrap rounded-full bg-chalk px-4 text-[14px] font-semibold text-chalk-ink transition-transform hover:scale-[1.02] lg:inline-flex"
          >
            Let&apos;s talk
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid h-9 w-9 place-items-center rounded-full border border-rule text-ink lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="mt-2 w-full max-w-[900px] rounded-[24px] border border-rule bg-surface/95 p-4 shadow-[0_24px_60px_-20px_rgba(16,17,20,0.3)] backdrop-blur-xl lg:hidden"
        >
          <ul className="space-y-1">
            {PROFILE.navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    scrollToSection(item.id);
                  }}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-canvas"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[12px] text-ink-2">#{item.id}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-rule pt-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="flex h-11 w-full items-center justify-center rounded-full bg-chalk text-[14px] font-semibold text-chalk-ink"
            >
              Let&apos;s talk
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
