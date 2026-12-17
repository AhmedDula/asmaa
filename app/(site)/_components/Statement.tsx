import Link from "next/link";
import { stars } from "../data/stars";
import { constellations } from "../data/constellations";

const arabicNames = stars.filter((star) => star.origin === "arabic").length;

function Statement() {
  return (
    <section className="relative border-b border-line bg-paper">
      <div className="grid-paper absolute inset-0 opacity-40" aria-hidden />
      <div className="relative px-4 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="label text-mute lg:col-span-2">01 / The premise</p>
          <div className="lg:col-span-7">
            <h2 className="text-heading max-w-2xl">
              Vega, Altair, Deneb, Fomalhaut. The names sound like a European sky. They are Arabic.
            </h2>
            <div className="mt-8 grid gap-6 text-body text-ink/75 sm:grid-cols-2">
              <p>
                Between the eighth and eleventh centuries, astronomers working in Baghdad, Cairo and Cordoba
                catalogued the sky star by star and gave almost every bright point a name. Those names were
                copied into Latin tables, worn down by scribes, and printed in European atlases five hundred
                years later. The sky we point at tonight is still labelled in their language.
              </p>
              <p>
                This atlas takes {stars.length} of those stars, keeps the Arabic beside the Latin, and shows
                what each name actually describes: a shoulder, a tail, a sting, the mouth of a fish. Then it
                computes where the star is from Cairo, so the name has a place to sit.
              </p>
            </div>
          </div>
          <dl className="label space-y-6 text-mute lg:col-span-3 lg:pl-8 lg:border-l lg:border-line">
            <div>
              <dt>Stars charted</dt>
              <dd className="mt-1 text-heading text-ink">{stars.length}</dd>
            </div>
            <div>
              <dt>Carrying an Arabic name</dt>
              <dd className="mt-1 text-heading text-ink">{arabicNames}</dd>
            </div>
            <div>
              <dt>Figures drawn</dt>
              <dd className="mt-1 text-heading text-ink">{constellations.length}</dd>
            </div>
            <Link href="/about" className="block pt-2 text-ink underline decoration-line underline-offset-4 hover:decoration-acid">
              How the names travelled
            </Link>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default Statement;
