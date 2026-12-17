import type { Metadata } from "next";
import Link from "next/link";
import { stars } from "../(site)/data/stars";

export const metadata: Metadata = {
  title: "Notes on the names",
  description:
    "How Arabic star names reached European atlases, what got lost on the way, and how this atlas computes a position.",
  alternates: { canonical: "/about" },
};

const notArabic = stars.filter((star) => star.origin !== "arabic");

export default function AboutPage() {
  return (
    <>
      <header className="bg-night px-4 pt-32 pb-16 text-chalk sm:px-8">
        <p className="label text-chalk/50">Notes</p>
        <h1 className="mt-6 max-w-3xl text-heading">
          The names crossed three languages and a thousand years. Most of them survived.
        </h1>
      </header>

      <article className="bg-paper px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-16">
          <section>
            <p className="label text-mute">01 / The chain</p>
            <div className="mt-6 space-y-5 text-body text-ink/80">
              <p>
                In the ninth century, al-Sufi wrote the Book of Fixed Stars: a catalogue with a drawing for each
                constellation, seen from outside the sphere, as if the sky were a bowl you were looking into. It
                is the oldest surviving illustrated star atlas, and it is where many of these names were written
                down in the form they still have.
              </p>
              <p>
                Latin translators working in Toledo in the twelfth century took the Arabic tables and kept the
                names, because the names were attached to the stars and nobody had better ones. European
                printers set them in type four hundred years later, and by then the language had been worn
                smooth: <em>al-nasr al-wāqiʿ</em> became Vega, <em>al-dabarān</em> became Aldebaran.
              </p>
              <p>
                The words are ordinary Arabic. Not poetry, not myth: body parts, animals, and the things a
                desert traveller needed to describe. A shoulder, a tail, a sting, a nose, a bier carried by four
                mourners.
              </p>
            </div>
          </section>

          <section>
            <p className="label text-mute">02 / What broke in translation</p>
            <div className="mt-6 space-y-5 text-body text-ink/80">
              <p>
                Betelgeuse is the clearest case. The Arabic is <span className="arabic">يد الجوزاء</span>, the
                hand of the giant. When the name was written in Latin letters, the letter yāʾ was read as a
                bāʾ, and a hand became an armpit. The star has been a shoulder ever since.
              </p>
              <p>
                Alnitak, Alnilam and Mintaka all mean some version of a belt or a string, which is why three
                stars in a row carry three near-identical names. Some names were also invented later, by
                European astronomers filling gaps, and a few bright stars never had an Arabic name at all.
              </p>
              <p>
                Of the {stars.length} stars charted here, {notArabic.length} are not Arabic:{" "}
                {notArabic.map((star) => star.name).join(", ")}. They are marked in the chart, because the honest
                version of this story includes the exceptions.
              </p>
            </div>
          </section>

          <section>
            <p className="label text-mute">03 / The method</p>
            <div className="mt-6 space-y-5 text-body text-ink/80">
              <p>
                Positions come from the HYG catalogue, epoch J2000. To place a star over Cairo the site
                computes Greenwich mean sidereal time, adds the longitude to get local sidereal time, subtracts
                the star&apos;s right ascension to get the hour angle, and converts that with the declination and
                the latitude into an altitude and an azimuth. The same arithmetic runs in the browser on the
                home page and on the server when you ask for another night.
              </p>
              <p>
                No refraction, no precession from J2000 to today, no planets and no Moon. Within a degree or so
                of the real sky, which is enough to know whether a star is up, and not enough to point a
                telescope.
              </p>
            </div>
          </section>

          <section className="border-t border-line pt-10">
            <p className="label text-mute">Sources</p>
            <ul className="mt-4 space-y-2 text-body text-ink/70">
              <li>
                HYG Database v4.1, astronexus — positions, magnitudes, distances and spectral types.
                Licensed CC BY-SA 4.0; a 78-star subset was reformatted for this site. The derived data
                stays under the same license.
              </li>
              <li>Al-Sufi, Kitāb Ṣuwar al-Kawākib, tenth century.</li>
              <li>Paul Kunitzsch, Arabische Sternnamen in Europa, for the etymologies.</li>
            </ul>
            <p className="mt-6 max-w-xl text-body text-ink/50">
              Data license:{" "}
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                className="underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                CC BY-SA 4.0
              </a>
              , from the{" "}
              <a
                href="https://codeberg.org/astronexus/hyg"
                className="underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                HYG Database
              </a>{" "}
              by astronexus. Changes: 78 named stars selected, columns kept and rounded, reformatted as a
              JS module; the Arabic names and notes are written for this project. License texts ship with
              the source.
            </p>
            <Link href="/stars" className="mt-10 inline-block label border border-ink px-5 py-3 transition-colors hover:bg-ink hover:text-paper">
              Back to the chart
            </Link>
          </section>
        </div>
      </article>
    </>
  );
}
