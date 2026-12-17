import { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import "./InteractiveCat.css";

const STOP_DISTANCE = 32;
const SLEEP_DELAY_MS = 5000;
const BASE_SPEED = 3.2;
const FAST_SPEED = 5.4;

export default function InteractiveCat() {
  const { theme } = useTheme();
  const catRef = useRef(null);

  const initialX = typeof window !== "undefined" ? Math.min(120, window.innerWidth * 0.2) : 100;
  const initialY = typeof window !== "undefined" ? Math.max(120, window.innerHeight - 100) : 300;

  const posRef = useRef({ x: initialX, y: initialY });
  const targetRef = useRef({ x: initialX, y: initialY });
  const lastMoveTimeRef = useRef(0);
  const facingRightRef = useRef(true);
  const frameRef = useRef(0);

  const [catState, setCatState] = useState("idle"); // "idle" | "walking" | "sleeping"
  const [facingRight, setFacingRight] = useState(true);
  const [walkFrame, setWalkFrame] = useState(0);
  const [reaction, setReaction] = useState(null); // "heart" | "meow" | null

  useEffect(() => {
    lastMoveTimeRef.current = Date.now();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      if (catRef.current) {
        catRef.current.style.transform = `translate3d(${posRef.current.x - 24}px, ${posRef.current.y - 24}px, 0)`;
      }
      return;
    }

    let animId;
    let lastWalkTick = 0;
    let currentState = "idle";

    const updateTarget = (clientX, clientY) => {
      targetRef.current = { x: clientX, y: clientY };
      lastMoveTimeRef.current = Date.now();
    };

    const handleMouseMove = (e) => {
      updateTarget(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updateTarget(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleClick = (e) => {
      const dx = e.clientX - posRef.current.x;
      const dy = e.clientY - posRef.current.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110) {
        setReaction(Math.random() > 0.35 ? "heart" : "meow");
        setTimeout(() => setReaction(null), 1100);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouchMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("mousedown", handleClick, { passive: true });

    const animate = (timestamp) => {
      const { x: cx, y: cy } = posRef.current;
      const { x: tx, y: ty } = targetRef.current;

      const dx = tx - cx;
      const dy = ty - cy;
      const distance = Math.hypot(dx, dy);

      if (distance > STOP_DISTANCE) {
        const speed = distance > 180 ? FAST_SPEED : BASE_SPEED;
        const vx = (dx / distance) * Math.min(speed, distance - STOP_DISTANCE + 0.5);
        const vy = (dy / distance) * Math.min(speed, distance - STOP_DISTANCE + 0.5);

        posRef.current = {
          x: cx + vx,
          y: cy + vy,
        };

        if (Math.abs(dx) > 2) {
          const nextFacingRight = dx > 0;
          if (nextFacingRight !== facingRightRef.current) {
            facingRightRef.current = nextFacingRight;
            setFacingRight(nextFacingRight);
          }
        }

        if (currentState !== "walking") {
          currentState = "walking";
          setCatState("walking");
        }

        if (timestamp - lastWalkTick > 110) {
          lastWalkTick = timestamp;
          frameRef.current = (frameRef.current + 1) % 4;
          setWalkFrame(frameRef.current);
        }
      } else {
        const idleDuration = Date.now() - lastMoveTimeRef.current;
        const nextState = idleDuration > SLEEP_DELAY_MS ? "sleeping" : "idle";
        if (currentState !== nextState) {
          currentState = nextState;
          setCatState(nextState);
        }
      }

      if (catRef.current) {
        catRef.current.style.transform = `translate3d(${posRef.current.x - 24}px, ${posRef.current.y - 24}px, 0)`;
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouchMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mousedown", handleClick);
    };
  }, []);

  // Theme-aware coat colors
  const isDark = theme === "dark";
  const bodyColor = isDark ? "#F2E6D8" : "#2D3A47";
  const bellyColor = isDark ? "#FFF7E6" : "#4A5A6A";
  const earInner = isDark ? "#F7C8D3" : "#F7C8D3";
  const eyeColor = isDark ? "#280B0F" : "#FFF7E6";
  const noseColor = "#B46672";
  const collarColor = "#B46672";

  const isWalking = catState === "walking";
  const isSleeping = catState === "sleeping";
  const legOffsetA = isWalking ? (walkFrame % 2 === 0 ? -2 : 2) : 0;
  const legOffsetB = isWalking ? (walkFrame % 2 === 0 ? 2 : -2) : 0;
  const bobY = isWalking && walkFrame % 2 === 1 ? -1.5 : 0;

  return (
    <div
      ref={catRef}
      className={`cursor-pet-cat state-${catState}`}
      aria-hidden="true"
    >
      {/* Floating reaction / sleep Zzz */}
      {reaction === "heart" && (
        <span className="pet-cat-bubble pet-cat-heart">♥</span>
      )}
      {reaction === "meow" && (
        <span className="pet-cat-bubble pet-cat-meow">meow~</span>
      )}
      {isSleeping && !reaction && (
        <span className="pet-cat-zzz" aria-hidden="true">
          <span>z</span>
          <span>Z</span>
        </span>
      )}

      {/* Cat SVG Sprite */}
      <div
        className="pet-cat-sprite-wrap"
        style={{
          transform: `scaleX(${facingRight ? 1 : -1}) translateY(${bobY}px)`,
        }}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pet-cat-svg"
        >
          {/* Soft ground shadow */}
          <ellipse cx="16" cy="28.5" rx="9" ry="2" fill="rgba(0,0,0,0.18)" />

          {/* Tail */}
          <path
            d={
              isSleeping
                ? "M8 24 C4 24, 4 20, 8 20"
                : isWalking
                ? "M8 20 C3 17, 4 11, 7 10"
                : "M8 22 C3 20, 3 14, 6 12"
            }
            stroke={bodyColor}
            strokeWidth="2.6"
            strokeLinecap="round"
            className="pet-cat-tail"
          />

          {isSleeping ? (
            /* Curled Sleeping Pose */
            <g>
              <ellipse cx="16" cy="23.5" rx="8.5" ry="5" fill={bodyColor} />
              <ellipse cx="17" cy="24.5" rx="5.5" ry="3" fill={bellyColor} opacity="0.45" />
              {/* Sleeping Head */}
              <circle cx="20.5" cy="19.5" r="5" fill={bodyColor} />
              {/* Ears */}
              <polygon points="16.5,16 17.5,11.5 20.5,15" fill={bodyColor} />
              <polygon points="21,15 24,11.5 24.8,16.5" fill={bodyColor} />
              <polygon points="17.3,15.3 17.9,12.7 19.8,14.8" fill={earInner} />
              <polygon points="21.7,14.8 23.5,12.7 24,15.6" fill={earInner} />
              {/* Closed eyes */}
              <path d="M18.2 19.8 Q19.2 20.7 20.2 19.8" stroke={eyeColor} strokeWidth="1.1" strokeLinecap="round" />
              <path d="M21.5 19.8 Q22.5 20.7 23.5 19.8" stroke={eyeColor} strokeWidth="1.1" strokeLinecap="round" />
              {/* Nose */}
              <circle cx="21" cy="21" r="0.8" fill={noseColor} />
            </g>
          ) : (
            /* Standing / Walking / Sitting Pose */
            <g>
              {/* Back legs */}
              <rect
                x={9.5 + legOffsetB * 0.5}
                y="22.5"
                width="2.6"
                height="5.5"
                rx="1.3"
                fill={bodyColor}
              />
              <rect
                x={18.5 + legOffsetA * 0.5}
                y="22.5"
                width="2.6"
                height="5.5"
                rx="1.3"
                fill={bodyColor}
              />

              {/* Body */}
              <rect x="8.5" y="16.5" width="13.5" height="8.5" rx="4.2" fill={bodyColor} />
              <ellipse cx="16" cy="21.5" rx="4.2" ry="2.6" fill={bellyColor} opacity="0.4" />

              {/* Front legs */}
              <rect
                x={10.5 + legOffsetA * 0.6}
                y="23"
                width="2.6"
                height="5.2"
                rx="1.3"
                fill={bodyColor}
              />
              <rect
                x={19.5 + legOffsetB * 0.6}
                y="23"
                width="2.6"
                height="5.2"
                rx="1.3"
                fill={bodyColor}
              />

              {/* Collar + little bell */}
              <path d="M15.5 17.2 Q19.5 18.6 22.5 17.2" stroke={collarColor} strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="20.3" cy="18.5" r="1.1" fill="#F5C451" />

              {/* Head */}
              <circle cx="19.5" cy="12.5" r="5.6" fill={bodyColor} />

              {/* Ears */}
              <polygon points="14.8,9.5 15.6,4.4 19.2,7.8" fill={bodyColor} />
              <polygon points="20.2,7.8 23.6,4.4 24.6,9.5" fill={bodyColor} />
              <polygon points="15.7,8.8 16.2,5.7 18.4,7.8" fill={earInner} />
              <polygon points="20.8,7.8 23,5.7 23.7,8.8" fill={earInner} />

              {/* Eyes with blink */}
              <g className="pet-cat-eyes">
                <circle cx="17.8" cy="12.2" r="1.05" fill={eyeColor} />
                <circle cx="22.1" cy="12.2" r="1.05" fill={eyeColor} />
                {/* Eye shine */}
                <circle cx="18.1" cy="11.85" r="0.35" fill={isDark ? "#FFF7E6" : "#FFFFFF"} opacity="0.85" />
                <circle cx="22.4" cy="11.85" r="0.35" fill={isDark ? "#FFF7E6" : "#FFFFFF"} opacity="0.85" />
              </g>

              {/* Cute blush */}
              <ellipse cx="16.2" cy="13.8" rx="1.1" ry="0.6" fill={earInner} opacity="0.7" />
              <ellipse cx="23.5" cy="13.8" rx="1.1" ry="0.6" fill={earInner} opacity="0.7" />

              {/* Nose & mouth */}
              <polygon points="19.4,13.4 20.6,13.4 20,14.1" fill={noseColor} />
              <path
                d="M18.8 14.6 Q19.5 15.2 20 14.5 Q20.5 15.2 21.2 14.6"
                stroke={eyeColor}
                strokeWidth="0.75"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
