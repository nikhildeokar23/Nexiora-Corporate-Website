import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import product from "../data/product";

const Products = () => {
  return (
    <section className="relative overflow-hidden bg-midnight-950 py-24">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block rounded-full border border-skyan-400/30 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-skyan-300">
              Sample Product
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-mist sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-4 max-w-xl text-mist/60 leading-relaxed">{product.tagline}</p>
            <button className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-midnight-950 transition-transform hover:scale-105">
              Explore Product <ArrowRight size={16} />
            </button>
            <p className="mt-4 text-[11px] text-mist/35">
              * Sample/demo product shown for illustration — replace with your live product in
              src/data/product.js
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 rounded-3xl glass p-6"
          >
            {product.modules.map((m, i) => (
              <motion.div
                key={m}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-skyan-400/10 bg-midnight-800/70 px-4 py-4 text-center text-sm font-medium text-mist/80"
              >
                {m}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Products;
