import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { services, site } from "../data/site";
import MaskLines from "./MaskLines";

export default function Services() {
  const root = useRef(null);

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();
      gsap.utils.toArray(".service").forEach((row) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 88%", once: true },
          defaults: { ease: "power3.out" },
        });
        if (reduced) {
          tl.from(row, { opacity: 0, duration: 0.6 });
          return;
        }
        tl.from(row.querySelector(".service__rule"), { scaleX: 0, duration: 1.2, ease: "power3.inOut" })
          .from(row.querySelector(".service__num"), { opacity: 0, duration: 0.6 }, 0.3)
          .from(row.querySelectorAll(".service__title, .service__body"), { y: 40, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.25);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="services" className="services section" tabIndex={-1} aria-labelledby="services-title">
      <div className="services__head">
        <p className="eyebrow">What I do</p>
        <MaskLines id="services-title" className="section-title" lines={["Work your business", "does by hand,", "done by AI."]} />
      </div>

      <ol className="services__list">
        {services.map((s, i) => (
          <li key={s.title} className="service">
            <span className="service__rule" aria-hidden="true" />
            <span className="service__num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="service__title">{s.title}</h3>
            <div className="service__body">
              <p>{s.text}</p>
              <p className="service__tools">{s.tools}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="services__note">
        Not sure what you need? Tell me what eats your time each week.{" "}
        <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-link">
          Send it on WhatsApp
        </a>
      </p>
    </section>
  );
}
