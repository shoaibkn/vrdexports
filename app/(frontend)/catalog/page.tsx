"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sliders, Stack, Timer, Package } from "@phosphor-icons/react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";

const footwearCatalog = [
  {
    id: "chelsea-boot-01",
    name: "The Chelsea Last 01",
    category: "Boots",
    description: "Goodyear-welted premium suede boot with modular elastic side-panels.",
    specs: {
      construction: "Goodyear Welted",
      upper: "1.8mm Premium Calf Suede",
      lining: "Drum-dyed Sheep Leather",
      sole: "Vegetable Tanned Leather Sole",
      moq: "500 Pairs",
      leadTime: "45 Days",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500">
        <path d="M10,48 C20,48 30,50 35,46 C40,42 42,32 45,28 C48,24 50,18 52,14 C54,10 60,10 65,10 C70,10 74,18 76,24 C78,30 75,34 78,38 C81,42 90,44 92,46 C94,48 93,50 85,50 C77,50 45,49 10,48 Z" />
        <path d="M56,12 C58,20 54,28 58,35 C62,42 66,45 68,48" />
        <path d="M10,48 L10,50 L18,50 L20,48" />
        <path d="M78,14 Q82,14 84,18 L82,24" />
        <path d="M58,16 Q64,16 66,22 C68,28 64,36 62,40" />
        <line x1="5" y1="48" x2="95" y2="48" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
  {
    id: "classic-oxford-02",
    name: "The Dress Oxford 02",
    category: "Formal",
    description: "Closed-lace traditional oxford in vegetable-tanned polished calfskin.",
    specs: {
      construction: "Blake Stitched",
      upper: "Full Grain French Calfskin",
      lining: "Anti-microbial Sheep Leather",
      sole: "Dual-density Leather & TPU Outsole",
      moq: "500 Pairs",
      leadTime: "40 Days",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500">
        <path d="M8,44 C15,44 24,47 28,45 C32,43 35,36 40,32 C45,28 52,24 55,20 C58,16 63,16 68,16 C73,16 75,20 78,25 C81,30 84,33 87,36 C90,39 94,41 95,44 C96,47 94,48 80,48 C66,48 20,46 8,44 Z" />
        <path d="M8,44 L8,47 L16,47 L18,44" />
        <path d="M52,24 C55,27 58,27 62,25" />
        <line x1="56" y1="22" x2="60" y2="21" />
        <line x1="57" y1="24" x2="61" y2="23" />
        <path d="M42,32 C45,36 50,42 55,44" />
        <line x1="5" y1="44" x2="95" y2="44" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
  {
    id: "runner-knit-03",
    name: "The Urban Knit 03",
    category: "Casuals",
    description: "Ultralight breathable trainer utilizing recycled polyester knit mesh.",
    specs: {
      construction: "Strobel & Cemented",
      upper: "Recycled Fly-Knit Mesh",
      lining: "Moisture-wicking Breathable Textile",
      sole: "Phylon Midsole & Rubber Pod Outsole",
      moq: "1000 Pairs",
      leadTime: "50 Days",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500">
        <path d="M10,42 C16,42 22,46 28,45 C34,44 38,36 44,32 C50,28 56,22 62,18 C68,14 74,15 78,19 C82,23 85,28 89,33 C93,38 96,40 96,43 C96,46 88,48 76,48 C64,48 24,46 10,42 Z" />
        <path d="M10,42 C15,44 20,44 26,45 C32,46 54,48 76,48 C88,48 94,46 96,43" />
        <path d="M60,20 C64,24 67,28 70,32" />
        <path d="M68,16 Q72,20 74,25" />
        <line x1="5" y1="48" x2="95" y2="48" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
  {
    id: "utility-tactical-04",
    name: "The Terrain Boot 04",
    category: "Utility",
    description: "Waterproof steel-toe industrial boots designed for rough terrains.",
    specs: {
      construction: "Direct Injection Injection-Molded",
      upper: "Waterproof Crazy Horse Leather",
      lining: "Hydroguard Waterproof Membrane",
      sole: "Heavy-duty Nitrile Rubber Outsole",
      moq: "500 Pairs",
      leadTime: "45 Days",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500">
        <path d="M12,46 C20,46 26,48 30,44 C34,40 36,32 38,26 C40,20 42,14 46,10 C50,6 56,6 62,6 C68,6 72,12 74,18 C76,24 75,28 78,34 C81,40 88,42 90,44 C92,46 90,48 82,48 C74,48 44,47 12,46 Z" />
        <path d="M12,46 L12,49 L20,49 L22,46" />
        <path d="M52,10 C55,16 52,22 56,28 C60,34 64,38 66,42" />
        <line x1="5" y1="46" x2="95" y2="46" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
  {
    id: "monk-strap-05",
    name: "The Double Monk Strap 05",
    category: "Formal",
    description: "Elegant double-buckle monk strap shoe with hand-burnished finishing.",
    specs: {
      construction: "Blake Stitched",
      upper: "Full Grain Crust Calfskin",
      lining: "Soft Kidskin Leather",
      sole: "Vegetable Tanned Leather Sole",
      moq: "500 Pairs",
      leadTime: "40 Days",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500">
        <path d="M8,44 C15,44 24,47 28,45 C32,43 35,36 40,32 C45,28 52,24 55,20 C58,16 63,16 68,16 C73,16 75,20 78,25 C81,30 84,33 87,36 C90,39 94,41 95,44 C96,47 94,48 80,48 C66,48 20,46 8,44 Z" />
        <path d="M8,44 L8,47 L16,47 L18,44" />
        <path d="M50,22 Q60,26 62,30" /> {/* monk strap 1 */}
        <path d="M46,26 Q56,30 58,34" /> {/* monk strap 2 */}
        <line x1="5" y1="44" x2="95" y2="44" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
  {
    id: "chukka-desert-06",
    name: "The Desert Chukka 06",
    category: "Casuals",
    description: "Two-eyelet classic chukka boot featuring light crepe rubber sole.",
    specs: {
      construction: "Stitch-down",
      upper: "Waxed Pull-Up Leather",
      lining: "Unlined raw suede back",
      sole: "Natural Crepe Rubber Outsole",
      moq: "500 Pairs",
      leadTime: "45 Days",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full h-full stroke-neutral-500 fill-none stroke-[0.75] opacity-80 group-hover:scale-105 group-hover:stroke-brand-red transition-all duration-500">
        <path d="M10,48 C20,48 30,50 35,46 C40,42 42,32 45,28 C48,24 50,18 52,14 C54,10 60,10 65,10 C70,10 74,18 76,24 C78,30 75,34 78,38 C81,42 90,44 92,46 C94,48 93,50 85,50 C77,50 45,49 10,48 Z" />
        <path d="M54,12 C56,20 52,28 56,38 C60,44 64,47 66,49" />
        <path d="M10,48 L10,50 L18,50 L20,48" />
        <circle cx="58" cy="20" r="1" className="fill-neutral-500" />
        <circle cx="56" cy="26" r="1" className="fill-neutral-500" />
        <line x1="5" y1="48" x2="95" y2="48" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
];

const categories = ["ALL", "BOOTS", "FORMAL", "CASUALS", "UTILITY"];

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredProducts = activeCategory === "ALL"
    ? footwearCatalog
    : footwearCatalog.filter(
        (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
      );

  return (
    <div className="w-full min-h-screen py-8">
      <div className="w-[calc(100%-2rem)] mx-4 my-8 rounded-[32px] overflow-hidden border border-border/10 bg-white dark:bg-neutral-900 shadow-sm py-16 px-6 md:px-16">
        
        {/* Header Title */}
        <div className="border-b border-border pb-10 mb-12">
          <FadeIn direction="up" delay={0.1} duration={0.6}>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Factory Catalog ]</span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase mb-6 text-foreground">
              Production Line database
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Explore our standard shoe lasts, construction styles, and baseline specifications. All models are fully customizable for OEM/ODM private labels, with custom tooling and branding options available.
            </p>
          </FadeIn>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border pb-8 mb-12">
          <FadeIn direction="right" delay={0.1} duration={0.5} className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            <Sliders className="h-4 w-4" />
            <span>Filter by Category:</span>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} duration={0.5} className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-[10px] py-1.5 px-4 uppercase tracking-widest border transition-all rounded-full ${
                  activeCategory === cat
                    ? "bg-brand-red text-white border-brand-red font-bold shadow-sm"
                    : "bg-card/10 text-muted-foreground border-border hover:border-brand-red hover:text-brand-red"
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeIn>
        </div>

        {/* Products Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => (
            <StaggerItem
              key={prod.id}
              className="group flex flex-col justify-between border border-border bg-card/10 p-6 rounded-[32px] hover:bg-card/30 hover:border-neutral-700 transition-all duration-300"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-[9px] uppercase py-0.5 px-2 border border-border text-muted-foreground rounded-full">
                    {prod.category}
                  </span>
                  <span className="font-mono text-[9px] text-muted-foreground opacity-50">
                    ID: {prod.id.slice(-2)}
                  </span>
                </div>

                {/* Blueprint Drawing Container */}
                <div className="w-full h-44 bg-neutral-950 border border-neutral-850 flex items-center justify-center p-6 overflow-hidden mb-6 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:20px_20px] rounded-2xl relative">
                  {prod.svgPath}
                  <span className="absolute bottom-2 right-2 font-mono text-[8px] text-neutral-600 tracking-wider">CAD DEV0{prod.id.slice(-1)}</span>
                </div>

                <h2 className="text-xl font-bold uppercase tracking-tight mb-2 text-foreground">
                  {prod.name}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  {prod.description}
                </p>
              </div>

              {/* Specifications Sub-Grid */}
              <div className="border-t border-border/40 pt-4 flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono uppercase text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Stack className="h-3 w-3 opacity-60" />
                    <span className="truncate" title={prod.specs.construction}>{prod.specs.construction}</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <Package className="h-3 w-3 opacity-60" />
                    <span>MOQ: {prod.specs.moq}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    <Timer className="h-3 w-3 opacity-60" />
                    <span>Lead Time: {prod.specs.leadTime}</span>
                  </div>
                </div>

                <Link
                  href={`/catalog/${prod.id}`}
                  className="w-full text-center py-2.5 bg-brand-dark hover:bg-brand-red text-white font-mono text-[10px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-1.5 rounded-full shadow-sm"
                >
                  View Details & Spec Sheet
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </div>
  );
}
