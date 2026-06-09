"use client";

import { Medal, Users, Gear, Bank } from "@phosphor-icons/react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";

export default function AboutPage() {
  const machinery = [
    { name: "CAD-CAM Modeling Plotter", origin: "Germany", count: "2 Units" },
    { name: "Computerized Lasting Track", origin: "Italy", count: "2 Lines" },
    { name: "Dual-Density Polyurethane Direct Injection Molding", origin: "Taiwan", count: "1 Track" },
    { name: "Automated Sole Bonding press", origin: "Italy", count: "4 Units" },
    { name: "Tension & Tear Strength Testing Lab", origin: "United Kingdom", count: "1 Facility" },
    { name: "50-cycle Flex Testing Machine", origin: "Germany", count: "3 Units" },
  ];

  const milestones = [
    { year: "1998", title: "Company Foundation", desc: "VRD Exports is established in Agra as a private firm supplying leather shoe uppers to European trading partners." },
    { year: "2006", title: "Full Assembly Line Addition", desc: "Inaugurated our first lasting track in Sikandra, transiting from uppers to exporting completed, fully packaged footwear." },
    { year: "2015", title: "Direct Injection Injection-Molded (DIP) Track", desc: "Acquired DIP machinery, allowing mass production of high-performance utility boots and sports casuals." },
    { year: "2022", title: "LWG-Rating Compliance & Solar Facility", desc: "Successfully aligned 100% of our leather supply chain with LWG silver/gold tanneries. Powered 60% of assembly with solar grids." },
  ];

  return (
    <div className="w-full min-h-screen py-16">
      <div className="w-full px-4 md:px-10">
        
        {/* Page Header */}
        <div className="border-b border-border pb-10 mb-16">
          <FadeIn direction="up" delay={0.1} duration={0.6}>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Factory Profile ]</span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase mb-6 text-foreground">
              Agra craft. Global execution.
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              VRD Exports operates state-of-the-art manufacturing lines inside Agra's Sikandra Industrial Area. We combine generational leather dexterity with European machinery, producing shoes that satisfy world-class brand benchmarks.
            </p>
          </FadeIn>
        </div>

        {/* Section 1: Split Content - Heritage */}
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8 pb-20 border-b border-border">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground lg:col-span-1">
            <span>[ Production Heritage ]</span>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-foreground">
              Agra's leather legacy, modernized.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              For generations, artisans in Agra have refined the art of hand-lasting leather. VRD Exports honors this legacy by employing regional master craftsmen on our lasting lines. However, to compete globally, precision must be absolute. We supplement manual dexterity with German and Italian tooling. This combination ensures that every shoe has the tactile, organic feel of hand-burnished leather alongside the structural durability of robotic assembly.
            </p>
          </div>
        </section>

        {/* Section 2: Factory Metrics Grid */}
        <section className="py-20 border-b border-border">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Unit Infrastructure ]</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">Machinery & Facilities</h2>
          </div>
          
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {machinery.map((m, idx) => (
              <StaggerItem key={idx} className="bg-background p-6 flex flex-col justify-between min-h-[140px]">
                <div className="flex justify-between items-start font-mono">
                  <span className="text-[10px] uppercase text-muted-foreground">Setup 0{idx + 1}</span>
                  <span className="text-[10px] text-muted-foreground font-semibold px-2 py-0.5 border border-border">{m.origin}</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-foreground mb-1">{m.name}</h4>
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">Inventory: {m.count}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Section 3: Certifications List */}
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8 py-20 border-b border-border">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground lg:col-span-1">
            <span>[ Compliance & Audits ]</span>
          </div>
          
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-sm uppercase">
                <Medal className="h-5 w-5 text-brand-red" />
                LWG Source Verification
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We buy raw hides exclusively from tanneries certified by the Leather Working Group (LWG) with Silver or Gold status. This guarantees full traceability and eco-responsible chemical management.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-sm uppercase">
                <Users className="h-5 w-5 text-brand-red" />
                BSCI Social Audit
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our factory unit undergoes bi-annual Business Social Compliance Initiative (BSCI) audits. We ensure fair working hours, legal wages, safe industrial conditions, and zero child labor.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-sm uppercase">
                <Gear className="h-5 w-5 text-brand-red" />
                ISO 9001:2015 Certification
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                VRD Exports maintains ISO 9001 credentials. Our quality control tracking follows standardized operational systems from materials check-in to final shipping validation.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-sm uppercase">
                <Bank className="h-5 w-5 text-brand-red" />
                Authorized Exporter
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Registered with the Council for Leather Exports (CLE) India and the Directorate General of Foreign Trade (DGFT) as a certified footwear manufacturer and exporter.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: History / Timeline */}
        <section className="py-20">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Factory Milestones ]</span>
            <h2 className="text-3xl font-bold uppercase tracking-tight">Company Timeline</h2>
          </div>

          <div className="border-l border-border divide-y divide-border">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative pl-8 py-8 first:pt-0 last:pb-0 group">
                {/* Timeline node */}
                <div className="absolute left-[-5px] top-9 first:top-1 h-2.5 w-2.5 bg-neutral-300 border border-border rounded-full group-hover:bg-brand-red transition-colors duration-300" />
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="font-mono text-xl font-extrabold text-foreground group-hover:text-brand-red transition-colors duration-300 md:col-span-1">
                    {m.year}
                  </div>
                  <div className="md:col-span-3 flex flex-col gap-2">
                    <h4 className="text-sm font-bold uppercase tracking-tight text-foreground">{m.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
