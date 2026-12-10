import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Lenis from "lenis";
import { gsap, ScrollTrigger, setLenis, getLenis, prefersReducedMotion, scrollToHash } from "./lib/motion";
import { RouterContext, loadRoute, labelFor, normalize } from "./lib/router";
import Home from "./pages/Home";
import Preloader from "./site/Preloader";
import Curtain from "./site/Curtain";
import Menu from "./site/Menu";

const SEEN_KEY = "fh-preloader-seen";
const BASE_TITLE = document.title; // the SEO title from index.html, kept for the home page

const shouldPreload = () => {
  if (prefersReducedMotion()) return false;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return false;
  }
};

const initialPath = normalize(window.location.pathname);

export default function App() {
  const [preloading, setPreloading] = useState(shouldPreload);
  const [ready, setReady] = useState(() => !preloading);
  const [route, setRoute] = useState(() =>
    initialPath === "/" ? { path: "/", label: "Home", Component: Home, params: {} } : null
  );
  const routeRef = useRef(route);
  routeRef.current = route;
  const curtain = useRef(null);
  const busy = useRef(false);

  // First load of an inner page: fetch its chunk.
  useEffect(() => {
    if (route) return;
    loadRoute(initialPath).then(setRoute);
  }, [route]);

  // Lenis drives scrolling from GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    history.scrollRestoration = "manual";
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // No scrolling while the preloader is on screen.
  useEffect(() => {
    if (!preloading) return;
    const root = document.documentElement;
    const lenis = getLenis();
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = "";
      lenis?.start();
    };
  }, [preloading]);

  // Home keeps the exact SEO title from index.html; inner pages get their own.
  useEffect(() => {
    if (!route) return;
    document.title = route.path === "/" ? BASE_TITLE : `${route.label} | Fazal Hussain`;
  }, [route]);

  const navigate = useCallback(async (to, { push = true } = {}) => {
    const url = new URL(to, window.location.href);
    const path = normalize(url.pathname);
    if (busy.current) return;

    // Same page: just scroll.
    if (routeRef.current && path === routeRef.current.path) {
      if (push) history.pushState(null, "", path + url.hash);
      if (url.hash) scrollToHash(url.hash);
      else getLenis() ? getLenis().scrollTo(0, { duration: 1.2 }) : window.scrollTo(0, 0);
      return;
    }

    busy.current = true;
    if (push) history.pushState(null, "", path + url.hash);
    const animate = !prefersReducedMotion();
    try {
      const loading = loadRoute(path);
      if (animate) await curtain.current.cover(labelFor(path));
      const next = await loading;

      flushSync(() => setRoute(next));
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
      ScrollTrigger.refresh();

      if (animate) await curtain.current.reveal();
      if (url.hash) scrollToHash(url.hash);
      else document.getElementById("main")?.focus({ preventScroll: true });
    } catch {
      window.location.assign(to); // chunk failed to load (e.g. after a deploy): fall back to a full load
    } finally {
      busy.current = false;
    }
  }, []);

  // Back / forward buttons.
  useEffect(() => {
    const onPop = () => navigate(window.location.pathname + window.location.hash, { push: false });
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [navigate]);

  const onExitStart = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode: fine, it just shows again */
    }
    setReady(true);
  };

  const router = useMemo(() => ({ path: route?.path ?? initialPath, navigate }), [route, navigate]);
  const Page = route?.Component;

  return (
    <RouterContext value={router}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {preloading && <Preloader onExitStart={onExitStart} onDone={() => setPreloading(false)} />}
      <Curtain ref={curtain} />
      <Menu />
      {Page && <Page key={route.path} ready={ready} {...route.params} />}
    </RouterContext>
  );
}
