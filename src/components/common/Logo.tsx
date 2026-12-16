import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

/**
 * Official KingTube Logo component. Default size is 40x40 pixels for a clean,
 * compact topbar branding.
 */
export const Logo: React.FC<LogoProps> = ({ className = "", size = 40, showText = false }) => {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <img
        src="/logo.png"
        alt="KingTube"
        width={size}
        height={size}
        style={{ width: `${size}px`, height: `${size}px` }}
        className="shrink-0 rounded-[22%] object-cover transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer max-w-[40px] max-h-[40px]"
      />
      {showText && (
        <span className="font-extrabold text-lg tracking-tight text-chrome-neutral-100">
          KingTube
        </span>
      )}
    </div>
  );
};

export default Logo;
