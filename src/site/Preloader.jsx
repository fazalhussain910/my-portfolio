import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/motion";

const WORDS = ["Salam", "Hello", "Hola", "Bonjour", "Ciao", "Merhaba", "Hallo"];

/** Greetings, then the whole screen lifts away with a curved bottom edge. */
export default function Preloader({ onExitStart, onDone }) {
  const [index, setIndex] = useState(0);
  const [{ w, h }] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const root = useRef(null);
  const path = useRef(null);
  const last = index === WORDS.length - 1;

  useEffect(() => {
    if (last) return;
    const id = setTimeout(() => setIndex((i) => i + 1), index === 0 ? 650 : 115);
    return () => clearTimeout(id);
  }, [index, last]);

  const curved = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + 300} 0 ${h} L0 0`;
  const flat = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0`;

  useGSAP(
    () => {
      gsap.from(".preloader__word", { opacity: 0, duration: 0.5, ease: "power2.out" });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (!last) return;
      const tl = gsap.timeline({ delay: 0.1, onComplete: onDone });
      tl.call(onExitStart)
        .to(".preloader__word", { opacity: 0, y: -24, duration: 0.3, ease: "power2.in" }, 0)
        .to(root.current, { yPercent: -100, duration: 0.8, ease: "power3.inOut" }, 0.1)
        .to(path.current, { attr: { d: flat }, duration: 0.8, ease: "power3.inOut" }, 0.1);
    },
    { scope: root, dependencies: [last] }
  );

  return (
    <div ref={root} className="preloader" role="presentation">
      <svg className="preloader__curve" width={w} height={h + 300} aria-hidden="true">
        <path ref={path} d={curved} />
      </svg>
      <p className="preloader__word">
        <span className="preloader__dot" aria-hidden="true" />
        {WORDS[index]}
      </p>
    </div>
  );
}
