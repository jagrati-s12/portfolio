import { useState, useRef } from "react";
import { personal } from "../data/personal";
import { Mail, Volume2, VolumeX } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import "./FooterVideo.css";

const LYRIC_CUES = [
  { start: 0, text: "BYE BYE BYE" },
  { start: 2.2, text: "DON'T WANT TO BE A FOOL FOR YOU" },
  { start: 4.6, text: "JUST ANOTHER PLAYER IN YOUR GAME FOR TWO" },
  { start: 7.4, text: "YOU MAY HATE ME, BUT IT AIN'T NO LIE" },
  { start: 10.2, text: "BABY BYE BYE BYE" },
];

function getLyricForTime(time) {
  let current = LYRIC_CUES[0].text;
  for (const cue of LYRIC_CUES) {
    if (time >= cue.start) {
      current = cue.text;
    }
  }
  return current;
}

export default function Footer() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [lyric, setLyric] = useState(LYRIC_CUES[0].text);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !muted;
    videoRef.current.muted = nextMuted;
    if (!nextMuted) {
      videoRef.current.play().catch(() => {});
    }
    setMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const next = getLyricForTime(videoRef.current.currentTime);
    if (next !== lyric) {
      setLyric(next);
    }
  };

  return (
    <footer className="footer footer--compact">
      <div className="footer-video-wrap">
        <div className="footer-snowfall" />
        <div className="footer-bye-lyric">{lyric}</div>

        <div className="deadpool-walker" aria-label="Deadpool dancing across the snow">
          <div className="deadpool-crop-box">
            <video
              ref={videoRef}
              className="deadpool-crop-video"
              src="/videos/deadpool-bye.mp4"
              autoPlay
              loop
              muted={muted}
              playsInline
              onTimeUpdate={handleTimeUpdate}
            />
          </div>
        </div>

        <button
          type="button"
          className="footer-video-mute"
          onClick={toggleMute}
          aria-label={muted ? "Unmute sound" : "Mute sound"}
        >
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>

      <div className="container">
        <div className="footer-single-line">
          © {new Date().getFullYear()} {personal.name} • Software • AI/ML • Research
        </div>

        <div className="footer-right">
          <a href={personal.links.github} target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${personal.links.email}`} className="footer-icon" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
