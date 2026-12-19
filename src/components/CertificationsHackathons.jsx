import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { certifications, hackathons } from "../data/portfolioData";

export default function CertificationsHackathons() {
  return (
    <section className="py-20 px-5 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400 mb-2">
          05 / Credentials &amp; Events
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Certifications &amp; Hackathons.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card rounded-2xl p-6 md:p-7"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                Certifications
              </h3>
              <p className="text-xs font-mono text-zinc-500">
                Verified Technical Learning
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-blue-500/30 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-mono text-blue-400">
                    {cert.tag}
                  </span>
                </div>
                <h4 className="text-sm md:text-base font-semibold text-white">
                  {cert.title}
                </h4>
                <p className="text-xs text-zinc-400 mt-1">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hackathons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="glass-card rounded-2xl p-6 md:p-7"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Hackathons</h3>
              <p className="text-xs font-mono text-zinc-500">
                Rapid Prototyping &amp; Teamwork
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {hackathons.map((hack) => (
              <div
                key={hack.title}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-sky-500/30 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-mono text-sky-400">
                    {hack.year}
                  </span>
                </div>
                <h4 className="text-sm md:text-base font-semibold text-white">
                  {hack.title}
                </h4>
                <p className="text-xs text-zinc-400 mt-1">{hack.venue}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
