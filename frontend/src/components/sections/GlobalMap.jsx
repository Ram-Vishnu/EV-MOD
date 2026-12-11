import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import Carousel from '../Carousel';
import { regions } from '../../lib/data';

const REGION_HIGHLIGHTS = {
  europe: { top: '18%', left: '43%', width: '12%', height: '16%' },
  india: { top: '38%', left: '61%', width: '10%', height: '18%' },
  uk: { top: '19%', left: '38%', width: '7%', height: '12%' },
  nepal: { top: '35%', left: '64%', width: '7%', height: '10%' },
  turkiye: { top: '28%', left: '51%', width: '8%', height: '11%' },
  all: { top: '16%', left: '37%', width: '36%', height: '42%' },
};

export default function GlobalMap() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const overlayRef = useRef(null);
  const cardsRef = useRef(null);

  const activeRegion = regions[selectedIndex] || regions[0];
  const highlightStyle =
    REGION_HIGHLIGHTS[activeRegion.overlayId] || REGION_HIGHLIGHTS.all;

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      if (overlayRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0.15, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
        );
      }
      const card = cardsRef.current?.querySelector('.country-card');
      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.35, stagger: 0.08, ease: 'power2.out' }
        );
      }
    });

    return () => ctx.revert();
  }, [selectedIndex]);

  const handleSelectRegion = (idx) => {
    setSelectedIndex(idx);
    setDropdownOpen(false);
  };

  return (
    <section id="global-map" className="global-map">
      <div className="container">
        <h2 className="section-heading">Expanding the EV innovation globally</h2>

        <div className="global-map__canvas">
          <Image
            src="/images/map/world-map.svg"
            alt="Global EV-MOD presence map"
            width={1200}
            height={520}
            sizes="100vw"
            className="global-map__img"
          />
          <div
            ref={overlayRef}
            className="global-map__highlight"
            style={highlightStyle}
            aria-hidden="true"
          />
        </div>

        <div className="global-map__tabs" role="tablist" aria-label="Global regions">
          {regions.map((region, idx) => (
            <button
              key={region.name}
              type="button"
              role="tab"
              aria-selected={selectedIndex === idx}
              className={`global-map__tab ${
                selectedIndex === idx ? 'is-active' : ''
              }`}
              onClick={() => handleSelectRegion(idx)}
            >
              {region.name}
            </button>
          ))}
        </div>

        <div className="global-map__dropdown">
          <button
            type="button"
            className="global-map__dropdown-trigger"
            aria-expanded={dropdownOpen}
            aria-label="Select region"
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <span>{activeRegion.name}</span>
            <span
              className={`global-map__chevron ${dropdownOpen ? 'is-open' : ''}`}
              aria-hidden="true"
            >
              &#9662;
            </span>
          </button>

          {dropdownOpen && (
            <div className="global-map__dropdown-menu" role="listbox">
              {regions.map((region, idx) => (
                <button
                  key={region.name}
                  type="button"
                  role="option"
                  aria-selected={selectedIndex === idx}
                  className={`global-map__dropdown-item ${
                    selectedIndex === idx ? 'is-active' : ''
                  }`}
                  onClick={() => handleSelectRegion(idx)}
                >
                  {region.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div ref={cardsRef} className="global-map__cards">
          <Carousel
            key={activeRegion.name}
            items={activeRegion.countries}
            loop={activeRegion.countries.length > 1}
            showArrows
            ariaLabel={`${activeRegion.name} countries`}
            renderItem={(country) => (
              <div className="country-card">
                <Image
                  src={country.image}
                  alt={country.name}
                  width={400}
                  height={260}
                  sizes="(max-width: 768px) 85vw, 400px"
                  className="country-card__img"
                />
                <span className="country-card__name">{country.name}</span>
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
}
