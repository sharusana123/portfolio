import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, MapPin } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero({ ready }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-grid-pattern"
      style={{ perspective: "1000px" }}
    >
      {/* Clean Subtle Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[580px] h-[380px] bg-blue-600/14 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 w-full text-center space-y-7">
        {/* Step 1: Availability Pill Pop-up */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 14 }}
          animate={
            ready
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.85, y: 14 }
          }
          transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.05 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-zinc-300"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ring-4 ring-emerald-500/15" />
          <span>{profile.availability}</span>
        </motion.div>

        {/* Step 2: Colorful Bold Name with 3D Flip + Pop-up */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.82, rotateX: -35, y: 24 }}
          animate={
            ready
              ? { opacity: 1, scale: 1, rotateX: 0, y: 0 }
              : { opacity: 0, scale: 0.82, rotateX: -35, y: 24 }
          }
          transition={{ type: "spring", stiffness: 210, damping: 18, delay: 0.18 }}
          className="text-5xl sm:text-7xl md:text-8xl font-extrabold uppercase tracking-tight leading-[1.05] bg-gradient-to-r from-white via-blue-300 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(59,130,246,0.32)]"
        >
          {profile.name}
        </motion.h1>

        {/* Step 3: 3D Flipping Role Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45, delay: 0.34 }}
          className="h-10 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, rotateX: -75, y: 10 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: 75, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="text-xl sm:text-2xl font-semibold text-zinc-200"
            >
              {profile.roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Step 4: Simple Summary */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.48 }}
          className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
        >
          Crafting clean{" "}
          <span className="text-blue-300 font-medium">Java &amp; Spring Boot</span>{" "}
          backends,{" "}
          <span className="text-sky-300 font-medium">REST APIs &amp; PostgreSQL</span>{" "}
          databases, Python PDF tools, and smart IoT prototypes.
        </motion.p>

        {/* Step 5: Pop-up CTAs & Quick Info */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 16 }}
          animate={
            ready
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.9, y: 16 }
          }
          transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/25 hover:scale-105 active:scale-95"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 hover:border-blue-500/40 hover:text-white hover:scale-105 active:scale-95 transition-all text-sm font-mono cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-zinc-400" />
            )}
            <span>{copied ? "Copied!" : profile.email}</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 pt-2"
        >
          <MapPin className="w-3.5 h-3.5 text-blue-400" />
          <span>{profile.location} • B.Tech CSBS (7.74 CGPA)</span>
        </motion.div>
      </div>
    </section>
  );
}
