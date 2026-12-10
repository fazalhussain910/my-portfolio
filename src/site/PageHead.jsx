import Topbar from "./Topbar";
import MaskLines from "./MaskLines";

/** Top of an inner page: the top bar and a big masked heading that plays as the page appears. */
export default function PageHead({ lines, ready, eyebrow, children }) {
  return (
    <section className="page-head">
      <Topbar />
      {eyebrow && <p className="eyebrow page-head__eyebrow">{eyebrow}</p>}
      <MaskLines as="h1" className="page-head__title" lines={lines} play={ready} delay={0.35} />
      {children}
    </section>
  );
}
