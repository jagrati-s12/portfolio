import { motion } from "framer-motion";
import { personal } from "../data/personal";
import { Code2, BrainCircuit, FlaskConical } from "lucide-react";

export default function Capabilities() {
  const icons = {
    swe: <Code2 size={24} />,
    aiml: <BrainCircuit size={24} />,
    research: <FlaskConical size={24} />,
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-number">04</span>
          <h2 className="section-title">What I do</h2>
          <p className="section-subtitle">
            Three areas I’m intentionally building depth in.
          </p>
        </div>

        <div className="capabilities-grid">
          {Object.entries(personal.directions).map(([key, data], i) => (
            <motion.div
              className="capability-card"
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="capability-icon">{icons[key]}</div>
              <div className="capability-number">0{i + 1}</div>
              <h3 className="capability-title">{data.title}</h3>
              <p className="capability-desc">{data.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
