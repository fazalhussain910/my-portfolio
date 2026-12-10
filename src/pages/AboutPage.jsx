import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { about, site } from "../data/site";
import PageHead from "../site/PageHead";
import MaskLines from "../site/MaskLines";
import RoundButton from "../site/RoundButton";
import Footer from "../site/Footer";

export default function AboutPage({ ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Photo drifts inside its frame while scrolling (parallax).
      gsap.fromTo(
        ".about-page__photo img",
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: ".about-page__photo", start: "top bottom", end: "bottom top", scrub: true },
        }
      );
      // Story paragraphs: short staggered rise.
      gsap.from(".about-page__story p", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".about-page__story", start: "top 85%", once: true },
      });
      // Fact rows: dividers draw across.
      gsap.utils.toArray(".about__facts > div").forEach((row) => {
        gsap.from(row, {
          "--rule": 0,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: row, start: "top 90%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <>
      <main ref={root} id="main" tabIndex={-1} className="page">
        <PageHead ready={ready} eyebrow="About" lines={["Helping small businesses", "work smarter with AI"]} />

        <section className="about-page section" aria-label="My story">
          <div className="about-page__story">
            {about.story.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <figure className="about-page__photo">
            <img
              src={site.portrait.src}
              srcSet={`${site.portrait.mobile} 480w, ${site.portrait.src} 819w`}
              sizes="(max-width: 900px) 90vw, 40vw"
              width={site.portrait.width}
              height={site.portrait.height}
              alt="Fazal Hussain in a navy suit, arms crossed, smiling"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </section>

        <section className="about about--page section" aria-labelledby="team-title">
          <div className="about__details">
            <div className="about__team">
              <p className="eyebrow">Co-founder</p>
              <MaskLines as="h2" id="team-title" className="about__team-name" lines={["The Agentic State"]} />
              <p>{about.agenticState}</p>
            </div>

            <dl className="about__facts">
              <div>
                <dt>Tools</dt>
                <dd>{about.tools}</dd>
              </div>
              <div>
                <dt>Learning</dt>
                <dd>{about.learning}</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{about.languages}</dd>
              </div>
            </dl>

            <div className="about__cv">
              <RoundButton href={site.cvUrl} shape="circle" variant="dark" external>
                Download CV
              </RoundButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
