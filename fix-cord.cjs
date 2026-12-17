const fs = require('fs');
const path = './src/components/PullCord.jsx';
let code = fs.readFileSync(path, 'utf8');

// We want to add the SVG arrow and the text inside the container, 
// and hide it when pull starts or theme changes.
// I will replace the component code entirely to ensure clean insertion.

const fullReplacement = `import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useSpring, useTransform, animate, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const CORD_REST_LENGTH = 120;
const PULL_THRESHOLD = 80;
const MAX_PULL = 140;
const NEAR_THRESHOLD_RATIO = 0.7;

export default function PullCord() {
  const { theme, toggleTheme } = useTheme();
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startY = useRef(0);
  const hasTriggered = useRef(false);
  const [pulling, setPulling] = useState(false);
  const [showAnnotation, setShowAnnotation] = useState(true);

  // Spring-driven pull distance for elastic feel
  const pullDistance = useSpring(0, { stiffness: 300, damping: 20, mass: 0.8 });

  // Derived values
  const cordLength = useTransform(pullDistance, [0, MAX_PULL], [CORD_REST_LENGTH, CORD_REST_LENGTH + MAX_PULL]);
  const handleScale = useTransform(pullDistance, [0, PULL_THRESHOLD, MAX_PULL], [1, 1.15, 1.2]);
  const handleGlow = useTransform(
    pullDistance,
    [0, PULL_THRESHOLD * NEAR_THRESHOLD_RATIO, PULL_THRESHOLD, MAX_PULL],
    [0, 0, 0.6, 0.9]
  );
  const nearThreshold = useTransform(
    pullDistance,
    [0, PULL_THRESHOLD * NEAR_THRESHOLD_RATIO, PULL_THRESHOLD],
    [0, 0, 1]
  );

  const handlePointerDown = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    isDragging.current = true;
    hasTriggered.current = false;
    startY.current = e.clientY;
    pullDistance.set(0);
    setPulling(true);
    setShowAnnotation(false); // Hide on first interaction

    // Capture pointer for reliable tracking
    e.target.setPointerCapture(e.pointerId);
  }, [pullDistance]);

  const handlePointerMove = useCallback((e) => {
    if (!isDragging.current) return;
    e.preventDefault();

    const deltaY = Math.max(0, e.clientY - startY.current);

    // Apply resistance curve — harder to pull further
    const resisted = deltaY < PULL_THRESHOLD
      ? deltaY
      : PULL_THRESHOLD + (deltaY - PULL_THRESHOLD) * 0.4;

    const clamped = Math.min(resisted, MAX_PULL);
    pullDistance.set(clamped);

    // Check threshold crossing
    if (clamped >= PULL_THRESHOLD && !hasTriggered.current) {
      hasTriggered.current = true;
    }
  }, [pullDistance]);

  const handlePointerUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setPulling(false);

    if (hasTriggered.current) {
      // Snap effect: quick overshoot then bounce back
      animate(pullDistance, [pullDistance.get(), MAX_PULL * 0.3, 0], {
        duration: 0.5,
        ease: [0.22, 1.2, 0.36, 1],
        onComplete: () => {
          toggleTheme();
        },
      });
    } else {
      // Elastic return to rest
      animate(pullDistance, 0, {
        type: "spring",
        stiffness: 400,
        damping: 15,
        mass: 0.6,
      });
    }
  }, [pullDistance, toggleTheme]);

  // Keyboard support
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Enter" || " ") {
      e.preventDefault();
      setShowAnnotation(false);
      // Simulate a pull animation then toggle
      animate(pullDistance, [0, PULL_THRESHOLD + 10, 0], {
        duration: 0.6,
        ease: [0.22, 1.2, 0.36, 1],
        onComplete: () => {
          toggleTheme();
        },
      });
    }
  }, [pullDistance, toggleTheme]);

  // Prevent page scroll while pulling
  useEffect(() => {
    if (!pulling) return;
    const preventScroll = (e) => e.preventDefault();
    document.addEventListener("touchmove", preventScroll, { passive: false });
    return () => document.removeEventListener("touchmove", preventScroll);
  }, [pulling]);

  return (
    <div
      className="pull-cord-container"
      ref={containerRef}
      aria-label={\`Pull to switch to \${theme === "dark" ? "light" : "dark"} mode\`}
      role="switch"
      aria-checked={theme === "dark"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Hand-drawn annotation */}
      <AnimatePresence>
        {showAnnotation && (
          <motion.div 
            className="pull-cord-annotation"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <span className="pull-cord-text">pull the\ncord!</span>
            {/* Hand-drawn style SVG arrow */}
            <svg 
              className="pull-cord-arrow" 
              viewBox="0 0 50 50" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M 10 40 Q 30 40 40 15" />
              <path d="M 25 15 L 42 13 L 42 30" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mounting bracket */}
      <div className="pull-cord-mount" />

      {/* Rope / string */}
      <motion.div
        className="pull-cord-rope"
        style={{ height: cordLength }}
      />

      {/* Handle / knob */}
      <motion.div
        className={\`pull-cord-handle \${pulling ? "pulling" : ""}\`}
        style={{
          scale: handleScale,
          y: pullDistance,
          "--glow-opacity": handleGlow,
          "--near-threshold": nearThreshold,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="pull-cord-knob">
          <motion.div
            className="pull-cord-indicator"
            style={{ opacity: nearThreshold }}
          />
        </div>
      </motion.div>

      {/* Snap flash */}
      <motion.div
        className="pull-cord-flash"
        style={{ opacity: handleGlow }}
      />
    </div>
  );
}
`;

fs.writeFileSync(path, fullReplacement);
console.log('Component replaced');
