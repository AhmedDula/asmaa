import Link from "next/link";
import { stars } from "../data/stars";
import { constellations } from "../data/constellations";

function Footer() {
  return (
    <footer className="bg-night text-chalk">
      <div className="px-4 sm:px-8 pt-16 pb-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="arabic text-5xl leading-none">أسماء النجوم</p>
            <p className="mt-4 max-w-xs text-body text-chalk/60">
              An atlas of {stars.length} bright stars and the Arabic names they still carry, charted from Cairo.
            </p>
          </div>
          <div className="label space-y-3 text-chalk/60">
            <p className="text-chalk">Sections</p>
            <Link href="/stars" className="block hover:text-acid">The chart</Link>
            <Link href="/tonight" className="block hover:text-acid">Tonight</Link>
            <Link href="/about" className="block hover:text-acid">Notes on the names</Link>
          </div>
          <div className="label space-y-3 text-chalk/60">
            <p className="text-chalk">Sources</p>
            <p>Positions: HYG Database v4.1, astronexus</p>
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              className="block hover:text-acid"
            >
              Data license: CC BY-SA 4.0
            </a>
            <p>Alt/az: mean sidereal time, no refraction</p>
            <p>{constellations.length} figures drawn</p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line-dark pt-6 label text-chalk/40 sm:flex-row sm:items-center sm:justify-between">
          <p>Built by Ahmed Adel, 2026</p>
          <p>Every position computed, not drawn by hand</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
