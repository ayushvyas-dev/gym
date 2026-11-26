import React from "react";
import { cn } from "@/lib/utils";

interface GymarkLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  stacked?: boolean;
}

export function GymarkLogo({
  className,
  size = "md",
  stacked = false,
}: GymarkLogoProps) {
  const iconSizes = {
    sm: "h-6 w-6",
    md: "h-7 w-7",
    lg: "h-12 w-12",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 select-none",
        stacked && "flex-col gap-1.5",
        className
      )}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSizes[size], "shrink-0")}
        aria-hidden="true"
      >
        <path
          d="M11 8L41 8L35 16L18 16L13 28L25 28L27 23H20L23 18H36L29 36H6L11 8Z"
          fill="#E21B2D"
        />
        <path
          d="M14 11L38 11L34 15H17L12 31H27L29 25H23L24 22H33L28 34H9L14 11Z"
          fill="url(#gymark-chrome)"
          fillOpacity="0.45"
        />
        <defs>
          <linearGradient
            id="gymark-chrome"
            x1="9"
            y1="11"
            x2="38"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#444444" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <span
        className={cn(
          "font-display-italic tracking-tight leading-none",
          textSizes[size]
        )}
      >
        <span className="text-gym-red">GYM</span>
        <span className="text-gym-white">ARK</span>
      </span>
    </span>
  );
}

