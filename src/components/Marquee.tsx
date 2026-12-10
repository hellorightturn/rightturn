"use client";

import React from "react";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  repeat?: number;
  durationSeconds?: number;
  children: React.ReactNode;
}

export function Marquee({
  reverse = false,
  pauseOnHover = true,
  repeat = 4,
  durationSeconds = 28,
  className = "",
  children,
  ...props
}: MarqueeProps) {
  const trackCount = Math.max(2, repeat);

  return (
    <div
      {...props}
      style={
        {
          "--marquee-duration": `${durationSeconds}s`,
          "--marquee-gap": "1rem",
        } as React.CSSProperties
      }
      className={`group flex w-full overflow-hidden py-1 ${className}`}
    >
      {Array.from({ length: trackCount }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden={idx > 0}
          style={{ animationDuration: `${durationSeconds}s` }}
          className={`rt-marquee-track ${
            reverse ? "rt-marquee-track-reverse" : ""
          } ${pauseOnHover ? "rt-marquee-pause-on-hover" : ""}`}
        >
          {children}
        </div>
      ))}
    </div>
  );
}