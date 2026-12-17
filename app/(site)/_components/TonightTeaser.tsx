"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { stars } from "../data/stars";
import { CAIRO, altAz, formatAlt } from "@/lib/sky";

type Up = { slug: string; name: string; arabic: string; alt: number; az: number };

function TonightTeaser() {
  const [up, setUp] = useState<Up[]>([]);
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    const read = () => {
      const now = new Date();
      const visible = stars
        .map((star) => {
          const position = altAz(star.ra, star.dec, CAIRO.lat, CAIRO.lon, now);
          return { slug: star.slug, name: star.name, arabic: star.arabic, alt: position.alt, az: position.az };
        })
        .filter((star) => star.alt > 5)
        .sort((a, b) => b.alt - a.alt);
      setUp(visible);
      setClock(
        now.toLocaleTimeString("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit" })
      );
    };
    read();
    const timer = setInterval(read, 60000);
    return () => clearInterval(timer);
  }, []);

  const highest = up.slice(0, 5);

  return (
    <section className="border-b border-line bg-paper">
      <div className="grid gap-10 px-4 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label text-mute">04 / Above Cairo now</p>
          <p className="mt-6 text-heading">
            {up.length ? `${up.length} of ${stars.length}` : "—"}
            <span className="block text-body font-normal tracking-normal text-ink/60">
              charted stars are above the horizon at {clock ?? "--:--"} local time.
            </span>
          </p>
          <Link
            href="/tonight"
            className="mt-8 inline-block label border border-ink/25 px-5 py-3 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            Read the whole sky
          </Link>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="flex justify-between border-b border-line pb-2 label text-mute">
            <span>Highest</span>
            <span>Altitude / azimuth</span>
          </div>
          {highest.length === 0 ? (
            <p className="py-6 text-body text-ink/50">Reading the sky…</p>
          ) : (
            highest.map((star) => (
              <Link
                key={star.slug}
                href={`/stars/${star.slug}`}
                className="flex items-baseline justify-between gap-4 border-b border-line py-4 transition-colors hover:text-ink/60"
              >
                <span className="flex items-baseline gap-4">
                  <span className="arabic text-xl">{star.arabic}</span>
                  <span className="text-body">{star.name}</span>
                </span>
                <span className="label text-mute">
                  {formatAlt(star.alt)} / {Math.round(star.az)}°
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default TonightTeaser;
