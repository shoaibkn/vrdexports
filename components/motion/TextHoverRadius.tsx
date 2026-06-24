"use client";

import React, { useEffect } from "react";

interface TextHoverRadiusProps {
  radius?: number;
  color?: string;
  enabled?: boolean;
}

export function TextHoverRadius({
  radius = 120,
  color = "#E73237",
  enabled = true,
}: TextHoverRadiusProps) {
  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.style.setProperty("--hover-radius", `${radius}px`);
    root.style.setProperty("--hover-color", color);

    const handleMouseMove = (e: MouseEvent) => {
      root.style.setProperty("--mouse-x", `${e.clientX}px`);
      root.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [radius, color, enabled]);

  if (!enabled) return null;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
          @supports (-webkit-background-clip: text) or (background-clip: text) {
            h1:not(header *):not(.no-radius-hover *):not([class*="no-radius-hover"]),
            h2:not(header *):not(.no-radius-hover *):not([class*="no-radius-hover"]),
            h3:not(header *):not(.no-radius-hover *):not([class*="no-radius-hover"]),
            h4:not(header *):not(.no-radius-hover *):not([class*="no-radius-hover"]),
            h5:not(header *):not(.no-radius-hover *):not([class*="no-radius-hover"]),
            h6:not(header *):not(.no-radius-hover *):not([class*="no-radius-hover"]),
            p:not(header *):not(.no-radius-hover *):not([class*="no-radius-hover"]),
            a:not(header *):not(.no-radius-hover *):not([class*="bg-"]):not([class*="py-"]):not([class*="rounded-"]):not([class*="no-radius-hover"]) {
              background-image: radial-gradient(
                circle var(--hover-radius, 120px) at var(--mouse-x, -1000px) var(--mouse-y, -1000px),
                var(--hover-color, #E73237) 99.9%,
                currentColor 100%
              );
              background-attachment: fixed;
              -webkit-background-clip: text;
              background-clip: text;
              -webkit-text-fill-color: transparent;
            }
          }
        `,
      }}
    />
  );
}
