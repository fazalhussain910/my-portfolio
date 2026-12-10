import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { projects } from "../data/site";

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const rows = [
  ["agentic-gpt", "gta-vi-fan-site", "neural-fetch", "al-khalil-bakery"],
  ["invoix-fbr", "agentic-aim", "agentic-gpt", "gta-vi-fan-site"],
];

/** Two rows of project tiles moving in opposite directions while scrolling. */
export default function SlidingRows() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const scrollTrigger = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo(".slide-row--1", { x: 0 }, { x: -200, ease: "none", scrollTrigger });
      gsap.fromTo(".slide-row--2", { x: -200 }, { x: 0, ease: "none", scrollTrigger });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="slide-rows" aria-hidden="true">
      {rows.map((row, r) => (
        <div key={r} className={`slide-row slide-row--${r + 1}`}>
          {row.map((id, i) => {
            const p = byId[id];
            return (
              <div key={`${id}-${i}`} className="slide-tile" style={{ background: p.color }}>
                {p.image ? (
                  <img src={p.image} width={p.width} height={p.height} alt="" loading="lazy" decoding="async" />
                ) : (
                  <div className="tile-text">
                    <span>{p.title}</span>
                    <small>{p.category}</small>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
