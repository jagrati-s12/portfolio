import { useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";

export default function InteractiveImage({ 
  image, 
  alt = "Interactive content", 
  className = "", 
  enableJiggle = true, 
  intensity = "medium",
  children 
}) {
  const controls = useAnimation();
  const [isAnimating, setIsAnimating] = useState(false);

  const handlePointerEnter = async (e) => {
    if (!enableJiggle || isAnimating) return;
    
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    setIsAnimating(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Subtle directional bias based on where the cursor entered
    const dirX = Math.abs(x) > Math.abs(y) ? (x > 0 ? -1 : 1) : (Math.random() > 0.5 ? 1 : -1);
    const dirY = Math.abs(y) > Math.abs(x) ? (y > 0 ? -1 : 1) : (Math.random() > 0.5 ? 1 : -1);

    const baseRotate = intensity === "low" ? 1 : intensity === "high" ? 4 : 2;
    const baseTranslate = intensity === "low" ? 2 : intensity === "high" ? 6 : 4;

    await controls.start({
      rotate: [0, -baseRotate * dirX, baseRotate * dirX, -baseRotate * 0.75 * dirX, baseRotate * 0.25 * dirX, 0],
      x: [0, baseTranslate * dirX, -baseTranslate * 0.5 * dirX, 0],
      y: [0, baseTranslate * dirY, -baseTranslate * 0.5 * dirY, 0],
      scale: [1, 1.01, 1, 1],
      transition: { duration: 0.4, ease: "easeOut" }
    });

    setIsAnimating(false);
  };

  return (
    <motion.div
      className={`interactive-image ${className}`}
      onPointerEnter={handlePointerEnter}
      animate={controls}
      style={{ transformOrigin: "center", display: "inline-block", width: "100%", height: "100%" }}
    >
      {image ? (
        <img 
          src={image} 
          alt={alt} 
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} 
        />
      ) : (
        children
      )}
    </motion.div>
  );
}
