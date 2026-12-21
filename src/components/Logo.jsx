// Nexiora logo pieces. Assets live in /public:
//   nexiora-icon.webp      – the "N" emblem (transparent background)
//   nexiora-wordmark.webp  – "NEXIORA" lettering, light-on-dark version for the dark theme
// The original full-colour logo (navy lettering on a light background) is
// used for the social-share image (og-image.jpg).

export const LogoMark = ({ className = "h-9 w-auto", alt = "" }) => (
  <img
    src="/nexiora-icon.webp"
    alt={alt}
    width="560"
    height="438"
    className={className}
    draggable="false"
  />
);

export const LogoWordmark = ({ className = "h-4 w-auto", alt = "Nexiora" }) => (
  <img
    src="/nexiora-wordmark.webp"
    alt={alt}
    width="800"
    height="101"
    className={className}
    draggable="false"
  />
);

// Horizontal lock-up: emblem + wordmark (+ optional "Ideas to Impact" line)
const Logo = ({ showTagline = true, size = "md" }) => {
  const sizes = {
    md: { mark: "h-9 md:h-11", word: "h-[15px] md:h-[19px]", tag: "text-[8px] md:text-[9px]" },
    lg: { mark: "h-11 md:h-12", word: "h-[18px] md:h-[22px]", tag: "text-[9px] md:text-[10px]" },
  }[size];

  return (
    <span className="flex items-center gap-2.5 md:gap-3">
      <LogoMark className={`${sizes.mark} w-auto shrink-0`} />
      <span className="flex flex-col leading-none">
        <LogoWordmark className={`${sizes.word} w-auto`} />
        {showTagline && (
          <span
            className={`mt-1.5 whitespace-nowrap font-mono ${sizes.tag} tracking-[0.34em] text-skyan-300/70`}
          >
            IDEAS TO IMPACT
          </span>
        )}
      </span>
    </span>
  );
};

export default Logo;
