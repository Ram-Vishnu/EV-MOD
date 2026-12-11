import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { batteryStats } from '../../lib/data';
import { countUp, fadeUp, parallax, pinSection } from '../../lib/animations';

const BATTERY_IMAGES = [
  '/images/battery/battery-pack.jpg',
  '/images/models/sport.jpg',
  '/images/smart-tech/vehicle.jpg',
];

function formatStat(stat) {
  return `${stat.prefix || ''}${stat.value.toLocaleString()}${stat.suffix || ''}`;
}

export default function Battery() {
  const statementRef = useRef(null);
  const wideImgRef = useRef(null);
  const pinRef = useRef(null);
  const statRefs = useRef([]);
  const numRefs = useRef([]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 769px)').matches;

    const cleanups = [];

    // Brand statement headline mask reveal + wide image parallax
    const statementCtx = gsap.context(() => {
      const lines = statementRef.current?.querySelectorAll('.mask-line__inner');
      if (lines?.length) {
        if (reduced) {
          gsap.set(lines, { yPercent: 0 });
        } else {
          gsap.fromTo(
            lines,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.9,
              stagger: 0.14,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: statementRef.current,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }
      }
    }, statementRef);
    cleanups.push(() => statementCtx.revert());
    cleanups.push(() =>
      parallax(wideImgRef, { speed: 60, trigger: statementRef }).revert()
    );

    if (reduced) {
      batteryStats.forEach((stat, idx) => {
        if (numRefs.current[idx]) {
          numRefs.current[idx].textContent = formatStat(stat);
        }
      });
    } else if (isDesktop) {
      const triggered = [false, false, false];
      const pinCtx = pinSection(pinRef, {
        end: '+=180%',
        onUpdate: (self) => {
          const p = self.progress;
          const idx = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
          setActiveSlide(idx);

          batteryStats.forEach((stat, i) => {
            const threshold = i * 0.3;
            if (p >= threshold && !triggered[i] && numRefs.current[i]) {
              triggered[i] = true;
              const c = countUp(numRefs.current[i], {
                to: stat.value,
                duration: 1.5,
                prefix: stat.prefix || '',
                suffix: stat.suffix || '',
                scrollTrigger: false,
              });
              cleanups.push(() => c.revert());
            }
          });
        },
        buildTimeline: (tl) => {
          statRefs.current.forEach((card, i) => {
            if (!card) return;
            tl.fromTo(
              card,
              { opacity: 0.25, y: 24 },
              { opacity: 1, y: 0, duration: 0.3 },
              i * 0.32
            );
          });
        },
      });
      cleanups.push(() => pinCtx.revert());
    } else {
      statRefs.current.forEach((card, i) => {
        if (card) cleanups.push(() => fadeUp(card, { y: 36 }).revert());
        if (numRefs.current[i]) {
          const stat = batteryStats[i];
          const c = countUp(numRefs.current[i], {
            to: stat.value,
            duration: 1.6,
            prefix: stat.prefix || '',
            suffix: stat.suffix || '',
          });
          cleanups.push(() => c.revert());
        }
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section id="battery" className="battery">
      <div ref={statementRef} className="brand-statement container">
        <span className="eyebrow">Next-Gen Powertrain</span>
        <h2 className="brand-statement__headline">
          <span className="mask-line">
            <span className="mask-line__inner">Built for the</span>
          </span>
          <span className="mask-line">
            <span className="mask-line__inner">Electric Era</span>
          </span>
        </h2>
        <p className="brand-statement__copy">
          High-density thermal architecture engineered for relentless acceleration,
          long-haul confidence, and multi-layer protection.
        </p>
        <div className="brand-statement__media">
          <div ref={wideImgRef} className="brand-statement__parallax">
            <Image
              src="/images/hero/hero-ev.jpg"
              alt="EV-MOD wide powertrain architecture"
              width={1440}
              height={540}
              sizes="100vw"
              className="brand-statement__img"
            />
          </div>
        </div>
      </div>

      <div ref={pinRef} className="battery-showcase">
        <div className="container battery-showcase__inner">
          <div className="battery-showcase__visual">
            {BATTERY_IMAGES.map((src, idx) => (
              <Image
                key={src}
                src={src}
                alt={`Battery architecture view ${idx + 1}`}
                width={800}
                height={520}
                sizes="(max-width: 768px) 100vw, 60vw"
                className={`battery-showcase__img ${
                  activeSlide === idx ? 'is-active' : ''
                }`}
              />
            ))}
          </div>

          <div className="battery-showcase__stats">
            {batteryStats.map((stat, idx) => (
              <div
                key={stat.label}
                ref={(el) => {
                  statRefs.current[idx] = el;
                }}
                className={`battery-stat ${
                  activeSlide === idx ? 'is-active' : ''
                }`}
              >
                <span
                  ref={(el) => {
                    numRefs.current[idx] = el;
                  }}
                  className="battery-stat__value display-text"
                >
                  {formatStat(stat)}
                </span>
                <span className="battery-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="battery-showcase__actions">
            <a href="#smart-tech" className="btn btn--outline">
              Learn more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
