import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { about } from "../data/site";
import MaskLines from "./MaskLines";
import RoundButton from "./RoundButton";

/** Home page: short about statement + The Agentic State, linking to the About page. */
export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Statement: each word brightens as you scroll through it.
      gsap.fromTo(
        ".about__statement .word",
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".about__statement", start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );
      // Details: a short parallax lift instead of another fade.
      gsap.from(".about__details", {
        y: 120,
        ease: "none",
        scrollTrigger: { trigger: ".about__details", start: "top bottom", end: "top 40%", scrub: true },
      });
    },
    { scope: root }
  );

  const words = about.statement.split(" ");

  return (
    <section ref={root} id="about" className="about section" tabIndex={-1} aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">
        About Fazal Hussain
      </h2>
      <p className="about__statement">
        {words.map((w, i) => (
          <span key={i} className="word">
            {w}{" "}
          </span>
        ))}
      </p>

      <div className="about__details">
        <div className="about__team">
          <p className="eyebrow">Co-founder</p>
          <MaskLines as="h3" className="about__team-name" lines={["The Agentic State"]} />
          <p>{about.agenticState}</p>
        </div>

        <div className="about__cv">
          <RoundButton to="/about" shape="circle" variant="dark">
            About me
          </RoundButton>
        </div>
      </div>
    </section>
  );
}
