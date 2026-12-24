import { motion } from "framer-motion";
import { Briefcase, ExternalLink, MapPin } from "lucide-react";
import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-5 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 mb-2">
          03 / Professional Experience
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Hands-on industry &amp; product experience.
        </h2>
      </motion.div>

      <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-6 before:top-4 before:bottom-4 before:w-[1px] before:bg-gradient-to-b before:from-blue-500/60 before:via-white/15 before:to-transparent">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.role + exp.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="md:pl-16 relative"
          >
            {/* Timeline Node */}
            <div className="hidden md:flex absolute left-[15px] top-7 w-5 h-5 rounded-full bg-[#0a0a0f] border-2 border-blue-400 items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.45)]">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            </div>

            <div className="glass-card rounded-2xl p-6 md:p-7 hover:border-white/20 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1">
                    <h3 className="text-lg md:text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      {exp.type}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-zinc-400">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2 mb-5">
                {exp.highlights.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm md:text-base text-zinc-400 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/10 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {exp.links && (
                  <div className="flex flex-wrap items-center gap-2">
                    {exp.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 hover:bg-blue-500/20 hover:text-white transition-all"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
