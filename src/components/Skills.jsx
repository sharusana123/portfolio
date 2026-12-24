import { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolioData";

const accentStyles = {
  cyan: "border-blue-500/30 bg-blue-500/10 text-blue-300",
  emerald: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  violet: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  amber: "border-blue-400/30 bg-blue-400/10 text-blue-200",
};

export default function Skills() {
  const [selected, setSelected] = useState("all");

  const visibleCategories =
    selected === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selected);

  return (
    <section id="skills" className="py-24 px-5 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 mb-2">
            04 / Technical Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Core stack &amp; engineering toolkit.
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelected("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selected === "all"
                ? "bg-white text-black"
                : "bg-white/5 text-zinc-400 border border-white/10 hover:text-white"
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelected(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selected === cat.id
                  ? "bg-white text-black"
                  : "bg-white/5 text-zinc-400 border border-white/10 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-card rounded-2xl p-6 hover:border-white/20 transition-all"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-white">
                {category.label}
              </h3>
              <span className="font-mono text-xs text-zinc-500">
                {category.items.length} skills
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {category.items.map((skill) => (
                <div
                  key={skill.name}
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.06] transition-all"
                >
                  <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                    {skill.name}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                      accentStyles[category.accent]
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
