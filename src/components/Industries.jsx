import { motion } from "framer-motion";
import industries from "../data/industries";

const Industries = () => {
  return (
    <section className="relative bg-midnight-900 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-mist sm:text-4xl">
            TECHNOLOGY ACROSS <span className="gradient-text">INDUSTRIES</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: (i % 5) * 0.06 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-3 rounded-2xl border border-skyan-400/10 bg-midnight-800/40 px-4 py-7 text-center"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-midnight-700 text-skyan-300">
                  <Icon size={20} />
                </div>
                <span className="text-xs font-medium text-mist/70">{ind.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
