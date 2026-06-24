"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useState } from "react";

export function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "loading">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
    }, 1200);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-neutral-250/30 bg-[#fafafa] pt-20">
      <div className="w-full px-4 md:px-10 max-w-[1400px] mx-auto">
        
        {/* Main Footer Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 pb-20">
          
          {/* Left Column: Mission Quote, Team Avatar, Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-col gap-8">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-neutral-800 leading-relaxed max-w-xl">
                Whether you're looking to launch a custom footwear line, scale private label production, or optimize your global export supply chain, we're here to help.
              </h3>
              
              {/* Profile Block */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-neutral-200 border border-neutral-300">
                  <Image
                    src="/christopher-miller.png"
                    alt="Christopher Miller"
                    fill
                    className="object-cover grayscale"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-neutral-950 leading-none">Christopher Miller</span>
                  <span className="text-[10px] text-neutral-500 mt-1">Supply Chain Director at VRD Exports</span>
                </div>
              </div>
            </div>

            {/* Separator / Plus Sign & Contact Info */}
            <div className="flex flex-col gap-6 mt-16 lg:mt-24">
              <div className="text-neutral-300 font-light text-xl select-none">+</div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">General Inquiries</span>
                <a 
                  href="tel:+915624000982" 
                  className="text-lg sm:text-xl font-bold text-neutral-950 hover:text-neutral-700 transition-colors w-fit"
                >
                  +91 (562) 400-0982
                </a>
                <a 
                  href="mailto:info@vrdexports.in" 
                  className="text-xl sm:text-3xl font-black text-neutral-950 hover:text-neutral-800 transition-colors w-fit underline underline-offset-4 decoration-2"
                >
                  info@vrdexports.in
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Newsletter, Nav Links, Huge Logo */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-16">
            
            {/* Newsletter Section */}
            <div className="flex flex-col gap-6">
              <h4 className="text-xl font-black text-neutral-950 uppercase tracking-tight">Newsletter</h4>
              
              <form onSubmit={handleSubscribe} className="flex flex-col gap-6 w-full max-w-md">
                <div className="flex flex-col border-b border-neutral-200 pb-2 focus-within:border-neutral-950 transition-colors">
                  <label htmlFor="footer-name" className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                    Your name *
                  </label>
                  <input
                    type="text"
                    id="footer-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={status === "loading"}
                    className="bg-transparent pt-1 text-sm text-neutral-950 outline-none placeholder:text-neutral-350 w-full"
                    placeholder="John Doe"
                  />
                </div>

                <div className="flex flex-col border-b border-neutral-200 pb-2 focus-within:border-neutral-950 transition-colors">
                  <label htmlFor="footer-email" className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="footer-email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading"}
                    className="bg-transparent pt-1 text-sm text-neutral-950 outline-none placeholder:text-neutral-350 w-full"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="flex items-center gap-4 mt-2">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-black hover:bg-neutral-800 text-white px-5 py-2.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-3 transition-all active:scale-[0.98] select-none cursor-pointer"
                  >
                    <span>{status === "loading" ? "Subscribing..." : "Subscribe"}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </button>
                  {status === "success" && (
                    <span className="font-mono text-[9px] text-green-600 uppercase tracking-widest animate-in fade-in slide-in-from-left-2 duration-300">
                      Added to newsletter list.
                    </span>
                  )}
                </div>
              </form>
              
              <p className="text-[10px] text-neutral-450 leading-relaxed max-w-sm mt-2">
                Join our newsletter and stay updated on the latest trends in footwear manufacturing and export logistics.
              </p>
            </div>

            {/* Links and Huge Logo */}
            <div className="flex flex-col gap-16">
              
              {/* Navigation Grid */}
              <div className="grid grid-cols-2 gap-8">
                
                {/* Nav Links */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-300 font-light text-sm select-none">+</span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400 font-bold">Navigation</span>
                  </div>
                  <ul className="flex flex-col gap-2">
                    <li>
                      <Link href="/" className="text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors">
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link href="/catalog" className="text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors">
                        Catalog
                      </Link>
                    </li>
                    <li>
                      <Link href="/about" className="text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors">
                        About
                      </Link>
                    </li>
                    <li>
                      <Link href="/contact" className="text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors">
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Social Links */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-300 font-light text-sm select-none">+</span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400 font-bold">Social</span>
                  </div>
                  <ul className="flex flex-col gap-2">
                    <li>
                      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors inline-flex items-center gap-1">
                        LinkedIn <ArrowUpRight size={12} className="opacity-50" />
                      </a>
                    </li>
                    <li>
                      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors inline-flex items-center gap-1">
                        Instagram <ArrowUpRight size={12} className="opacity-50" />
                      </a>
                    </li>
                    <li>
                      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-neutral-950 hover:text-neutral-600 transition-colors inline-flex items-center gap-1">
                        Twitter <ArrowUpRight size={12} className="opacity-50" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Huge Branding Text */}
              <div className="relative w-48 h-24 sm:w-64 sm:h-32 md:w-80 md:h-40 select-none pointer-events-none mt-4 opacity-90">
                <Image
                  src="/logo-light-bg.svg"
                  alt="VRD Exports Logo"
                  fill
                  className="object-contain object-left"
                  sizes="(max-width: 768px) 256px, 320px"
                  priority
                />
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Bar: Black Background full-width */}
      <div className="w-full bg-neutral-950 text-white/50 py-8 px-4 md:px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left text-[10px] font-mono uppercase tracking-widest text-neutral-500">
            <span>© {currentYear} VRD Exports. All rights reserved.</span>
            <span className="hidden md:inline text-neutral-700">|</span>
            <span>ISO 9001:2015 & LWG-Certified Tannery Sourced Manufacturing</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-neutral-700">/</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Export
            </Link>
            <span className="text-neutral-700">/</span>
            <span className="opacity-50">Built with Precision</span>
            <span className="text-neutral-700">/</span>
            <div className="flex items-center gap-1.5 text-neutral-500 select-none">
              <span>Created by</span>
              <div className="relative w-4 h-4 rounded-full overflow-hidden bg-neutral-850 border border-white/10">
                <Image
                  src="/lauren-thompson.png"
                  alt="Agra Creator"
                  fill
                  className="object-cover grayscale"
                />
              </div>
              <span className="text-neutral-400 font-bold">VRD Exports Agra</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
