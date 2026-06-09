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
    <div className="w-full min-h-screen py-16">
      <div className="w-full px-4 md:px-10">
        
        {/* Header */}
        <div className="border-b border-border pb-10 mb-16">
          <FadeIn direction="up" delay={0.1} duration={0.6}>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Audit & Standards ]</span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase mb-6 text-foreground">
              Compliance & Exports Certification
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              VRD Exports maintains strict adherence to global ecological, social, and quality standards, securing reliable delivery metrics for premium footwear distributors in North America, Europe, and Asia.
            </p>
          </FadeIn>
        </div>

        {/* Audit Details */}
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8 pb-20 border-b border-border">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground lg:col-span-1">
            <span>[ Quality Commitments ]</span>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-foreground">
              Eco-sustainable materials and audited social environments.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Global footwear buyers require absolute transparency. At VRD Exports, we verify chemical compositions and check manufacturing safety standards. Our factory undergoes independent third-party audits to document wage compliance, working environment safety, and chemical safety checks.
            </p>
          </div>
        </section>

        {/* Standards Grid */}
        <section className="py-20">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {standards.map((s, idx) => (
              <StaggerItem key={idx} className="border border-border p-6 bg-card/10 flex flex-col justify-between min-h-[220px]">
                <div>
                  <div className="flex justify-between items-start mb-6 font-mono text-[10px]">
                    <span className="uppercase text-muted-foreground">Standard 0{idx + 1}</span>
                    <span className="inline-flex items-center gap-1 text-green-600 font-semibold px-2 py-0.5 border border-green-600/30 bg-green-500/5">
                      <ShieldCheck className="h-3 w-3" />
                      {s.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-foreground mb-3">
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
    </div>
  );
}
