"use server";

import { stars } from "../data/stars";
import { CAIRO, altAz } from "@/lib/sky";

export type SkyRow = { slug: string; name: string; arabic: string; alt: number; az: number; mag: number };

export type SkyResult = {
  success: boolean;
  message: string;
  sky: SkyRow[];
};

export async function skyForNight(previous: SkyResult, formData: FormData): Promise<SkyResult> {
  const date = String(formData.get("date") ?? "").trim();
  const hour = Number(formData.get("hour") ?? 21);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { success: false, message: "Pick a date first.", sky: previous.sky };
  }
  if (!Number.isFinite(hour) || hour < 0 || hour > 23) {
    return { success: false, message: "Pick an hour between 0 and 23.", sky: previous.sky };
  }

  // Cairo keeps UTC+2 in winter; the sky moves four minutes a night, so this is close enough to read.
  const when = new Date(`${date}T${String(hour).padStart(2, "0")}:00:00+02:00`);
  if (Number.isNaN(when.getTime())) {
    return { success: false, message: "That date could not be read.", sky: previous.sky };
  }

  const sky = stars
    .map((star) => {
      const position = altAz(star.ra, star.dec, CAIRO.lat, CAIRO.lon, when);
      return { slug: star.slug, name: star.name, arabic: star.arabic, alt: position.alt, az: position.az, mag: star.mag };
    })
    .filter((star) => star.alt > 5)
    .sort((a, b) => b.alt - a.alt);

  const readable = when.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return {
    success: true,
    message: `${sky.length} of ${stars.length} charted stars are above Cairo at ${String(hour).padStart(2, "0")}:00 on ${readable}.`,
    sky,
  };
}
