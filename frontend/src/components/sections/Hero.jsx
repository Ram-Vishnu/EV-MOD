import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { brand } from '../../lib/data';
import { heroIntro, parallax } from '../../lib/animations';

export default function Hero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const logoRef = useRef(null);
  const headlineRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const introCtx = heroIntro({
      logo: logoRef,
      headline: headlineRef,
      cta: ctaRef,
    });

    const scaleCtx = gsap.context(() => {
      if (
        typeof window !== 'undefined' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.15 },
          { scale: 1, duration: 1.8, ease: 'power2.out' }
        );
      }
    }, sectionRef);

    const parallaxCtx = parallax(bgRef, { speed: 80, trigger: sectionRef });

    return () => {
      introCtx.revert();
      scaleCtx.revert();
      parallaxCtx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="hero">
      <div ref={bgRef} className="hero__media" aria-hidden="true">
        <Image
          src="/images/hero/hero-ev.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero__img hero__img--desktop"
        />
        <Image
          src="/images/challenger/portrait-1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero__img hero__img--mobile"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__content">
        <span ref={logoRef} className="hero__brand display-text">
          {brand.name}
        </span>
        <h1 ref={headlineRef} className="hero__tagline">
          {brand.tagline}
        </h1>
        <a ref={ctaRef} href="#models" className="btn btn--primary hero__cta">
          Book Now
        </a>
      </div>
    </section>
  );
}
