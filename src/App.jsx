import { lazy, Suspense, useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroOverlay from "./components/IntroOverlay";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const CommandPalette = lazy(() => import("./components/CommandPalette"));
const AboutEducation = lazy(() => import("./components/AboutEducation"));
const Projects = lazy(() => import("./components/Projects"));
const Experience = lazy(() => import("./components/Experience"));
const Skills = lazy(() => import("./components/Skills"));
const CertificationsHackathons = lazy(() =>
  import("./components/CertificationsHackathons")
);
const ContactFooter = lazy(() => import("./components/ContactFooter"));

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 relative overflow-x-hidden">
      <AnimatePresence>
        {!introDone && <IntroOverlay onComplete={() => setIntroDone(true)} />}
      </AnimatePresence>

      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onClose={(val) =>
              setCommandOpen(typeof val === "boolean" ? val : !commandOpen)
            }
          />
        </Suspense>
      )}

      <main>
        <Hero ready={introDone} />
        <Suspense fallback={null}>
          <AboutEducation />
          <Projects />
          <Experience />
          <Skills />
          <CertificationsHackathons />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <ContactFooter />
      </Suspense>
    </div>
  );
}
