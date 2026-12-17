"use client";

import gsap from "gsap/all";
import { useGSAP } from "@gsap/react";
import { stars } from "../data/stars";
import { constellations } from "../data/constellations";

const bySlug = new Map(stars.map((star) => [star.slug, star]));

// Project a figure's stars onto a flat panel: right ascension across, declination up.
function buildFigure(figure: string[][]) {
  const slugs = Array.from(new Set(figure.flat()));
  const nodes = slugs.map((slug) => bySlug.get(slug)!).filter(Boolean);
  const reference = nodes[0].ra;
  const meanDec = nodes.reduce((sum, node) => sum + node.dec, 0) / nodes.length;

  const points = nodes.map((node) => {
    let ra = node.ra;
    while (ra - reference > 12) ra -= 24;
    while (reference - ra > 12) ra += 24;
    return { slug: node.slug, x: ra * 15 * Math.cos((meanDec * Math.PI) / 180), y: node.dec, mag: node.mag };
  });

  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const scale = Math.min(96 / Math.max(maxX - minX, 0.001), 96 / Math.max(maxY - minY, 0.001));

  const placed = new Map(
    points.map((point) => [
      point.slug,
      {
        x: 12 + (point.x - minX) * scale + (96 - (maxX - minX) * scale) / 2,
        y: 108 - (point.y - minY) * scale - (96 - (maxY - minY) * scale) / 2,
        mag: point.mag,
      },
    ])
  );

  const lines = figure
    .map(([from, to]) => ({ from: placed.get(from)!, to: placed.get(to)! }))
    .filter((line) => line.from && line.to);

  return { nodes: Array.from(placed.values()), lines };
}

function Figures() {
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".figure-panel").forEach((panel) => {
      gsap.from(panel.querySelectorAll(".figure-line"), {
        strokeDashoffset: 320,
        duration: 1.6,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: { trigger: panel, start: "top 88%" },
      });
      gsap.from(panel.querySelectorAll(".figure-node"), {
        scale: 0,
        transformOrigin: "center",
        duration: 0.5,
        stagger: 0.04,
        ease: "back.out(2)",
        scrollTrigger: { trigger: panel, start: "top 88%" },
      });
    });
  });

  return (
    <section className="border-b border-line bg-paper py-24 sm:py-32">
      <div className="flex flex-wrap items-baseline justify-between gap-4 px-4 sm:px-8">
        <p className="label text-mute">02 / Figures</p>
        <p className="label text-mute">Drag sideways · {constellations.length} drawn</p>
      </div>

      <div className="mt-8 flex snap-x snap-mandatory gap-px overflow-x-auto border-y border-line px-px pb-2">
        {constellations.map((constellation, index) => {
          const drawing = buildFigure(constellation.figure);
          return (
            <article
              key={constellation.slug}
              className="figure-panel w-[78vw] shrink-0 snap-start border-r border-line px-6 py-8 sm:w-[46vw] lg:w-[30vw]"
            >
              <div className="flex items-baseline justify-between">
                <p className="label text-mute">{String(index + 1).padStart(2, "0")}</p>
                <p className="arabic text-xl text-ink/70">{constellation.arabic}</p>
              </div>

              <svg viewBox="0 0 120 120" className="mt-4 h-40 w-full" role="img" aria-label={`${constellation.name} figure`}>
                {drawing.lines.map((line, lineIndex) => (
                  <line
                    key={lineIndex}
                    className="figure-line"
                    x1={line.from.x}
                    y1={line.from.y}
                    x2={line.to.x}
                    y2={line.to.y}
                    stroke="currentColor"
                    strokeWidth={0.7}
                    strokeDasharray={320}
                    opacity={0.45}
                  />
                ))}
                {drawing.nodes.map((node, nodeIndex) => (
                  <circle
                    key={nodeIndex}
                    className="figure-node"
                    cx={node.x}
                    cy={node.y}
                    r={node.mag < 1.7 ? 1.7 : 1.1}
                    fill="currentColor"
                  />
                ))}
              </svg>

              <h3 className="mt-6 text-xl tracking-tight">{constellation.name}</h3>
              <p className="label mt-1 text-mute">{constellation.meaning}</p>
              <p className="mt-4 text-body text-ink/70">{constellation.blurb}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Figures;
