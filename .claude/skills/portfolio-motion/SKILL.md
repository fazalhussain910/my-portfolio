---
name: portfolio-motion
description: Build fast, premium, award-style portfolio websites (Dennis Snellenberg / Awwwards feel) with React + Vite, GSAP and Lenis. Use for any work on this portfolio's design, animations, sections, performance or SEO.
---

# Portfolio Motion Skill

Goal: a personal portfolio that feels hand-crafted and award-level (smooth, confident motion) while staying FAST and never looking "AI-generated".

## 1. Non-negotiable safety rules (this repo)
- Work on branch `new-design`. Never push to `main`, never force-push, never merge unless the user says so.
- Never delete, rename or edit these (Google Search Console / SEO):
  `public/googlea1ef29dba21f24ac.html`, `public/robots.txt`, `public/sitemap.xml` (only `<lastmod>` may change),
  `public/_redirects`, `vercel.json`, `netlify.toml`, `public/documents/*`, `public/images/*`.
- In `index.html` keep every SEO tag in `<head>`: `google-site-verification` meta, canonical, title, description,
  keywords, Open Graph, Twitter, geo tags, JSON-LD schema. Only font links / favicon may change.
- Before removing old files, show the list and wait for the user's OK.

## 2. Stack & performance budget
- Vite + React, GSAP (+ ScrollTrigger), Lenis. Plain CSS. NO three.js, NO Tailwind, NO framer-motion together with GSAP (pick one: GSAP).
- JS under ~150 KB gzipped. Lighthouse mobile performance 90+. CLS ~0.
- Images: WebP/AVIF, explicit `width`/`height`, `loading="lazy"` + `decoding="async"` below the fold; hero image `fetchpriority="high"`.
- Fonts: max 2 families, `display=swap`, preconnect. Self-host if possible.
- Animate only `transform` and `opacity` (and SVG `d` for curves). Never animate `top/left/width/height/filter: blur` on scroll.
- Use `gsap.quickTo` / `gsap.quickSetter` for cursor-driven motion, never `setState` on mousemove.
- Kill animations on unmount: use `useGSAP()` from `@gsap/react` (auto-cleanup) or `gsap.context()` + `ctx.revert()`.
- Must run smooth on a mid-range laptop (Ryzen 5, 8 GB RAM) and phones.

## 3. Accessibility & mobile
- Respect `prefers-reduced-motion`: skip preloader, disable marquee speed-up, parallax, magnetic effects; keep simple fades.
- Disable cursor-follow / magnetic effects on touch devices: `window.matchMedia('(hover: hover) and (pointer: fine)')`.
- Do NOT disable pinch-zoom. Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), one `h1`, alt text, focus styles, keyboard-usable menu.

## 4. Core building blocks (reuse these patterns)

### Lenis + GSAP in sync (once, in App)
```jsx
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); };
}, []);
```

### Magnetic button (wrap any round button)
```jsx
function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  useGSAP(() => {
    const el = ref.current;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.3)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.3)' });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', leave);
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); };
  }, []);
  return <div ref={ref} style={{ display: 'inline-block' }}>{children}</div>;
}
```
Round button fill-on-hover: an inner `<span>` circle (absolute, `border-radius:50%`, `translateY(100%)`) that animates to `translateY(0)` on enter and `-100%` on leave, with the label colour switching.

### Preloader with curved exit
- Greetings array cycles fast (first word ~1s, then ~150ms each), centered with a small dot before the word.
- Exit: container `yPercent: -100` (ease `power3.inOut`, ~0.8s) while an SVG path at its bottom morphs from a curve to flat:
  - start `d`: `M0 0 L${w} 0 L${w} ${h} Q${w/2} ${h + 300} 0 ${h} L0 0`
  - end `d`:   `M0 0 L${w} 0 L${w} ${h} Q${w/2} ${h} 0 ${h} L0 0`
- Show only once per session (`sessionStorage`), skip on reduced motion. Total < 2.5s. Hero entrance starts as it lifts.

### Infinite name marquee driven by scroll
- Two identical text copies side by side, animate `xPercent` in a `requestAnimationFrame`/`gsap.ticker` loop.
- Direction = sign of scroll direction (from Lenis `direction` or ScrollTrigger `onUpdate: self => self.direction`); add a little extra speed from scroll velocity.
- Wrap: when `xPercent < -100` set to 0, when `> 0` set to -100.

### Project list with cursor-following preview
- Rows: big title left, category right, 1px divider; on row hover the title shifts left slightly and greys.
- One fixed preview box (e.g. 400×350, `pointer-events:none`) holding a vertical strip of all project images; on hover, `top: index * -100%` slides to the right image. Box follows cursor with `gsap.quickTo` (duration ~0.8, `power3`), scales from 0 → 1 on list enter. A small round "View" cursor follows slightly faster.
- Hide on touch devices; show project image inline instead.

### Text reveals
- Line-mask slide-up for headings: wrap each line in `overflow:hidden` and animate inner span `yPercent: 100 → 0`, stagger 0.05–0.08.
- Big statement paragraph: word-by-word opacity 0.2 → 1 scrubbed with ScrollTrigger.
- Vary reveals between sections. Do NOT put the same fade-up on every element.

### Horizontal sliding image rows
- Two rows of project tiles; ScrollTrigger scrub: row 1 `x: 0 → -200`, row 2 `x: -200 → 0`.

### Curved section → dark footer transition
- A tall element above the footer whose bottom is a big ellipse (`border-radius: 0 0 50% 50%`, shadow) and whose `height` scrubs from ~50px to 0 as the footer enters (or animate `scaleY`). Footer parallax `y: -300 → 0` while scrolling in.

### Sticky round menu button
- After the hero leaves the viewport, a round magnetic menu button scales in (`scale: 0 → 1`) at top-right. Clicking opens a right-side panel (`x: 100% → 0`) with a curved left edge (SVG path morph), staggered nav links, and socials.

### Live local time
- `new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Karachi' })` → "09:41 PM PKT", update every 30–60s.

## 5. Make it NOT look AI-generated
Avoid:
- Purple/blue gradients, glowing blobs, glassmorphism, neon borders.
- Three identical icon cards in a row, emoji icons, "✨" anything.
- Skill progress bars or "Master / Expert / 95%" labels.
- Copy like "passionate developer crafting the future", "unlocking potential", "seamless", "cutting-edge".
- Same animation everywhere; everything centered; perfectly symmetric grids.
Do:
- One restrained accent colour on near-black (#1C1D20) / off-white backgrounds.
- Huge confident typography, generous whitespace, asymmetric layouts, thin dividers, numbered lists (01, 02...).
- Real photo, real project names, specific facts (Faisalabad, hackathons, real tools), short human sentences.
- A few memorable interactions done perfectly > many average ones.

## 6. Definition of done
1. `npm run build` passes with no errors/warnings; check `npm run preview` at 375px, 768px, 1440px.
2. No console errors; no layout shift on load; reduced-motion mode works.
3. Confirm SEO files and `<head>` tags are untouched (diff `index.html` head + `public/`).
4. Commit on `new-design`, push that branch only, report the Vercel preview location and a short summary.
