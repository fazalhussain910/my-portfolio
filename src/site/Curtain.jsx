import { useImperativeHandle, useRef } from "react";
import { gsap } from "../lib/motion";

/**
 * Page transition: a dark curtain rises with a curved top edge and the page name,
 * the page swaps underneath, then the curtain leaves through the top with a curved bottom edge.
 */
export default function Curtain({ ref }) {
  const root = useRef(null);
  const label = useRef(null);
  const text = useRef(null);

  useImperativeHandle(ref, () => ({
    cover(name) {
      text.current.textContent = name;
      return gsap
        .timeline()
        .set(root.current, { visibility: "visible", yPercent: 100, y: 0 })
        .set(label.current, { opacity: 0, y: 30 })
        .to(root.current, { yPercent: 0, duration: 0.75, ease: "power3.inOut" })
        .to(label.current, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.35)
        .then();
    },
    reveal() {
      return gsap
        .timeline()
        .to(label.current, { opacity: 0, y: -30, duration: 0.3, ease: "power2.in" })
        .to(root.current, { yPercent: -100, duration: 0.8, ease: "power3.inOut" }, 0.1)
        .set(root.current, { visibility: "hidden" })
        .then();
    },
  }));

  return (
    <div ref={root} className="curtain" aria-hidden="true">
      <svg className="curtain__edge curtain__edge--top" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 100 Q50 0 100 100 Z" />
      </svg>
      <p ref={label} className="curtain__label">
        <span className="preloader__dot" />
        <span ref={text} />
      </p>
      <svg className="curtain__edge curtain__edge--bottom" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 0 Q50 100 100 0 Z" />
      </svg>
    </div>
  );
}
