import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Cursor-driven effects only on real mouse/trackpad devices.
export const canHover = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Single shared Lenis instance (set in App), so menus/links can drive it.
let lenisInstance = null;
export const setLenis = (lenis) => {
  lenisInstance = lenis;
};
export const getLenis = () => lenisInstance;

/** Smooth-scroll to an in-page anchor like "#work", then move focus there. */
export function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  const focus = () => el.focus({ preventScroll: true });
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.4, onComplete: focus });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    focus();
  }
  history.replaceState(null, "", hash);
}
