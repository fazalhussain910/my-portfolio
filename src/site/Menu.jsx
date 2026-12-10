import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, getLenis, prefersReducedMotion } from "../lib/motion";
import { pages, site, socials } from "../data/site";
import { Link, useRouter } from "../lib/router";
import Magnetic from "./Magnetic";
import RoundButton from "./RoundButton";

export default function Menu() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const panel = useRef(null);
  const curve = useRef(null);
  const firstLink = useRef(null);
  const tl = useRef(null);
  const [h] = useState(() => window.innerHeight);

  const curved = `M100 0 L100 ${h} Q-100 ${h / 2} 100 0`;
  const flat = `M100 0 L100 ${h} Q100 ${h / 2} 100 0`;

  const { path } = useRouter();

  // Button appears once the top bar has scrolled away (always on small screens).
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      gsap.set(button.current, { scale: 0 });
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.2,
        onEnter: () => gsap.to(button.current, { scale: 1, duration: 0.35, ease: "power3.out" }),
        onLeaveBack: () => {
          setOpen(false);
          gsap.to(button.current, { scale: 0, duration: 0.35, ease: "power3.in" });
        },
      });
    });
    return () => mm.revert();
  });

  // One timeline, played forward to open and reversed to close.
  useGSAP(() => {
    const reduced = prefersReducedMotion();
    gsap.set(panel.current, { xPercent: 100, x: 100 });
    tl.current = gsap
      .timeline({ paused: true, defaults: { ease: "power3.inOut" } })
      .to(".menu-overlay", { autoAlpha: 1, duration: 0.5 }, 0)
      .to(panel.current, { xPercent: 0, x: 0, duration: reduced ? 0.01 : 0.8 }, 0)
      .fromTo(curve.current, { attr: { d: curved } }, { attr: { d: flat }, duration: reduced ? 0.01 : 0.8 }, 0)
      .from(".menu__links li", { x: reduced ? 0 : 80, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.06 }, 0.2);
  });

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      tl.current?.timeScale(1).play();
      lenis ? lenis.stop() : (document.documentElement.style.overflow = "hidden");
      firstLink.current?.focus({ preventScroll: true });
    } else {
      tl.current?.timeScale(1.4).reverse();
      lenis ? lenis.start() : (document.documentElement.style.overflow = "");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.querySelector("button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);


  return (
    <>
      <div ref={button} className="menu-btn-wrap">
        <Magnetic>
          <button
            type="button"
            className={`menu-btn ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls="side-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </Magnetic>
      </div>

      <div className="menu-overlay" onClick={() => setOpen(false)} aria-hidden="true" />

      <aside id="side-menu" ref={panel} className="menu" inert={!open} aria-label="Site menu">
        <svg className="menu__curve" width="100" height={h} aria-hidden="true">
          <path ref={curve} d={curved} />
        </svg>

        <div className="menu__body">
          <p className="menu__label">Navigation</p>
          <nav aria-label="Menu">
            <ul className="menu__links">
              {pages.map((item, i) => (
                <li key={item.to}>
                  <Link
                    ref={i === 0 ? firstLink : undefined}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={path === item.to || path.startsWith(`${item.to}/`) ? "is-active" : undefined}
                    aria-current={path === item.to ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu__contact">
            <RoundButton href={site.whatsappUrl} external variant="accent" magnetic={false}>
              Message me on WhatsApp
            </RoundButton>
            <a className="menu__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>

          <div>
            <p className="menu__label">Socials</p>
            <ul className="menu__socials">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-dot">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
}
