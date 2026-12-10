import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { site, socials } from "../data/site";
import MaskLines from "./MaskLines";
import RoundButton from "./RoundButton";
import Magnetic from "./Magnetic";
import LocalTime from "./LocalTime";

function FooterCta() {
  return (
    <>
      <div className="footer__head">
        <img
          className="footer__avatar"
          src={site.portrait.headshot}
          width="220"
          height="220"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <MaskLines id="contact-title" className="footer__title" lines={["Let's work", "together"]} />
      </div>

      <div className="footer__line">
        <div className="footer__cta">
          <RoundButton href={site.whatsappUrl} external variant="accent" shape="circle" className="footer__whatsapp">
            Message on
            <br />
            WhatsApp
          </RoundButton>
        </div>
      </div>

      <ul className="footer__pills">
        <li>
          <RoundButton href={`mailto:${site.email}`} variant="outline-light">
            {site.email}
          </RoundButton>
        </li>
        <li>
          <RoundButton href={`tel:${site.phone.replace(/\s/g, "")}`} variant="outline-light">
            {site.phone}
          </RoundButton>
        </li>
      </ul>
    </>
  );
}

/** Dark footer. `compact` drops the big call to action (the Contact page has its own). */
export default function Footer({ compact = false }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const scrollTrigger = { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true };
      // The light page above flattens its curved bottom edge as the footer arrives.
      gsap.fromTo(".curve", { scaleY: 1 }, { scaleY: 0, ease: "none", scrollTrigger });
      if (compact) return;
      gsap.fromTo(".footer__inner", { y: -300 }, { y: 0, ease: "none", scrollTrigger });
      gsap.fromTo(".footer__cta", { x: 80 }, { x: 0, ease: "none", scrollTrigger });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <div className="curve-wrap" aria-hidden="true">
        <div className="curve" />
      </div>

      <footer className={`footer ${compact ? "footer--compact" : ""}`}>
        <div className="footer__inner">
          {!compact && <FooterCta />}

          <div className="footer__bottom">
            <div className="footer__meta">
              <div>
                <p className="footer__label">Version</p>
                <p>2026 © Edition</p>
              </div>
              <div>
                <p className="footer__label">Local time</p>
                <p>
                  <LocalTime />
                </p>
              </div>
            </div>
            <div>
              <p className="footer__label">Socials</p>
              <ul className="footer__socials">
                {socials.map((s) => (
                  <li key={s.name}>
                    <Magnetic strength={0.3}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-dot">
                        {s.name}
                      </a>
                    </Magnetic>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
