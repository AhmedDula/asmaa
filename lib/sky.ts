// The small amount of astronomy the site needs: where a star is, given a time and a place.
// Everything here is plain maths on the catalogue in app/(site)/data/stars.js.

export const CAIRO = { label: "Cairo", lat: 30.0444, lon: 31.2357 };

const RAD = Math.PI / 180;

export function julianDate(date: Date) {
  return date.getTime() / 86400000 + 2440587.5;
}

// Greenwich mean sidereal time, in hours.
export function siderealTime(date: Date, lon: number) {
  const d = julianDate(date) - 2451545;
  const gmst = 18.697374558 + 24.06570982441908 * d;
  return (((gmst + lon / 15) % 24) + 24) % 24;
}

export type Position = { alt: number; az: number };

export function altAz(ra: number, dec: number, lat: number, lon: number, date: Date): Position {
  const hourAngle = (siderealTime(date, lon) - ra) * 15 * RAD;
  const d = dec * RAD;
  const p = lat * RAD;

  const alt = Math.asin(Math.sin(d) * Math.sin(p) + Math.cos(d) * Math.cos(p) * Math.cos(hourAngle));
  const az = Math.atan2(-Math.sin(hourAngle), Math.tan(d) * Math.cos(p) - Math.sin(p) * Math.cos(hourAngle));

  return { alt: alt / RAD, az: (az / RAD + 360) % 360 };
}

export function formatRa(ra: number) {
  const h = Math.floor(ra);
  const m = Math.round((ra - h) * 60);
  return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
}

export function formatDec(dec: number) {
  const sign = dec < 0 ? "−" : "+";
  const abs = Math.abs(dec);
  const d = Math.floor(abs);
  const m = Math.round((abs - d) * 60);
  return `${sign}${String(d).padStart(2, "0")}° ${String(m).padStart(2, "0")}′`;
}

export function formatAlt(alt: number) {
  return `${alt >= 0 ? "" : "−"}${Math.abs(Math.round(alt))}°`;
}

// A star is up when it is above the horizon and the sky is dark enough to show it.
export function isUp(position: Position) {
  return position.alt > 5;
}
