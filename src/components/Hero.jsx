import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Camera } from "lucide-react";
import { personal } from "../data/personal";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero" id="home">
      <div className="container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="hero-status">
            <span className="status-dot" />
            {personal.status}
          </div>

          <h1 className="hero-headline">
            Building Software.
            <br />
            Solving Problems.
            <br />
            <span className="serif-italic">Exploring Intelligence.</span>
          </h1>

          <p className="hero-description">{personal.heroDescription}</p>

          <div className="hero-buttons">
            <a href="#work" className="btn-primary">
              View my work <ArrowRight size={16} />
            </a>
            <a href="#research" className="btn-secondary">
              Explore my research
            </a>
            <a href="#contact" className="btn-secondary">
              Let's connect
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-side"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="hero-portrait-card">
            <div className="hero-portrait-frame">
              {personal.avatarUrl && !imgError ? (
                <img
                  src={personal.avatarUrl}
                  alt={personal.name}
                  className="hero-portrait-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="hero-portrait-placeholder">
                  <Camera size={24} />
                  <span>Add your photo</span>
                  <code>public/images/profile.jpg</code>
                </div>
              )}
            </div>
            <div className="hero-portrait-meta">
              <span className="hero-portrait-name">{personal.name}</span>
              <span className="hero-portrait-role">B.Tech CSE • KIIT</span>
            </div>
          </div>

          <div className="hero-panel">
            <div className="hero-panel-label">Currently</div>
            <p className="hero-panel-content">{personal.currently}</p>
          </div>

          <div className="hero-panel">
            <div className="hero-panel-label">Focus</div>
            <ul className="hero-panel-list">
              {personal.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
