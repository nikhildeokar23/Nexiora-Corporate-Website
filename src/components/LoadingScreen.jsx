import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogoMark, LogoWordmark } from "./Logo";

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          role="status"
          aria-label="Loading Nexiora"
          className="fixed inset-0 z-999 flex flex-col items-center justify-center bg-midnight-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center gap-4"
          >
            <LogoMark className="h-20 w-auto md:h-24" />
            <LogoWordmark className="h-5 w-auto md:h-6" />
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-midnight-700">
              <motion.div
                className="h-full bg-accent-gradient"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-skyan-300/70">
              Ideas to Impact
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
