import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { projects } from "../data/portfolioData";
import ProjectPreview from "./ProjectPreview";

const filters = ["All", "Java & Backend", "IoT & Hardware"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-5 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 mb-2">
            02 / Featured Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Selected work.
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeFilter === filter
                  ? "bg-white text-black"
                  : "bg-white/5 text-zinc-400 border border-white/10 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Editorial One-After-Another Showcase */}
      <div className="space-y-24">
        {visibleProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.05 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Left Side: Bold Editorial Title, Summary, Pills & Explore CTA */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
                {project.title}
              </h3>

              <div className="space-y-4 text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl">
                <p>{project.tagline}</p>
                <p>{project.summary}</p>
              </div>

              {/* Uppercase Monospace Stack Pills */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono uppercase tracking-wider px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Circular Arrow + EXPLORE CASE STUDY */}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group inline-flex items-center gap-4 text-xs font-mono uppercase tracking-[0.2em] text-white hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center group-hover:border-blue-400 group-hover:bg-blue-500/10 transition-all">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <span>Explore Case Study</span>
                </button>
              </div>
            </div>

            {/* Right Side: Tilted Floating Device App Frame */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
              <div className="absolute inset-0 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
              <div
                onClick={() => setSelectedProject(project)}
                className="relative w-full max-w-[340px] rounded-[28px] border-[6px] border-zinc-800/90 shadow-[0_30px_80px_rgba(0,0,0,0.8)] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-500 ease-out cursor-pointer"
              >
                <ProjectPreview projectId={project.id} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="w-full max-w-xl rounded-2xl bg-[#101015] border border-white/15 overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 z-10 p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 md:p-8">
              <span className="font-mono text-xs uppercase tracking-wider text-blue-400">
                {selectedProject.category}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mt-1 mb-3">
                {selectedProject.title}
              </h3>
              <p className="text-sm md:text-base text-zinc-400 mb-6 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Key Highlights
                </h4>
                {selectedProject.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-sm md:text-base text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
