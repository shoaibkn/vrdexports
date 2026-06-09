"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "loading">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="w-full px-4 md:px-10 py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8 pb-16 border-b border-border">
          
          {/* Column 1: Newsletter & Mission */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo-light-bg.svg"
                alt="VRD Exports Logo"
                width={120}
                height={58}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Agra's premier leather and synthetic footwear manufacturer, exporting craft and precision to global markets since 1998.
            </p>
            <form onSubmit={handleSubscribe} className="flex max-w-md items-center border border-border bg-card/50">
              <input
                type="email"
                placeholder="SUBSCRIBE TO NEWSLETTER"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-foreground placeholder-muted-foreground outline-none border-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex items-center gap-1 bg-primary px-4 py-2.5 font-mono text-[10px] font-bold text-primary-foreground transition-all hover:bg-neutral-200 active:scale-95 border-l border-border"
              >
                {status === "loading" ? "SENDING..." : status === "success" ? "ADDED" : "JOIN"}
              </button>
            </form>
            {status === "success" && (
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                Successfully subscribed to updates.
              </span>
            )}
          </div>

          {/* Column 2: Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2">
            <div>
              <h3 className="font-mono text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-6">
                Navigation
              </h3>
              <ul className="space-y-3 font-mono text-[11px] uppercase tracking-wider">
                <li>
                  <Link href="/" className="text-foreground hover:text-muted-foreground flex items-center gap-1 w-fit">
                    Home <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </Link>
                </li>
                <li>
                  <Link href="/catalog" className="text-foreground hover:text-muted-foreground flex items-center gap-1 w-fit">
                    Footwear Catalog <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-foreground hover:text-muted-foreground flex items-center gap-1 w-fit">
                    Our Factory <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-foreground hover:text-muted-foreground flex items-center gap-1 w-fit">
                    Contact & Address <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-6">
                Headquarters
              </h3>
              <ul className="space-y-3 font-mono text-[10px] text-muted-foreground leading-relaxed uppercase tracking-wider">
                <li className="text-foreground font-semibold">
                  VRD EXPORTS FACTORY UNIT
                </li>
                <li>
                  Industrial Area, Sector 5<br />
                  Sikandra, Agra – 282007<br />
                  Uttar Pradesh, India
                </li>
                <li className="pt-2 text-foreground font-semibold">
                  CONTACT DETAILS
                </li>
                <li>
                  EMAIL: sales@vrdexports.com<br />
                  PHONE: +91 (562) 400-0982
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom copyright & styling */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            <p>© {currentYear} VRD Exports. All rights reserved.</p>
            <p className="opacity-60 text-[9px]">ISO 9001:2015 & LWG-Certified Tannery Sourced Manufacturing</p>
          </div>
          <div className="flex items-center gap-4 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <span>/</span>
            <Link href="/terms" className="hover:text-foreground">
              Terms of Export
            </Link>
          </div>
        </div>

        {/* Large Typography Baseline Logo */}
        <div className="mt-16 w-full select-none overflow-hidden">
          <h2 className="w-full text-center font-bold text-[8vw] md:text-[12vw] leading-none tracking-tighter text-neutral-900/40 select-none pointer-events-none uppercase">
            VRD EXPORTS
          </h2>
        </div>

      </div>
    </footer>
  );
}
