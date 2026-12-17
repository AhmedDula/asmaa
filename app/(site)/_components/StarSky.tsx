"use client";

import { useEffect, useState } from "react";
import { stars } from "../data/stars";
import { CAIRO, altAz, formatAlt } from "@/lib/sky";

type Dot = { x: number; y: number; bright: boolean };

function StarSky({ slug }: { slug: string }) {
  const [dots, setDots] = useState<Dot[]>([]);
  const [here, setHere] = useState<{ alt: number; az: number } | null>(null);

  useEffect(() => {
    const now = new Date();
    const all = stars.map((star) => {
      const position = altAz(star.ra, star.dec, CAIRO.lat, CAIRO.lon, now);
      return { slug: star.slug, ...position, mag: star.mag };
    });

    setDots(
      all
        .filter((star) => star.alt > 0)
        .map((star) => ({
          x: (star.az / 360) * 300,
          y: 140 - (star.alt / 90) * 120,
          bright: star.mag < 2,
        }))
    );

    const target = all.find((star) => star.slug === slug);
    if (target) setHere({ alt: target.alt, az: target.az });
  }, [slug]);

  return (
    <figure>
      <svg viewBox="0 0 300 160" className="w-full" role="img" aria-label="Horizon chart for Cairo right now">
        <line x1="0" y1="140" x2="300" y2="140" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
        {[30, 60, 90].map((altitude) => (
          <line
            key={altitude}
            x1="0"
            y1={140 - (altitude / 90) * 120}
            x2="300"
            y2={140 - (altitude / 90) * 120}
            stroke="currentColor"
            strokeWidth="0.4"
            strokeDasharray="2 4"
            opacity="0.25"
          />
        ))}
        {[0, 90, 180, 270].map((azimuth) => (
          <line
            key={azimuth}
            x1={(azimuth / 360) * 300}
            y1="14"
            x2={(azimuth / 360) * 300}
            y2="140"
            stroke="currentColor"
            strokeWidth="0.4"
            opacity="0.15"
          />
        ))}

        {dots.map((dot, index) => (
          <circle key={index} cx={dot.x} cy={dot.y} r={dot.bright ? 1.3 : 0.8} fill="currentColor" opacity={dot.bright ? 0.55 : 0.3} />
        ))}

        {here && here.alt > 0 && (
          <>
            <circle cx={(here.az / 360) * 300} cy={140 - (here.alt / 90) * 120} r="3.4" fill="var(--acid)" />
            <circle cx={(here.az / 360) * 300} cy={140 - (here.alt / 90) * 120} r="8" fill="none" stroke="var(--acid)" strokeWidth="0.6" />
          </>
        )}

        <text x="2" y="154" fontSize="7" fill="currentColor" opacity="0.6">N</text>
        <text x="74" y="154" fontSize="7" fill="currentColor" opacity="0.6">E</text>
        <text x="146" y="154" fontSize="7" fill="currentColor" opacity="0.6">S</text>
        <text x="218" y="154" fontSize="7" fill="currentColor" opacity="0.6">W</text>
        <text x="298" y="154" fontSize="7" fill="currentColor" opacity="0.6" textAnchor="end">N</text>
      </svg>
      <figcaption className="label mt-3 text-mute">
        {here ? (
          here.alt > 0 ? (
            <>Above the horizon now — {formatAlt(here.alt)} high, {Math.round(here.az)}° from north</>
          ) : (
            <>Below the horizon now — {formatAlt(here.alt)}. It returns to this chart later in the year.</>
          )
        ) : (
          <>Reading the sky…</>
        )}
      </figcaption>
    </figure>
  );
}

export default StarSky;
