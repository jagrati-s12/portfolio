import { motion } from "framer-motion";
import { skillCategories, skillLevels } from "../data/skills";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-number">05</span>
          <h2 className="section-title">Technical toolkit</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((group, i) => (
            <motion.div
              className="skill-group"
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="skill-levels">
          <div className="skill-level">
            <h4 className="skill-level-title comfortable">Comfortable</h4>
            <div className="skill-tags">
              {skillLevels.comfortable.map((skill) => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
          <div className="skill-level">
            <h4 className="skill-level-title working">Working With</h4>
            <div className="skill-tags">
              {skillLevels.workingWith.map((skill) => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
          <div className="skill-level">
            <h4 className="skill-level-title exploring">Exploring</h4>
            <div className="skill-tags">
              {skillLevels.exploring.map((skill) => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
