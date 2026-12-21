import { motion } from "framer-motion";
import { whyChooseUs } from "../data/product";

const WhyChooseUs = () => {
  return (
    <section className="relative bg-midnight-900 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-mist sm:text-4xl">
            WHY <span className="gradient-text">NEXIORA?</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-skyan-400/10 bg-midnight-800/40 p-7"
            >
              <span className="font-display text-3xl font-bold text-skyan-400/30">
                {item.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-mist">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
