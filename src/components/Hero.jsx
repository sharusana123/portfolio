import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero({ ready }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[620px] h-[380px] bg-blue-600/12 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-8 w-full text-center space-y-6">
        {/* Clean Bold Two-Line Hero */}
        <motion.h1
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={
            ready
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 24, scale: 0.96 }
          }
          transition={{ type: "spring", stiffness: 210, damping: 20, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.08]"
        >
          <span className="block bg-gradient-to-r from-sky-400 via-teal-300 to-violet-400 bg-clip-text text-transparent">
            Hi, I&apos;m Sharulekha.
          </span>
          <span className="block mt-1 bg-gradient-to-r from-sky-400 via-teal-300 to-violet-400 bg-clip-text text-transparent">
            I build Java apps.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto"
        >
          I build web applications with a focus on clean, reliable Java code.
        </motion.p>

        {/* Clean CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 14 }}
          animate={
            ready
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.92, y: 14 }
          }
          transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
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
      </div>
    </section>
  );
}
