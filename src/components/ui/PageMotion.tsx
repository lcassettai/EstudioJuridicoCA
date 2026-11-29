'use client';

import { useEffect, useRef } from 'react';

/** Progressive enhancement: content is always visible without JavaScript. */
export default function PageMotion() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    let frame = 0;

    function animate(element: Element, keyframes: Keyframe[], delay = 0, duration = 700) {
      const animation = element.animate(keyframes, {
        duration,
        delay,
        easing: 'cubic-bezier(.22,1,.36,1)',
        // No backwards fill: links and text never wait in an invisible state.
      });
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    }

    function configure() {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      if (preference.matches) return;

      document.querySelectorAll('.hero-copy > *').forEach((element, index) => {
        if (element.getBoundingClientRect().bottom > 0) {
          animate(element, [{ opacity: .25, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }], index * 65);
        }
      });
      const heroPhoto = document.querySelector('.hero-photo img');
      if (heroPhoto) {
        const bounds = heroPhoto.getBoundingClientRect();
        if (bounds.top < window.innerHeight && bounds.bottom > 0) {
          animate(heroPhoto, [{ transform: 'scale(1.035)' }, { transform: 'scale(1)' }], 0, 1100);
        }
      }
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const element = entry.target;
          // Do not animate a control that the visitor is currently using.
          if (!element.contains(document.activeElement)) {
            const portrait = element.matches('.professional-portrait, .about-photo');
            animate(element, portrait
              ? [{ opacity: .45, transform: 'scale(.96)' }, { opacity: 1, transform: 'scale(1)' }]
              : [{ opacity: .35, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }]);
          }
          observer?.unobserve(element);
        });
      }, { threshold: .15 });
      document.querySelectorAll('.section-intro, .about-photo, .about-copy, .professionals-intro, .professional-portrait, .contact-heading').forEach(element => observer?.observe(element));
    }

    function updateProgress() {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const value = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${value})`;
    }
    function scheduleProgress() {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    }

    configure();
    updateProgress();
    preference.addEventListener('change', configure);
    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', scheduleProgress);
    return () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      cancelAnimationFrame(frame);
      preference.removeEventListener('change', configure);
      window.removeEventListener('scroll', scheduleProgress);
      window.removeEventListener('resize', scheduleProgress);
    };
  }, []);

  return <div ref={progress} className="reading-progress" aria-hidden="true" />;
}
