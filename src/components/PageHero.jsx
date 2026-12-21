import { motion } from "framer-motion";

const PageHero = ({ eyebrow, title, subtitle }) => (
  <section className="relative overflow-hidden bg-rise-gradient py-20 md:py-28">
    <div className="absolute inset-0 grid-bg opacity-30" />
    <div className="absolute -top-32 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-royal-600/20 blur-[110px]" />
    <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs font-mono uppercase tracking-widest text-skyan-300/70"
      >
        {eyebrow}
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-3 font-display text-3xl font-bold leading-tight text-mist sm:text-5xl sm:leading-none"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-mist/60"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  </section>
);

export default PageHero;
