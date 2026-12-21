import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-rise-gradient py-24">
      <div className="absolute inset-0 grid-bg opacity-30" />
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute h-px w-full bg-linear-to-r from-transparent via-skyan-400/40 to-transparent"
          style={{ top: `${20 + i * 20}%` }}
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
        />
      ))}

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl font-bold leading-tight text-mist sm:text-5xl sm:leading-none"
        >
          READY TO MAKE YOUR <span className="gradient-text">NEXT MOVE?</span>
        </motion.h2>
        <p className="mx-auto mt-5 max-w-xl text-mist/65">
          Let's turn your ideas and business challenges into technology that creates
          measurable impact.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-7 py-3.5 text-sm font-semibold text-midnight-950 transition-transform hover:scale-105"
          >
            Start a Conversation
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-skyan-400/30 px-7 py-3.5 text-sm font-semibold text-mist hover:border-skyan-300 hover:text-skyan-300"
          >
            Request a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
