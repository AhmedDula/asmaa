import Link from "next/link";
import { stars } from "../data/stars";
import { formatDec, formatRa } from "@/lib/sky";

const picks = ["antares", "sirius", "vega"];

function Featured() {
  const chosen = picks.map((slug) => stars.find((star) => star.slug === slug)!).filter(Boolean);

  return (
    <section className="bg-night px-4 py-24 text-chalk sm:px-8 sm:py-32">
      <div className="flex items-baseline justify-between border-b border-line-dark pb-4">
        <p className="label text-chalk/50">03 / Three names</p>
        <Link href="/stars" className="label text-chalk/50 transition-colors hover:text-acid">
          All {stars.length} →
        </Link>
      </div>

      <div className="mt-4">
        {chosen.map((star) => (
          <Link
            key={star.slug}
            href={`/stars/${star.slug}`}
            className="group grid gap-4 border-b border-line-dark py-10 sm:grid-cols-12 sm:items-baseline sm:gap-6"
          >
            <p className="arabic text-3xl text-acid sm:col-span-3 sm:text-4xl">{star.arabic}</p>
            <div className="sm:col-span-5">
              <h3 className="text-heading transition-colors group-hover:text-acid">{star.name}</h3>
              <p className="mt-2 text-body text-chalk/60">
                {star.meaning} — {star.translit}
              </p>
            </div>
            <p className="label text-chalk/40 sm:col-span-2">
              {star.con} · mag {star.mag}
            </p>
            <p className="label text-chalk/40 sm:col-span-2 sm:text-right">
              {formatRa(star.ra)} / {formatDec(star.dec)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Featured;
