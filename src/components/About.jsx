import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "../data/personal";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import MacScreen from "./MacScreen";

export default function About() {
  const [terminalLines, setTerminalLines] = useState(0);

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2 className="section-title">
            Student engineer with a <span className="serif-italic">bias toward building.</span>
          </h2>
        </div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>{personal.aboutParagraph1}</p>
            <p>{personal.aboutParagraph2}</p>

            <div className="about-links">
              <a href="https://github.com/jagrati-s12" target="_blank" rel="noopener noreferrer">
                <Github size={18} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/jagrati-sharma-6a2b5a2ab/" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={18} /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onViewportEnter={() => {
              let count = 0;
              const interval = setInterval(() => {
                count++;
                setTerminalLines(count);
                if (count >= personal.currentlyExploring.length) clearInterval(interval);
              }, 400);
            }}
          >
            <MacScreen title="currently_exploring.txt — zsh" url="jagrati.dev/exploring">
              <div>
                <span className="terminal-prompt">$</span> cat currently_exploring.txt
              </div>
              <div style={{ marginTop: "16px" }}>
                <AnimatePresence>
                  {personal.currentlyExploring.slice(0, terminalLines).map((line) => (
                    <motion.div
                      key={line}
                      className="terminal-line"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.2 }}
                      style={{ padding: "4px 0" }}
                    >
                      → {line}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {terminalLines < personal.currentlyExploring.length && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    style={{ background: "var(--foreground)", width: "8px", height: "14px", display: "inline-block", verticalAlign: "middle", marginTop: "8px" }}
                  />
                )}
              </div>
            </MacScreen>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
