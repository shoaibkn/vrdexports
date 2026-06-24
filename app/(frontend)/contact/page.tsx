"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Envelope, CheckCircle, ChartLineUp } from "@phosphor-icons/react";
import { FadeIn } from "@/components/motion/fade-in";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const modelParam = searchParams.get("model") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  useEffect(() => {
    if (modelParam) {
      setFormData((prev) => ({
        ...prev,
        message: `I'm interested in specifying a custom production run for the footwear model: ${modelParam}.`,
      }));
    }
  }, [modelParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white text-black p-6 sm:p-10 rounded-[28px] flex flex-col gap-6 shadow-xl w-full max-w-md mx-auto">
      <div className="flex flex-col text-left select-none">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
          VRD EXPORTS
        </span>
        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-900 leading-tight mt-2">
          Have a project <span className="text-neutral-500 font-normal">in mind?</span>
        </h3>
      </div>

      {status === "success" ? (
        <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in zoom-in duration-300">
          <CheckCircle className="h-12 w-12 text-emerald-500 mb-4" />
          <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-neutral-900 mb-2">
            Inquiry received
          </h4>
          <p className="text-xs text-neutral-500 max-w-[240px] leading-relaxed mb-6">
            Thank you for reaching out. A representative from our Agra division will review your specs and respond within 24 hours.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="bg-black hover:bg-neutral-800 text-white py-3 px-6 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest transition-all cursor-pointer text-center"
          >
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left font-sans text-xs">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider">
              Your name*
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              disabled={status === "loading"}
              className="bg-neutral-50 border border-neutral-200/60 p-4 rounded-xl outline-none focus:border-neutral-400 text-neutral-900 text-sm transition-all placeholder:text-neutral-300"
              placeholder="John Doe"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider">
              E-mail*
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              disabled={status === "loading"}
              className="bg-neutral-50 border border-neutral-200/60 p-4 rounded-xl outline-none focus:border-neutral-400 text-neutral-900 text-sm transition-all placeholder:text-neutral-300"
              placeholder="hello@site.com"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              disabled={status === "loading"}
              className="bg-neutral-50 border border-neutral-200/60 p-4 rounded-xl outline-none focus:border-neutral-400 text-neutral-900 text-sm transition-all resize-none placeholder:text-neutral-300"
              placeholder="Your message"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-black hover:bg-neutral-800 disabled:bg-neutral-400 text-white py-4 px-6 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest transition-all active:scale-[0.98] text-center cursor-pointer mt-2"
          >
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}

      <div className="text-[10px] text-neutral-400 leading-normal border-t border-neutral-100 pt-4 text-center">
        By submitting, you agree to our{" "}
        <Link href="/terms" className="underline hover:text-black transition-colors font-medium">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-black transition-colors font-medium">
          Privacy Policy
        </Link>
        .
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="w-full min-h-screen py-8 flex flex-col justify-center">
      
      {/* Container Frame matching services and hero cards */}
      <div className="relative w-[calc(100%-2rem)] mx-4 rounded-[32px] overflow-hidden bg-neutral-950 text-white py-16 md:py-24 px-6 md:px-16 shadow-2xl flex-grow flex items-center min-h-[75vh]">
        
        {/* Grayscale Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/shoe-lasting-workshop.png" 
            alt="VRD Exports Factory Workshop" 
            fill 
            sizes="100vw"
            className="object-cover object-center grayscale opacity-15 pointer-events-none"
          />
        </div>
        
        {/* Dark radial gradient overlay for center focus */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/95 pointer-events-none z-10" />

        {/* Content Wrapper */}
        <div className="relative z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Form & Copyright */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <FadeIn direction="right" delay={0.1} duration={0.6}>
              <Suspense fallback={
                <div className="bg-white text-black p-8 rounded-[28px] flex items-center justify-center font-mono text-xs uppercase">
                  Loading Form...
                </div>
              }>
                <ContactFormInner />
              </Suspense>
            </FadeIn>
            <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest text-left select-none pl-4 mt-2">
              © 2026 VRD Exports
            </span>
          </div>

          {/* Right Column: Title, Copy, Subcolumns, Direct Card */}
          <div className="lg:col-span-7 flex flex-col gap-10 text-left">
            <FadeIn direction="up" delay={0.2} duration={0.6}>
              <h1 className="text-5xl sm:text-6xl md:text-[6vw] font-black tracking-tighter leading-none text-white uppercase select-none">
                Let's talk.
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans max-w-xl mt-4">
                Tell us about your footwear project—whether it's OEM production, private label development, or export logistics.
              </p>
            </FadeIn>

            {/* Separator */}
            <div className="w-full h-px bg-white/10" />

            {/* Two parallel subcolumns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
              <FadeIn direction="up" delay={0.3} duration={0.6} className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Envelope size={20} className="text-white" />
                  <span>Quick response.</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed max-w-xs font-sans">
                  Our Agra sales desk will verify your details and respond with a price sheet quote within 24 hours.
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.4} duration={0.6} className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <ChartLineUp size={20} className="text-white" />
                  <span>Clear next steps.</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed max-w-xs font-sans">
                  Following the initial brief, we will compile sample timelines, production schedules, and shipping estimates.
                </p>
              </FadeIn>
            </div>

            {/* Direct Contact Lauren Thompson Card */}
            <FadeIn direction="up" delay={0.5} duration={0.6} className="w-full sm:w-fit">
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[24px] p-4 flex items-center gap-4 pr-6">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-neutral-850 border border-white/10 flex-shrink-0">
                  <Image 
                    src="/lauren-thompson.png" 
                    alt="Lauren Thompson" 
                    fill 
                    className="object-cover grayscale"
                  />
                </div>
                <div className="flex flex-col text-left font-sans">
                  <span className="text-[9px] font-mono text-neutral-400">Design Lead at VRD Exports</span>
                  <span className="text-sm font-bold text-white leading-none mt-1">Lauren Thompson</span>
                </div>
                <a 
                  href="mailto:info@vrdexports.in" 
                  className="ml-auto bg-white hover:bg-neutral-200 text-black px-4 py-2 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors select-none"
                >
                  <span>Ask directly</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-black" />
                </a>
              </div>
            </FadeIn>
          </div>

        </div>

      </div>

    </div>
  );
}
