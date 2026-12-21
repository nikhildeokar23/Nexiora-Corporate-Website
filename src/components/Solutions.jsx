import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import solutions from "../data/solutions";

const Solutions = ({ limit }) => {
  const list = limit ? solutions.slice(0, limit) : solutions;
  return (
    <section className="relative bg-midnight-900 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-skyan-300/70">
            Solutions
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-mist sm:text-4xl">
            SMART SOLUTIONS FOR <span className="gradient-text">MODERN BUSINESS</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="group flex items-start gap-4 rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-6 transition-colors hover:border-skyan-400/30"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-midnight-700 text-skyan-300 transition-colors group-hover:bg-accent-gradient group-hover:text-midnight-950">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-mist">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-mist/55">{s.description}</p>
                  <button className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-skyan-300">
                    Learn More <ArrowRight size={13} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
