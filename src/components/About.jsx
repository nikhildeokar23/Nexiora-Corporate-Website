import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, ShieldCheck, Gem, TrendingUp, ArrowRight } from "lucide-react";
import { values } from "../data/product";
import company from "../data/company";

const icons = [Sparkles, ShieldCheck, Gem, TrendingUp];

const About = () => {
  return (
    <section className="relative bg-midnight-950 py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-mono uppercase tracking-widest text-skyan-300/70">
            About Nexiora
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-mist sm:text-4xl sm:leading-10">
            WE BUILD TECHNOLOGY THAT HELPS BUSINESSES <span className="gradient-text">GROW.</span>
          </h2>
          <p className="mt-5 text-mist/65 leading-relaxed">{company.description}</p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            {values.map((v, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-midnight-800 text-skyan-300 transition-transform group-hover:scale-110">
                    <Icon size={18} />
                  </div>
                  <p className="font-display text-sm font-semibold text-mist">{v.title}</p>
                  <p className="text-xs text-mist/50 mt-1">{v.description}</p>
                </motion.div>
              );
            })}
          </div>

          <Link
            to="/about"
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-skyan-300 hover:text-skyan-200"
          >
            More About NEXIORA <ArrowRight size={15} />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl glass p-8">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <svg viewBox="0 0 300 300" className="relative h-full w-full">
              <defs>
                <linearGradient id="growGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#38d9ff" />
                </linearGradient>
              </defs>
              {[60, 110, 90, 150, 130, 190].map((h, i) => (
                <motion.rect
                  key={i}
                  x={20 + i * 42}
                  width="26"
                  rx="6"
                  fill="url(#growGrad)"
                  initial={{ y: 260, height: 0 }}
                  whileInView={{ y: 260 - h, height: h }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.7, ease: "easeOut" }}
                />
              ))}
              <motion.path
                d="M20 220 L62 190 L104 210 L146 150 L188 165 L230 90"
                stroke="#6ee7ff"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
