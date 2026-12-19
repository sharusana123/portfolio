import { useEffect } from "react";
import { motion } from "framer-motion";

const letters = "SHARULEKHA G".split("");

export default function IntroOverlay({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] bg-[#050507] flex flex-col items-center justify-center px-6 select-none"
      style={{ perspective: "1000px" }}
    >
      {/* Subtle ambient glow */}
      <div className="absolute w-[480px] h-[480px] bg-blue-600/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-5">
        {/* Step 1: Colorful Bold Name with 3D Flip + Pop-up */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight flex flex-wrap justify-center">
          {letters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ rotateX: -90, scale: 0.5, y: 32, opacity: 0 }}
              animate={{ rotateX: 0, scale: 1, y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: i * 0.05,
              }}
              className={
                char === " "
                  ? "w-3 sm:w-5"
                  : "inline-block bg-gradient-to-r from-white via-blue-300 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(59,130,246,0.35)]"
              }
            >
              {char}
            </motion.span>
          ))}
        </h1>

        {/* Step 2: Thin Expanding Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.75, ease: "easeOut" }}
          className="h-[2px] w-32 mx-auto bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full"
        />

        {/* Step 3: Role Subtitle Pop-up */}
        <motion.p
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 18,
            delay: 1.0,
          }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-blue-300"
        >
          Java Developer
        </motion.p>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-8 text-xs font-mono text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
      >
        Skip intro →
      </button>
    </motion.div>
  );
}
