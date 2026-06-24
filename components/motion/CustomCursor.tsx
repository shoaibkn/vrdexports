"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [hoveredEl, setHoveredEl] = useState<HTMLElement | null>(null);
  const [hoveredRect, setHoveredRect] = useState<DOMRect | null>(null);
  const [hoveredRadius, setHoveredRadius] = useState("50%");
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Outer ring spring physics (slight lag/smoothness for gooey stretching)
  const outerSpringConfig = { damping: 30, stiffness: 220, mass: 0.8 };
  const outerX = useSpring(mouseX, outerSpringConfig);
  const outerY = useSpring(mouseY, outerSpringConfig);

  // Inner dot spring physics (faster/tight follow)
  const innerSpringConfig = { damping: 40, stiffness: 800, mass: 0.15 };
  const innerX = useSpring(mouseX, innerSpringConfig);
  const innerY = useSpring(mouseY, innerSpringConfig);

  useEffect(() => {
    // Check if the device has hover capabilities (desktop)
    const mediaQuery = window.matchMedia("(hover: hover)");
    setIsMobile(!mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsMobile(!e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else {
      mediaQuery.addListener(handleMediaChange);
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!hoveredEl) {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactive = target.closest("a, button, [role='button']") as HTMLElement || 
        (window.getComputedStyle(target).cursor === "pointer" ? target : null);

      if (interactive && (interactive.closest(".no-cursor-snap") || interactive.classList.contains("no-cursor-snap"))) {
        setHoveredEl(null);
      } else {
        setHoveredEl(interactive);
      }
    };

    const handleMouseOut = () => {
      setHoveredEl(null);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else {
        mediaQuery.removeListener(handleMediaChange);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, hoveredEl, mouseX, mouseY]);

  // Track hovered element bounds
  useEffect(() => {
    if (!hoveredEl) {
      setHoveredRect(null);
      return;
    }

    const updateRect = () => {
      const rect = hoveredEl.getBoundingClientRect();
      setHoveredRect(rect);
      
      const style = window.getComputedStyle(hoveredEl);
      const rawRadius = style.borderRadius;
      
      // Enforce a minimum premium rounded corner (at least 16px) for the morph bubble
      // while preserving pill shapes (e.g. rounded-full or fully round buttons).
      if (rawRadius && (rawRadius.includes("50%") || rawRadius.includes("%") || parseInt(rawRadius) >= 20)) {
        setHoveredRadius(rawRadius);
      } else {
        setHoveredRadius("16px");
      }

      // Set mouse spring target to element center when snapping
      mouseX.set(rect.left + rect.width / 2);
      mouseY.set(rect.top + rect.height / 2);
    };

    updateRect();
    
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("resize", updateRect);
    
    return () => {
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("resize", updateRect);
    };
  }, [hoveredEl, mouseX, mouseY]);

  // Add focus class to the hovered element
  useEffect(() => {
    if (!hoveredEl) return;
    
    hoveredEl.classList.add("cursor-focus-highlight");
    
    return () => {
      hoveredEl.classList.remove("cursor-focus-highlight");
    };
  }, [hoveredEl]);

  if (isMobile || !isVisible) return null;

  // Determine size and border radius of the outer circle
  const targetWidth = hoveredRect ? hoveredRect.width + 12 : 24;
  const targetHeight = hoveredRect ? hoveredRect.height + 8 : 24;
  const targetBorderRadius = hoveredRect ? hoveredRadius : "50%";

  return (
    <>
      {/* Global CSS to hide the default browser cursor and add premium focus animations */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (hover: hover) {
              html, body, a, button, [role="button"], select, input, textarea {
                cursor: none !important;
              }
            }
            .cursor-focus-highlight {
              transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), color 0.3s ease !important;
              transform: scale(1.05) !important;
              z-index: 50 !important;
            }
            .cursor-focus-highlight * {
              color: var(--hover-color, #E73237) !important;
              transition: color 0.3s ease !important;
            }
          `,
        }}
      />

      {/* SVG Gooey Filter Provider */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="absolute w-0 h-0 pointer-events-none select-none"
        version="1.1"
      >
        <defs>
          <filter id="SkiperGooeyFilter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
              result="gooey"
            />
            <feBlend in="SourceGraphic" in2="gooey" />
          </filter>
        </defs>
      </svg>

      {/* Gooey Cursor Container - elevated to z-[9999] to sit above sticky headers */}
      <div
        className="fixed inset-0 pointer-events-none z-[9999] opacity-75"
        style={{
          filter: "url(#SkiperGooeyFilter)",
        }}
      >
        {/* Inner Dot - fades out and scales to 0 when morphing onto elements */}
        <motion.div
          className="fixed top-0 left-0 w-3 h-3 bg-brand-red rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            x: innerX,
            y: innerY,
          }}
          animate={{
            scale: hoveredRect ? 0 : 1,
            opacity: hoveredRect ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />

        {/* Outer Circle / Morphing Border - stretches on move, morphs and wraps targets on hover */}
        <motion.div
          className="fixed top-0 left-0 bg-brand-red rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            x: outerX,
            y: outerY,
          }}
          animate={{
            width: targetWidth,
            height: targetHeight,
            borderRadius: targetBorderRadius,
            backgroundColor: hoveredRect ? "rgba(231, 50, 55, 0.15)" : "rgba(231, 50, 55, 1)",
            borderWidth: hoveredRect ? 2 : 0,
            borderColor: "rgba(231, 50, 55, 1)",
            borderStyle: "solid",
          }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
        />
      </div>
    </>
  );
}
