import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll motion for the home page.
 *
 * Only elements that are not already transform-controlled by Framer Motion
 * are animated here, so the two engines never fight over the same node.
 */
export function useHomeScrollMotion() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      // Media parallax inside content blocks
      gsap.utils.toArray('.insp-tile img, .consult-media-card img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });

      // Section headings drift up as their band enters
      gsap.utils.toArray('.section-title').forEach((title) => {
        gsap.fromTo(
          title,
          { y: 32, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: title,
              start: 'top 92%',
              end: 'top 62%',
              scrub: 0.6,
            },
          }
        );
      });

      // Eyebrow chips tighten their tracking on entry
      gsap.utils.toArray('.eyebrow').forEach((el) => {
        gsap.fromTo(
          el,
          { letterSpacing: '0.05em', opacity: 0.4 },
          {
            letterSpacing: '0.09em',
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 65%', scrub: 0.6 },
          }
        );
      });

      // Wide bands settle from a slight scale as they pass through the viewport
      gsap.utils.toArray('.materials-vibrant-full, .sectors-band, .process-full').forEach((band) => {
        gsap.fromTo(
          band,
          { scale: 0.985, transformOrigin: 'center top' },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 35%', scrub: 0.8 },
          }
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = setTimeout(refresh, 500);

    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);
}
