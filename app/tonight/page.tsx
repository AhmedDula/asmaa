import type { Metadata } from "next";
import SkyNow from "../(site)/_components/SkyNow";
import TonightForm from "../(site)/_components/TonightForm";
import { CAIRO } from "@/lib/sky";

export const metadata: Metadata = {
  title: "Tonight",
  description: "Which of the charted stars are above Cairo right now, and how to compute the sky for any night.",
  alternates: { canonical: "/tonight" },
};

export default function TonightPage() {
  return (
    <>
      <header className="bg-night px-4 pt-32 pb-16 text-chalk sm:px-8">
        <p className="label text-chalk/50">Tonight</p>
        <h1 className="mt-6 max-w-2xl text-heading">
          A star name is useless until you know where to point.
        </h1>
        <p className="mt-6 max-w-xl text-body text-chalk/60">
          {CAIRO.label} sits at {CAIRO.lat}° north, {CAIRO.lon}° east. Everything below is computed from that
          one line of arithmetic and the catalogue positions.
        </p>
      </header>

      <section className="bg-night px-4 pb-24 text-chalk sm:px-8">
        <SkyNow />
      </section>

      <section className="border-t border-line bg-paper px-4 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-mute">Another night</p>
            <h2 className="mt-6 text-heading">Pick a date.</h2>
            <p className="mt-6 text-body text-ink/70">
              The same computation, run on the server, for any night you choose. Twenty-one hundred hours is the
              default because it is late enough to be dark and early enough to still be awake.
            </p>
            <p className="mt-4 text-body text-ink/50">
              Local sidereal time, hour angle, then altitude and azimuth. No refraction, no atmosphere, no
              ephemeris for the planets.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <TonightForm />
          </div>
        </div>
      </section>
    </>
  );
}
