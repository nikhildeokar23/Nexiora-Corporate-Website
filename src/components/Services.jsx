import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import services from "../data/services";

const Services = ({ limit }) => {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="relative bg-midnight-900 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-skyan-300/70">
            Expertise
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-mist sm:text-4xl">
            OUR TECHNOLOGY <span className="gradient-text">EXPERTISE</span>
          </h2>
          <p className="mt-4 text-mist/60">
            End-to-end technology services designed to solve complex business challenges.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-skyan-400/10 bg-midnight-800/60 p-6 transition-colors hover:border-skyan-400/40"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-royal-600/0 blur-2xl transition-all duration-500 group-hover:bg-royal-600/25" />
                <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient text-midnight-950 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon size={22} />
                </div>
                <h3 className="relative font-display text-lg font-semibold text-mist">
                  {s.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-mist/55">
                  {s.description}
                </p>
                <div className="relative mt-5 flex items-center gap-1 text-xs font-semibold text-skyan-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:none)]:hidden">
                  Learn more <ArrowUpRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
