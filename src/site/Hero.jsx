import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, getLenis, prefersReducedMotion } from "../lib/motion";
import { site } from "../data/site";
import RoundButton from "./RoundButton";
import Topbar from "./Topbar";

function Globe() {
  return (
    <svg className="globe" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="17" />
      <ellipse className="globe__meridian" cx="20" cy="20" rx="17" ry="17" />
      <ellipse className="globe__meridian globe__meridian--2" cx="20" cy="20" rx="17" ry="17" />
      <ellipse className="globe__meridian globe__meridian--3" cx="20" cy="20" rx="17" ry="17" />
      <line x1="3" y1="20" x2="37" y2="20" />
      <path d="M6 12.5 Q20 15.5 34 12.5 M6 27.5 Q20 24.5 34 27.5" />
    </svg>
  );
}

function Marquee() {
  return (
    <div className="hero__marquee" aria-hidden="true">
      <div className="hero__track">
        <span>Fazal Hussain —</span>
        <span>Fazal Hussain —</span>
      </div>
    </div>
  );
}

export default function Hero({ ready }) {
  const root = useRef(null);

  // Infinite name marquee: direction follows scroll, speed gets a kick from velocity.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const setX = gsap.quickSetter(".hero__track", "xPercent");
      let x = 0;
      let direction = -1;
      let active = true;

      const dirTrigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          direction = self.direction === 1 ? -1 : 1;
        },
      });
      const visibility = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          active = self.isActive;
        },
      });

      const tick = () => {
        if (!active) return;
        const velocity = Math.min(Math.abs(getLenis()?.velocity ?? 0), 60);
        x += (0.035 + velocity * 0.006) * direction * gsap.ticker.deltaRatio();
        if (x <= -100) x += 100;
        if (x > 0) x -= 100;
        setX(x);
      };
      gsap.ticker.add(tick);

      // Photo + name drift down together as the hero scrolls away (keeps the mask aligned).
      gsap.to(".hero__stage", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      return () => {
        gsap.ticker.remove(tick);
        dirTrigger.kill();
        visibility.kill();
      };
    },
    { scope: root }
  );

  // Entrance, timed with the preloader lifting.
  useGSAP(
    () => {
      if (!ready) return;
      if (prefersReducedMotion()) {
        gsap.from(".hero__badge, .hero__role, .topbar", { opacity: 0, duration: 0.6 });
        return;
      }
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero__stage", { yPercent: 10, duration: 1.4 }, 0)
        .from(".hero__track", { yPercent: 60, duration: 1.4 }, 0.05)
        .from(".topbar > *", { y: -30, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.35)
        .from(".hero__badge", { xPercent: -100, duration: 1.1 }, 0.45)
        .from(".hero__role > *", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.5);
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section ref={root} className="hero" id="top" tabIndex={-1}>
      <Topbar />

      <h1 className="sr-only">
        Fazal Hussain, {site.title} in {site.location}
      </h1>

      {/* Photo with the name running in front: dark over the grey, white where it crosses the photo */}
      <div className="hero__stage">
        <img
          className="hero__portrait"
          src={site.portrait.src}
          srcSet={`${site.portrait.mobile} 480w, ${site.portrait.src} 819w`}
          sizes="(max-width: 600px) 480px, 819px"
          width={site.portrait.width}
          height={site.portrait.height}
          alt="Fazal Hussain in a navy suit, arms crossed, smiling"
          fetchPriority="high"
          decoding="async"
        />
        <Marquee />
        <div className="hero__mask" aria-hidden="true">
          <Marquee />
        </div>
      </div>

      {/* Content sits in its own area above the marquee band, so the two can never overlap */}
      <div className="hero__content">
        <div className="hero__badge">
          <p>
            Located in
            <br />
            {site.location}
          </p>
          <span className="hero__globe">
            <Globe />
          </span>
        </div>

        <div className="hero__role">
          <svg className="hero__arrow" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M1 1 L13 13 M13 3 V13 H3" />
          </svg>
          <p className="hero__title">
            Agentic AI Developer
            <br />+ Web Developer
          </p>
          <p className="hero__intro">{site.intro}</p>
          <RoundButton href={site.whatsappUrl} variant="accent" external className="hero__cta">
            Message me on WhatsApp
          </RoundButton>
        </div>
      </div>
    </section>
  );
}
