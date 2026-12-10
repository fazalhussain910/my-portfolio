import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/motion";
import { projects, projectTypes, socials } from "../data/site";
import PageHead from "../site/PageHead";
import ProjectList, { ProjectVisual } from "../site/ProjectList";
import { Link } from "../lib/router";
import RoundButton from "../site/RoundButton";
import Footer from "../site/Footer";

const github = socials.find((s) => s.name === "GitHub").url;

function ProjectGrid({ items }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Cards rise in pairs with a slight stagger.
      gsap.set(".card", { y: 80, opacity: 0 });
      ScrollTrigger.batch(root.current.querySelectorAll(".card"), {
        start: "top 92%",
        once: true,
        onEnter: (cards) => gsap.to(cards, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12 }),
      });
    },
    { scope: root }
  );

  return (
    <ul ref={root} className="grid">
      {items.map((p) => (
        <li key={p.id} className="card">
          <Link to={`/work/${p.id}`} className="card__link">
            <div className="card__media" style={{ background: p.color }}>
              <ProjectVisual project={p} />
            </div>
            <h2 className="card__title">{p.title}</h2>
            <div className="card__meta">
              <p>{p.text}</p>
              <p className="card__cat">{p.category}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function WorkPage({ ready }) {
  const [type, setType] = useState("all");
  const [view, setView] = useState("list");
  const items = type === "all" ? projects : projects.filter((p) => p.type === type);

  // Page height changes with the filter/layout: re-measure scroll animations below.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [type, view]);

  return (
    <>
      <main id="main" tabIndex={-1} className="page">
        <PageHead ready={ready} eyebrow="Work" lines={["Projects that", "do real work"]} />

        <section className="work-page section" aria-label="Projects">
          <div className="work-page__controls">
            <div className="chips" role="group" aria-label="Filter projects">
              {projectTypes.map((t) => {
                const count = t.id === "all" ? projects.length : projects.filter((p) => p.type === t.id).length;
                if (count === 0) return null;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`chip ${type === t.id ? "is-active" : ""}`}
                    aria-pressed={type === t.id}
                    onClick={() => setType(t.id)}
                  >
                    {t.label} <sup>{count}</sup>
                  </button>
                );
              })}
            </div>
            <div className="chips" role="group" aria-label="Layout">
              {["list", "grid"].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`chip chip--icon ${view === v ? "is-active" : ""}`}
                  aria-pressed={view === v}
                  aria-label={`${v} view`}
                  onClick={() => setView(v)}
                >
                  {v === "list" ? (
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M1 3h14M1 8h14M1 13h14" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M1.5 1.5h5v5h-5zM9.5 1.5h5v5h-5zM1.5 9.5h5v5h-5zM9.5 9.5h5v5h-5z" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Remount on change so the entrance plays for the new set */}
          {view === "list" ? (
            <ProjectList key={`list-${type}`} projects={items} />
          ) : (
            <ProjectGrid key={`grid-${type}`} items={items} />
          )}

          <div className="work__more">
            <RoundButton href={github} external variant="outline">
              More on GitHub
            </RoundButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
