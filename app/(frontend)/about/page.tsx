"use client";

import Image from "next/image";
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

  return (
    <div className="w-full min-h-screen py-8">
      
      {/* 1. Page Header (Intro Section) */}
      <section className="w-full px-4 md:px-10 py-16 border-b border-border bg-background">
        <FadeIn direction="up" delay={0.1} duration={0.6}>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Factory Profile ]</span>
          <h1 className="text-4xl sm:text-5xl md:text-[5vw] font-black tracking-tighter uppercase mb-6 text-foreground leading-[0.95]">
            Agra craft. <br />
            <span className="text-muted-foreground font-normal">Global</span> execution.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed mt-6">
            VRD Exports operates state-of-the-art manufacturing lines inside Agra's Sikandra Industrial Area. We combine generational leather dexterity with European machinery, producing shoes that satisfy world-class brand benchmarks.
          </p>
        </FadeIn>
      </section>

      {/* 2. Heritage Section (Curved Card Container) */}
      <section className="w-full px-4 py-16 bg-background">
        <div className="w-[calc(100%-2rem)] mx-4 rounded-[32px] border border-border/10 bg-white dark:bg-neutral-900 shadow-sm py-16 px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 font-mono text-xs uppercase tracking-widest text-muted-foreground text-left">
            <span>[ Production Heritage ]</span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6 text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-foreground">
              Agra's leather legacy, modernized.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              For generations, artisans in Agra have refined the art of hand-lasting leather. VRD Exports honors this legacy by employing regional master craftsmen on our lasting lines. However, to compete globally, precision must be absolute. We supplement manual dexterity with German and Italian tooling. This combination ensures that every shoe has the tactile, organic feel of hand-burnished leather alongside the structural durability of robotic assembly.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Factory Metrics Grid (Machinery Cards) */}
      <section className="w-full px-4 md:px-10 py-24 border-t border-b border-border bg-background">
        <div className="mb-16 select-none text-left">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Unit Infrastructure ]</span>
          <h2 className="text-3xl font-bold uppercase tracking-tight">Machinery & Facilities</h2>
        </div>
        
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {machinery.map((m, idx) => (
            <StaggerItem 
              key={idx} 
              className="border border-border p-6 bg-card/10 flex flex-col justify-between min-h-[160px] rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300 group"
            >
              <div className="flex justify-between items-start font-mono">
                <span className="text-[10px] uppercase text-muted-foreground">Setup 0{idx + 1}</span>
                <span className="text-[10px] text-muted-foreground font-semibold px-2 py-0.5 border border-border rounded-full">{m.origin}</span>
              </div>
              <div className="mt-6 text-left">
                <h4 className="text-sm font-bold uppercase text-foreground mb-1 group-hover:text-brand-red transition-colors">{m.name}</h4>
                <p className="font-mono text-[10px] text-muted-foreground uppercase mt-2">Inventory: {m.count}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 4. Compliance & Audits Section (Curved Highlight Cards) */}
      <section className="w-full px-4 md:px-10 py-24 bg-background border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch w-full">
          {/* Left info column */}
          <div className="lg:col-span-4 flex flex-col justify-between min-h-[220px] text-left">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Compliance & Audits ]</span>
              <h2 className="text-3xl font-bold uppercase tracking-tight leading-tight">Eco-sustainable and socially audited.</h2>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mt-6 max-w-sm">
              Global footwear buyers require absolute transparency. At VRD Exports, we verify chemical compositions and check manufacturing safety standards. Our factory undergoes independent third-party audits to document wage compliance, working environment safety, and chemical safety checks.
            </p>
          </div>
          
          {/* Right cards grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            <div className="border border-border p-6 bg-card/10 flex flex-col gap-4 rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-xs uppercase">
                <Medal className="h-5 w-5 text-brand-red" />
                LWG Source Verification
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We buy raw hides exclusively from tanneries certified by the Leather Working Group (LWG) with Silver or Gold status. This guarantees full traceability and eco-responsible chemical management.
              </p>
            </div>

            <div className="border border-border p-6 bg-card/10 flex flex-col gap-4 rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-xs uppercase">
                <Users className="h-5 w-5 text-brand-red" />
                BSCI Social Audit
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our factory unit undergoes bi-annual Business Social Compliance Initiative (BSCI) audits. We ensure fair working hours, legal wages, safe industrial conditions, and zero child labor.
              </p>
            </div>

            <div className="border border-border p-6 bg-card/10 flex flex-col gap-4 rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-xs uppercase">
                <Gear className="h-5 w-5 text-brand-red" />
                ISO 9001:2015 Certification
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                VRD Exports maintains ISO 9001 credentials. Our quality control tracking follows standardized operational systems from materials check-in to final shipping validation.
              </p>
            </div>

            <div className="border border-border p-6 bg-card/10 flex flex-col gap-4 rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300">
              <div className="flex items-center gap-2 text-foreground font-bold font-mono text-xs uppercase">
                <Bank className="h-5 w-5 text-brand-red" />
                Authorized Exporter
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Registered with the Council for Leather Exports (CLE) India and the Directorate General of Foreign Trade (DGFT) as a certified footwear manufacturer and exporter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Timeline / Milestones Block (Curved Panel Container) */}
      <section className="w-full px-4 py-16 bg-background">
        <div className="w-[calc(100%-2rem)] mx-4 rounded-[32px] border border-border/10 bg-white dark:bg-neutral-900 shadow-sm py-16 px-6 md:px-16">
          <div className="mb-12 select-none text-left">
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
                  <div className="md:col-span-3 flex flex-col gap-2 text-left">
                    <h4 className="text-sm font-bold uppercase tracking-tight text-foreground">{m.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VRD Team Section (Full Width Layout like Homepage) */}
      <section className="w-full px-4 md:px-10 py-24 border-t border-border bg-background">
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

    </div>
  );
}
