import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ComicHero from "../components/ComicHero";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Stats from "../components/Stats";
import About from "../components/About";
import Capabilities from "../components/Capabilities";
import Projects from "../components/Projects";
import Research from "../components/Research";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import InteractiveCat from "../components/InteractiveCat";
import PullCord from "../components/PullCord";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showIntro && <ComicHero onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <About />
        <Capabilities />
        <Projects />
        <Research />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <InteractiveCat />
      <PullCord />
    </>
  );
}
