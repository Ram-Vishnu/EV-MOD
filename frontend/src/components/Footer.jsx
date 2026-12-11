import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { brand, footerGroups } from '../lib/data';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#instagram', short: 'IG' },
  { label: 'YouTube', href: '#youtube', short: 'YT' },
  { label: 'X', href: '#x', short: 'X' },
  { label: 'LinkedIn', href: '#linkedin', short: 'IN' },
];

export default function Footer() {
  const [openGroups, setOpenGroups] = useState({});
  const [showFloatingBook, setShowFloatingBook] = useState(false);
  const footerRef = useRef(null);
  const panelRefs = useRef([]);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const footerEl = footerRef.current;
    if (!heroEl || !footerEl) return;

    let pastHero = false;
    let nearFooter = false;

    const updateVisibility = () => setShowFloatingBook(pastHero && !nearFooter);

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        pastHero = !entry.isIntersecting;
        updateVisibility();
      },
      { threshold: 0.1 }
    );

    const footerObserver = new IntersectionObserver(
      ([entry]) => {
        nearFooter = entry.isIntersecting;
        updateVisibility();
      },
      { threshold: 0.05 }
    );

    heroObserver.observe(heroEl);
    footerObserver.observe(footerEl);

    return () => {
      heroObserver.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  const toggleGroup = (idx) => {
    const isMobile =
      typeof window !== 'undefined' && window.innerWidth <= 768;
    if (!isMobile) return;

    const nextOpen = !openGroups[idx];
    setOpenGroups((prev) => ({ ...prev, [idx]: nextOpen }));

    const panel = panelRefs.current[idx];
    if (!panel) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      panel.style.height = nextOpen ? 'auto' : '0px';
      return;
    }

    const ctx = gsap.context(() => {
      if (nextOpen) {
        gsap.set(panel, { height: 'auto' });
        const targetHeight = panel.offsetHeight;
        gsap.fromTo(
          panel,
          { height: 0, opacity: 0 },
          { height: targetHeight, opacity: 1, duration: 0.35, ease: 'power2.out',
            onComplete: () => gsap.set(panel, { height: 'auto' }) }
        );
      } else {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut',
        });
      }
    }, panel);

    return () => ctx.revert();
  };

  return (
    <>
      <footer ref={footerRef} id="footer" className="footer">
        <div className="container">
          <div className="footer__groups">
            {footerGroups.map((group, idx) => {
              const isOpen = !!openGroups[idx];
              return (
                <div key={group.title} className="footer__group">
                  <button
                    type="button"
                    className="footer__heading"
                    aria-expanded={isOpen}
                    onClick={() => toggleGroup(idx)}
                  >
                    <span>{group.title}</span>
                    <span
                      className={`footer__chevron ${isOpen ? 'is-open' : ''}`}
                      aria-hidden="true"
                    >
                      &#9662;
                    </span>
                  </button>

                  <ul
                    ref={(el) => {
                      panelRefs.current[idx] = el;
                    }}
                    className={`footer__list ${isOpen ? 'is-open' : ''}`}
                  >
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="footer__link">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="footer__bottom">
            <div className="footer__socials" aria-label="Social media">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="footer__social"
                >
                  {s.short}
                </a>
              ))}
            </div>

            <p className="footer__tagline">
              {brand.name} — {brand.tagline}
            </p>
            <p className="footer__contact">
              {brand.email} &bull; {brand.phone}
            </p>
            <p className="footer__copy">
              &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <a
        href="#models"
        className={`btn btn--primary floating-book ${
          showFloatingBook ? 'is-visible' : ''
        }`}
        aria-label="Book a test ride"
      >
        Book
      </a>
    </>
  );
}
