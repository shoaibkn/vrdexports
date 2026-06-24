"use client";

import { ShieldCheck } from "@phosphor-icons/react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";

export default function CompliancePage() {
  const standards = [
    {
      title: "LWG (Leather Working Group) Silver/Gold",
      status: "Certified",
      desc: "Our leather is sourced exclusively from tanneries that hold LWG Silver or Gold ratings, ensuring traceably sourced raw hides, zero hazardous discharge, and low carbon energy profiles.",
    },
    {
      title: "BSCI (Business Social Compliance Initiative)",
      status: "Audited - Grade A/B",
      desc: "Our manufacturing facility undergoes bi-annual BSCI audits. We enforce maximum weekly working hour restrictions, provide healthcare coverage, and strictly forbid all under-age labor.",
    },
    {
      title: "ISO 9001:2015",
      status: "Quality Certified",
      desc: "We operate under standardized quality assurance guidelines for design blueprints, material inspection, assembly line supervision, and container shipping preparation.",
    },
    {
      title: "REACH (EU Chemical Standards) Compliance",
      status: "100% Compliant",
      desc: "All adhesive formulations, synthetics, and leather tanning chemicals are tested to ensure they contain zero restricted toxic substances as specified by EU environmental safety standards.",
    },
  ];

  return (
    <div className="w-full min-h-screen py-8">
      
      {/* 1. Page Header (Intro Section) */}
      <section className="w-full px-4 md:px-10 py-16 border-b border-border bg-background">
        <FadeIn direction="up" delay={0.1} duration={0.6}>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Audit & Standards ]</span>
          <h1 className="text-4xl sm:text-5xl md:text-[5vw] font-black tracking-tighter uppercase mb-6 text-foreground leading-[0.95]">
            Compliance & <br />
            <span className="text-muted-foreground font-normal">Exports</span> Certification
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed mt-6">
            VRD Exports maintains strict adherence to global ecological, social, and quality standards, securing reliable delivery metrics for premium footwear distributors in North America, Europe, and Asia.
          </p>
        </FadeIn>
      </section>

      {/* 2. Commitments Panel (Curved Card Container) */}
      <section className="w-full px-4 py-16 bg-background">
        <div className="w-[calc(100%-2rem)] mx-4 rounded-[32px] border border-border/10 bg-white dark:bg-neutral-900 shadow-sm py-16 px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 font-mono text-xs uppercase tracking-widest text-muted-foreground text-left">
            <span>[ Quality Commitments ]</span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6 text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-foreground">
              Eco-sustainable materials and audited social environments.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Global footwear buyers require absolute transparency. At VRD Exports, we verify chemical compositions and check manufacturing safety standards. Our factory undergoes independent third-party audits to document wage compliance, working environment safety, and chemical safety checks.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Standards Grid (Cards List) */}
      <section className="w-full px-4 md:px-10 py-24 border-t border-border bg-background">
        <div className="mb-16 select-none text-left">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Verified Benchmarks ]</span>
          <h2 className="text-3xl font-bold uppercase tracking-tight">Active Certifications</h2>
        </div>
        
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {standards.map((s, idx) => (
            <StaggerItem 
              key={idx} 
              className="border border-border p-6 bg-card/10 flex flex-col justify-between min-h-[220px] rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300 group"
            >
              <div className="text-left">
                <div className="flex justify-between items-start mb-6 font-mono text-[10px]">
                  <span className="uppercase text-muted-foreground">Standard 0{idx + 1}</span>
                  <span className="inline-flex items-center gap-1 text-green-600 font-semibold px-2 py-0.5 border border-green-600/30 bg-green-500/5 rounded-full">
                    <ShieldCheck className="h-3 w-3" />
                    {s.status}
                  </span>
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-foreground mb-3 group-hover:text-brand-red transition-colors">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

    </div>
  );
}
