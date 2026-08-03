import React from "react";

interface SunriseLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "dark-bg" | "light-bg";
}

export const SunriseLogo: React.FC<SunriseLogoProps> = ({
  className = "",
  size = "md",
  variant = "dark-bg"
}) => {
  const heightClasses = {
    sm: "h-9",
    md: "h-11",
    lg: "h-14"
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${heightClasses[size]} ${className}`}>
      {/* Official Sunrise Globe & Swoosh Graphic SVG */}
      <svg
        viewBox="0 0 200 120"
        className="h-full w-auto flex-shrink-0 filter drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Globe Dots Matrix */}
        <circle cx="90" cy="30" r="4.5" fill="#F59E0B" />
        <circle cx="102" cy="32" r="4" fill="#F59E0B" />
        <circle cx="112" cy="36" r="3.5" fill="#F59E0B" />

        <circle cx="78" cy="42" r="4.5" fill="#F59E0B" />
        <circle cx="90" cy="44" r="5" fill="#F59E0B" />
        <circle cx="102" cy="46" r="4.5" fill="#F59E0B" />

        <circle cx="70" cy="56" r="5" fill="#F59E0B" />
        <circle cx="84" cy="58" r="5.5" fill="#F59E0B" />
        <circle cx="98" cy="60" r="5" fill="#F59E0B" fillOpacity="0.9" />

        <circle cx="66" cy="72" r="5" fill="#F59E0B" />
        <circle cx="80" cy="74" r="5.5" fill="#F59E0B" />

        <circle cx="68" cy="88" r="4" fill="#F59E0B" />
        <circle cx="82" cy="90" r="4.5" fill="#F59E0B" />

        {/* Dynamic Curved Swoosh Orbital Line */}
        <path
          d="M 40 75 C 40 40, 110 32, 160 48 C 120 38, 55 46, 52 82 C 50 102, 95 105, 120 100 C 85 106, 40 98, 40 75 Z"
          fill="#F97316"
        />
      </svg>

      {/* Typography: SUNRISE & ISO 9001:2015 Tagline */}
      <div className="flex flex-col justify-center">
        <span className="font-black text-xl sm:text-2xl tracking-wider text-[#EF4444] font-sans leading-none drop-shadow-sm">
          SUNRISE
        </span>
        <span className="text-[10px] sm:text-[11px] font-bold text-[#F59E0B] tracking-widest leading-tight mt-0.5">
          ISO 9001:2015
        </span>
      </div>
    </div>
  );
};
