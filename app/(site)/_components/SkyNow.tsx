"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { stars } from "../data/stars";
import { CAIRO, altAz, formatAlt } from "@/lib/sky";

type Row = { slug: string; name: string; arabic: string; alt: number; az: number; mag: number };

function SkyNow() {
  const [rows, setRows] = useState<Row[]>([]);
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    const read = () => {
      const now = new Date();
      const all = stars
        .map((star) => {
          const position = altAz(star.ra, star.dec, CAIRO.lat, CAIRO.lon, now);
          return { slug: star.slug, name: star.name, arabic: star.arabic, alt: position.alt, az: position.az, mag: star.mag };
        })
        .sort((a, b) => b.alt - a.alt);
      setRows(all);
      setClock(now.toLocaleTimeString("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit" }));
    };
    read();
    const timer = setInterval(read, 60000);
    return () => clearInterval(timer);
  }, []);

  const visible = rows.filter((row) => row.alt > 0);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex items-baseline justify-between label text-chalk/50">
          <p>Cairo · {clock ?? "--:--"} local</p>
          <p>{visible.length} above the horizon</p>
        </div>

        <svg viewBox="0 0 300 160" className="mt-4 w-full text-chalk" role="img" aria-label="All charted stars above the Cairo horizon now">
          <line x1="0" y1="140" x2="300" y2="140" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
          {[30, 60, 90].map((altitude) => (
            <g key={altitude}>
              <line x1="0" y1={140 - (altitude / 90) * 120} x2="300" y2={140 - (altitude / 90) * 120} stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.2" />
              <text x="298" y={136 - (altitude / 90) * 120} fontSize="6" textAnchor="end" fill="currentColor" opacity="0.4">{altitude}°</text>
            </g>
          ))}
          {rows.map((row) =>
            row.alt > 0 ? (
              <circle
                key={row.slug}
                cx={(row.az / 360) * 300}
                cy={140 - (row.alt / 90) * 120}
                r={row.mag < 1.7 ? 2 : row.mag < 2.8 ? 1.4 : 0.9}
                fill={row.mag < 1.7 ? "var(--acid)" : "currentColor"}
                opacity={row.mag < 1.7 ? 1 : 0.6}
              />
            ) : null
          )}
          {["N", "E", "S", "W"].map((cardinal, index) => (
            <text key={cardinal} x={index * 100 + 2} y="154" fontSize="7" fill="currentColor" opacity="0.6">
              {cardinal}
            </text>
          ))}
          <text x="298" y="154" fontSize="7" textAnchor="end" fill="currentColor" opacity="0.6">N</text>
        </svg>

        <p className="mt-4 max-w-md text-body text-chalk/50">
          Each dot is a star in the atlas, placed by altitude and azimuth. The bright acid ones are first and
          second magnitude. The chart redraws every minute.
        </p>
      </div>

      <div className="lg:col-span-5">
        <p className="label text-chalk/50">Brightest up now</p>
        <div className="mt-3">
          {rows
            .filter((row) => row.alt > 5)
            .sort((a, b) => a.mag - b.mag)
            .slice(0, 8)
            .map((row) => (
              <Link
                key={row.slug}
                href={`/stars/${row.slug}`}
                className="flex items-baseline justify-between border-b border-line-dark py-3 transition-colors hover:text-acid"
              >
                <span className="flex items-baseline gap-3">
                  <span className="arabic text-lg">{row.arabic}</span>
                  <span className="text-body">{row.name}</span>
                </span>
                <span className="label text-chalk/40">{formatAlt(row.alt)}</span>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

export default SkyNow;
