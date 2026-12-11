import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { fadeUp, parallax } from '../../lib/animations';

export default function SmartTech() {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const imgRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const copyCtx = fadeUp(copyRef, { y: 40, duration: 0.9 });
    const imgCtx = parallax(imgRef, { speed: 60, trigger: sectionRef });

    let stripCtx = { revert: () => {} };
    if (stripRef.current) {
      stripCtx = gsap.context(() => {
        if (reduced) {
          gsap.set(stripRef.current, { opacity: 1, letterSpacing: '0.08em' });
        } else {
          gsap.fromTo(
            stripRef.current,
            { opacity: 0, letterSpacing: '0.32em' },
            {
              opacity: 1,
              letterSpacing: '0.08em',
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: stripRef.current,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
      }, stripRef);
    }

    return () => {
      copyCtx.revert();
      imgCtx.revert();
      stripCtx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="smart-tech" className="smart-tech">
      <div className="container smart-tech__grid">
        <div ref={copyRef} className="smart-tech__copy">
          <span className="eyebrow">Intelligent Systems</span>
          <h2 className="smart-tech__headline">
            The future of smart electric two-wheelers
          </h2>
          <p className="smart-tech__desc">
            Onboard AI traction control, dynamic regen braking, and real-time
            crash telemetry work together in milliseconds on every ride.
          </p>
          <a href="#app-slider" className="btn btn--outline">
            Discover smart tech
          </a>
        </div>

        <div className="smart-tech__visual">
          <div className="smart-tech__glow" aria-hidden="true" />
          <div ref={imgRef} className="smart-tech__parallax">
            <Image
              src="/images/smart-tech/vehicle.jpg"
              alt="EV-MOD smart electric two-wheeler"
              width={800}
              height={560}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="smart-tech__img"
            />
          </div>
        </div>
      </div>

      <div className="container">
        <p ref={stripRef} className="smart-tech__strip display-text">
          Look, but don&apos;t touch!
        </p>
      </div>
    </section>
  );
}
