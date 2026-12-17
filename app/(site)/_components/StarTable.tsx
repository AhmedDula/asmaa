"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { stars } from "../data/stars";
import { formatDec, formatRa } from "@/lib/sky";

const constellations = Array.from(new Set(stars.map((star) => star.con))).sort();
const sorts = [
  { key: "mag", label: "Brightness" },
  { key: "name", label: "Name" },
  { key: "con", label: "Figure" },
] as const;

function StarTable() {
  const [query, setQuery] = useState("");
  const [figure, setFigure] = useState("all");
  const [sort, setSort] = useState<(typeof sorts)[number]["key"]>("mag");

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return stars
      .filter((star) => (figure === "all" ? true : star.con === figure))
      .filter((star) =>
        needle
          ? [star.name, star.translit, star.meaning, star.arabic, star.con]
              .join(" ")
              .toLowerCase()
              .includes(needle)
          : true
      )
      .sort((a, b) => {
        if (sort === "mag") return a.mag - b.mag;
        if (sort === "con") return a.con.localeCompare(b.con) || a.mag - b.mag;
        return a.name.localeCompare(b.name);
      });
  }, [query, figure, sort]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a name, a meaning, a figure"
          className="w-full max-w-sm border border-line bg-transparent px-4 py-3 text-body outline-none placeholder:text-mute focus:border-ink"
        />

        <div className="flex flex-wrap items-center gap-2">
          {sorts.map((option) => (
            <button
              key={option.key}
              onClick={() => setSort(option.key)}
              className={`label border px-3 py-2 transition-colors ${
                sort === option.key ? "border-ink bg-ink text-paper" : "border-line text-mute hover:border-ink"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2 py-4 label text-mute">
        <button
          onClick={() => setFigure("all")}
          className={figure === "all" ? "text-ink underline decoration-acid decoration-2 underline-offset-4" : "hover:text-ink"}
        >
          All figures
        </button>
        {constellations.map((con) => (
          <button
            key={con}
            onClick={() => setFigure(con)}
            className={figure === con ? "text-ink underline decoration-acid decoration-2 underline-offset-4" : "hover:text-ink"}
          >
            {con}
          </button>
        ))}
      </div>

      <div className="flex items-baseline justify-between border-b border-line pb-2 label text-mute">
        <span>{rows.length} stars</span>
        <span className="hidden sm:block">Right ascension / declination (J2000)</span>
      </div>

      <ul>
        {rows.map((star, index) => (
          <li key={star.slug}>
            <Link
              href={`/stars/${star.slug}`}
              className="group grid grid-cols-12 items-baseline gap-2 border-b border-line py-4 sm:gap-4 transition-colors hover:bg-ink hover:text-paper"
            >
              <span className="label col-span-1 text-mute group-hover:text-paper/50">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="arabic col-span-3 text-xl sm:text-2xl">{star.arabic}</span>
              <span className="col-span-8 sm:col-span-3">
                <span className="text-body">{star.name}</span>
                <span className="block label text-mute group-hover:text-paper/50">{star.meaning}</span>
              </span>
              <span className="col-span-6 hidden label text-mute group-hover:text-paper/60 sm:col-span-2 sm:block">
                {star.con} · {star.bayer}
              </span>
              <span className="col-span-3 hidden label text-mute group-hover:text-paper/60 sm:col-span-1 sm:block">
                {star.mag.toFixed(2)}
              </span>
              <span className="col-span-12 mt-1 label text-mute group-hover:text-paper/60 sm:col-span-2 sm:mt-0 sm:text-right">
                {formatRa(star.ra)} / {formatDec(star.dec)}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {rows.length === 0 && <p className="py-16 text-center text-body text-mute">No star answers to that.</p>}
    </div>
  );
}

export default StarTable;
