import type { Metadata } from "next";
import StarTable from "../(site)/_components/StarTable";
import { stars } from "../(site)/data/stars";
import { constellations } from "../(site)/data/constellations";

export const metadata: Metadata = {
  title: "The chart",
  description: "Every star in the atlas, searchable by name, meaning or figure, with position and magnitude.",
  alternates: { canonical: "/stars" },
};

export default function StarsPage() {
  return (
    <>
      <header className="bg-night px-4 pt-32 pb-16 text-chalk sm:px-8">
        <p className="label text-chalk/50">The chart</p>
        <h1 className="mt-6 text-heading max-w-2xl">
          {stars.length} stars, {constellations.length} figures, one language.
        </h1>
        <p className="mt-6 max-w-xl text-body text-chalk/60">
          Sorted by brightness by default. Search by the Arabic name, the Latin one, the meaning, or the figure
          it belongs to. Positions are J2000 and come with the catalogue.
        </p>
      </header>

      <div className="bg-paper px-4 py-16 sm:px-8">
        <StarTable />
      </div>
    </>
  );
}
