import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Carousel({
  items = [],
  renderItem,
  loop = true,
  showArrows = true,
  onChange,
  ariaLabel = 'Content slider',
  className = '',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  const pointerStartX = useRef(null);
  const directionRef = useRef(1);

  const count = items.length;

  useEffect(() => {
    if (activeIndex >= count && count > 0) {
      setActiveIndex(0);
    }
  }, [count, activeIndex]);

  const goTo = useCallback(
    (nextIndex, dir = 1) => {
      if (!count) return;
      directionRef.current = dir;
      let target = nextIndex;
      if (loop) {
        target = (nextIndex + count) % count;
      } else {
        target = Math.max(0, Math.min(count - 1, nextIndex));
      }
      setActiveIndex(target);
      if (typeof onChange === 'function') {
        onChange(target, items[target]);
      }
    },
    [count, loop, onChange, items]
  );

  const prev = useCallback(() => goTo(activeIndex - 1, -1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !count) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, x: directionRef.current * 28 },
        { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }
      );
    }, el);

    return () => ctx.revert();
  }, [activeIndex, count]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) next();
      else prev();
    }
  };

  if (!count) return null;

  const canPrev = loop || activeIndex > 0;
  const canNext = loop || activeIndex < count - 1;

  return (
    <div
      className={`carousel ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerStartX.current = null;
      }}
    >
      {showArrows && (
        <button
          type="button"
          className="carousel__arrow carousel__arrow--prev"
          onClick={prev}
          disabled={!canPrev}
          aria-label="Previous slide"
        >
          &#8592;
        </button>
      )}

      <div ref={trackRef} className="carousel__viewport" aria-live="polite">
        {renderItem(items[activeIndex], activeIndex)}
      </div>

      {showArrows && (
        <button
          type="button"
          className="carousel__arrow carousel__arrow--next"
          onClick={next}
          disabled={!canNext}
          aria-label="Next slide"
        >
          &#8594;
        </button>
      )}
    </div>
  );
}
