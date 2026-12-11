import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const NOOP_CONTEXT = { revert: () => {} };

function resolveElement(target) {
  if (!target) return null;
  return target.current !== undefined ? target.current : target;
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Fade and slide an element up when it enters the viewport.
 */
export function fadeUp(el, { delay = 0, y = 60, duration = 1 } = {}) {
  const target = resolveElement(el);
  if (!target) return NOOP_CONTEXT;

  if (prefersReducedMotion()) {
    return gsap.context(() => {
      gsap.set(target, { opacity: 1, y: 0 });
    }, target);
  }

  return gsap.context(() => {
    gsap.fromTo(
      target,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: target,
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, target);
}

/**
 * Stagger-reveal child elements inside a parent container on scroll.
 */
export function staggerReveal(
  parent,
  childSelector,
  { stagger = 0.15, y = 40, duration = 0.8 } = {}
) {
  const container = resolveElement(parent);
  if (!container) return NOOP_CONTEXT;

  const children = container.querySelectorAll(childSelector);
  if (!children.length) return NOOP_CONTEXT;

  if (prefersReducedMotion()) {
    return gsap.context(() => {
      gsap.set(children, { opacity: 1, y: 0 });
    }, container);
  }

  return gsap.context(() => {
    gsap.fromTo(
      children,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, container);
}

/**
 * Scrubbed vertical parallax effect on scroll.
 */
export function parallax(el, { speed = 50, trigger } = {}) {
  const target = resolveElement(el);
  if (!target) return NOOP_CONTEXT;

  if (prefersReducedMotion()) {
    return NOOP_CONTEXT;
  }

  const triggerEl = resolveElement(trigger) || target;

  return gsap.context(() => {
    gsap.fromTo(
      target,
      { y: -speed / 2 },
      {
        y: speed / 2,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }, target);
}

/**
 * Pin a section with scrubbed scroll progress. Disabled on mobile (<769px) and reduced motion.
 */
export function pinSection(el, { end = '+=150%', onUpdate, buildTimeline } = {}) {
  const target = resolveElement(el);
  if (!target || prefersReducedMotion()) return NOOP_CONTEXT;

  return gsap.context(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 769px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: target,
          start: 'top top',
          end,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          onUpdate,
        },
      });

      if (typeof buildTimeline === 'function') {
        buildTimeline(tl, target);
      }
    });
  }, target);
}

/**
 * Animate a numeric counter from 0 to `to` once on enter.
 */
export function countUp(
  el,
  { to = 0, duration = 2, prefix = '', suffix = '', scrollTrigger = true } = {}
) {
  const target = resolveElement(el);
  if (!target) return NOOP_CONTEXT;

  const formatValue = (val) => `${prefix}${Math.round(val).toLocaleString()}${suffix}`;

  if (prefersReducedMotion()) {
    target.textContent = formatValue(to);
    return NOOP_CONTEXT;
  }

  return gsap.context(() => {
    const counter = { value: 0 };
    const tweenConfig = {
      value: to,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        target.textContent = formatValue(counter.value);
      },
    };

    if (scrollTrigger) {
      tweenConfig.scrollTrigger = {
        trigger: target,
        start: 'top 85%',
        once: true,
      };
    }

    gsap.to(counter, tweenConfig);
  }, target);
}

/**
 * Sequential entrance animation for Hero logo, headline, and CTA.
 */
export function heroIntro(targets = {}) {
  const logo = resolveElement(targets.logo);
  const headline = resolveElement(targets.headline);
  const cta = resolveElement(targets.cta);
  const elements = [logo, headline, cta].filter(Boolean);

  if (!elements.length) return NOOP_CONTEXT;

  if (prefersReducedMotion()) {
    return gsap.context(() => {
      gsap.set(elements, { opacity: 1, y: 0 });
    });
  }

  return gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (logo) {
      tl.fromTo(logo, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 });
    }
    if (headline) {
      tl.fromTo(
        headline,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.4'
      );
    }
    if (cta) {
      tl.fromTo(
        cta,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.45'
      );
    }
  });
}
