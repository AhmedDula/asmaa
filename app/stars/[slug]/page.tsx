import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stars } from "../../(site)/data/stars";
import { constellations } from "../../(site)/data/constellations";
import StarSky from "../../(site)/_components/StarSky";
import { formatDec, formatRa } from "@/lib/sky";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stars.map((star) => ({ slug: star.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const star = stars.find((entry) => entry.slug === slug);
  if (!star) return { title: "Star not found" };

  return {
    title: `${star.name} — ${star.arabic}`,
    description: `${star.name}, ${star.translit}: ${star.meaning}. Magnitude ${star.mag} in ${star.con}. Where it sits over Cairo tonight.`,
    alternates: { canonical: `/stars/${star.slug}` },
    openGraph: {
      title: `${star.name} — ${star.arabic}`,
      description: `${star.meaning}. Magnitude ${star.mag}, ${star.con}.`,
      url: `/stars/${star.slug}`,
    },
  };
}

export default async function StarPage({ params }: Params) {
  const { slug } = await params;
  const star = stars.find((entry) => entry.slug === slug);
  if (!star) notFound();

  const index = stars.findIndex((entry) => entry.slug === star.slug);
  const previous = stars[index - 1];
  const next = stars[index + 1];
  const figure = constellations.find((entry) => entry.figure.flat().includes(star.slug));
  const siblings = stars.filter((entry) => entry.con === star.con && entry.slug !== star.slug).slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Asma", item: "/" },
      { "@type": "ListItem", position: 2, name: "The chart", item: "/stars" },
      { "@type": "ListItem", position: 3, name: star.name, item: `/stars/${star.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bg-night px-4 pt-32 pb-16 text-chalk sm:px-8">
        <div className="flex items-baseline justify-between gap-6 border-b border-line-dark pb-4 label text-chalk/50">
          <Link href="/stars" className="transition-colors hover:text-acid">← The chart</Link>
          <p>{star.con} · {star.bayer}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="arabic text-6xl leading-none text-acid sm:text-7xl">{star.arabic}</p>
            <h1 className="mt-6 text-heading">{star.name}</h1>
            <p className="mt-3 text-lead text-chalk/70">{star.translit}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lead text-chalk/80">{star.meaning}</p>
            <p className="mt-4 text-body text-chalk/60">{star.note}</p>
          </div>
        </div>
      </header>

      <section className="bg-paper px-4 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <dl className="label lg:col-span-5">
            {[
              ["Magnitude", star.mag.toFixed(2)],
              ["Right ascension", formatRa(star.ra)],
              ["Declination", formatDec(star.dec)],
              ["Distance", `${Math.round(star.dist * 3.262)} light years`],
              ["Spectral type", star.spect],
              ["Figure", figure ? `${figure.name} — ${figure.meaning}` : star.con],
              ["Name origin", star.origin === "arabic" ? "Arabic" : "Not Arabic"],
            ].map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between border-b border-line py-3">
                <dt className="text-mute">{term}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-mute">Cairo, right now</p>
            <div className="mt-6 text-ink">
              <StarSky slug={star.slug} />
            </div>
            {figure && <p className="mt-8 text-body text-ink/70">{figure.blurb}</p>}
          </div>
        </div>

        {siblings.length > 0 && (
          <div className="mt-20">
            <p className="label text-mute">Others in {star.con}</p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {siblings.map((sibling) => (
                <Link
                  key={sibling.slug}
                  href={`/stars/${sibling.slug}`}
                  className="flex items-baseline gap-3 border-b border-line py-2 text-body transition-colors hover:text-ink/50"
                >
                  <span className="arabic">{sibling.arabic}</span>
                  <span>{sibling.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 flex items-baseline justify-between border-t border-line pt-6 label">
          {previous ? (
            <Link href={`/stars/${previous.slug}`} className="text-mute transition-colors hover:text-ink">
              ← {previous.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/stars/${next.slug}`} className="text-mute transition-colors hover:text-ink">
              {next.name} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>
    </>
  );
}
