import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";

/**
 * Heading whose lines slide up from behind a mask when scrolled into view.
 * Lines are given explicitly so the break points are designed, not accidental.
 */
export default function MaskLines({
  as: Tag = "h2",
  lines,
  className = "",
  start = "top 85%",
  delay = 0,
  play, // optional: control playback manually (true = play now)
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const inners = ref.current.querySelectorAll(".mask__inner");
      if (prefersReducedMotion()) {
        gsap.from(ref.current, { opacity: 0, duration: 0.6, delay });
        return;
      }
      if (play === false) {
        gsap.set(inners, { yPercent: 105 });
        return;
      }
      gsap.from(inners, {
        yPercent: 105,
        duration: 1,
        ease: "power4.out",
        stagger: 0.07,
        delay,
        scrollTrigger: play === true ? undefined : { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref, dependencies: [play], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {lines.map((line, i) => (
        <span className="mask" key={i}>
          <span className="mask__inner">
            {line}
            {/* keeps words apart for screen readers/search ("that do", not "thatdo") */}
            {i < lines.length - 1 && <span className="sr-only"> </span>}
          </span>
        </span>
      ))}
    </Tag>
  );
}
