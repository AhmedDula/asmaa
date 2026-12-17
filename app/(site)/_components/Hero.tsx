"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import gsap from "gsap/all";
import { useGSAP } from "@gsap/react";
import SkyScene from "./SkyScene";
import { stars } from "../data/stars";
import { constellations } from "../data/constellations";
import { CAIRO, siderealTime } from "@/lib/sky";

let heroIntroPlayed = false;

function Hero() {
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const lst = siderealTime(now, CAIRO.lon);
      const hours = Math.floor(lst);
      const minutes = Math.floor((lst - hours) * 60);
      setClock(`${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m`);
    };
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);

  useGSAP(() => {
    if (heroIntroPlayed) {
      gsap.set(["#hero-arabic", "#hero-copy", "#hero-meta", "#hero-rule"], { autoAlpha: 1, y: 0 });
      return;
    }
    heroIntroPlayed = true;

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline
      .from("#hero-rule", { scaleX: 0, transformOrigin: "left center", duration: 1.1 })
      .from("#hero-arabic", { yPercent: 115, duration: 1.3 }, "<0.15")
      .from("#hero-copy", { y: 26, autoAlpha: 0, duration: 0.9 }, "<55%")
      .from("#hero-meta", { y: 14, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, "<40%");

    gsap.to("#hero-copy", {
      yPercent: -18,
      ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
    });
  });

  return (
    <section id="hero" className="relative min-h-[100svh] w-full overflow-hidden bg-night text-chalk">
      <SkyScene />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between px-4 pt-24 pb-6 sm:px-8">
        <div id="hero-meta" className="flex flex-wrap items-start justify-between gap-4 label text-chalk/50">
          <p>
            30°02′ N / 31°14′ E — Cairo
            <span className="mx-3 text-acid">·</span>
            LST {clock ?? "--h --m"}
          </p>
          <p className="text-right">
            {stars.length} stars charted
            <span className="mx-3 text-acid">·</span>
            {constellations.length} figures
          </p>
        </div>

        <div id="hero-copy" className="pb-10">
          <div id="hero-rule" className="mb-6 h-px w-full bg-chalk/20" />
          <p className="label mb-4 text-acid">The Arabic names of the stars</p>
          <h1 id="hero-arabic" className="arabic text-hero font-medium" style={{ lineHeight: 1.3, letterSpacing: 0 }}>
            أسماء
          </h1>
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-body text-chalk/70">
              Most of the bright stars still answer to Arabic names. This is a chart of them: what each name
              means, where the star sits, and when it clears the horizon over Cairo tonight.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/stars"
                className="label border border-chalk/30 px-5 py-3 transition-colors hover:border-acid hover:text-acid"
              >
                Open the chart
              </Link>
              <Link href="/tonight" className="label text-chalk/60 transition-colors hover:text-acid">
                Tonight →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
