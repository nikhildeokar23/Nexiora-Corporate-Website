import { motion } from "framer-motion";
import technologies from "../data/technologies";

const Technologies = () => {
  return (
    <section className="relative bg-midnight-950 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-skyan-300/70">
            Tech Stack
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-mist sm:text-4xl">
            POWERED BY <span className="gradient-text">MODERN TECHNOLOGY</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {technologies.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-skyan-400/10 bg-midnight-800/50 p-5"
            >
              <h3 className="font-display text-sm font-semibold text-skyan-300">
                {cat.category}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {cat.stack.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2 text-sm text-mist/70"
                  >
                    <span className="h-1 w-1 rounded-full bg-skyan-300/60" />
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
