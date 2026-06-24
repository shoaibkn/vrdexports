"use client";

import { useState, useEffect, Suspense } from "react";
import {
  ArrowRight,
  CaretRight,
  Sparkle,
  ShieldCheck,
  Factory,
  Globe,
  PlusCircle,
  Plus,
  Minus,
  Envelope,
  ChartLineUp,
  CheckCircle,
} from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";
import LinkNext from "next/link";
import Image from "next/image";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/fade-in";
import { TextRoll } from "@/components/motion-primitives/text-roll";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";

function ContactFormInner() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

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
        <LinkNext href="/terms" className="underline hover:text-black transition-colors font-medium">
          Terms
        </LinkNext>{" "}
        and{" "}
        <LinkNext href="/privacy" className="underline hover:text-black transition-colors font-medium">
          Privacy Policy
        </LinkNext>
        .
      </div>
    </div>
  );
}

export default function HomePage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [showBottomBlur, setShowBottomBlur] = useState(false);

  const teamMembers = [
    {
      name: "Vatsal Guwahati",
      role: "Director",
      email: "vatsal@vrdexports.in",
      image: "/director-portrait.png",
      about: "Directing global manufacturing strategy, export compliance, and foreign distributor relations.",
    },
    {
      name: "Ankur Sharma",
      role: "Unit Head",
      email: "ankur@vrdexports.in",
      image: "/michael-wilson.png",
      about: "Supervising automated assembly lines, material preparation, and millimetric lasting calibrations.",
    },
    {
      name: "Gopal Mandal",
      role: "Accounts HOD",
      email: "gopal@vrdexports.in",
      image: "/christopher-miller.png",
      about: "Managing financial audits, transaction clearing, and credit management for bulk import/export accounts.",
    },
    {
      name: "Akhil Dixit",
      role: "HR & Compliance",
      email: "akhil@vrdexports.in",
      image: "/sarah-johnson.png",
      about: "Ensuring strict social audit compliance, BSCI/ISO standards, workplace health safety, and fair labor.",
    },
    {
      name: "Rajesh Gupta",
      role: "Maintenance Head",
      email: "rajesh@vrdexports.in",
      image: "/lauren-thompson.png",
      about: "Maintaining machinery precision, German lasting tracks, DIP injection systems, and factory tooling.",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;
      const remainingDistance = totalHeight - (scrollY + viewportHeight);
      
      // Hide bottom blur when scrolled near the top or when approaching the footer at the bottom
      if (scrollY > 50 && remainingDistance > 650) {
        setShowBottomBlur(true);
      } else {
        setShowBottomBlur(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    // Add load and resize listeners to recalculate scroll heights dynamically
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Mock footwear data with detailed SVGs styled as minimalist blueprint drawings
  const featuredProducts = [
    {
      id: "chelsea-boot-01",
      name: "The Chelsea Last 01",
      category: "Boots",
      description:
        "Goodyear-welted premium suede boot with modular elastic side-panels.",
      specs: "1.8mm Suede / Italian Leather Sole / Blake Stitch option",
      svgPath: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500"
        >
          {/* Detailed Chelsea Boot wireframe */}
          <path d="M10,48 C20,48 30,50 35,46 C40,42 42,32 45,28 C48,24 50,18 52,14 C54,10 60,10 65,10 C70,10 74,18 76,24 C78,30 75,34 78,38 C81,42 90,44 92,46 C94,48 93,50 85,50 C77,50 45,49 10,48 Z" />
          <path d="M56,12 C58,20 54,28 58,35 C62,42 66,45 68,48" />
          <path d="M10,48 L10,50 L18,50 L20,48" /> {/* heel */}
          <path d="M78,14 Q82,14 84,18 L82,24" /> {/* pull tab */}
          <path d="M58,16 Q64,16 66,22 C68,28 64,36 62,40" />{" "}
          {/* elastic panel */}
          <circle cx="45" cy="35" r="1" className="fill-neutral-500" />
          <circle cx="50" cy="38" r="1" className="fill-neutral-500" />
          {/* Technical drafting lines */}
          <line
            x1="5"
            y1="48"
            x2="95"
            y2="48"
            strokeDasharray="2,2"
            className="stroke-neutral-700"
          />
          <line
            x1="65"
            y1="5"
            x2="65"
            y2="55"
            strokeDasharray="2,2"
            className="stroke-neutral-700"
          />
        </svg>
      ),
    },
    {
      id: "classic-oxford-02",
      name: "The Dress Oxford 02",
      category: "Formal",
      description:
        "Closed-lace traditional oxford in vegetable-tanned polished calfskin.",
      specs: "Full Grain Calf / Ortholite Padding / Hand-burnished finish",
      svgPath: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500"
        >
          {/* Detailed Oxford Shoe wireframe */}
          <path d="M8,44 C15,44 24,47 28,45 C32,43 35,36 40,32 C45,28 52,24 55,20 C58,16 63,16 68,16 C73,16 75,20 78,25 C81,30 84,33 87,36 C90,39 94,41 95,44 C96,47 94,48 80,48 C66,48 20,46 8,44 Z" />
          <path d="M8,44 L8,47 L16,47 L18,44" /> {/* heel */}
          <path d="M52,24 C55,27 58,27 62,25" /> {/* lace panel border */}
          <line x1="56" y1="22" x2="60" y2="21" /> {/* lace 1 */}
          <line x1="57" y1="24" x2="61" y2="23" /> {/* lace 2 */}
          <line x1="58" y1="26" x2="62" y2="25" /> {/* lace 3 */}
          <path d="M42,32 C45,36 50,42 55,44" /> {/* cap toe stitch line */}
          {/* Technical drafting lines */}
          <line
            x1="5"
            y1="44"
            x2="95"
            y2="44"
            strokeDasharray="2,2"
            className="stroke-neutral-700"
          />
          <line
            x1="68"
            y1="10"
            x2="68"
            y2="52"
            strokeDasharray="2,2"
            className="stroke-neutral-700"
          />
        </svg>
      ),
    },
    {
      id: "runner-knit-03",
      name: "The Urban Knit 03",
      category: "Casuals",
      description:
        "Ultralight breathable trainer utilizing recycled polyester knit mesh.",
      specs: "Recycled Fly-knit / Bio-based EVA Sole / Flexion grooves",
      svgPath: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500"
        >
          {/* Detailed Runner wireframe */}
          <path d="M10,42 C16,42 22,46 28,45 C34,44 38,36 44,32 C50,28 56,22 62,18 C68,14 74,15 78,19 C82,23 85,28 89,33 C93,38 96,40 96,43 C96,46 88,48 76,48 C64,48 24,46 10,42 Z" />
          <path d="M10,42 C15,44 20,44 26,45 C32,46 54,48 76,48 C88,48 94,46 96,43" />{" "}
          {/* midsole */}
          <path d="M60,20 C64,24 67,28 70,32" />
          <path d="M52,28 Q56,31 58,36" />
          <path d="M68,16 Q72,20 74,25" /> {/* collar */}
          {/* Pattern lines mapping the knit texture */}
          <path d="M66,28 C64,32 62,36 62,40" strokeDasharray="1,2" />
          <path d="M72,30 C70,34 68,38 68,42" strokeDasharray="1,2" />
          {/* Technical drafting lines */}
          <line
            x1="5"
            y1="48"
            x2="95"
            y2="48"
            strokeDasharray="2,2"
            className="stroke-neutral-700"
          />
        </svg>
      ),
    },
    {
      id: "utility-tactical-04",
      name: "The Terrain Boot 04",
      category: "Utility",
      description:
        "Waterproof steel-toe industrial boots designed for rough terrains.",
      specs: "Crazy Horse Leather / Vibram Outsole / Kevlar puncture plate",
      svgPath: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500"
        >
          {/* Detailed Tactical Boot wireframe */}
          <path d="M12,46 C20,46 26,48 30,44 C34,40 36,32 38,26 C40,20 42,14 46,10 C50,6 56,6 62,6 C68,6 72,12 74,18 C76,24 75,28 78,34 C81,40 88,42 90,44 C92,46 90,48 82,48 C74,48 44,47 12,46 Z" />
          <path d="M12,46 L12,49 L20,49 L22,46" /> {/* rugged heel */}
          <path d="M52,10 C55,16 52,22 56,28 C60,34 64,38 66,42" />
          <path d="M46,14 L50,13" /> {/* speed hooks */}
          <path d="M48,18 L52,17" />
          <path d="M50,22 L54,21" />
          {/* Rugged tread bumps on sole */}
          <path d="M26,47 L28,49 L32,49 L34,47" />
          <path d="M42,47 L44,49 L48,49 L50,47" />
          <path d="M60,47 L62,49 L66,49 L68,47" />
          {/* Technical drafting lines */}
          <line
            x1="5"
            y1="46"
            x2="95"
            y2="46"
            strokeDasharray="2,2"
            className="stroke-neutral-700"
          />
          <line
            x1="56"
            y1="2"
            x2="56"
            y2="54"
            strokeDasharray="2,2"
            className="stroke-neutral-700"
          />
        </svg>
      ),
    },
  ];

  const capabilities = [
    {
      num: "01",
      title: "CAD & Rapid Prototyping",
      desc: "Our design lab transforms custom sketches into structured 3D CAD blueprints and physical samples within 72 hours, using high-precision physical lasts.",
    },
    {
      num: "02",
      title: "Material Sourcing & LWG Leathers",
      desc: "We source strictly from Gold/Silver Leather Working Group (LWG) certified tanneries and test all synthetic textiles for tensile strength and water resistance.",
    },
    {
      num: "03",
      title: "Automated Lasting & Assembly",
      desc: "Using state-of-the-art Italian lasting machines and computerized sole bonding machinery, we guarantee millimetric uniformity across bulk quantities.",
    },
    {
      num: "04",
      title: "In-House QA Testing Lab",
      desc: "Every batch undergoes rigorous flex testing (up to 50,000 cycles), sole abrasion testing, and seam waterproofing assessments before export packaging.",
    },
  ];

  const services = [
    {
      num: "(001)",
      title: "OEM & Private Label Manufacturing",
      desc: "Full-scale private label shoe production matching your exact technical specifications. We handle everything from computerized lasting to retail packaging.",
      categories: [
        "Goodyear Welted",
        "Blake Stitched",
        "Custom Branding",
        "Private Packing",
        "Bulk Export Logistics",
      ],
      svg: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-400 fill-none stroke-[0.75] opacity-80"
        >
          <path d="M10,25 L50,10 L90,25 L50,40 Z" />
          <path d="M10,25 L10,50 L50,60 L50,40" />
          <path d="M90,25 L90,50 L50,60" />
          <path d="M30,17.5 L70,32.5" strokeDasharray="1,1" />
          <text
            x="50"
            y="32"
            className="fill-neutral-400 font-mono text-[6px] text-center"
            textAnchor="middle"
          >
            EXPORT
          </text>
        </svg>
      ),
    },
    {
      num: "(002)",
      title: "Footwear Design & Prototyping",
      desc: "Transitioning custom design sketches into high-precision 3D CAD modeling plot files and physical lasting samples within 72 hours.",
      categories: [
        "3D CAD Modeling",
        "3D Last Design",
        "Rapid Sampling",
        "Pattern Drafting",
        "Colorway Variations",
      ],
      svg: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-400 fill-none stroke-[0.75] opacity-80"
        >
          <path
            d="M20,45 C30,45 35,42 40,30 C45,18 50,15 65,15 C80,15 85,25 80,45 Z"
            strokeDasharray="2,2"
          />
          <circle
            cx="50"
            cy="30"
            r="12"
            strokeWidth="0.5"
            strokeDasharray="1,1"
          />
          <line
            x1="50"
            y1="10"
            x2="50"
            y2="50"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
          <line
            x1="20"
            y1="30"
            x2="80"
            y2="30"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
        </svg>
      ),
    },
    {
      num: "(003)",
      title: "Material Sourcing & Development",
      desc: "Procuring premium LWG-certified leathers, moisture-wicking synthetic textiles, and performance rubber soles with full chemical check verification.",
      categories: [
        "LWG Gold/Silver",
        "Vegetable Tanned",
        "Recycled Knit",
        "EVA/TPU Molds",
        "Tear Strength Labs",
      ],
      svg: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-400 fill-none stroke-[0.75] opacity-80"
        >
          <path d="M30,10 C40,12 60,12 70,10 C75,20 75,40 70,50 C60,48 40,48 30,50 C25,40 25,20 30,10 Z" />
          <path d="M50,10 L50,50" strokeDasharray="2,2" />
          <circle cx="50" cy="30" r="1.5" className="fill-neutral-400" />
        </svg>
      ),
    },
    {
      num: "(004)",
      title: "Export Logistics & Distribution",
      desc: "Coordinating customs clearance at ICD dry ports and container routing to global destinations via sea and air hubs.",
      categories: [
        "ICD Customs Desk",
        "Mundra Port",
        "DEL Air Hub",
        "Custom Clearance",
        "FOB Shipping",
      ],
      svg: (
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full stroke-neutral-400 fill-none stroke-[0.75] opacity-80"
        >
          <path d="M15,40 L85,40 L90,25 L10,25 Z" />
          <line x1="25" y1="25" x2="25" y2="40" />
          <line x1="55" y1="25" x2="55" y2="40" />
          <line x1="75" y1="25" x2="75" y2="40" />
          <path d="M10,40 L20,48 L80,48 L90,40" fill="none" />
          <circle cx="50" cy="15" r="2" className="fill-neutral-400" />
        </svg>
      ),
    },
  ];

  const clients = [
    {
      name: "LUYU IPSUM",
      logo: (
        <svg
          viewBox="0 0 100 30"
          className="h-6 w-auto text-neutral-800 dark:text-neutral-200 group-hover:scale-105 transition-transform duration-300"
        >
          <path
            d="M10,24h8l4-15h-8l-4 15zm10 0h8l4-15h-8l-4 15zm10 0h8l4-15h-8l-4 15zm10 0h8l4-15h-8l-4 15z"
            fill="currentColor"
          />
          <text
            x="50"
            y="22"
            className="font-sans font-black text-xs italic tracking-tighter"
            fill="currentColor"
          >
            LUYU
          </text>
        </svg>
      ),
    },
    {
      name: "Warpspeed",
      logo: (
        <svg
          viewBox="0 0 120 30"
          className="h-5 w-auto text-neutral-800 dark:text-neutral-200 group-hover:scale-105 transition-transform duration-300"
        >
          <path
            d="M10,15c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm8 0c0-1.7-1.3-3-3-3s-3 1.3-3 3 1.3 3 3 3 3-1.3 3-3zm6 0c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm8 0c0-1.7-1.3-3-3-3s-3 1.3-3 3 1.3 3 3 3 3-1.3 3-3z"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <text
            x="44"
            y="19"
            className="font-sans font-bold text-xs tracking-tight"
            fill="currentColor"
          >
            Warpspeed
          </text>
        </svg>
      ),
    },
    {
      name: "Asterisk",
      logo: (
        <svg
          viewBox="0 0 40 40"
          className="h-8 w-8 text-neutral-800 dark:text-neutral-200 group-hover:rotate-45 transition-transform duration-500"
        >
          <g transform="translate(20, 20)">
            {[...Array(12)].map((_, i) => (
              <rect
                key={i}
                x="-2"
                y="-15"
                width="4"
                height="8"
                rx="2"
                transform={`rotate(${i * 30})`}
                fill="currentColor"
              />
            ))}
          </g>
        </svg>
      ),
    },
    {
      name: "LOQO",
      logo: (
        <svg
          viewBox="0 0 100 30"
          className="h-5.5 w-auto text-neutral-800 dark:text-neutral-200 group-hover:scale-105 transition-transform duration-300"
        >
          <path
            d="M10 5h4v15h8v4h-12V5zm16 9c0-5 4-9 9-9s9 4 9 9-4 9-9 9-9-4-9-9zm4 0c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5zm20 0c0-5 4-9 9-9s9 4 9 9-4 9-9 9-9-4-9-9zm4 0c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5zm18 0c0-5 4-9 9-9s9 4 9 9-4 9-9 9-9-4-9-9zm4 0c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      name: "Japan Block",
      logo: (
        <svg
          viewBox="0 0 80 30"
          className="h-6 w-auto text-neutral-800 dark:text-neutral-200 group-hover:scale-105 transition-transform duration-300"
        >
          <path
            d="M10 25h12v-6H10v6zm16 0h12V5H26v20zM42 25h12v-12H42v12z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      name: "Stylized N",
      logo: (
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7 text-neutral-800 dark:text-neutral-200 group-hover:scale-105 transition-transform duration-300"
        >
          <path d="M5 5h8v12L27 5h8v30h-8V18L13 35H5V5z" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full px-4 pb-4 pt-0 min-h-[calc(100dvh-4rem)] h-fit md:h-[calc(100dvh-4rem)] flex flex-col">
        {/* Style block for animated noise grain */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes noiseAnimation {
            0% { transform: translate3d(0, 0, 0); }
            10% { transform: translate3d(-5%, -5%, 0); }
            20% { transform: translate3d(-10%, 5%, 0); }
            30% { transform: translate3d(5%, -10%, 0); }
            40% { transform: translate3d(-5%, 15%, 0); }
            50% { transform: translate3d(-10%, 10%, 0); }
            60% { transform: translate3d(15%, 5%, 0); }
            70% { transform: translate3d(5%, 10%, 0); }
            80% { transform: translate3d(-15%, 5%, 0); }
            90% { transform: translate3d(10%, 5%, 0); }
            100% { transform: translate3d(5%, 15%, 0); }
          }
        `,
          }}
        />

        <div className="relative w-full min-h-full rounded-4xl overflow-hidden bg-neutral-950 text-white flex flex-col justify-between p-6 sm:p-10 lg:p-12 flex-grow">
          {/* Looping Background Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
          >
            <source
              src="https://framerusercontent.com/assets/G0NwzP4bivPvK55b3ubxNslUs.mp4"
              type="video/mp4"
            />
          </video>

          {/* Animated Grain Overlay Layer */}
          <div
            className="pointer-events-none absolute z-10"
            style={{
              backgroundImage: `url("https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png")`,
              opacity: 0.05,
              inset: "-200%",
              width: "400%",
              height: "400%",
              willChange: "transform",
              transform: "translateX(-10%) translateY(10%)",
              animation: "noiseAnimation 1.5s steps(4) infinite",
            }}
          />

          {/* Subtle Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10 pointer-events-none" />

          {/* Guidelines Plus Elements */}
          <div className="hidden md:flex justify-between items-center w-full py-8 text-white/20 font-light text-xl select-none px-4 z-20 relative">
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>

          {/* Main Hero Grid Layout */}
          <div className="relative z-20 w-full flex flex-col flex-grow justify-between gap-8 md:gap-12">
            {/* Top Row: Title & Segments */}
             <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 md:gap-10 w-full">
              {/* Title */}
              <div className="flex flex-col select-none">
                <FadeIn direction="left" delay={0.2} duration={0.8}>
                  <div className="flex items-start">
                    <h1 className="text-[11vw] md:text-[7.5vw] font-black uppercase leading-[0.75] tracking-tighter text-white">
                      V<span className="text-brand-red">R</span>D EXPORTS
                    </h1>
                  </div>
                </FadeIn>
                <FadeIn direction="left" delay={0.3} duration={0.8}>
                  <span className="text-[6vw] md:text-[3.5vw] font-mono tracking-widest text-neutral-400 leading-none mt-4 block">
                    EST. 1998
                  </span>
                </FadeIn>
              </div>

              {/* Segments List */}
              <FadeIn direction="up" delay={0.4} duration={0.8}>
                <div className="flex flex-col gap-2 font-sans text-xs md:text-sm tracking-wide text-neutral-200 text-right md:text-left items-end md:items-start self-end md:self-auto pt-2 md:pt-4">
                  <div className="hover:text-white transition-colors duration-200 cursor-default font-medium">
                    Leather Boots & Chelsea Lasts
                  </div>
                  <div className="hover:text-white transition-colors duration-200 cursor-default font-medium">
                    Goodyear Welted Formals
                  </div>
                  <div className="hover:text-white transition-colors duration-200 cursor-default font-medium">
                    Recycled Knit Trainers
                  </div>
                  <div className="hover:text-white transition-colors duration-200 cursor-default font-medium">
                    Rugged Industrial Footwear
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Bottom Row: Manifesto, Copyright, and Director Profile Card */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-10 w-full pt-6 border-t border-white/10">
              {/* Left Column: Manifesto & Copyright */}
              <div className="flex flex-col gap-6 max-w-2xl order-2 md:order-1 w-full">
                <FadeIn direction="up" delay={0.5} duration={0.8}>
                  <p className="text-center md:text-left text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed font-sans font-normal">
                    No generic footwear. No empty{" "}
                    <strong className="font-extrabold text-white">
                      manufacturing promises
                    </strong>
                    . Just precision crafting and automated assembly that help
                    your brand lead and your products shine.
                  </p>
                </FadeIn>

                <FadeIn direction="up" delay={0.6} duration={0.8}>
                  <span className="block text-left font-mono text-[10px] tracking-widest text-neutral-400 select-none pt-4 border-t border-white/5 md:border-none md:pt-0">
                    © 2026 VRD Exports
                  </span>
                </FadeIn>
              </div>

              {/* Right Column: Director Profile Card */}
              <div className="flex justify-start md:justify-end order-1 md:order-2 w-full md:w-auto">
                <FadeIn
                  direction="up"
                  delay={0.7}
                  duration={0.8}
                  className="w-full md:w-auto"
                >
                  <div className="flex items-center gap-0 hover:scale-[1.02] transition-transform duration-300 w-fit group">
                    {/* Left Card: Outline Frame for Director Photo */}
                    <div className="border-[4px] border-white rounded-[28px] overflow-hidden w-24 h-28 md:w-28 md:h-32 relative bg-neutral-200 shadow-2xl flex-shrink-0">
                      <Image
                        src="/director-portrait.png"
                        alt="Vatsal Guwahati"
                        fill
                        sizes="(max-width: 768px) 96px, 112px"
                        className="object-cover object-center grayscale group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Right Card: Director Details */}
                    <div className="bg-white text-black p-4 md:p-5 rounded-[28px] shadow-2xl flex flex-col justify-between h-28 w-56 md:h-32 md:w-64">
                      <div className="flex flex-col text-left">
                        <span className="text-[10px] md:text-xs font-bold text-black leading-none">
                          Director
                        </span>
                        <span className="text-[8px] md:text-[10px] font-medium text-neutral-500 mt-1">
                          at VRD Exports
                        </span>
                        <span className="text-sm md:text-base font-extrabold tracking-tight text-black mt-1.5 md:mt-2">
                          Vatsal Guwahati
                        </span>
                      </div>

                      <LinkNext
                        href="/contact"
                        className="group inline-flex items-center justify-between bg-black hover:bg-neutral-900 text-white rounded-full px-4 py-1.5 md:px-5 md:py-2 text-[9px] md:text-[10px] font-mono uppercase tracking-widest font-bold transition-all w-fit"
                      >
                        <span className="mr-2 md:mr-3">Let's talk</span>
                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white group-hover:scale-110 transition-transform duration-300" />
                      </LinkNext>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS SECTION */}
      <section className="w-full px-4 md:px-10 py-16 border-b border-border bg-background">
        <div className="flex items-center gap-2 mb-10 select-none">
          <PlusCircle weight="fill" className="h-4.5 w-4.5 text-foreground" />
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
            Our clients
          </span>
          <span className="font-mono text-[10px] text-muted-foreground ml-6">
            (2016-25©)
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 w-full">
          {clients.map((client, idx) => (
            <FadeIn key={idx} direction="up" delay={0.1 * idx} duration={0.6}>
              <div className="bg-white dark:bg-card border border-border/10 rounded-[28px] shadow-sm flex items-center justify-center p-6 aspect-[1.8/1] hover:scale-[1.02] hover:shadow-md transition-all duration-300 cursor-default group">
                {client.logo}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 2. STATS BAR (Grid Layout) */}
      <section className="border-b border-border bg-card/10 py-20">
        <div className="w-full px-4 md:px-10">
          <StaggerContainer className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <StaggerItem className="flex flex-col gap-4">
              <span className="text-6xl md:text-[5.5rem] font-extrabold tracking-tighter text-foreground leading-none">
                <AnimatedNumber value={3} suffix="m+" />
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                Pairs manufactured
                <br />& shipped globally
              </p>
            </StaggerItem>
            <StaggerItem className="flex flex-col gap-4">
              <span className="text-6xl md:text-[5.5rem] font-extrabold tracking-tighter text-foreground leading-none">
                <AnimatedNumber value={27} suffix="+" />
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                Successful
                <br />
                global brands launched
              </p>
            </StaggerItem>
            <StaggerItem className="flex flex-col gap-4">
              <span className="text-6xl md:text-[5.5rem] font-extrabold tracking-tighter text-foreground leading-none">
                <AnimatedNumber value={98} suffix="%" />
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                Client
                <br />
                satisfaction rate
              </p>
            </StaggerItem>
            <StaggerItem className="flex flex-col gap-4">
              <span className="text-6xl md:text-[5.5rem] font-extrabold tracking-tighter text-foreground leading-none">
                <AnimatedNumber value={50} suffix="k+" />
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                Monthly production
                <br />
                capacity of pairs
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 3. INTRODUCTION / PHILOSOPHY */}
      <section className="relative w-full px-4 pb-4 pt-0">
        <div className="relative w-full rounded-4xl overflow-hidden bg-white dark:bg-neutral-900 border border-border/10 py-16 md:py-20 px-6 md:px-16 shadow-sm flex items-center min-h-[50vh]">
          {/* Content Wrapper */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Visual representing Agra's heritage craft */}
            <div className="lg:col-span-5 relative w-full h-[320px] rounded-3xl overflow-hidden border border-border bg-neutral-100 group">
              <Image 
                src="/craftsman-portrait.png" 
                alt="Agra Leather Craftsman" 
                fill 
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 text-white font-mono text-[9px] uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm select-none">
                Heritage dexterity
              </div>
            </div>

            {/* Right side: Philosophy copy */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block select-none">
                [ Our Philosophy ]
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-foreground leading-tight">
                Honoring Agra's legacy of leather craft, augmented with automated industrial engineering.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Agra has been India's footwear manufacturing capital for centuries. At VRD Exports, we preserve this historical hand-stitching dexterity while utilizing international manufacturing standards. Our design, sourcing, lasting, and packaging steps are unified under strict quality checkpoints, producing footwear that is durable, orthopedically sound, and globally competitive.
              </p>
              
              {/* Subtle feature pills */}
              <div className="flex flex-wrap gap-2 mt-4 font-mono text-[10px] uppercase tracking-wider select-none">
                <span className="border border-border/60 bg-neutral-50 dark:bg-neutral-800 text-muted-foreground px-3 py-1.5 rounded-full">
                  Hand-stitched precision
                </span>
                <span className="border border-border/60 bg-neutral-50 dark:bg-neutral-800 text-muted-foreground px-3 py-1.5 rounded-full">
                  ISO 9001:2015
                </span>
                <span className="border border-border/60 bg-neutral-50 dark:bg-neutral-800 text-muted-foreground px-3 py-1.5 rounded-full">
                  LWG Tannery sourced
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROCESS / ABOUT US SECTION */}
      <section className="w-full px-4 md:px-10 py-24 border-b border-border bg-background">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-16 items-start">
          <div className="lg:col-span-3 flex items-center gap-2 select-none">
            <PlusCircle weight="fill" className="h-4.5 w-4.5 text-foreground" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              About us
            </span>
          </div>
          <div className="lg:col-span-9 flex flex-col gap-6">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block select-none">
              VRD EXPORTS
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-7vw font-extrabold tracking-tighter leading-[0.95] text-foreground uppercase max-w-4xl">
              How we develop{" "}
              <span className="text-muted-foreground">
                collections and execute
              </span>{" "}
              bulk production.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mt-4">
              See how our team combines heritage craftsmanship, computerized
              lasting, and strict QA testing to deliver premium footwear
              solutions.
            </p>
          </div>
        </div>

        {/* Process Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {/* Card 1 */}
          <FadeIn
            direction="up"
            delay={0.1}
            duration={0.6}
            className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-6 flex flex-col justify-between min-h-[160px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300 group"
          >
            {/* Dots + Number Row */}
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                01
              </span>
            </div>

            {/* Thumbnail + Text Row */}
            <div className="flex items-center gap-4 mt-8">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-border/10">
                <Image
                  src="/step-team.png"
                  alt="Collaborate"
                  fill
                  className="object-cover grayscale group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <p className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                A design lab that collaborates on every detail
              </p>
            </div>
          </FadeIn>

          {/* Card 2 */}
          <FadeIn
            direction="up"
            delay={0.2}
            duration={0.6}
            className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-6 flex flex-col justify-between min-h-[160px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300 group"
          >
            {/* Dots + Number Row */}
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                02
              </span>
            </div>

            {/* Thumbnail + Text Row */}
            <div className="flex items-center gap-4 mt-8">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-border/10">
                <Image
                  src="/step-lasts.png"
                  alt="Custom lasts"
                  fill
                  className="object-cover grayscale group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <p className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                Customized lasts for your unique fit needs
              </p>
            </div>
          </FadeIn>

          {/* Card 3 */}
          <FadeIn
            direction="up"
            delay={0.3}
            duration={0.6}
            className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-6 flex flex-col justify-between min-h-[160px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300 group"
          >
            {/* Dots + Number Row */}
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                03
              </span>
            </div>

            {/* Thumbnail + Text Row */}
            <div className="flex items-center gap-4 mt-8">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-border/10">
                <Image
                  src="/step-price.png"
                  alt="Pricing"
                  fill
                  className="object-cover grayscale group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <p className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                Transparent pricing with no hidden fees
              </p>
            </div>
          </FadeIn>

          {/* Card 4 */}
          <FadeIn
            direction="up"
            delay={0.4}
            duration={0.6}
            className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-6 flex flex-col justify-between min-h-[160px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300 group"
          >
            {/* Dots + Number Row */}
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                04
              </span>
            </div>

            {/* Thumbnail + Text Row */}
            <div className="flex items-center gap-4 mt-8">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-border/10">
                <Image
                  src="/step-track.png"
                  alt="Quality"
                  fill
                  className="object-cover grayscale group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <p className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                Proven track record with zero-defect quality
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* WHY CHOOSE US (ABOUT US) SECTION */}
      <section className="w-full px-4 md:px-10 py-24 border-b border-border bg-background">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-16 select-none">
          <div className="flex items-center gap-2">
            <PlusCircle weight="fill" className="h-4.5 w-4.5 text-foreground" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              Why choose us
            </span>
          </div>
          <div className="max-w-4xl">
            <FadeIn direction="up" delay={0.1} duration={0.6}>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter leading-[1.05] text-foreground">
                Proven results for every production run,{" "}
                <span className="text-muted-foreground">
                  with a focus on precision and craftsmanship.
                </span>
              </h2>
            </FadeIn>
          </div>
        </div>

        {/* Section Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Portrait Image */}
          <FadeIn
            direction="right"
            delay={0.2}
            duration={0.8}
            className="lg:col-span-5 relative min-h-[400px] lg:min-h-none rounded-[32px] overflow-hidden group"
          >
            <Image
              src="/craftsman-portrait.png"
              alt="Why choose us - VRD craftsmanship"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center grayscale group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
            />
            {/* Tiny circle plus overlay on top right */}
            <div className="absolute top-4 right-4 bg-black/40 text-white p-1.5 rounded-full z-10 select-none">
              <PlusCircle weight="fill" className="h-4 w-4" />
            </div>
          </FadeIn>

          {/* Right Column: Manifesto and Cards Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12">
            {/* Manifesto Text */}
            <FadeIn direction="up" delay={0.3} duration={0.6}>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                <strong className="font-bold text-foreground">
                  No compromises, just excellence.
                </strong>{" "}
                Technical precision and certified materials that elevate your
                brand. We focus on ergonomic fit and durable construction, batch
                after batch.
              </p>
            </FadeIn>

            {/* Asymmetric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {/* Column 1 */}
              <div className="flex flex-col gap-4">
                {/* Metric Card 1 Header */}
                <FadeIn
                  direction="up"
                  delay={0.4}
                  duration={0.6}
                  className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-6 flex justify-between items-start h-24"
                >
                  <span className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
                    50+
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground mt-1">
                    01
                  </span>
                </FadeIn>

                {/* Metric Card 1 Details */}
                <FadeIn
                  direction="up"
                  delay={0.5}
                  duration={0.6}
                  className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-8 flex flex-col justify-between min-h-[220px]"
                >
                  <div className="text-right self-end font-sans font-bold text-sm sm:text-base leading-tight text-foreground uppercase tracking-tight">
                    Global Export
                    <br />
                    Partners Active
                  </div>
                  <p className="text-left font-sans text-xs text-muted-foreground leading-relaxed max-w-xs">
                    We manufacture and export custom footwear for over 50
                    leading brands across Europe, America, and Asia.
                  </p>
                </FadeIn>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-4">
                {/* Metric Card 2 Header */}
                <FadeIn
                  direction="up"
                  delay={0.5}
                  duration={0.6}
                  className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-6 flex justify-between items-start h-24"
                >
                  <span className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
                    95%
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground mt-1">
                    02
                  </span>
                </FadeIn>

                {/* Metric Card 2 Details */}
                <FadeIn
                  direction="up"
                  delay={0.6}
                  duration={0.6}
                  className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-8 flex flex-col justify-between min-h-[220px]"
                >
                  <div className="text-right self-end font-sans font-bold text-sm sm:text-base leading-tight text-foreground uppercase tracking-tight">
                    Customer
                    <br />
                    Satisfaction Rate
                  </div>

                  {/* Three inline client logos */}
                  <div className="flex items-center gap-6 mt-4 opacity-60 dark:opacity-40">
                    <svg
                      viewBox="0 0 100 30"
                      className="h-5 w-auto text-foreground"
                    >
                      <path
                        d="M10 5h4v15h8v4h-12V5zm16 9c0-5 4-9 9-9s9 4 9 9-4 9-9 9-9-4-9-9zm4 0c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5z"
                        fill="currentColor"
                      />
                    </svg>
                    <svg
                      viewBox="0 0 80 30"
                      className="h-5.5 w-auto text-foreground"
                    >
                      <path
                        d="M10 25h12v-6H10v6zm16 0h12V5H26v20zM42 25h12v-12H42v12z"
                        fill="currentColor"
                      />
                    </svg>
                    <svg
                      viewBox="0 0 40 40"
                      className="h-6 w-6 text-foreground"
                    >
                      <path
                        d="M5 5h8v12L27 5h8v30h-8V18L13 35H5V5z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH & CASE STUDY SECTION */}
      <section className="w-full px-4 md:px-10 py-24 border-b border-border bg-background">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-20 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2 select-none">
            <span className="font-mono text-xs uppercase tracking-widest text-foreground block">
              VRD EXPORTS
            </span>
            <span className="text-[10px] font-mono text-muted-foreground mt-1 block">
              Every collection we develop is engineered for global success.
            </span>
          </div>
          
          <div className="lg:col-span-9 flex flex-col gap-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter leading-[1.05] text-foreground uppercase max-w-4xl">
              Our approach is simple: <span className="text-muted-foreground">we focus on durability, precision, and efficiency, ensuring that every batch serves a clear market need without unnecessary overhead.</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mt-2 font-sans">
              We don't overpromise or use high-flown sales language. We simply manufacture well-designed, functional footwear and logistics solutions that help brands grow.
            </p>
          </div>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
          
          {/* Card 1: Wide Case Study Cover Card */}
          <FadeIn direction="right" delay={0.1} duration={0.8} className="lg:col-span-6 relative bg-neutral-950 text-white rounded-[32px] overflow-hidden min-h-[480px] p-8 sm:p-10 flex flex-col justify-between group shadow-lg">
            
            {/* Grayscale Factory Background Image */}
            <div className="absolute inset-0 z-0">
              <Image 
                src="/shoe-lasting-workshop.png" 
                alt="VRD Exports Shoe Lasting Workshop" 
                fill 
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center grayscale opacity-45 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
            </div>
            
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none z-10" />

            {/* Top Row */}
            <div className="relative z-20 flex justify-between items-start w-full">
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">Case study</span>
                <span className="text-xs font-sans font-semibold text-neutral-300 mt-1">LWG Suede Chelsea Boots, Automated Assembly.</span>
              </div>
              <span className="text-neutral-400 text-lg font-light select-none">+</span>
            </div>

            {/* Center Header */}
            <div className="relative z-20 w-full text-left my-8 select-none">
              <h3 className="text-5xl sm:text-6xl md:text-7vw font-black tracking-tighter leading-none text-white/95 uppercase">
                VRD EXPORTS
              </h3>
            </div>

            {/* Bottom Row */}
            <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6 w-full pt-4 border-t border-white/10">
              <LinkNext 
                href="/contact" 
                className="font-mono text-[10px] uppercase tracking-widest text-white hover:text-brand-red transition-all w-fit"
              >
                View specifications ↗
              </LinkNext>
              
              <div className="flex flex-col text-left sm:text-right">
                <p className="font-sans text-xs text-neutral-300 font-bold leading-tight max-w-[240px]">
                  From pattern design to lasting and export logistics.
                </p>
                <span className="font-mono text-[9px] text-neutral-500 mt-1.5 block">
                  We do it all.
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Card 2: Performance Boost Details */}
          <FadeIn direction="up" delay={0.2} duration={0.8} className="lg:col-span-3 bg-white dark:bg-card border border-border/10 rounded-[32px] p-8 flex flex-col justify-between min-h-[480px] relative overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            
            {/* Concentric Circle SVG Backdrop */}
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-5 dark:opacity-10 z-0">
              <svg viewBox="0 0 100 100" className="w-full h-full stroke-foreground fill-none stroke-[0.5]">
                <circle cx="50" cy="30" r="10" />
                <circle cx="50" cy="30" r="20" />
                <circle cx="50" cy="30" r="30" />
                <circle cx="50" cy="30" r="40" />
                <circle cx="50" cy="30" r="50" />
              </svg>
            </div>

            <div className="relative z-10 w-full flex flex-col text-left">
              {/* Metric 1 */}
              <div className="mb-8">
                <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Production Yield:</span>
                <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground leading-snug mt-2">
                  Assembly speed +48%, Waste rate -23%
                </h4>
              </div>

              {/* Metric 2 */}
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Material Sourcing Efficiency:</span>
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mt-2 block">
                  84% → 96%
                </span>
              </div>
            </div>

            {/* Testimonial Quote */}
            <div className="relative z-10 w-full pt-6 border-t border-border/10">
              <div className="flex text-amber-500 gap-0.5 text-[10px] mb-3">
                {"★".repeat(5)}
              </div>
              <blockquote className="text-xs text-muted-foreground leading-relaxed italic max-w-xs mb-4">
                "Thanks to their lasting precision, we've seen a steady 60% decrease in return rates."
              </blockquote>
              
              <div className="flex items-center gap-3">
                <div className="relative w-6 h-6 rounded-full overflow-hidden bg-neutral-200 border border-border/10 flex-shrink-0">
                  <Image src="/anna-martinez.png" alt="Angela Smith" fill className="object-cover grayscale" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-bold text-foreground leading-none">Angela Smith</span>
                  <span className="text-[8px] font-mono text-muted-foreground mt-0.5">Sourcing Director</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Column 3: Split Gauge and Output Bar Chart */}
          <div className="lg:col-span-3 flex flex-col gap-6 justify-between">
            
            {/* Card 3A: Gauge Circle */}
            <FadeIn direction="up" delay={0.3} duration={0.8} className="bg-white dark:bg-card border border-border/10 rounded-[32px] p-6 flex flex-col items-center justify-center text-center flex-grow shadow-sm">
              <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-neutral-100 dark:text-neutral-800"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-foreground"
                    strokeWidth="3.2"
                    strokeDasharray="100, 100"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-2xl font-extrabold text-foreground font-sans">100</span>
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-1">On-time delivery score</h4>
              <p className="text-[10px] text-muted-foreground leading-normal max-w-[180px] font-sans">
                We prioritize volume capacity without sacrificing structural integrity or design details.
              </p>
            </FadeIn>

            {/* Card 3B: Growth Bar Chart */}
            <FadeIn direction="up" delay={0.4} duration={0.8} className="bg-white dark:bg-card border border-border/10 rounded-[32px] p-6 flex flex-col justify-between shadow-sm">
              <div className="flex flex-col text-left w-full">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-foreground">38K</span>
                  <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-full">
                    +30%
                  </span>
                </div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground mt-1">Quarterly pairs shipped</span>
              </div>

              {/* Bar Chart Bars */}
              <div className="flex items-end justify-between w-full h-24 gap-1.5 px-1 mt-4">
                {/* Oct */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1k</span>
                  <div className="w-full h-8 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Nov */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1.3k</span>
                  <div className="w-full h-12 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Dec */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1.1k</span>
                  <div className="w-full h-10 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Jan */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1.5k</span>
                  <div className="w-full h-16 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Feb */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+2.3k</span>
                  <div className="w-full h-20 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Mar */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-foreground font-bold">+5.9k</span>
                  <div className="w-full h-24 bg-neutral-950 dark:bg-neutral-200 rounded-md" />
                </div>
              </div>
              
              {/* Labels Row */}
              <div className="flex justify-between w-full mt-2 text-[8px] font-mono text-muted-foreground px-1 select-none">
                <span className="flex-1 text-center">Oct</span>
                <span className="flex-1 text-center">Nov</span>
                <span className="flex-1 text-center">Dec</span>
                <span className="flex-1 text-center">Jan</span>
                <span className="flex-1 text-center">Feb</span>
                <span className="flex-1 text-center">Mar</span>
              </div>
            </FadeIn>

          </div>

        </div>
      </section>

      {/* SECOND VRD CASE STUDY SECTION (SUSTAINABILITY INITIATIVE) */}
      <section className="w-full px-4 md:px-10 py-24 border-b border-border bg-background">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-20 items-start">
          <div className="lg:col-span-3 flex flex-col gap-2 select-none">
            <span className="font-mono text-xs uppercase tracking-widest text-foreground block">
              VRD EXPORTS
            </span>
            <span className="text-[10px] font-mono text-muted-foreground mt-1 block">
              Every footwear collection is engineered for durability and compliance.
            </span>
          </div>
          
          <div className="lg:col-span-9 flex flex-col gap-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter leading-[1.05] text-foreground uppercase max-w-4xl">
              Our approach is simple: <span className="text-muted-foreground">we focus on sustainability, precision, and scalability, ensuring that every shoe collection reduces carbon footprints while meeting strict retail margins.</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mt-2 font-sans">
              We don't overpromise or use high-flown sales language. We simply manufacture eco-friendly, compliant, and durable footwear lines that help brands grow.
            </p>
          </div>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
          
          {/* Card 1: Wide Case Study Cover Card */}
          <FadeIn direction="left" delay={0.1} duration={0.8} className="lg:col-span-6 relative bg-neutral-950 text-white rounded-[32px] overflow-hidden min-h-[480px] p-8 sm:p-10 flex flex-col justify-between group shadow-lg">
            
            {/* Grayscale Model Background Image */}
            <div className="absolute inset-0 z-0">
              <Image 
                src="/case-study-model.png" 
                alt="VRD Exports Case Study Model" 
                fill 
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center grayscale mix-blend-luminosity opacity-40 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
            </div>
            
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none z-10" />

            {/* Top Row */}
            <div className="relative z-20 flex justify-between items-start w-full">
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">Case study</span>
                <span className="text-xs font-sans font-semibold text-neutral-300 mt-1">Eco-knit Active Runners, Sustainable Sourcing.</span>
              </div>
              <span className="text-neutral-400 text-lg font-light select-none">+</span>
            </div>

            {/* Center Header */}
            <div className="relative z-20 w-full text-left my-8 select-none">
              <h3 className="text-5xl sm:text-6xl md:text-7vw font-black tracking-tighter leading-none text-white/95 uppercase">
                VRD EXPORTS
              </h3>
            </div>

            {/* Bottom Row */}
            <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6 w-full pt-4 border-t border-white/10">
              <LinkNext 
                href="/contact" 
                className="font-mono text-[10px] uppercase tracking-widest text-white hover:text-neutral-300 transition-all w-fit"
              >
                View specifications ↗
              </LinkNext>
              
              <div className="flex flex-col text-left sm:text-right">
                <p className="font-sans text-xs text-neutral-300 font-bold leading-tight max-w-[240px]">
                  From sustainable yarn sourcing to vulcanization and global customs clearance.
                </p>
                <span className="font-mono text-[9px] text-neutral-500 mt-1.5 block">
                  We do it all.
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Card 2: Performance Boost Details */}
          <FadeIn direction="up" delay={0.2} duration={0.8} className="lg:col-span-3 bg-white dark:bg-card border border-border/10 rounded-[32px] p-8 flex flex-col justify-between min-h-[480px] relative overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            
            {/* Concentric Circle SVG Backdrop */}
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-5 dark:opacity-10 z-0">
              <svg viewBox="0 0 100 100" className="w-full h-full stroke-foreground fill-none stroke-[0.5]">
                <circle cx="50" cy="30" r="10" />
                <circle cx="50" cy="30" r="20" />
                <circle cx="50" cy="30" r="30" />
                <circle cx="50" cy="30" r="40" />
                <circle cx="50" cy="30" r="50" />
              </svg>
            </div>

            <div className="relative z-10 w-full flex flex-col text-left">
              {/* Metric 1 */}
              <div className="mb-8">
                <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Sustainability Index:</span>
                <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground leading-snug mt-2">
                  Carbon footprint -34%, Sourcing speed +15%
                </h4>
              </div>

              {/* Metric 2 */}
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Recycled Materials Ratio:</span>
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mt-2 block">
                  65% → 92%
                </span>
              </div>
            </div>

            {/* Testimonial Quote */}
            <div className="relative z-10 w-full pt-6 border-t border-border/10">
              <div className="flex text-amber-500 gap-0.5 text-[10px] mb-3">
                {"★".repeat(5)}
              </div>
              <blockquote className="text-xs text-muted-foreground leading-relaxed italic max-w-xs mb-4">
                "Thanks to their sustainable knit line, we hit our green targets ahead of schedule."
              </blockquote>
              
              <div className="flex items-center gap-3">
                <div className="relative w-6 h-6 rounded-full overflow-hidden bg-neutral-200 border border-border/10 flex-shrink-0">
                  <Image src="/emily-davis.png" alt="Emily Davis" fill className="object-cover grayscale" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-bold text-foreground leading-none">Emily Davis</span>
                  <span className="text-[8px] font-mono text-muted-foreground mt-0.5">Sustainability Officer</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Column 3: Split Gauge and Output Bar Chart */}
          <div className="lg:col-span-3 flex flex-col gap-6 justify-between">
            
            {/* Card 3A: Gauge Circle */}
            <FadeIn direction="up" delay={0.3} duration={0.8} className="bg-white dark:bg-card border border-border/10 rounded-[32px] p-6 flex flex-col items-center justify-center text-center flex-grow shadow-sm">
              <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-neutral-100 dark:text-neutral-800"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-foreground"
                    strokeWidth="3.2"
                    strokeDasharray="100, 100"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-2xl font-extrabold text-foreground font-sans">100</span>
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-1">Compliance score</h4>
              <p className="text-[10px] text-muted-foreground leading-normal max-w-[180px] font-sans">
                We prioritize eco-friendly standards without sacrificing structural integrity or design detail.
              </p>
            </FadeIn>

            {/* Card 3B: Growth Bar Chart */}
            <FadeIn direction="up" delay={0.4} duration={0.8} className="bg-white dark:bg-card border border-border/10 rounded-[32px] p-6 flex flex-col justify-between shadow-sm">
              <div className="flex flex-col text-left w-full">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-foreground">45K</span>
                  <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-full">
                    +25%
                  </span>
                </div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground mt-1">Quarterly pairs shipped</span>
              </div>

              {/* Bar Chart Bars */}
              <div className="flex items-end justify-between w-full h-24 gap-1.5 px-1 mt-4">
                {/* Oct */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1k</span>
                  <div className="w-full h-8 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Nov */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1.3k</span>
                  <div className="w-full h-12 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Dec */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1.1k</span>
                  <div className="w-full h-10 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Jan */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+1.5k</span>
                  <div className="w-full h-16 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Feb */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-muted-foreground font-semibold">+2.3k</span>
                  <div className="w-full h-20 bg-neutral-100 dark:bg-neutral-800 rounded-md" />
                </div>
                {/* Mar */}
                <div className="flex flex-col items-center gap-1.5 flex-1">
                  <span className="text-[7px] font-mono text-foreground font-bold">+5.9k</span>
                  <div className="w-full h-24 bg-neutral-950 dark:bg-neutral-200 rounded-md" />
                </div>
              </div>
              
              {/* Labels Row */}
              <div className="flex justify-between w-full mt-2 text-[8px] font-mono text-muted-foreground px-1 select-none">
                <span className="flex-1 text-center">Oct</span>
                <span className="flex-1 text-center">Nov</span>
                <span className="flex-1 text-center">Dec</span>
                <span className="flex-1 text-center">Jan</span>
                <span className="flex-1 text-center">Feb</span>
                <span className="flex-1 text-center">Mar</span>
              </div>
            </FadeIn>

          </div>

        </div>
      </section>

      {/* 4. FEATURED PRODUCTS (Monochrome blueprints grid) */}
      <section className="relative w-full px-4 pb-4 pt-0">
        <div className="relative w-full rounded-4xl overflow-hidden bg-neutral-50 dark:bg-neutral-900/50 border border-border/10 py-16 md:py-24 px-6 md:px-12">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4 select-none">
                [ Key Segments ]
              </span>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-foreground leading-none">
                Featured Footwear
              </h2>
            </div>
            <LinkNext
              href="/catalog"
              className="group font-mono text-[10px] uppercase tracking-widest text-foreground hover:text-muted-foreground flex items-center gap-1.5 transition-colors font-bold"
            >
              <span>View full catalog</span>
              <CaretRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </LinkNext>
          </div>

          {/* Cards Grid */}
          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProducts.map((prod, idx) => (
              <StaggerItem
                key={prod.id}
                className="group flex flex-col justify-between border border-border/40 bg-white dark:bg-neutral-900 p-8 rounded-[32px] shadow-sm hover:border-neutral-850 hover:shadow-xl transition-all duration-300 relative overflow-hidden h-full"
              >
                <div>
                  <div className="flex justify-between items-center mb-6 select-none">
                    <span className="font-mono text-[9px] py-1 px-3 border border-border/80 text-muted-foreground uppercase rounded-full bg-neutral-50 dark:bg-neutral-800">
                      {prod.category}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground opacity-60">
                      ID: 00{idx + 1}
                    </span>
                  </div>

                  {/* Blueprint Drawing Wrapper */}
                  <div className="relative w-full h-52 rounded-2xl bg-neutral-950 border border-neutral-850 flex items-center justify-center p-6 overflow-hidden mb-6 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:20px_20px]">
                    {/* Radial brand-red glow on hover */}
                    <div 
                      className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-300 group-hover:opacity-60" 
                      style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.03) 0%, transparent 80%)' }}
                    />
                    
                    {prod.svgPath}
                    
                    <div className="absolute bottom-3 right-3 font-mono text-[8px] text-neutral-600 uppercase tracking-widest select-none">
                      VRD CAD V1.2
                    </div>
                    <div className="absolute top-3 left-3 font-mono text-[8px] text-neutral-600 uppercase tracking-widest select-none">
                      SCALE 1:1
                    </div>
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-tight text-neutral-900 dark:text-white mb-2">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                    {prod.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-border/30 flex flex-col gap-2 mt-auto">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground select-none">
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    <span>Specs: {prod.specs}</span>
                  </div>
                  <LinkNext
                    href={`/catalog/${prod.id}`}
                    className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-950 dark:text-white hover:text-neutral-600 transition-colors font-bold mt-2 w-fit"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 text-brand-red" />
                  </LinkNext>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. CAPABILITIES SECTION */}
      <section className="relative w-full px-4 pb-4 pt-0">
        <div className="relative w-full rounded-4xl overflow-hidden bg-white dark:bg-neutral-900 border border-border/10 py-16 md:py-24 px-6 md:px-12 shadow-sm">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Section Summary */}
            <div className="lg:col-span-4 flex flex-col gap-6 text-left lg:sticky lg:top-24">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block select-none">
                [ Factory Operations ]
              </span>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-foreground leading-none">
                Our Capabilities
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-sm mt-2">
                From 3D CAD design prototyping to bulk assembly and rigorous flex testing, we control every manufacturing step at our Sikandra facility.
              </p>
              
              {/* Technical active status indicators */}
              <div className="hidden lg:flex flex-col gap-4 mt-8 pt-8 border-t border-border/60 font-mono text-[9px] uppercase tracking-widest text-neutral-400 select-none">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                  <span>Agra Unit 1: Active lasting</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Agra Unit 2: QA & packaging</span>
                </div>
              </div>
            </div>

            {/* Right Column: Cards Grid */}
            <div className="lg:col-span-8 w-full">
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {capabilities.map((cap) => (
                  <StaggerItem
                    key={cap.num}
                    className="bg-[#fafafa] dark:bg-neutral-850 border border-border/60 rounded-3xl p-8 flex flex-col justify-between min-h-[220px] group hover:border-neutral-800 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <span className="font-mono text-2xl font-extrabold text-neutral-300 group-hover:text-brand-red transition-colors duration-300">
                        {cap.num}
                      </span>
                      <span className="p-2.5 border border-border/60 rounded-full text-brand-red bg-white dark:bg-neutral-800 group-hover:bg-brand-red group-hover:text-white transition-all duration-300 select-none shadow-sm">
                        {cap.num === "01" && <Sparkle className="h-4.5 w-4.5" />}
                        {cap.num === "02" && <ShieldCheck className="h-4.5 w-4.5" />}
                        {cap.num === "03" && <Factory className="h-4.5 w-4.5" />}
                        {cap.num === "04" && <Globe className="h-4.5 w-4.5" />}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-tight text-neutral-900 dark:text-white mb-2">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

          </div>

        </div>
      </section>

      {/* 6. SERVICES SECTION (DARK ACCORDION CARD WITH BG IMAGE) */}
      <section className="relative w-full px-4 pb-4 pt-0">
        <div className="relative w-full rounded-4xl overflow-hidden bg-neutral-950 text-white py-24 px-4 md:px-10">
          {/* Background Image Layer */}
          <div
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
            style={{
              backgroundImage:
                'url("https://framerusercontent.com/images/vrhxHFTuxnCduP4nljUulqZcuQ.jpg")',
            }}
          />

          {/* Subtle Dark Gradient Overlay to ensure accessibility and legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-0 pointer-events-none" />

          {/* Animated Grain Overlay Layer */}
          <div
            className="pointer-events-none absolute z-10"
            style={{
              backgroundImage: `url("https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png")`,
              opacity: 0.05,
              inset: "-200%",
              width: "400%",
              height: "400%",
              willChange: "transform",
              transform: "translateX(-10%) translateY(10%)",
              animation: "noiseAnimation 1.5s steps(4) infinite",
            }}
          />

          {/* Content Wrapper */}
          <div className="relative z-20 w-full">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-20 select-none">
              <div className="flex items-center gap-2">
                <span className="h-4.5 w-4.5 bg-white text-black rounded-full flex items-center justify-center font-bold text-[10px]">
                  +
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-300">
                  What we do
                </span>
              </div>
              <div className="max-w-4xl text-left">
                <FadeIn direction="up" delay={0.1} duration={0.6}>
                  <h2 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight leading-none text-white uppercase">
                    Services
                    <span className="text-xl md:text-2xl font-mono text-neutral-400 align-super ml-3">
                      (4)
                    </span>
                  </h2>
                </FadeIn>
              </div>
            </div>

            {/* Accordion List */}
            <div className="w-full border-b border-white/10">
              {services.map((service, index) => {
                const isExpanded = expandedIndex === index;
                return (
                  <div
                    key={service.num}
                    className="w-full border-t border-white/10 py-6 md:py-8 transition-colors duration-300 hover:bg-white/[0.02]"
                  >
                    {/* Header Row (Always Visible) */}
                    <div
                      onClick={() =>
                        setExpandedIndex(isExpanded ? null : index)
                      }
                      className="w-full flex items-center justify-between gap-6 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-4 md:gap-12 flex-grow">
                        <span className="font-mono text-xs md:text-sm text-neutral-400 min-w-[40px]">
                          {service.num}
                        </span>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
                          {service.title}
                        </h3>
                      </div>

                      <div className="flex-shrink-0 p-2 border border-white/20 rounded-full text-white hover:border-white hover:bg-white hover:text-black transition-all duration-300">
                        {isExpanded ? (
                          <Minus className="h-4 w-4" weight="bold" />
                        ) : (
                          <Plus className="h-4 w-4" weight="bold" />
                        )}
                      </div>
                    </div>

                    {/* Expanded Content Panel */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            marginTop: 24,
                          }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.215, 0.61, 0.355, 1],
                          }}
                          className="overflow-hidden w-full"
                        >
                          {/* Inner Content Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pl-0 md:pl-[88px] pt-4 pb-2">
                            {/* Thumbnail Graphic */}
                            <div className="md:col-span-3 aspect-[1.8/1] bg-white/[0.04] border border-white/10 rounded-[16px] overflow-hidden flex items-center justify-center p-4 relative group">
                              {service.svg}
                              <div className="absolute top-2 right-2 font-mono text-[7px] text-white/40 tracking-widest uppercase">
                                VRD SKETCH
                              </div>
                            </div>

                            {/* Title & Description Details */}
                            <div className="md:col-span-5 flex flex-col gap-4">
                              <h4 className="text-lg font-bold text-white uppercase hidden md:block">
                                {service.title}
                              </h4>
                              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-md font-sans">
                                {service.desc}
                              </p>
                            </div>

                            {/* Sub-categories Pills */}
                            <div className="md:col-span-4 flex flex-col gap-3">
                              <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                                Categories
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {service.categories.map((cat, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-white text-black font-sans font-bold text-[10px] md:text-[11px] px-3.5 py-1.5 rounded-full shadow-sm select-none animate-in fade-in zoom-in duration-300"
                                  >
                                    {cat}
                                  </span>
                                ))}
                                <span className="bg-white/10 text-white font-sans font-bold text-[10px] md:text-[11px] px-3.5 py-1.5 rounded-full select-none">
                                  6+
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA Button */}
            <div className="w-full flex justify-start pl-0 md:pl-[88px] mt-12">
              <LinkNext
                href="/contact"
                className="inline-flex items-center justify-center bg-white hover:bg-neutral-200 text-black px-6 py-3 rounded-full text-xs font-mono font-bold uppercase tracking-widest transition-all shadow-md active:scale-95"
              >
                Get started
              </LinkNext>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCES (TESTIMONIALS) SECTION */}
      <section className="w-full px-4 md:px-10 py-24 border-b border-border bg-background">
        <div className="flex flex-col mb-16 select-none">
          <div className="flex items-center gap-2 mb-6">
            <PlusCircle weight="fill" className="h-4.5 w-4.5 text-foreground" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              Testimonials
            </span>
          </div>
          <h2 className="text-6xl sm:text-7xl md:text-[8vw] font-black tracking-tighter leading-[0.8] text-foreground uppercase">
            Experiences.
          </h2>
          <span className="font-mono text-lg md:text-xl text-muted-foreground mt-3 block">
            ©2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch w-full">
          {/* Column 1: Summary Stats & Review CTA */}
          <FadeIn
            direction="up"
            delay={0.1}
            duration={0.6}
            className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-8 flex flex-col justify-between min-h-[450px]"
          >
            <div>
              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-6xl font-extrabold tracking-tight text-foreground">
                  4.9
                </span>
                <span className="text-lg font-mono text-muted-foreground">
                  /5
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans max-w-[200px]">
                We've manufactured{" "}
                <strong className="font-bold text-foreground">
                  50,000+ pairs
                </strong>{" "}
                that help shoe brands scale globally.
              </p>
            </div>

            <div className="flex flex-col gap-6 my-8">
              <span className="text-lg font-bold tracking-tight text-foreground select-none">
                VRD EXPORTS
              </span>

              <div className="flex flex-col gap-2">
                {/* Overlapping Avatars */}
                <div className="flex items-center -space-x-3">
                  <div className="relative w-8 h-8 rounded-full border border-background overflow-hidden bg-neutral-200">
                    <Image
                      src="/james-carter.png"
                      alt="User"
                      fill
                      className="object-cover grayscale"
                    />
                  </div>
                  <div className="relative w-8 h-8 rounded-full border border-background overflow-hidden bg-neutral-200">
                    <Image
                      src="/emily-davis.png"
                      alt="User"
                      fill
                      className="object-cover grayscale"
                    />
                  </div>
                  <div className="relative w-8 h-8 rounded-full border border-background overflow-hidden bg-neutral-200">
                    <Image
                      src="/anna-martinez.png"
                      alt="User"
                      fill
                      className="object-cover grayscale"
                    />
                  </div>
                  <div className="relative w-8 h-8 rounded-full border border-background overflow-hidden bg-neutral-200">
                    <Image
                      src="/director-portrait.png"
                      alt="User"
                      fill
                      className="object-cover grayscale"
                    />
                  </div>
                  <div className="h-8 px-2.5 rounded-full border border-background bg-neutral-900 text-white font-mono text-[9px] flex items-center justify-center font-bold">
                    50+
                  </div>
                </div>

                {/* Stars Rating */}
                <div className="flex flex-col gap-1">
                  <div className="flex text-amber-500 gap-0.5 text-xs">
                    {"★".repeat(5)}
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                    Trusted by clients worldwide
                  </span>
                </div>
              </div>
            </div>

            <button className="w-full bg-black dark:bg-foreground hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-background py-4 px-6 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest transition-all active:scale-95 text-center cursor-pointer">
              Leave a review
            </button>
          </FadeIn>

          {/* Column 2: Profile (Top) + Review Text (Bottom) */}
          <div className="flex flex-col gap-4">
            {/* Top User Card */}
            <FadeIn
              direction="up"
              delay={0.2}
              duration={0.6}
              className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-5 flex items-center gap-4"
            >
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-neutral-200 flex-shrink-0 border border-border/10">
                <Image
                  src="/james-carter.png"
                  alt="James Carter"
                  fill
                  className="object-cover grayscale"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold text-foreground">
                  James Carter
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Wilson & Co
                </span>
              </div>
            </FadeIn>

            {/* Bottom Review Content Card */}
            <FadeIn
              direction="up"
              delay={0.3}
              duration={0.6}
              className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-8 flex flex-col justify-between flex-grow min-h-[300px]"
            >
              <div className="flex justify-between items-start w-full">
                <div className="flex text-amber-500 gap-0.5 text-xs">
                  {"★".repeat(5)}
                </div>
                <span className="text-neutral-400 dark:text-neutral-600 text-sm font-light select-none">
                  +
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug mt-8">
                Incredible team! They delivered our Chelsea last line exactly
                what we needed, on time and beyond expectations.
              </p>
            </FadeIn>
          </div>

          {/* Column 3: Review Text (Top) + Profile (Bottom) */}
          <div className="flex flex-col gap-4">
            {/* Top Review Content Card */}
            <FadeIn
              direction="up"
              delay={0.3}
              duration={0.6}
              className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-8 flex flex-col justify-between flex-grow min-h-[300px]"
            >
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug mb-8">
                A smooth process from CAD design to customs dispatch. Highly
                professional team!
              </p>
              <div className="flex justify-between items-center w-full pt-4 border-t border-border/5">
                <div className="flex text-amber-500 gap-0.5 text-xs">
                  {"★".repeat(5)}
                </div>
                <span className="text-neutral-400 dark:text-neutral-600 text-sm font-light select-none">
                  +
                </span>
              </div>
            </FadeIn>

            {/* Bottom User Card */}
            <FadeIn
              direction="up"
              delay={0.4}
              duration={0.6}
              className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-5 flex items-center gap-4"
            >
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-neutral-200 flex-shrink-0 border border-border/10">
                <Image
                  src="/emily-davis.png"
                  alt="Emily Davis"
                  fill
                  className="object-cover grayscale"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold text-foreground">
                  Emily Davis
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  StartUp Hub
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Column 4: Profile (Top) + Review Text (Bottom) */}
          <div className="flex flex-col gap-4">
            {/* Top User Card */}
            <FadeIn
              direction="up"
              delay={0.4}
              duration={0.6}
              className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-5 flex items-center gap-4"
            >
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-neutral-200 flex-shrink-0 border border-border/10">
                <Image
                  src="/anna-martinez.png"
                  alt="Anna Martinez"
                  fill
                  className="object-cover grayscale"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold text-foreground">
                  Anna Martinez
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Sourcing Director
                </span>
              </div>
            </FadeIn>

            {/* Bottom Review Content Card */}
            <FadeIn
              direction="up"
              delay={0.5}
              duration={0.6}
              className="bg-white dark:bg-card border border-border/10 rounded-[28px] p-8 flex flex-col justify-between flex-grow min-h-[300px]"
            >
              <div className="flex justify-between items-start w-full">
                <div className="flex text-amber-500 gap-0.5 text-xs">
                  {"★".repeat(5)}
                </div>
                <span className="text-neutral-400 dark:text-neutral-600 text-sm font-light select-none">
                  +
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug mt-8">
                Our new shoe line is exactly what we envisioned—premium,
                durable, and highly marketable. #1 in our industry.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* VRD TEAM SECTION */}
      <section className="w-full px-4 md:px-10 py-24 border-b border-border bg-background">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch w-full">
          
          {/* Left Column: Mission & Logo */}
          <div className="lg:col-span-6 flex flex-col justify-between min-h-[500px]">
            {/* Top row: Brand & Big Header */}
            <div className="flex flex-col text-left select-none">
              <span className="font-mono text-xs uppercase tracking-widest text-foreground block mb-6">
                VRD EXPORTS
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-[5.5vw] font-black tracking-tighter leading-[0.95] text-foreground uppercase max-w-lg">
                The faces <span className="text-muted-foreground font-normal">behind</span> <br />
                the production.
              </h2>
            </div>

            {/* Bottom row: Two Sub-columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 mt-12 pt-8 border-t border-border/10">
              {/* Mission column */}
              <div className="flex flex-col gap-4 text-left">
                <div className="flex items-center justify-center w-6 h-6 rounded-full border border-border text-foreground select-none font-bold text-xs">
                  +
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-sm font-bold text-foreground">Be part of our mission</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans max-w-[220px]">
                    If you're ready to design, manufacture, or manage global shoe supply chains, we'd love to hear from you.
                  </p>
                </div>
                <button className="inline-flex items-center gap-3 bg-black dark:bg-white text-white dark:text-black px-6 py-2.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all mt-4 w-fit select-none cursor-pointer">
                  <span>Join our team</span>
                  <span className="w-2 h-2 rounded-full bg-white dark:bg-black" />
                </button>
              </div>

              {/* Collaboration column */}
              <div className="flex flex-col gap-4 text-left">
                <div className="flex items-center justify-center w-6 h-6 rounded-full border border-border text-foreground select-none font-bold text-xs">
                  +
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans mt-2 max-w-[260px]">
                  We believe great craftsmanship comes <strong className="font-bold text-foreground">from collaboration</strong>. That's why our design office works closely with our assembly floor to ensure every batch meets strict quality controls.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Team Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-stretch">
            {teamMembers.map((member, index) => {
              const isDirector = member.role === "Director";
              return (
                <FadeIn
                  key={member.name}
                  direction="up"
                  delay={0.1 * (index + 1)}
                  duration={0.6}
                  className={`relative ${
                    isDirector ? "col-span-2 aspect-[1.5/1]" : "col-span-1 aspect-[3/4]"
                  } rounded-[28px] overflow-hidden bg-neutral-900 border border-border/10 group shadow-md cursor-pointer no-cursor-snap`}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes={isDirector ? "100vw" : "(max-width: 768px) 50vw, 25vw"}
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 group-hover:blur-md group-hover:brightness-[0.35] transition-all duration-700 pointer-events-none"
                  />
                  {/* Default overlay for bottom name visibility */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10 pointer-events-none transition-all duration-500 group-hover:bg-black/60" />
                  
                  <div className="absolute top-5 left-5 z-20 flex items-center justify-center w-6 h-6 rounded-full bg-black/40 border border-white/20 text-white text-xs pointer-events-none select-none font-bold">
                    +
                  </div>

                  {/* Designation & Company (visible by default, styled beautifully) */}
                  <div className="absolute top-5 right-5 z-20 flex flex-col text-right font-sans pointer-events-none transition-all duration-500 group-hover:opacity-0">
                    <span className="text-[10px] sm:text-xs font-bold text-white tracking-wide uppercase">{member.role}</span>
                    <span className="text-[8px] font-mono text-neutral-400 mt-0.5">at VRD Exports</span>
                  </div>

                  {/* Name (visible by default at bottom left) */}
                  <div className="absolute bottom-6 left-6 z-20 flex flex-col text-left font-sans pointer-events-none">
                    <span className="text-lg sm:text-2xl font-black text-white tracking-tight leading-none uppercase">
                      {member.name}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400 mt-1 sm:hidden group-hover:block transition-all duration-300">
                      {member.role}
                    </span>
                  </div>

                  {/* Hover Reveal Content */}
                  <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 pb-16 sm:pb-6 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="max-w-md flex flex-col gap-2 mt-auto">
                      <span className="text-[10px] font-mono text-brand-red uppercase tracking-wider font-bold">
                        {member.role}
                      </span>
                      <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-sans">
                        {member.about}
                      </p>
                      {member.email && (
                        <span className="text-[10px] font-mono text-neutral-400 mt-1 select-all pointer-events-auto">
                          {member.email}
                        </span>
                      )}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. CONTACT US SECTION */}
      <section className="relative w-full px-4 pb-4 pt-0">
        <div className="relative w-full rounded-4xl overflow-hidden bg-neutral-950 text-white py-16 md:py-24 px-6 md:px-16 shadow-2xl flex items-center min-h-[75vh]">
          {/* Background Image & Gradient Overlays */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/shoe-lasting-workshop.png" 
              alt="VRD Exports Factory Workshop" 
              fill 
              sizes="100vw"
              className="object-cover object-center grayscale opacity-15 pointer-events-none"
            />
          </div>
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
                <h2 className="text-5xl sm:text-6xl md:text-[6vw] font-black tracking-tighter leading-none text-white uppercase select-none">
                  Let's talk.
                </h2>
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
      </section>

      {/* Progressive Blur Bottom Edge Overlay */}
      <div
        className={`pointer-events-none fixed bottom-0 left-0 z-35 w-full select-none transition-opacity duration-300 ${
          showBottomBlur ? "opacity-100" : "opacity-0"
        }`}
      >
        <ProgressiveBlur position="bottom" height="150px" blurAmount="8px" />
      </div>
    </div>
  );
}
