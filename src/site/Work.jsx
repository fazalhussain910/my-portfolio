import { projects } from "../data/site";
import MaskLines from "./MaskLines";
import ProjectList from "./ProjectList";
import RoundButton from "./RoundButton";

/** Home page: recent work, with a link to the full Work page. */
export default function Work() {
  return (
    <section id="work" className="work section" tabIndex={-1} aria-labelledby="work-title">
      <div className="work__head">
        <p className="eyebrow">Recent work</p>
        <MaskLines id="work-title" className="section-title" lines={["Real projects,", "shipped."]} />
      </div>

      <ProjectList projects={projects.slice(0, 5)} />

      <div className="work__more">
        <RoundButton to="/work" variant="outline">
          More work
        </RoundButton>
      </div>
    </section>
  );
}
