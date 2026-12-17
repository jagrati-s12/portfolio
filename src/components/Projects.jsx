import { projects } from "../data/projects";
import ThreeDCarousel from "./ThreeDCarousel";
import "./Projects.css";

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-header">
          <span className="section-number">02</span>
          <h2 className="section-title">Selected work</h2>
        </div>
        <p className="projects-section-subtitle">
          An interactive 3D showcase of selected research frameworks, machine learning systems, and full-stack software.
        </p>

        <ThreeDCarousel projects={projects} />
      </div>
    </section>
  );
}
