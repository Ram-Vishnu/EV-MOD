import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { models } from '../../lib/data';
import { staggerReveal } from '../../lib/animations';

export default function Models() {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = staggerReveal(gridRef, '.model-card', { stagger: 0.15 });
    return () => ctx.revert();
  }, []);

  return (
    <section id="models" className="models">
      <div className="container">
        <h2 className="section-heading">Choose your machine</h2>

        <div ref={gridRef} className="models__grid">
          {models.map((model) => (
            <article key={model.name} className="model-card">
              <div className="model-card__head">
                <Image
                  src={model.logo}
                  alt={`${model.name} badge`}
                  width={140}
                  height={28}
                  className="model-card__logo"
                />
                <h3 className="model-card__name">{model.name}</h3>
              </div>

              <div className="model-card__media">
                <Image
                  src={model.desktopImage}
                  alt={`${model.name} electric two-wheeler`}
                  width={600}
                  height={440}
                  sizes="(max-width: 768px) 80vw, 25vw"
                  className="model-card__img"
                />
              </div>

              <a href="#join-future" className="btn btn--outline model-card__cta">
                {model.ctaLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
