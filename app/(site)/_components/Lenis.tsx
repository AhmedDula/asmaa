"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap/all";

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis();
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default SmoothScroll;
