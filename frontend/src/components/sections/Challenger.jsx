import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { fadeUp, pinSection } from '../../lib/animations';

const PORTRAITS = [
  { src: '/images/challenger/portrait-1.jpg', alt: 'EV-MOD aero silhouette' },
  { src: '/images/models/street.jpg', alt: 'EV-MOD torque vectoring' },
  { src: '/images/models/funduro.jpg', alt: 'EV-MOD track ready stance' },
];

export default function Challenger() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const desktopCardRefs = useRef([]);
  const mobileCardRefs = useRef([]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 769px)').matches;

    const cleanups = [];

    if (!reduced && isDesktop) {
      const pinCtx = pinSection(sectionRef, {
        end: '+=200%',
        buildTimeline: (tl) => {
          const cards = desktopCardRefs.current.filter(Boolean);
          if (cards.length === 3) {
            gsap.set(cards[0], { opacity: 1, scale: 1 });
            gsap.set([cards[1], cards[2]], { opacity: 0, scale: 0.94 });

            tl.to(cards[0], { opacity: 0, scale: 1.06, duration: 0.4 }, 0.25)
              .to(cards[1], { opacity: 1, scale: 1, duration: 0.4 }, 0.3)
              .to(cards[1], { opacity: 0, scale: 1.06, duration: 0.4 }, 0.65)
              .to(cards[2], { opacity: 1, scale: 1, duration: 0.4 }, 0.7);
          }
          if (headlineRef.current) {
            tl.fromTo(
              headlineRef.current,
              { color: '#f5f5f7' },
              { color: '#a78bfa', duration: 1 },
              0
            );
          }
        },
      });
      cleanups.push(() => pinCtx.revert());
    } else if (!isDesktop) {
      mobileCardRefs.current.forEach((card) => {
        if (card) cleanups.push(() => fadeUp(card, { y: 36 }).revert());
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section ref={sectionRef} id="challenger" className="challenger">
      <div className="container challenger__inner">
        <h2 ref={headlineRef} className="challenger__headline">
          Leave them in the dust
        </h2>

        <div className="challenger__stage" aria-hidden="false">
          {PORTRAITS.map((item, idx) => (
            <div
              key={item.src}
              ref={(el) => {
                desktopCardRefs.current[idx] = el;
              }}
              className="challenger__frame"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={800}
                sizes="(max-width: 768px) 100vw, 440px"
                className="challenger__img"
              />
            </div>
          ))}
        </div>

        <div className="challenger__mobile-stack">
          {PORTRAITS.map((item, idx) => (
            <div
              key={item.src}
              ref={(el) => {
                mobileCardRefs.current[idx] = el;
              }}
              className="challenger__mobile-card"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={800}
                sizes="100vw"
                className="challenger__img"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
