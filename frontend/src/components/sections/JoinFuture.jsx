import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { fadeUp } from '../../lib/animations';

export default function JoinFuture() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fadeCtx = fadeUp(contentRef, { y: 40, duration: 0.9 });

    let zoomCtx = { revert: () => {} };
    if (!reduced && bgRef.current && sectionRef.current) {
      zoomCtx = gsap.context(() => {
        gsap.fromTo(
          bgRef.current,
          { scale: 1 },
          {
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }, sectionRef);
    }

    return () => {
      fadeCtx.revert();
      zoomCtx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="join-future" className="join-future">
      <div ref={bgRef} className="join-future__media" aria-hidden="true">
        <Image
          src="/images/models/sport.jpg"
          alt=""
          fill
          sizes="100vw"
          className="join-future__img join-future__img--desktop"
        />
        <Image
          src="/images/challenger/portrait-1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="join-future__img join-future__img--mobile"
        />
        <div className="join-future__scrim" />
      </div>

      <div ref={contentRef} className="container join-future__content">
        <h2 className="join-future__headline">
          <span>Join the future.</span>
          <span>Fast forward.</span>
        </h2>
        <a href="#models" className="btn btn--primary">
          Choose your ride
        </a>
      </div>
    </section>
  );
}
