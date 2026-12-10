import { useRef } from "react";
import { gsap, useGSAP, canHover } from "../lib/motion";
import Magnetic from "./Magnetic";
import { Link } from "../lib/router";

/**
 * Round / pill link with a circle that fills up from the bottom on hover
 * and leaves through the top. Only transforms are animated.
 */
export default function RoundButton({
  href,
  to, // internal page path: uses the page-transition router
  as, // e.g. "button" for form submits
  children,
  variant = "outline", // outline | dark | accent | light
  shape = "pill", // pill | circle
  external = false,
  magnetic = true,
  className = "",
  onClick,
  ...rest
}) {
  const btn = useRef(null);
  const fill = useRef(null);

  const { contextSafe } = useGSAP({ scope: btn });

  const geometry = () => {
    const { width: w, height: h } = btn.current.getBoundingClientRect();
    const size = w * 1.5; // the fill circle is 150% of the button width
    return { cover: ((h / 2 + size / 2) / size) * 100, out: ((h + size) / size) * 100 };
  };

  const enter = contextSafe(() => {
    if (!canHover()) return;
    const { cover } = geometry();
    gsap.fromTo(
      fill.current,
      { yPercent: 0 },
      { yPercent: -cover, duration: 0.45, ease: "power3.out", overwrite: true }
    );
  });

  const leave = contextSafe(() => {
    if (!canHover()) return;
    const { out } = geometry();
    gsap.to(fill.current, {
      yPercent: -out,
      duration: 0.4,
      ease: "power3.in",
      overwrite: true,
    });
  });

  const Tag = to ? Link : as || "a";
  const target = to ? { to } : href ? { href } : {};

  const link = (
    <Tag
      ref={btn}
      {...target}
      className={`rbtn rbtn--${variant} rbtn--${shape} ${className}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      <span ref={fill} className="rbtn__fill" aria-hidden="true" />
      <span className="rbtn__label">{children}</span>
    </Tag>
  );

  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
