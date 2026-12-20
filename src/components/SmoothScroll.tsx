'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, setLenis, getLenis, prefersReducedMotion } from '@/lib/motion';

// Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // New page: jump to the top (or to the #section in the link) and recalculate every scroll animation
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target = hash ? document.getElementById(hash) : null;
    if (target) getLenis()?.scrollTo(target, { immediate: true });
    else getLenis()?.scrollTo(0, { immediate: true });
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (target) getLenis()?.scrollTo(target, { immediate: true }); // layout shifts after images load, so aim again
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
