import { motion } from "framer-motion";
import { Cpu, Database, GraduationCap, Layers, Server } from "lucide-react";
import { education, profile } from "../data/portfolioData";

const pillars = [
  {
    icon: Server,
    title: "Java & Spring Boot",
    desc: "Building modular OOP architectures, RESTful APIs, authentication flows, and exception-safe backend logic.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Database,
    title: "SQL & PostgreSQL",
    desc: "Designing normalized schemas, optimizing JDBC/SQL queries, and managing 100+ structured records cleanly.",
    color: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/20",
  },
  {
    icon: Layers,
    title: "Python & UI/UX",
    desc: "Developing Python PDF processing functions and refining intuitive user interfaces for smoother workflows.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: Cpu,
    title: "IoT & Hardware",
    desc: "Integrating ESP32, GPS, and multi-sensor pipelines for real-time smart monitoring prototypes.",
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Summary & Engineering Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white mb-3">
              Professional Summary
            </h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              {profile.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <h4 className="text-base font-semibold text-white mb-1.5 group-hover:text-blue-300 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5 glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Education</h3>
                <p className="text-xs text-zinc-500 font-mono">
                  Academic Foundation
                </p>
              </div>
            </div>

            <div className="space-y-6 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-7">
                  <span
                    className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                      edu.highlight
                        ? "bg-blue-400 border-blue-950 ring-4 ring-blue-500/20"
                        : "bg-zinc-800 border-zinc-600"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] text-blue-400">
                      {edu.period}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-zinc-200">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="text-sm md:text-base font-semibold text-white">
                    {edu.institution}
                  </h4>
                  <p className="text-xs md:text-sm text-zinc-300 mt-0.5">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
