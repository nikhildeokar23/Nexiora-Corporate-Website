const Marquee = ({ text, reverse = false, className = "" }) => (
  <div className={`overflow-hidden ${className}`}>
    <div className={`flex whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
      {[0, 1].map((i) => (
        <span
          key={i}
          className="mx-6 shrink-0 font-display text-4xl md:text-6xl font-bold tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(110,231,255,0.35)]"
          aria-hidden={i === 1}
        >
          {text}
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
