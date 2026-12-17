import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { timeline } from "../data/timeline";
import InteractiveImage from "./InteractiveImage";

export default function Journey() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate which item is currently active based on scroll progress
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      // Divide progress by number of items (last item takes the remaining space)
      const sections = timeline.length;
      const index = Math.min(
        Math.floor(latest * sections),
        sections - 1
      );
      setActiveIndex(index);
    });
  }, [scrollYProgress]);

  const activeItem = timeline[activeIndex];

  return (
    <section className="section journey-section" id="journey">
      {/* Invisible container that provides scroll height (100vh per item) */}
      <div
        ref={containerRef}
        style={{ height: `${timeline.length * 100}vh` }}
        className="journey-scroll-height"
      >
        <div className="journey-sticky">
          <div className="container" style={{ width: "100%" }}>

            <div className="journey-content">
              {/* Left Side: Year & Progress */}
              <div className="journey-left">
                <motion.div
                  key={activeItem.year}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="journey-year">{activeItem.year}</div>
                  <h3 className="journey-milestone-title">{activeItem.title}</h3>
                </motion.div>

                <div className="journey-progress">
                  <motion.div
                    className="journey-progress-bar"
                    style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                  />
                </div>

                <div className="journey-dots">
                  {timeline.map((_, i) => (
                    <div
                      key={i}
                      className={`journey-dot ${i === activeIndex ? "active" : ""}`}
                    />
                  ))}
                </div>
              </div>

              {/* Right Side: Image & Content */}
              <div className="journey-right">
                
<InteractiveImage 
  image={activeItem.image}
  intensity="medium"
  className="journey-interactive-image-container"
>
  <div className="journey-image">
    {activeItem.image ? null : `[IMAGE: ${activeItem.title}]`}
  </div>
</InteractiveImage>


                <motion.div
                  key={`desc-${activeItem.year}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <p className="journey-description">{activeItem.description}</p>

                  <div className="journey-tags" style={{ marginTop: "1.5rem" }}>
                    {activeItem.tags.map(tag => (
                      <span className="tech-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
