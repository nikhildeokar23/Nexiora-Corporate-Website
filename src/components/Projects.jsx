import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import projects from "../data/projects";

const Projects = () => {
  return (
    <section className="relative bg-midnight-950 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-skyan-300/70">
            Case Studies
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-mist sm:text-4xl">
            BUILT TO SOLVE REAL <span className="gradient-text">BUSINESS PROBLEMS</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 2) * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-7"
            >
              {p.sample && (
                <span className="absolute right-5 top-5 rounded-full border border-skyan-400/30 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wide text-skyan-300/70">
                  Sample
                </span>
              )}
              <span className="text-xs font-mono uppercase tracking-widest text-skyan-300/70">
                {p.category}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-mist">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist/55">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-midnight-700 px-3 py-1 text-[11px] font-mono text-mist/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <button className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-skyan-300 opacity-70 transition-opacity group-hover:opacity-100">
                View Case Study <ArrowUpRight size={13} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
