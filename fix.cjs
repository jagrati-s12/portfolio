const fs = require('fs');
const path = require('path');
const basePath = "C:/Users/sjagr/Documents/vscode/jagrati-portfolio/src";

const aboutPath = path.join(basePath, "components/About.jsx");
let about = fs.readFileSync(aboutPath, 'utf8');
about = about.replace('import { ArrowRight, Github, ExternalLink } from "lucide-react";', 'import { ArrowRight, ExternalLink } from "lucide-react";\nimport { FaGithub as Github } from "react-icons/fa";');
fs.writeFileSync(aboutPath, about);

const footerPath = path.join(basePath, "components/Footer.jsx");
let footer = fs.readFileSync(footerPath, 'utf8');
footer = footer.replace('import { Github, Linkedin, Mail } from "lucide-react";', 'import { Mail } from "lucide-react";\nimport { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";');
fs.writeFileSync(footerPath, footer);
