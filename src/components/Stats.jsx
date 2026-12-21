import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import company from "../data/company";

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-mist sm:text-5xl">
      {count}
      <span className="gradient-text">{suffix}</span>
    </span>
  );
};

const Stats = () => {
  return (
    <section className="relative border-y border-skyan-400/10 bg-midnight-900 py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center font-display text-2xl font-semibold tracking-tight text-mist sm:text-3xl"
        >
          BUILT FOR GROWTH. <span className="gradient-text">DESIGNED FOR IMPACT.</span>
        </motion.p>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {company.statistics.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <Counter value={s.value} suffix={s.suffix} />
              <span className="mt-2 text-xs uppercase tracking-widest text-mist/50">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-center text-[11px] text-mist/35">
          * Sample figures shown for demonstration — replace with verified company data in
          src/data/company.js
        </p>
      </div>
    </section>
  );
};

export default Stats;
