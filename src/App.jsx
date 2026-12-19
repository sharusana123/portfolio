import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroOverlay from "./components/IntroOverlay";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import AboutEducation from "./components/AboutEducation";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import CertificationsHackathons from "./components/CertificationsHackathons";
import ContactFooter from "./components/ContactFooter";

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 relative overflow-x-hidden">
      <AnimatePresence>
        {!introDone && <IntroOverlay onComplete={() => setIntroDone(true)} />}
      </AnimatePresence>

      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette
        open={commandOpen}
        onClose={(val) =>
          setCommandOpen(typeof val === "boolean" ? val : !commandOpen)
        }
      />

      <main>
        <Hero ready={introDone} />
        <AboutEducation />
        <Skills />
        <Experience />
        <Projects />
        <CertificationsHackathons />
      </main>

      <ContactFooter />
    </div>
  );
}
