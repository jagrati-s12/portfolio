import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, SkipForward } from "lucide-react";
import "./ComicHero.css";

const FLIP_PAGES = [
  { id: 1, tilt: -4, left: "BUILD", topRight: "CODE", bottomRight: "9.35 GPA", theme: "halftone-red" },
  { id: 2, tilt: 3, left: "AI / ML", topRight: "240+ DSA", bottomRight: "SHIP IT", theme: "halftone-gold" },
  { id: 3, tilt: -2, left: "RESEARCH", topRight: "KIIT CSE", bottomRight: "XAI", theme: "halftone-cyan" },
  { id: 4, tilt: 2, left: "JAGRATI", topRight: "DEV", bottomRight: "READY", theme: "halftone-red" },
];

export default function ComicHero({ onComplete }) {
  // act: 1 = Marvel page-flip, 2 = Spider-Verse/pop-art mid, 3 = 4-panel comic finale
  const [act, setAct] = useState(1);
  const [flipIndex, setFlipIndex] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const flipInterval = setInterval(() => {
      setFlipIndex((prev) => (prev + 1) % FLIP_PAGES.length);
    }, 220);

    const toAct2 = setTimeout(() => {
      clearInterval(flipInterval);
      setAct(2);
    }, 1850);

    const toAct3 = setTimeout(() => {
      setAct(3);
    }, 4150);

    const finishIntro = setTimeout(() => {
      onComplete?.();
    }, 7150);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearInterval(flipInterval);
      clearTimeout(toAct2);
      clearTimeout(toAct3);
      clearTimeout(finishIntro);
    };
  }, [onComplete]);

  const handleSkip = () => {
    onComplete?.();
  };

  return (
    <motion.div
      className="comic-hero"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
    >
      <AnimatePresence mode="wait">
        {act === 1 && (
          <motion.div
            key="act1"
            className="comic-act1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.25 } }}
          >
            <div className="comic-act1-halftone" />

            <div className="comic-flip-deck">
              {FLIP_PAGES.map((page, idx) =>
                idx === flipIndex ? (
                  <motion.div
                    key={page.id}
                    className="comic-flip-page"
                    initial={{ scale: 1.18, rotate: page.tilt * 2, opacity: 0.9 }}
                    animate={{ scale: 1, rotate: page.tilt, opacity: 0.42 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className={`comic-flip-cell span-row ${page.theme}`}>
                      {page.left}
                    </div>
                    <div className="comic-flip-cell">{page.topRight}</div>
                    <div className="comic-flip-cell halftone-gold">{page.bottomRight}</div>
                  </motion.div>
                ) : null
              )}
            </div>

            <motion.div
              className="comic-title-slam"
              initial={{ scale: 2.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="comic-title-block">
                <div className="comic-title-main">JAGRATI SHARMA</div>
              </div>
              <motion.div
                className="comic-title-subbar"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95, duration: 0.35 }}
              >
                IT IS
              </motion.div>
            </motion.div>

            <button type="button" className="comic-skip-btn" onClick={handleSkip}>
              Skip <SkipForward size={14} />
            </button>
          </motion.div>
        )}

        {act === 2 && (
          <motion.div
            key="act2"
            className="comic-act2"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.25 } }}
          >
            <div className="comic-act2-grid">
              <motion.div
                className="pop-panel pop-panel--purple"
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, ease: "backOut" }}
              >
                <motion.div
                  className="comic-burst comic-burst--loud"
                  initial={{ scale: 0, rotate: -14 }}
                  animate={{ scale: 1, rotate: -4 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 320, damping: 16 }}
                >
                  ATTENTION PLEASE!
                </motion.div>
              </motion.div>

              <motion.div
                className="pop-panel pop-panel--dots"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.18, duration: 0.3, ease: "backOut" }}
              >
                <motion.div
                  className="comic-burst comic-burst--tag"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.38, type: "spring", stiffness: 300, damping: 16 }}
                >
                  SOFTWARE • AI / ML • RESEARCH
                </motion.div>
              </motion.div>

              <motion.div
                className="pop-panel pop-panel--yellow"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.32, duration: 0.3, ease: "backOut" }}
              >
                <motion.div
                  className="comic-burst comic-burst--sfx"
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 6 }}
                  transition={{ delay: 0.55, type: "spring", stiffness: 340, damping: 14 }}
                >
                  BAMP!
                </motion.div>
              </motion.div>

              <motion.div
                className="pop-panel pop-panel--cyan"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.48, duration: 0.3, ease: "backOut" }}
              >
                <motion.div
                  className="comic-burst"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 300, damping: 15 }}
                >
                  240+ LEETCODE
                </motion.div>
              </motion.div>

              <motion.div
                className="pop-panel pop-panel--crimson"
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.62, duration: 0.3, ease: "backOut" }}
              >
                <motion.div
                  className="comic-burst comic-burst--sfx"
                  initial={{ scale: 0, rotate: 12 }}
                  animate={{ scale: 1, rotate: -5 }}
                  transition={{ delay: 0.85, type: "spring", stiffness: 320, damping: 14 }}
                >
                  SPANG!
                </motion.div>
              </motion.div>
            </div>

            <button type="button" className="comic-skip-btn" onClick={handleSkip}>
              Skip <SkipForward size={14} />
            </button>
          </motion.div>
        )}

        {act === 3 && (
          <motion.div
            key="act3"
            className="comic-act3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div className="comic-bento">
              <motion.div
                className="comic-panel comic-panel--top-left"
                initial={{ scale: 0.78, rotate: -4, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.05, type: "spring", stiffness: 260, damping: 18 }}
              >
                <img
                  src="/images/comic-1.jpg"
                  alt="Jagrati Sharma"
                  className="comic-photo"
                />
              </motion.div>

              <motion.div
                className="comic-panel comic-panel--top-mid"
                initial={{ scale: 0.78, rotate: 4, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 18 }}
              >
                <img
                  src="/images/comic-2.jpg"
                  alt="Jagrati Sharma portrait"
                  className="comic-photo"
                />
              </motion.div>

              <motion.div
                className="comic-panel comic-panel--bottom-left"
                initial={{ scale: 0.78, rotate: -2.5, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.35, type: "spring", stiffness: 260, damping: 18 }}
              >
                <img
                  src="/images/comic-3.jpg"
                  alt="Jagrati Sharma smiling"
                  className="comic-photo comic-photo--saree"
                />
              </motion.div>

              <motion.div
                className="comic-panel comic-panel--right"
                initial={{ scale: 0.82, rotate: 3, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.52, type: "spring", stiffness: 240, damping: 17 }}
              >
                <div className="comic-meme-text" aria-label="why is getting a job SO hard">
                  <div className="comic-meme-row">
                    <span>why</span>
                    <span>is</span>
                  </div>
                  <div className="comic-meme-row">
                    <span>getting</span>
                    <span>a</span>
                  </div>
                  <div className="comic-meme-row">
                    <span>job</span>
                    <span className="comic-meme-so">SO</span>
                  </div>
                  <div className="comic-meme-row comic-meme-row--single">
                    <span>hard</span>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="comic-footer-bar"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.3 }}
            >
              <span className="comic-identity-role">Entering portfolio...</span>
              <button type="button" className="comic-replay-btn" onClick={handleSkip}>
                Enter Site <ArrowRight size={14} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
