import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import HeroVisual from "./HeroVisual";

const words = ["WE BUILD", "WE INNOVATE", "WE AUTOMATE", "WE SCALE"];

const useTypewriter = (list, speed = 90, pause = 1400) => {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = list[index % list.length];
    let timeout;

    if (!deleting && display.length < current.length) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), speed);
    } else if (!deleting && display.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && display.length > 0) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length - 1)), speed / 2);
    } else if (deleting && display.length === 0) {
      setDeleting(false);
      setIndex((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [display, deleting, index, list, speed, pause]);

  return display;
};

const Hero = () => {
  const typed = useTypewriter(words);

  return (
    <section className="relative overflow-hidden bg-rise-gradient">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-royal-600/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono tracking-wider text-skyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-skyan-300 animate-pulse-glow" />
            AN INDIAN TECHNOLOGY COMPANY, BUILT FOR THE WORLD
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-mist sm:text-5xl lg:text-6xl sm:leading-none lg:leading-none">
            IDEAS{" "}
            <span className="gradient-text">TO IMPACT.</span>
          </h1>

          <div className="mt-5 h-10 font-mono text-xl font-medium text-skyan-300 sm:text-2xl">
            {typed}
            <span className="ml-1 inline-block h-6 w-[2px] animate-pulse-glow bg-skyan-300 align-middle" />
          </div>

          <p className="mt-3 max-w-xl font-display text-xl text-mist/90 sm:text-2xl">
            Technology That Moves Businesses Forward.
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist/65">
            NEXIORA helps businesses transform ideas into scalable digital
            products through software engineering, artificial intelligence, cloud solutions
            and digital innovation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-midnight-950 transition-transform hover:scale-105"
            >
              Explore Our Services <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-skyan-400/30 px-6 py-3.5 text-sm font-semibold text-mist transition-colors hover:border-skyan-300 hover:text-skyan-300"
            >
              Talk to Our Experts
            </Link>
          </div>

          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-skyan-300/80 transition-colors hover:text-skyan-300"
          >
            Discover NEXIORA <ChevronRight size={15} />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
