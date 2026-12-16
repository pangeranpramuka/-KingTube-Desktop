import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

/**
 * Official KingTube Logo component.
 * Theme-reactive: Tile background dynamically follows the active theme's primary color (bg-primary)
 * just like Flow-Desktop, while keeping the Gold Crown, Bold White K, and Gold Play Button!
 */
export const Logo: React.FC<LogoProps> = ({ className = "", size = 40, showText = false }) => {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <div
        style={{ width: `${size}px`, height: `${size}px` }}
        className="shrink-0 rounded-[22%] bg-primary flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-sm relative overflow-hidden"
      >
        <svg
          viewBox="0 0 1024 1024"
          className="w-full h-full p-1"
        >
          {/* Big Bold Prominent KingTube Crown + K + Play Symbol */}
          <g transform="translate(512, 535) scale(38) translate(-12, -12)">
            {/* Gold Crown */}
            <path d="M7 6.5C8.8 5.6 12.3 5.6 14.1 6.5L15.5 3.5L12.9 5.2L10.8 2.8L8.7 5.2L6.1 3.5Z" fill="#FFC800" />
            <circle cx="6.1" cy="3.1" r="0.75" fill="#FFC800" />
            <circle cx="10.8" cy="2.1" r="0.85" fill="#FFC800" />
            <circle cx="15.5" cy="3.1" r="0.75" fill="#FFC800" />
            {/* Slanted Bold White K */}
            <polygon points="7,7.2 9.8,7 7.2,18 4.4,18" fill="#FFFFFF" />
            <polygon points="9,10.5 17,6.8 12.3,12" fill="#FFFFFF" />
            <polygon points="10.4,11 16.8,18 12.3,18 8.5,13.6" fill="#FFFFFF" />
            {/* Gold Play Triangle */}
            <path d="M16.5 9.5 L20.2 12 L16.5 14.5 Z" fill="#FFC800" />
          </g>
        </svg>
      </div>
      {showText && (
        <span className="font-extrabold text-lg tracking-tight text-chrome-neutral-100">
          KingTube
        </span>
      )}
    </div>
  );
};

export default Logo;
