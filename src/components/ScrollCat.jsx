import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ScrollCat() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      // Clamp between 0 and 1
      const progress = Math.max(0, Math.min(1, currentScroll / totalScroll));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Map progress (0 to 1) to screen width (5% to 95%)
  const xPos = `calc(${10 + scrollProgress * 80}vw)`;

  return (
    <div
      className="scroll-cat"
      style={{
        transform: `translateX(${xPos})`,
      }}
      aria-hidden="true"
    >
      <div className="cat-sprite">
        {/* Simple placeholder for pixel cat - replace with actual image/sprite */}
        <span className="cat-body" style={{ display: "inline-block", transform: scrollProgress > 0 ? "scaleX(1)" : "scaleX(1)" }}>
          🐈
        </span>
      </div>
    </div>
  );
}
