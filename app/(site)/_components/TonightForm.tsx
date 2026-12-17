"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { skyForNight, type SkyResult } from "../actions/sky-for-night";
import { formatAlt } from "@/lib/sky";

const initial: SkyResult = { success: false, message: "", sky: [] };

function TonightForm() {
  const [result, formAction, pending] = useActionState(skyForNight, initial);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [hour, setHour] = useState("21");

  return (
    <div>
      <form action={formAction} className="flex flex-col gap-4 border border-line p-6 sm:flex-row sm:items-end">
        <label className="flex-1 label text-mute">
          Night
          <input
            type="date"
            name="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="mt-2 block w-full border border-line bg-transparent px-3 py-3 text-body text-ink outline-none focus:border-ink"
          />
        </label>
        <label className="w-full label text-mute sm:w-32">
          Hour
          <input
            type="number"
            name="hour"
            min={0}
            max={23}
            value={hour}
            onChange={(event) => setHour(event.target.value)}
            className="mt-2 block w-full border border-line bg-transparent px-3 py-3 text-body text-ink outline-none focus:border-ink"
          />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="label border border-ink bg-ink px-6 py-4 text-paper transition-colors hover:bg-transparent hover:text-ink disabled:opacity-50"
        >
          {pending ? "Computing…" : "Compute the sky"}
        </button>
      </form>

      {result.message && (
        <p className={`mt-6 text-body ${result.success ? "text-ink" : "text-ink/60"}`}>{result.message}</p>
      )}

      {result.sky.length > 0 && (
        <div className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {result.sky.map((star) => (
            <Link
              key={star.slug}
              href={`/stars/${star.slug}`}
              className="flex items-baseline justify-between border-b border-line py-3 transition-colors hover:text-ink/50"
            >
              <span className="flex items-baseline gap-3">
                <span className="arabic text-lg">{star.arabic}</span>
                <span className="text-body">{star.name}</span>
              </span>
              <span className="label text-mute">{formatAlt(star.alt)} · {Math.round(star.az)}°</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default TonightForm;
