import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import testimonials from "../data/testimonials";

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[index];
  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative bg-midnight-950 py-24">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 className="font-display text-3xl font-bold text-mist sm:text-4xl">
          WHAT OUR <span className="gradient-text">CLIENTS SAY</span>
        </h2>

        <div className="relative mt-12 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-skyan-400/10 bg-midnight-800/40 p-8 md:p-10"
            >
              <Quote className="mx-auto text-skyan-400/50" size={28} />
              <p className="mt-5 text-lg leading-relaxed text-mist/80">"{current.quote}"</p>
              <div className="mt-6">
                <p className="font-display font-semibold text-mist">{current.name}</p>
                <p className="text-xs text-mist/50">
                  {current.role}, {current.company}
                </p>
                {current.sample && (
                  <span className="mt-2 inline-block text-[10px] font-mono uppercase tracking-wide text-skyan-300/50">
                    Sample testimonial
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-skyan-400/20 text-mist/70 hover:border-skyan-300 hover:text-skyan-300"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-skyan-300" : "w-1.5 bg-mist/20"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-skyan-400/20 text-mist/70 hover:border-skyan-300 hover:text-skyan-300"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
