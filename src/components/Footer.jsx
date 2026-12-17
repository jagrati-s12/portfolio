import { personal } from "../data/personal";
import { Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-left">
          <div className="footer-name">© {new Date().getFullYear()} {personal.name}</div>
          <div className="footer-tagline">Software • AI/ML • Research</div>
          <div className="footer-built">Built with React + Vite</div>
        </div>

        <div className="footer-right">
          <a href={personal.links.github} target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer" className="footer-icon" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href={`mailto:${personal.links.email}`} className="footer-icon" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
