import { motion } from "framer-motion";
import { personal } from "../data/personal";
import { ArrowRight, Mail, Download } from "lucide-react";

export default function Contact() {
  return (
    <section className="section" id="contact" style={{ padding: "8rem 0" }}>
      <div className="container contact-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="contact-headline">
            Let’s build something<br />
            <span className="serif-italic">worth shipping.</span>
          </h2>

          <p className="contact-description">
            For internships, research collaborations, projects, or just a good technical conversation.
          </p>

          <div className="contact-buttons">
            <a href="mailto:sjagrati822@gmail.com" className="btn-primary">
              <Mail size={16} /> Email me
            </a>
            <a href={personal.links.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Download size={16} /> Download résumé
            </a>
          </div>

          <div className="contact-links">
            <a href="https://github.com/jagrati-s12" target="_blank" rel="noopener noreferrer" className="contact-link">
              GitHub <ArrowRight size={14} />
            </a>
            <a href="https://www.linkedin.com/in/jagrati-sharma-6a2b5a2ab/" target="_blank" rel="noopener noreferrer" className="contact-link">
              LinkedIn <ArrowRight size={14} />
            </a>
            <a href="https://leetcode.com/u/jag_281/" target="_blank" rel="noopener noreferrer" className="contact-link">
              LeetCode <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
