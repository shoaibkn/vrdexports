import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Medal, Info } from "@phosphor-icons/react/dist/ssr";

const footwearCatalog = {
  "chelsea-boot-01": {
    name: "The Chelsea Last 01",
    category: "Boots",
    description: "Goodyear-welted premium suede boot with modular elastic side-panels, offering maximum comfort and durability under demanding global shipping metrics.",
    specs: {
      construction: "Goodyear Welted (Double Stitch option)",
      upper: "1.8mm Premium Calf Suede (Water-repellent treatment)",
      lining: "Drum-dyed Breathable Sheep Leather (1.1mm thickness)",
      insole: "Genuine Leather Insole Board (4.0mm) + Memory Foam Insert",
      outsole: "Vegetable Tanned Italian Leather Sole with Rubber Traction insert",
      toeStiffener: "Thermoplastic reinforced (2.0mm thickness)",
      sizingRange: "EU 39 - 46 / US 6 - 13",
      weightAverage: "590g per shoe (Size EU 42)",
      moq: "500 Pairs per colorer",
      leadTime: "45 Days from deposit clearance",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full max-w-md stroke-neutral-400 fill-none stroke-[0.5] opacity-90">
        <path d="M10,48 C20,48 30,50 35,46 C40,42 42,32 45,28 C48,24 50,18 52,14 C54,10 60,10 65,10 C70,10 74,18 76,24 C78,30 75,34 78,38 C81,42 90,44 92,46 C94,48 93,50 85,50 C77,50 45,49 10,48 Z" />
        <path d="M56,12 C58,20 54,28 58,35 C62,42 66,45 68,48" />
        <path d="M10,48 L10,50 L18,50 L20,48" />
        <path d="M78,14 Q82,14 84,18 L82,24" />
        <path d="M58,16 Q64,16 66,22 C68,28 64,36 62,40" />
        <line x1="5" y1="48" x2="95" y2="48" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
  "classic-oxford-02": {
    name: "The Dress Oxford 02",
    category: "Formal",
    description: "Closed-lace traditional oxford in vegetable-tanned polished calfskin. Structured on a sleek British last, perfect for high-end formal wear and premium export requirements.",
    specs: {
      construction: "Blake Stitched (Channelled stitching)",
      upper: "Full Grain French Calfskin (Hand-burnished patina)",
      lining: "Chrome-free Anti-microbial Sheep Leather",
      insole: "Pressed Leather Insole Board (3.2mm) with arch-support cushion",
      outsole: "Dual-density Leather & TPU Outsole (Slip-resistant profile)",
      toeStiffener: "Rigid molded fibreboard (2.2mm thickness)",
      sizingRange: "EU 39 - 46 / US 6 - 13",
      weightAverage: "480g per shoe (Size EU 42)",
      moq: "500 Pairs per style",
      leadTime: "40 Days from design sign-off",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full max-w-md stroke-neutral-400 fill-none stroke-[0.5] opacity-90">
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
  "runner-knit-03": {
    name: "The Urban Knit 03",
    category: "Casuals",
    description: "Ultralight breathable trainer utilizing recycled polyester knit mesh. Built with lightweight, eco-friendly components specifically certified for ESG-conscious global brands.",
    specs: {
      construction: "Strobel Construction + Cemented Outsole",
      upper: "Recycled Fly-Knit Mesh (GRS certified polyester)",
      lining: "Moisture-wicking Breathable Textile mesh",
      insole: "Ergonomic molded OrthoLite® footbed (recycled rubber)",
      outsole: "Phylon Midsole & Rugged Natural Rubber Pod Outsole",
      toeStiffener: "Soft synthetic thermo-formable reinforcement",
      sizingRange: "EU 36 - 46 / US 5 - 13",
      weightAverage: "290g per shoe (Size EU 42)",
      moq: "1000 Pairs per colorway",
      leadTime: "50 Days from materials allocation",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full max-w-md stroke-neutral-400 fill-none stroke-[0.5] opacity-90">
        <path d="M10,42 C16,42 22,46 28,45 C34,44 38,36 44,32 C50,28 56,22 62,18 C68,14 74,15 78,19 C82,23 85,28 89,33 C93,38 96,40 96,43 C96,46 88,48 76,48 C64,48 24,46 10,42 Z" />
        <path d="M10,42 C15,44 20,44 26,45 C32,46 54,48 76,48 C88,48 94,46 96,43" />
        <path d="M60,20 C64,24 67,28 70,32" />
        <path d="M68,16 Q72,20 74,25" />
        <line x1="5" y1="48" x2="95" y2="48" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
  "utility-tactical-04": {
    name: "The Terrain Boot 04",
    category: "Utility",
    description: "Waterproof steel-toe industrial boots designed for rough terrains. Exceeds ASTM standards for impact resistance, providing maximum security in hazardous manufacturing environments.",
    specs: {
      construction: "Direct Injection Injection-Molded (TPU/PU combo)",
      upper: "Waterproof Crazy Horse Cow Leather (2.0mm thickness)",
      lining: "Hydroguard Breathable Waterproof Membrane",
      insole: "Steel shank arch reinforcement + Anti-puncture plate",
      outsole: "Heavy-duty Oil and Acid Resistant Nitrile Rubber Outsole",
      toeStiffener: "Steel Safety Toe Cap (Impact rating 200J)",
      sizingRange: "EU 38 - 47 / US 5.5 - 14",
      weightAverage: "780g per shoe (Size EU 42)",
      moq: "500 Pairs per specifications setup",
      leadTime: "45 Days from prototype validation",
    },
    svgPath: (
      <svg viewBox="0 0 100 60" className="w-full max-w-md stroke-neutral-400 fill-none stroke-[0.5] opacity-90">
        <path d="M12,46 C20,46 26,48 30,44 C34,40 36,32 38,26 C40,20 42,14 46,10 C50,6 56,6 62,6 C68,6 72,12 74,18 C76,24 75,28 78,34 C81,40 88,42 90,44 C92,46 90,48 82,48 C74,48 44,47 12,46 Z" />
        <path d="M12,46 L12,49 L20,49 L22,46" />
        <path d="M52,10 C55,16 52,22 56,28 C60,34 64,38 66,42" />
        <line x1="5" y1="46" x2="95" y2="46" strokeDasharray="2,2" className="stroke-neutral-700" />
      </svg>
    ),
  },
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const product = footwearCatalog[resolvedParams.id as keyof typeof footwearCatalog];

  if (!product) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen py-8">
      <div className="w-[calc(100%-2rem)] mx-4 my-8 rounded-[32px] overflow-hidden border border-border/10 bg-white dark:bg-neutral-900 shadow-sm py-16 px-6 md:px-16">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-brand-red transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to database
          </Link>
        </div>

        {/* Title Grid */}
        <div className="border-b border-border pb-8 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-2">[ Spec sheet: {resolvedParams.id} ]</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase text-foreground mb-4">
            {product.name}
          </h1>
          <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Product Sketch & Capabilities */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="w-full aspect-[4/3] bg-neutral-950 border border-neutral-850 flex items-center justify-center p-6 overflow-hidden bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:20px_20px] rounded-2xl relative">
              {product.svgPath}
              <div className="absolute top-4 left-4 font-mono text-[9px] text-muted-foreground opacity-60">
                BLUEPRINT SCALE: 1:1.5
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-[9px] text-muted-foreground opacity-60">
                AGRA UNIT CAD DEPT.
              </div>
            </div>

            {/* Quality Certifications info block */}
            <div className="border border-border p-6 bg-card/10 flex flex-col gap-4 font-mono text-xs rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300">
              <h3 className="uppercase font-bold tracking-wider text-foreground flex items-center gap-2">
                <Medal className="h-4 w-4 text-neutral-400" />
                Customization Available
              </h3>
              <ul className="space-y-2 text-muted-foreground text-[11px] leading-relaxed">
                <li className="flex items-start gap-1.5">
                  <span className="text-brand-red">•</span>
                  <span><strong>Upper Sourcing:</strong> Alternative aniline leathers, nubuck, or organic fabrics.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-brand-red">•</span>
                  <span><strong>Sole Tooling:</strong> Customizable mold files for rubber or dual-density polyurethane (PU).</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-brand-red">•</span>
                  <span><strong>Private Label:</strong> Heat emboss, laser engraving, or custom tags with client logo.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Spec sheet table */}
          <div className="lg:col-span-7 border border-border bg-card/5 rounded-[28px] overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex justify-between items-center font-mono text-xs text-muted-foreground">
              <span className="uppercase font-bold tracking-wider text-foreground">Technical Specifications</span>
              <span>Metric Standard</span>
            </div>
            
            <div className="divide-y divide-border font-mono text-xs">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="grid grid-cols-1 sm:grid-cols-3 p-4 gap-2 sm:gap-4 hover:bg-card/20 transition-colors">
                  <span className="font-semibold text-muted-foreground uppercase text-[10px] tracking-wider self-center">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span className="sm:col-span-2 text-foreground text-[11px] leading-relaxed self-center">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* CTA Inquire Footer */}
        <div className="mt-16 border border-border p-8 bg-card/20 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[32px]">
          <div className="flex items-start gap-4">
            <span className="p-3 border border-border/80 rounded-full text-muted-foreground bg-black/40">
              <Info className="h-5 w-5" />
            </span>
            <div className="flex flex-col gap-1.5">
              <h4 className="font-mono text-sm font-bold uppercase tracking-wider text-foreground">
                Request physical samples of {product.name}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
                We provide physical prototype samples to accredited buyers. Production tooling costs are credited back on placement of the final bulk purchase order.
              </p>
            </div>
          </div>
          <Link
            href={`/contact?model=${resolvedParams.id}`}
            className="group whitespace-nowrap inline-flex items-center justify-center bg-brand-red px-6 py-3 text-xs font-mono font-bold uppercase tracking-widest text-white transition-all hover:bg-brand-red/90 rounded-full shadow-md"
          >
            Inquire About Model
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </div>
  );
}
