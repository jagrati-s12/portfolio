import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Activity,
  Compass,
  Cpu,
  Globe2,
  Mouse,
} from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import "./ThreeDCarousel.css";

// Decorative mockups tailored to each project category
function ProjectVisualMockup({ project }) {
  const getVisualContent = () => {
    switch (project.number) {
      case "01":
        return (
          <div className="carousel-mockup-content mockup-ml">
            <div className="mockup-chart-header">
              <span className="mockup-pill-subtle">
                <Activity size={12} /> AUC-ROC 0.94
              </span>
              <span className="mockup-pill-accent">SHAP + LIME</span>
            </div>
            <div className="mockup-chart-bars">
              <div className="chart-bar-row">
                <span className="bar-label">Glucose</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: "88%" }} /></div>
              </div>
              <div className="chart-bar-row">
                <span className="bar-label">BMI</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: "72%" }} /></div>
              </div>
              <div className="chart-bar-row">
                <span className="bar-label">HbA1c</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: "94%" }} /></div>
              </div>
            </div>
          </div>
        );
      case "02":
        return (
          <div className="carousel-mockup-content mockup-study">
            <div className="mockup-chart-header">
              <span className="mockup-pill-subtle">
                <Sparkles size={12} /> LinkMind AI
              </span>
              <span className="mockup-pill-accent">Smart Recall</span>
            </div>
            <div className="mockup-terminal-lines">
              <div className="terminal-line"><span className="term-prompt">&gt;</span> Indexed: 148 links</div>
              <div className="terminal-line term-dim"><span className="term-prompt">&gt;</span> Semantic tagging</div>
              <div className="terminal-line term-highlight"><span className="term-prompt">&gt;</span> Summary: Ready</div>
            </div>
          </div>
        );
      case "03":
        return (
          <div className="carousel-mockup-content mockup-tracker">
            <div className="mockup-chart-header">
              <span className="mockup-pill-subtle">
                <Compass size={12} /> Skill Matrix
              </span>
              <span className="mockup-pill-accent">Active Tracker</span>
            </div>
            <div className="mockup-skill-grid">
              <div className="skill-tile">
                <span className="skill-name">Frontend Eng</span>
                <span className="skill-pct">92%</span>
              </div>
              <div className="skill-tile">
                <span className="skill-name">System Logic</span>
                <span className="skill-pct">86%</span>
              </div>
              <div className="skill-tile full-width">
                <span className="skill-name">Growth Velocity</span>
                <span className="skill-pct">+24% MoM</span>
              </div>
            </div>
          </div>
        );
      case "04":
        return (
          <div className="carousel-mockup-content mockup-study">
            <div className="mockup-chart-header">
              <span className="mockup-pill-subtle">
                <Sparkles size={12} /> Batch Utility
              </span>
              <span className="mockup-pill-accent">Automation</span>
            </div>
            <div className="mockup-terminal-lines">
              <div className="terminal-line"><span className="term-prompt">&gt;</span> Selected: 24 threads</div>
              <div className="terminal-line term-dim"><span className="term-prompt">&gt;</span> Cleaning sidebar...</div>
              <div className="terminal-line term-highlight"><span className="term-prompt">&gt;</span> Bulk delete: Done</div>
            </div>
          </div>
        );
      case "05":
        return (
          <div className="carousel-mockup-content mockup-study">
            <div className="mockup-chart-header">
              <span className="mockup-pill-subtle">
                <Sparkles size={12} /> AI Tutor Core
              </span>
              <span className="mockup-pill-accent">Interactive</span>
            </div>
            <div className="mockup-terminal-lines">
              <div className="terminal-line"><span className="term-prompt">&gt;</span> Study Plan: Ready</div>
              <div className="terminal-line term-dim"><span className="term-prompt">&gt;</span> Neural Attention ML</div>
              <div className="terminal-line term-highlight"><span className="term-prompt">&gt;</span> Retention: 96.8%</div>
            </div>
          </div>
        );
      case "06":
        return (
          <div className="carousel-mockup-content mockup-classifier">
            <div className="mockup-chart-header">
              <span className="mockup-pill-subtle">
                <Cpu size={12} /> Decision Tree
              </span>
              <span className="mockup-pill-accent">Clinical AI</span>
            </div>
            <div className="mockup-vitals-display">
              <div className="vital-item">
                <span className="vital-title">Risk Level</span>
                <span className="vital-val val-green">Optimized</span>
              </div>
              <div className="vital-item">
                <span className="vital-title">Confidence</span>
                <span className="vital-val">97.4%</span>
              </div>
            </div>
          </div>
        );
      case "07":
      default:
        return (
          <div className="carousel-mockup-content mockup-community">
            <div className="mockup-chart-header">
              <span className="mockup-pill-subtle">
                <Globe2 size={12} /> UN SDG 11
              </span>
              <span className="mockup-pill-accent">Ignithon 2025</span>
            </div>
            <div className="mockup-eco-stats">
              <div className="eco-metric">
                <span className="eco-num">35%</span>
                <span className="eco-label">Optimization</span>
              </div>
              <div className="eco-metric">
                <span className="eco-num">Eco</span>
                <span className="eco-label">Smart Grid</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="carousel-card-mockup">
      <div className="mockup-window-header">
        <div className="mockup-window-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <span className="mockup-window-title" title={`${project.title.toLowerCase().replace(/\s+/g, "-")}.dev`}>
          {project.title.toLowerCase().replace(/\s+/g, "-")}.dev
        </span>
      </div>
      {getVisualContent()}
    </div>
  );
}

