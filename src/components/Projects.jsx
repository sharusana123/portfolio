import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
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
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 mb-2">
            04 / Featured Projects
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 220, damping: 20, delay: idx * 0.08 }}
            onClick={() => setSelectedProject(project)}
            className={`group glass-card rounded-2xl overflow-hidden cursor-pointer transition-all hover:-translate-y-1 flex flex-col ${project.borderAccent}`}
          >
            {/* Project Website Preview */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0a0a0f] border-b border-white/10">
              <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out">
                <ProjectPreview projectId={project.id} />
              </div>
              <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-blue-500/30 text-blue-300">
                {project.category}
              </span>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-zinc-300 group-hover:text-white transition-colors">
                View
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>

            {/* Clean Card Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="w-full max-w-xl rounded-2xl bg-[#101015] border border-white/15 overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#0a0a0f] border-b border-white/10">
              <ProjectPreview projectId={selectedProject.id} />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <span className="font-mono text-xs uppercase tracking-wider text-blue-400">
                {selectedProject.category}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1 mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-zinc-400 mb-6">
                {selectedProject.summary}
              </p>

              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Key Highlights
                </h4>
                {selectedProject.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-300"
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
