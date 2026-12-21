import { motion } from "framer-motion";
import { process } from "../data/product";

const Process = () => {
  return (
    <section className="relative bg-midnight-950 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-skyan-300/70">
            Our Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-mist sm:text-4xl">
            FROM IDEA TO <span className="gradient-text">IMPACT</span>
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-skyan-400/15 lg:block" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {process.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="relative rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-7"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-xs text-skyan-300/70">{step.number}</span>
                  <div className="h-px flex-1 bg-skyan-400/15" />
                </div>
                <h3 className="font-display text-lg font-semibold text-mist">{step.title}</h3>
                <p className="mt-2 text-sm text-mist/55">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
