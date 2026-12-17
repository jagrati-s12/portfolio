import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { research } from "../data/research";

export default function Research() {
  return (
    <section className="section research-section" id="research">
      <div className="container">
        <div className="section-header">
          <span className="section-number">03 / RESEARCH LAB</span>
          <h2 className="section-title" style={{ maxWidth: "800px" }}>
            Explainable AI for Early Diabetes Prediction
          </h2>
          <p className="research-description">{research.description}</p>
          <span className="project-status-badge research" style={{ marginLeft: 0 }}>
            {research.status}
          </span>
        </div>

        <div className="research-areas">
          {research.areas.map((area, i) => (
            <motion.div
              key={area.number}
              className="research-area"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="research-area-number">{area.number}</div>
              <h3 className="research-area-title">{area.title}</h3>
              <p className="research-area-desc">{area.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="research-pipeline">
          <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontFamily: "var(--font-mono)", marginRight: "1rem" }}>
            PIPELINE FLOW:
          </span>
          {research.pipeline.map((step, i) => (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }} key={step}>
              <motion.div
                className="pipeline-step"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                {step}
              </motion.div>
              {i < research.pipeline.length - 1 && (
                <ArrowRight className="pipeline-arrow" size={14} />
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: "4rem", paddingTop: "4rem", borderTop: "1px dashed var(--border)" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>{research.healthcareAI.title}</h3>
          <p style={{ color: "var(--foreground-secondary)", marginBottom: "1.5rem", maxWidth: "600px" }}>
            {research.healthcareAI.description}
          </p>
          <ul className="hero-panel-list">
            {research.healthcareAI.directions.map((dir) => (
              <li key={dir}>{dir}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