export default function ThreeDCarousel({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const total = projects.length;

  // Responsive sizing
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Mouse wheel scroll to rotate carousel
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let lastWheelTime = 0;
    let wheelAcc = 0;

    const onWheel = (e) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 6) return;

      // Prevent page from scrolling vertically while mouse wheel is scrolling over 3D stage
      e.preventDefault();

      const now = Date.now();
      wheelAcc += delta;

      // Smooth step with debounce cooldown
      if (now - lastWheelTime > 220 && Math.abs(wheelAcc) > 20) {
        if (wheelAcc > 0) {
          handleNext();
        } else {
          handlePrev();
        }
        lastWheelTime = now;
        wheelAcc = 0;
      }
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [total]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") handlePrev();
    if (e.key === "ArrowRight") handleNext();
  };

  // Drag handling
  const handleDragEnd = (_, info) => {
    const threshold = 40;
    if (info.offset.x < -threshold) {
      handleNext();
    } else if (info.offset.x > threshold) {
      handlePrev();
    }
  };

  // Compute 3D position and rotation for each card relative to the active card
  const getCardStyle = (index) => {
    // Offset d in range [-2, -1, 0, 1, 2]
    const d = ((((index - activeIndex + 2) % total) + total) % total) - 2;

    if (d === 0) {
      // Center active card
      return {
        x: 0,
        z: 0,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        zIndex: 10,
      };
    } else if (d === 1) {
      // Immediate right card
      return {
        x: isMobile ? 180 : 320,
        z: -90,
        rotateY: -32,
        scale: 0.88,
        opacity: 0.75,
        zIndex: 5,
      };
    } else if (d === -1) {
      // Immediate left card
      return {
        x: isMobile ? -180 : -320,
        z: -90,
        rotateY: 32,
        scale: 0.88,
        opacity: 0.75,
        zIndex: 5,
      };
    } else if (d === 2) {
      // Far right card
      return {
        x: isMobile ? 290 : 520,
        z: -180,
        rotateY: -48,
        scale: 0.75,
        opacity: 0.4,
        zIndex: 2,
      };
    } else {
      // Far left card (d === -2)
      return {
        x: isMobile ? -290 : -520,
        z: -180,
        rotateY: 48,
        scale: 0.75,
        opacity: 0.4,
        zIndex: 2,
      };
    }
  };

  const activeProject = projects[activeIndex];

  return (
    <div
      className="threed-carousel-wrapper"
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="3D Projects Carousel"
    >
      {/* 3D SCENE STAGE (Listens to mouse wheel scroll & drag) */}
      <div className="threed-scene-stage" ref={stageRef}>
        <motion.div
          className="threed-cylinder"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
        >
          {projects.map((project, i) => {
            const cardStyle = getCardStyle(i);
            const isSelected = activeIndex === i;

            return (
              <motion.div
                key={project.number}
                className={`threed-card ${isSelected ? "is-active" : ""}`}
                animate={{
                  x: cardStyle.x,
                  z: cardStyle.z,
                  rotateY: cardStyle.rotateY,
                  scale: cardStyle.scale,
                  opacity: cardStyle.opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 24,
                  mass: 0.8,
                }}
                style={{
                  zIndex: cardStyle.zIndex,
                  transformStyle: "preserve-3d",
                }}
                onClick={() => {
                  if (!isSelected) {
                    setActiveIndex(i);
                  }
                }}
                whileHover={isSelected ? { scale: 1.02 } : { opacity: 0.92, scale: cardStyle.scale * 1.03 }}
              >
                {/* Card Header */}
                <div className="threed-card-top">
                  <span className="card-number-badge">0{i + 1}</span>
                  <span className="card-type-tag">{project.type}</span>
                  <span className="card-status-dot">
                    <span className="status-pulse" />
                    {project.status || "Built"}
                  </span>
                </div>

                {/* Card Visual Graphic Mockup */}
                <ProjectVisualMockup project={project} />

                {/* Card Info */}
                <div className="threed-card-info">
                  <h4 className="threed-card-title">{project.title}</h4>
                  <p className="threed-card-desc">{project.description}</p>
                </div>

                {/* Card Technologies */}
                <div className="threed-card-tech">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="tech-pill tech-more">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Card Footer */}
                <div className="threed-card-footer">
                  <div className="card-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-action-btn"
                        onClick={(e) => e.stopPropagation()}
                        title="GitHub Repository"
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-action-btn live"
                        onClick={(e) => e.stopPropagation()}
                        title="Live Demo"
                      >
                        <ArrowUpRight size={14} />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                  <span className="card-click-hint">
                    {isSelected ? "Active Focus" : "Click to focus"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* CONTROLS & PAGINATION BAR */}
      <div className="threed-controls-bar">
        {/* Navigation Arrows */}
        <button
          className="carousel-nav-btn prev"
          onClick={handlePrev}
          aria-label="Previous Project"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Scroll / Drag Hint */}
        <div className="carousel-drag-hint">
          <Mouse size={14} className="hint-icon" />
          <span>Scroll wheel, swipe, or click to rotate</span>
        </div>

        {/* Dots Pagination */}
        <div className="carousel-dots">
          {projects.map((p, idx) => (
            <button
              key={p.number}
              className={`carousel-dot ${activeIndex === idx ? "active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to project 0${idx + 1}`}
            >
              <span className="dot-label">0{idx + 1}</span>
            </button>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          className="carousel-nav-btn next"
          onClick={handleNext}
          aria-label="Next Project"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* ACTIVE PROJECT EXPANDED DETAILS PANEL */}
      <div className="threed-detail-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.number}
            className="detail-panel-inner"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="detail-panel-header">
              <div className="detail-meta">
                <span className="detail-type">{activeProject.type}</span>
                <span className="detail-divider">•</span>
                <span className="detail-year">{activeProject.year}</span>
                <span className="detail-divider">•</span>
                <span className="detail-status">{activeProject.status}</span>
              </div>
              <span className="detail-counter">
                0{activeIndex + 1} <span className="counter-max">/ 0{projects.length}</span>
              </span>
            </div>

            <div className="detail-panel-body">
              <div className="detail-content-left">
                <h3 className="detail-title">{activeProject.title}</h3>
                <p className="detail-description">{activeProject.description}</p>
                <div className="detail-tech-stack">
                  {activeProject.technologies.map((t) => (
                    <span key={t} className="detail-tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-content-right">
                <div className="detail-actions">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-primary-btn"
                    >
                      <Github size={18} />
                      <span>Explore Repository</span>
                    </a>
                  )}
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-secondary-btn"
                    >
                      <ArrowUpRight size={18} />
                      <span>Launch Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
