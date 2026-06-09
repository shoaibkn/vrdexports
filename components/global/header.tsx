"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { PlusCircle } from "@phosphor-icons/react";
import { TextRoll } from "@/components/motion-primitives/text-roll";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const linksContainerRef = useRef<HTMLUListElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  // Toggle state
  const toggleMenu = () => setIsOpen((prev) => !prev);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Initialize GSAP Timeline on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      // 1. Set display: flex and animate panel sliding down
      tl.set(menuRef.current, { display: "flex" })
        .to(menuRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        })
        // 2. Morph lines to a diagonal cross
        .to(
          line1Ref.current,
          {
            rotate: 6.565,
            y: 5,
            scaleX: 1.118,
            duration: 0.4,
            ease: "power2.out",
          },
          "<",
        )
        .to(
          line2Ref.current,
          {
            rotate: -6.565,
            y: -5,
            scaleX: 1.118,
            duration: 0.4,
            ease: "power2.out",
          },
          "<",
        );

      // 3. Stagger dropdown links entry
      if (linksContainerRef.current) {
        tl.fromTo(
          linksContainerRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.4",
        );
      }

      // 4. Fade in footer
      if (footerRef.current) {
        tl.fromTo(
          footerRef.current,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.3",
        );
      }

      timelineRef.current = tl;
    });

    return () => ctx.revert();
  }, []);

  // Control Timeline playback based on isOpen state
  useEffect(() => {
    if (isOpen) {
      timelineRef.current?.play();
    } else {
      timelineRef.current?.reverse();
    }
  }, [isOpen]);

  const navLinks = [
    { name: "Catalog", href: "/catalog", count: "06" },
    { name: "About", href: "/about" },
    { name: "Compliance", href: "/compliance" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`sticky top-4 z-50 w-[calc(100%-2rem)] mx-4 my-4 rounded-[28px] overflow-hidden transition-all duration-300 ${
          isOpen ? "bg-transparent shadow-none" : "bg-neutral-950 text-white shadow-lg"
        }`}
      >
        {/* Background Image Layer */}
        <div 
          className={`absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-300 pointer-events-none ${
            isOpen ? "opacity-0" : "opacity-30"
          }`}
          style={{ backgroundImage: 'url("https://framerusercontent.com/images/vrhxHFTuxnCduP4nljUulqZcuQ.jpg")' }}
        />

        {/* Subtle Dark Gradient Overlay to ensure accessibility and legibility */}
        <div 
          className={`absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-0 transition-opacity duration-300 pointer-events-none ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Animated Grain Overlay Layer */}
        <div
          className={`pointer-events-none absolute z-10 transition-opacity duration-300 ${
            isOpen ? "opacity-0" : "opacity-5"
          }`}
          style={{
            backgroundImage: `url("https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png")`,
            inset: "-200%",
            width: "400%",
            height: "400%",
            willChange: "transform",
            transform: "translateX(-10%) translateY(10%)",
            animation: "noiseAnimation 1.5s steps(4) infinite",
          }}
        />

        <div className="w-full px-4 md:px-10 relative z-20">
          {/* Space between layout: nav items are direct siblings, not grouped together */}
          <div className="flex h-16 items-center justify-between gap-4">
            {/* 1. Logo (linking to Home) */}
            <div className="flex-shrink-0 z-50">
              <Link
                href="/"
                className={`text-lg font-bold tracking-tight select-none transition-colors duration-300 ${
                  isOpen ? "text-foreground" : "text-white"
                }`}
              >
                vrdexports®
              </Link>
            </div>

            {/* 2-5. Navigation Links as direct siblings (hidden on md and sm) */}
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`hidden lg:flex items-start text-[clamp(11px,1.1vw,14px)] font-medium tracking-tight transition-colors duration-200 ${
                    isOpen
                      ? isActive
                        ? "text-brand-red font-semibold"
                        : "text-foreground hover:text-brand-red"
                      : isActive
                        ? "text-brand-red font-semibold"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  <TextRoll className="text-[clamp(11px,1.1vw,14px)] font-medium tracking-tight">
                    {link.name}
                  </TextRoll>
                  {link.count && (
                    <span className="text-[9px] font-mono opacity-60 ml-0.5 -mt-1 select-none">
                      {link.count}
                    </span>
                  )}
                </Link>
              );
            })}

            {/* 6. Custom Menu Button (Two horizontal lines w-20 closing into a box [ X ]) */}
            <div className="flex-shrink-0 z-50">
              <button
                onClick={toggleMenu}
                className="relative flex flex-col justify-center items-center gap-2 h-10 w-20 focus:outline-none cursor-pointer group bg-transparent border-none"
                aria-label="Toggle menu"
              >
                <div
                  ref={line1Ref}
                  className={`w-20 h-[2px] origin-center transition-colors duration-300 ${
                    isOpen ? "bg-foreground" : "bg-white"
                  }`}
                />
                <div
                  ref={line2Ref}
                  className={`w-20 h-[2px] origin-center transition-colors duration-300 ${
                    isOpen ? "bg-foreground" : "bg-white"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* GSAP-Controlled Full-width, 70%-height Dropdown Menu */}
      <div
        ref={menuRef}
        style={{ transform: "translateY(-100%)", display: "none" }}
        className="fixed inset-x-0 top-0 z-40 w-full h-[70vh] bg-background shadow-2xl flex flex-col justify-between pt-24 pb-8 px-4 md:px-10"
      >
        {/* Center Menu Links */}
        <div className="flex-grow flex flex-col justify-center items-center">
          <ul
            ref={linksContainerRef}
            className="flex flex-col items-center justify-center gap-1.5 w-full"
          >
            <li className="relative flex cursor-pointer flex-col items-center overflow-visible">
              <div className="relative flex items-start">
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <TextRoll
                    center
                    className={`text-[clamp(1.75rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] transition-colors duration-200 hover:text-brand-red ${
                      pathname === "/" ? "text-brand-red" : "text-foreground"
                    }`}
                  >
                    Home
                  </TextRoll>
                </Link>
              </div>
            </li>
            {navLinks.map((link) => (
              <li
                key={link.name}
                className="relative flex cursor-pointer flex-col items-center overflow-visible"
              >
                <div className="relative flex items-start">
                  <Link href={link.href} onClick={() => setIsOpen(false)}>
                    <TextRoll
                      center
                      className={`text-[clamp(1.75rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] transition-colors duration-200 hover:text-brand-red ${
                        pathname === link.href
                          ? "text-brand-red"
                          : "text-foreground"
                      }`}
                    >
                      {link.name}
                    </TextRoll>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Footer Telemetry */}
        <div
          ref={footerRef}
          className="w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-foreground/5 text-xs text-muted-foreground font-mono text-[10px] tracking-wider"
        >
          {/* Left Column: Phone & Underlined Email */}
          <div className="flex flex-col items-center md:items-start gap-1.5 text-center md:text-left">
            <a
              href="tel:+915624001234"
              className="hover:underline transition-all duration-200 cursor-pointer text-foreground font-medium"
            >
              +91 (562) 400-1234
            </a>
            <Link
              href="mailto:hello@vrdexports.com"
              className="group text-foreground font-sans font-medium hover:text-brand-red transition-colors inline-flex items-center gap-2 border-b-2 border-transparent hover:border-brand-red pb-0.5 text-[clamp(1.25rem,3.8vw,3rem)]"
            >
              <PlusCircle
                size="1em"
                className="inline-block transition-transform duration-300 group-hover:rotate-90"
                weight="regular"
              />
              <span>hello@vrdexports.com</span>
            </Link>
          </div>

          {/* Center Column: Policy Links */}
          <div className="flex justify-center items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
          </div>

          {/* Right Column: Copyright Watermark */}
          <div className="flex justify-center md:justify-end items-center text-center md:text-right">
            <span>© 2026 vrdexports® Studio</span>
          </div>
        </div>
      </div>
    </>
  );
}
