import { motion } from "framer-motion";
import { LogoMark } from "./Logo";

const nodes = [
  { label: "AI", angle: 0 },
  { label: "Cloud", angle: 60 },
  { label: "Software", angle: 120 },
  { label: "Data", angle: 180 },
  { label: "Automation", angle: 240 },
  { label: "Innovation", angle: 300 },
];

const radius = 150;

const HeroVisual = () => {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px] md:max-w-[440px]">
      {/* rising base lines */}
      <svg viewBox="0 0 440 440" className="absolute inset-0 h-full w-full opacity-30">
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx="220"
            cy="220"
            r={90 + i * 45}
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="1"
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38d9ff" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
      </svg>

      {/* orbiting node ring */}
      <div className="absolute inset-0 animate-orbit">
        {nodes.map((n) => {
          const rad = (n.angle * Math.PI) / 180;
          const x = 220 + radius * Math.cos(rad);
          const y = 220 + radius * Math.sin(rad);
          return (
            <div
              key={n.label}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
              style={{ left: `${(x / 440) * 100}%`, top: `${(y / 440) * 100}%` }}
            >
              <div
                className="animate-orbit"
                style={{ animationDirection: "reverse", animationDuration: "30s" }}
              >
                <div className="glass flex h-[46px] w-[46px] items-center justify-center rounded-xl text-[8px] font-mono text-skyan-300 shadow-lg shadow-royal-600/20 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-[10px] md:h-16 md:w-16 md:text-[11px]">
                  {n.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* core */}
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex h-[88px] w-[88px] items-center justify-center rounded-full bg-midnight-900/90 ring-1 ring-skyan-400/30 shadow-2xl shadow-royal-600/40 sm:h-28 sm:w-28 md:h-32 md:w-32"
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-accent-gradient opacity-25 blur-xl" />
        <LogoMark className="h-auto w-[58px] sm:w-[74px] md:w-[84px]" alt="Nexiora" />
      </motion.div>
    </div>
  );
};

export default HeroVisual;
