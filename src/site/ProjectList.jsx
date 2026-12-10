import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, canHover, prefersReducedMotion } from "../lib/motion";
import { Link } from "../lib/router";

export function ProjectVisual({ project, inline = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        width={project.width}
        height={project.height}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
      />
    );
  }
  // Text tile until a real screenshot exists.
  return (
    <div className={`tile-text ${inline ? "tile-text--inline" : ""}`}>
      <span>{project.title}</span>
      <small>{project.category}</small>
    </div>
  );
}

/**
 * Big project rows. With a mouse on a wide screen, a preview box and a round "View"
 * cursor follow the pointer; otherwise each row shows its image inline.
 */
export default function ProjectList({ projects }) {
  const root = useRef(null);
  const modal = useRef(null);
  const strip = useRef(null);
  const cursor = useRef(null);
  const motion = useRef(null);
  const [preview] = useState(
    () => canHover() && !prefersReducedMotion() && window.matchMedia("(min-width: 768px)").matches
  );

  useGSAP(
    () => {
      // Rows slide in from the left as a batch: different from the services reveal.
      if (prefersReducedMotion()) {
        gsap.from(".project", { opacity: 0, duration: 0.6, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
      } else {
        gsap.set(".project__inner", { xPercent: -8, opacity: 0 });
        ScrollTrigger.batch(root.current.querySelectorAll(".project"), {
          start: "top 92%",
          once: true,
          onEnter: (rows) =>
            gsap.to(
              rows.map((r) => r.querySelector(".project__inner")),
              { xPercent: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.08 }
            ),
        });
      }

      if (!preview) return;
      const opts = { duration: 0.8, ease: "power3" };
      motion.current = {
        modalX: gsap.quickTo(modal.current, "x", opts),
        modalY: gsap.quickTo(modal.current, "y", opts),
        cursorX: gsap.quickTo(cursor.current, "x", { duration: 0.45, ease: "power3" }),
        cursorY: gsap.quickTo(cursor.current, "y", { duration: 0.45, ease: "power3" }),
      };
      gsap.set([modal.current, cursor.current], { xPercent: -50, yPercent: -50, scale: 0 });
    },
    { scope: root }
  );

  const { contextSafe } = useGSAP({ scope: root });

  const move = contextSafe((e) => {
    const m = motion.current;
    if (!m) return;
    m.modalX(e.clientX);
    m.modalY(e.clientY);
    m.cursorX(e.clientX);
    m.cursorY(e.clientY);
  });

  const show = contextSafe((e, active) => {
    if (!motion.current) return;
    if (!active) playOnly(-1);
    // Start at the cursor instead of flying in from the corner.
    if (active && gsap.getProperty(modal.current, "scale") < 0.05) {
      gsap.set([modal.current, cursor.current], { x: e.clientX, y: e.clientY });
    }
    gsap.to([modal.current, cursor.current], {
      scale: active ? 1 : 0,
      duration: 0.4,
      ease: active ? "power3.out" : "power3.in",
      overwrite: "auto",
    });
  });

  // Only the hovered project's preview video plays; it loads on first hover (preload="none").
  const playOnly = (index) => {
    strip.current?.querySelectorAll("video").forEach((v) => {
      if (Number(v.dataset.index) === index) v.play().catch(() => {});
      else v.pause();
    });
  };

  const select = contextSafe((index) => {
    if (!motion.current) return;
    playOnly(index);
    gsap.to(strip.current, {
      yPercent: (-100 / projects.length) * index,
      duration: 0.5,
      ease: "power3.inOut",
      overwrite: true,
    });
  });

  return (
    <div ref={root} className={preview ? "has-preview" : ""}>
      <ol
        className="projects"
        onMouseMove={preview ? move : undefined}
        onMouseEnter={preview ? (e) => show(e, true) : undefined}
        onMouseLeave={preview ? (e) => show(e, false) : undefined}
      >
        {projects.map((p, i) => (
          <li key={p.id} className="project" onMouseEnter={preview ? () => select(i) : undefined}>
            <Link to={`/work/${p.id}`} className="project__link">
              <div className="project__inner">
                <div className="project__media" style={{ background: p.color }}>
                  <ProjectVisual project={p} inline />
                </div>
                <div className="project__text">
                  <h3 className="project__title">{p.title}</h3>
                  <p className="project__desc">{p.text}</p>
                </div>
                <p className="project__cat">{p.category}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      {preview && (
        <>
          <div ref={modal} className="preview" aria-hidden="true">
            <div ref={strip} className="preview__strip" style={{ height: `${projects.length * 100}%` }}>
              {projects.map((p, i) => (
                <div key={p.id} className="preview__slide" style={{ background: p.color }}>
                  {p.video ? (
                    <video
                      className="preview__video"
                      data-index={i}
                      poster={p.video.poster}
                      muted
                      loop
                      playsInline
                      preload="none"
                    >
                      <source src={p.video.webm} type="video/webm" />
                      <source src={p.video.mp4} type="video/mp4" />
                    </video>
                  ) : (
                    <ProjectVisual project={p} />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div ref={cursor} className="preview-cursor" aria-hidden="true">
            View
          </div>
        </>
      )}
    </div>
  );
}
