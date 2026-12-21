import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, Satellite } from "lucide-react";
import SEO from "../components/SEO";

const NotFound = () => {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-rise-gradient">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative mx-auto max-w-2xl px-5 text-center md:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full glass"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Satellite className="text-skyan-300" size={32} />
            </motion.div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl font-bold text-mist sm:text-6xl"
          >
            404 — <span className="gradient-text">PAGE NOT FOUND</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-md text-mist/60"
          >
            The page you're looking for may have moved or no longer exists.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-9"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-midnight-950 transition-transform hover:scale-105"
            >
              <Home size={16} /> Back to Home
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
