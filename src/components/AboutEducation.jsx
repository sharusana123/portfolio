import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, Lightbulb, Mic, Zap } from "lucide-react";
import { education, profile } from "../data/portfolioData";

const pillars = [
  {
    icon: Mic,
    title: "Passionate Singer",
    desc: "I am a singer and I sing all types of songs, bringing creativity, rhythm, and expression into everything I do.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    desc: "I enjoy learning new technologies, solving problems, and developing useful applications in Java and Full Stack.",
    color: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/20",
  },
  {
    icon: Zap,
    title: "Quick Learner",
    desc: "Always curious and eager to improve my skills, I adapt quickly to new tools, frameworks, and challenges.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: CheckCircle2,
    title: "Dedicated & Responsible",
    desc: "Hardworking and reliable, I focus on completing my work on time and giving my very best in every task.",
    color: "text-blue-300",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
];

export default function AboutEducation() {
  return (
    <section id="about" className="py-24 px-5 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 mb-2">
          01 / About &amp; Education
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Engineering reliable backends &amp; thoughtful products.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Summary & Personal Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="lg:col-span-7 flex flex-col gap-6 h-full"
        >
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white mb-3">
              Professional Summary
            </h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              {profile.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-card rounded-2xl p-5 hover:border-white/20 transition-all group"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${pillar.bg}`}
                  >
                    <Icon className={`w-5 h-5 ${pillar.color}`} />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1.5 group-hover:text-blue-300 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Education + Quick Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5 flex flex-col gap-6 h-full"
        >
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Education</h3>
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-blue-400">
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-zinc-200">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="text-base md:text-lg font-bold text-white">
                    {edu.institution}
                  </h4>
                  <p className="text-sm text-zinc-400">
                    {edu.degree}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Fills remaining column space cleanly */}
          <div className="glass-card rounded-2xl p-5 flex-1 flex flex-col justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-white mb-1.5">
                Beyond Academics
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Alongside my B.Tech studies, I love singing all genres of music, building Java projects, and joining hackathons.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Madurai, India", "Singing", "Java & Full Stack", "Hackathons"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
