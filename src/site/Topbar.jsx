import { Link, useRouter } from "../lib/router";
import Magnetic from "./Magnetic";

const links = [
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/** Top bar shown at the top of every page (the round menu button takes over on scroll). */
export default function Topbar({ light = false }) {
  const { path } = useRouter();
  return (
    <header className={`topbar ${light ? "topbar--light" : ""}`}>
      <Link to="/" className="topbar__logo">
        <span aria-hidden="true">©</span> Fazal Hussain
      </Link>
      <nav aria-label="Primary">
        <ul className="topbar__nav">
          {links.map((item) => (
            <li key={item.to}>
              <Magnetic strength={0.25}>
                <Link
                  to={item.to}
                  className={`link-dot ${path === item.to || path.startsWith(`${item.to}/`) ? "is-active" : ""}`}
                  aria-current={path === item.to ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </Magnetic>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
