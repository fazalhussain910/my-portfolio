import { createContext, useContext } from "react";
import Home from "../pages/Home";
import { projectById } from "../data/site";

/*
 * A tiny client-side router: four pages don't need a routing library.
 * Home is bundled eagerly; the other pages load as separate chunks, and the
 * chunk is fetched before the swap so the page never flashes empty.
 */

const loaders = {
  "/work": () => import("../pages/WorkPage"),
  "/about": () => import("../pages/AboutPage"),
  "/contact": () => import("../pages/ContactPage"),
};
const notFound = () => import("../pages/NotFound");
const projectPage = () => import("../pages/ProjectPage");

export const labels = { "/": "Home", "/work": "Work", "/about": "About", "/contact": "Contact" };

export const normalize = (path) => (path.replace(/\/+$/, "") || "/").toLowerCase();

/** "/work/<id>" of a known project, or null. */
const projectFor = (path) => {
  const m = path.match(/^\/work\/([a-z0-9-]+)$/);
  return (m && projectById[m[1]]) || null;
};

/** Curtain / document title label for a path. */
export const labelFor = (rawPath) => {
  const path = normalize(rawPath);
  return labels[path] ?? projectFor(path)?.title ?? "Not found";
};

/** Loads the page for a path. Resolves to { path, label, Component, params }. */
export async function loadRoute(rawPath) {
  const path = normalize(rawPath);
  const label = labelFor(path);
  if (path === "/") return { path, label, Component: Home, params: {} };
  const project = projectFor(path);
  if (project) {
    const mod = await projectPage();
    return { path, label, Component: mod.default, params: { project } };
  }
  const mod = await (loaders[path] ?? notFound)();
  return { path, label, Component: mod.default, params: {} };
}

export const RouterContext = createContext({ path: "/", navigate: () => {} });
export const useRouter = () => useContext(RouterContext);

/** In-app link: page transition for internal paths, normal browser behaviour for modified clicks. */
export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
