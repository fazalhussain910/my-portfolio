import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { projects } from "../data/site";
import { Link } from "../lib/router";
import PageHead from "../site/PageHead";
import RoundButton from "../site/RoundButton";
import PreviewVideo from "../site/PreviewVideo";
import { ProjectVisual } from "../site/ProjectList";
import Footer from "../site/Footer";

/** One project: what it does, my role, stack, links and media. URL: /work/<id>. */
export default function ProjectPage({ ready, project }) {
  const root = useRef(null);
  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const desktopShots = project.gallery.filter((g) => !g.mobile);
  const mobileShots = project.gallery.filter((g) => g.mobile);
  const hasMedia = project.video || project.gallery.length > 0;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Media frames: the picture settles inside its frame as it scrolls in.
      gsap.utils.toArray(".pmedia__frame").forEach((frame) => {
        const inner = frame.querySelector("img, video, .tile-text");
        if (!inner) return;
        gsap.fromTo(
          inner,
          { scale: 1.08, y: 40 },
          { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true } }
        );
      });
      // Facts: each row draws its rule, then the text follows.
      gsap.utils.toArray(".pfacts > div").forEach((row, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: "top 90%", once: true }, delay: i * 0.08 })
          .from(row, { "--rule": 0, duration: 1, ease: "power3.inOut" })
          .from(row.children, { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.2);
      });
    },
    { scope: root }
  );

  return (
    <>
      <main ref={root} id="main" tabIndex={-1} className="page project-page">
        <PageHead
          ready={ready}
          eyebrow={`${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")} · ${project.category}`}
          lines={[project.title]}
        >
          {(project.live || project.repo) && (
            <div className="page-head__actions project-page__actions">
              {project.live && (
                <RoundButton href={project.live} external variant="dark">
                  Live Demo
                </RoundButton>
              )}
              {project.repo && (
                <RoundButton href={project.repo} external variant="outline">
                  View Code on GitHub
                </RoundButton>
              )}
            </div>
          )}
        </PageHead>

        <section className="section pinfo" aria-labelledby="pinfo-title">
          <h2 id="pinfo-title" className="sr-only">
            About {project.title}
          </h2>
          <div className="pinfo__text">
            <p className="pinfo__lead">{project.text}</p>
            {project.about.map((para) => (
              <p key={para} className="pinfo__para">
                {para}
              </p>
            ))}
          </div>
          <dl className="pfacts">
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
            {project.stack.length > 0 && (
              <div>
                <dt>Tech stack</dt>
                <dd>
                  <ul className="pfacts__stack">
                    {project.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            <div>
              <dt>Links</dt>
              <dd>
                {project.live || project.repo ? (
                  <ul className="pfacts__links">
                    {project.live && (
                      <li>
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link">
                          {project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        </a>
                      </li>
                    )}
                    {project.repo && (
                      <li>
                        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link">
                          GitHub repository
                        </a>
                      </li>
                    )}
                  </ul>
                ) : (
                  "Private for now."
                )}
              </dd>
            </div>
          </dl>
        </section>

        <section className="section pmedia" aria-label={`${project.title} screenshots and preview`}>
          {project.video && (
            <div className="pmedia__frame pmedia__frame--video" style={{ background: project.color }}>
              <PreviewVideo video={project.video} title={project.title} />
            </div>
          )}

          {desktopShots.map((g) => (
            <figure key={g.src} className="pmedia__frame" style={{ background: project.color }}>
              <img src={g.src} width={g.width} height={g.height} alt={g.alt} loading="lazy" decoding="async" />
            </figure>
          ))}

          {mobileShots.length > 0 && (
            <div className="pmedia__phones" style={{ background: project.color }}>
              {mobileShots.map((g) => (
                <figure key={g.src} className="pmedia__phone">
                  <img src={g.src} width={g.width} height={g.height} alt={g.alt} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
          )}

          {!hasMedia && (
            <div className="pmedia__frame" style={{ background: project.color }}>
              <ProjectVisual project={project} />
            </div>
          )}
        </section>

        <nav className="pnext" aria-label="Next project">
          <Link to={`/work/${next.id}`} className="pnext__link">
            <span className="eyebrow">Next project</span>
            <span className="pnext__title">{next.title}</span>
            <span className="pnext__cat">{next.category}</span>
          </Link>
          <div className="pnext__all">
            <RoundButton to="/work" variant="outline">
              All work
            </RoundButton>
          </div>
        </nav>
      </main>
      <Footer compact />
    </>
  );
}
