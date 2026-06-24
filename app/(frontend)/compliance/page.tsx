"use client";

import { ShieldCheck, PlusCircle } from "@phosphor-icons/react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";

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
      <section className="relative w-full px-4 pb-4 pt-0 min-h-[60dvh] flex flex-col">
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

        <div className="relative w-full min-h-full rounded-4xl overflow-hidden bg-neutral-950 text-white flex flex-col justify-between p-8 sm:p-12 lg:p-16 flex-grow">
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

          {/* Dotted Grid Blueprint Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none z-0" />
          
          {/* Guidelines Plus Elements */}
          <div className="hidden md:flex justify-between items-center w-full py-4 text-white/20 font-light text-xl select-none px-2 z-20 relative">
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>

          <div className="relative z-20 w-full flex flex-col justify-center flex-grow py-8 text-left">
            <FadeIn direction="up" delay={0.1} duration={0.6}>
              <span className="font-mono text-xs uppercase tracking-widest text-brand-red block mb-6">[ Certified Compliance ]</span>
              <h1 className="text-[8vw] sm:text-[6vw] md:text-[5vw] font-black tracking-tighter uppercase mb-6 text-white leading-[0.95] max-w-4xl select-none">
                Global Standards. <br />
                <span className="text-neutral-400 font-normal">Audited</span> Operations.
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed mt-6">
                VRD Exports maintains strict adherence to global ecological, social, and quality standards, securing reliable delivery metrics for premium footwear distributors in North America, Europe, and Asia.
              </p>
            </FadeIn>
          </div>
          
          <div className="hidden md:flex justify-between items-center w-full py-4 text-white/20 font-mono text-[9px] uppercase tracking-widest select-none z-20 relative border-t border-white/5 mt-8">
            <span>ISO 9001:2015</span>
            <span>BSCI AUDITED UNIT</span>
            <span>LWG GOLD/SILVER SOURCE</span>
            <span>REACH EU COMPLIANT</span>
          </div>
        </div>
      </section>

      {/* 2. Commitments Panel (Curved Card Container) */}
      <section className="relative w-full px-4 pb-4 pt-0">
        <div className="relative w-full rounded-4xl overflow-hidden bg-white dark:bg-neutral-900 border border-border/10 py-16 md:py-20 px-6 md:px-16 shadow-sm flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Visual representation */}
            <div className="lg:col-span-5 relative w-full h-[280px] rounded-3xl overflow-hidden border border-border bg-neutral-50 dark:bg-neutral-950 flex flex-col justify-center items-center p-8 group bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:15px_15px]">
              <div className="absolute top-4 right-4 text-neutral-400 dark:text-neutral-600 font-light select-none text-lg">
                +
              </div>
              <ShieldCheck className="h-20 w-20 text-brand-red mb-4 group-hover:scale-105 transition-transform duration-500" />
              <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest text-center select-none">
                VRD SECURITY BLUEPRINT v1.0
              </span>
            </div>

            {/* Right Column: Commitments details */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block select-none">
                [ Quality Commitments ]
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-foreground">
                Eco-sustainable materials and audited social environments.
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Global footwear buyers require absolute transparency. At VRD Exports, we verify chemical compositions and check manufacturing safety standards. Our factory undergoes independent third-party audits to document wage compliance, working environment safety, and chemical safety checks.
              </p>
              
              {/* Feature pills */}
              <div className="flex flex-wrap gap-2 mt-2 font-mono text-[10px] uppercase tracking-wider select-none">
                <span className="border border-border/60 bg-neutral-50 dark:bg-neutral-800 text-muted-foreground px-3 py-1.5 rounded-full">
                  Zero hazardous discharge
                </span>
                <span className="border border-border/60 bg-neutral-50 dark:bg-neutral-800 text-muted-foreground px-3 py-1.5 rounded-full">
                  Verified working hours
                </span>
                <span className="border border-border/60 bg-neutral-50 dark:bg-neutral-800 text-muted-foreground px-3 py-1.5 rounded-full">
                  No restricted chemicals
                </span>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC METRICS SECTION (Stats Bar) */}
      <section className="border-b border-border bg-card/10 py-20 mb-16">
        <div className="w-full px-4 md:px-10">
          <StaggerContainer className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <StaggerItem className="flex flex-col gap-4 text-left">
              <span className="text-5xl md:text-[5rem] font-extrabold tracking-tighter text-foreground leading-none">
                <AnimatedNumber value={100} suffix="%" />
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                LWG Gold/Silver
                <br />
                sourced leather hides
              </p>
            </StaggerItem>
            
            <StaggerItem className="flex flex-col gap-4 text-left">
              <span className="text-5xl md:text-[5rem] font-extrabold tracking-tighter text-foreground leading-none flex items-baseline">
                <span className="text-3xl md:text-5xl font-mono uppercase mr-1">Grade</span>
                <span className="font-extrabold">A</span>
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                BSCI independent
                <br />
                social audit rating
              </p>
            </StaggerItem>
            
            <StaggerItem className="flex flex-col gap-4 text-left">
              <span className="text-5xl md:text-[5rem] font-extrabold tracking-tighter text-foreground leading-none">
                <AnimatedNumber value={0} suffix="" />
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                Restricted hazardous
                <br />
                chemicals (REACH)
              </p>
            </StaggerItem>
            
            <StaggerItem className="flex flex-col gap-4 text-left">
              <span className="text-5xl md:text-[5rem] font-extrabold tracking-tighter text-foreground leading-none">
                <AnimatedNumber value={24} suffix="h" />
              </span>
              <p className="text-xs sm:text-sm text-muted-foreground leading-snug font-sans max-w-[180px]">
                Continuous quality
                <br />
                assurance monitoring
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Standards Grid (Cards List) */}
      <section className="w-full px-4 md:px-10 py-24 border-t border-border bg-background">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-20 items-start">
          <div className="lg:col-span-3 flex items-center gap-2 select-none">
            <PlusCircle weight="fill" className="h-4.5 w-4.5 text-foreground" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              Benchmarks
            </span>
          </div>
          <div className="lg:col-span-9 flex flex-col gap-6 text-left">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block select-none">
              VRD EXPORTS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter leading-[1.05] text-foreground uppercase max-w-4xl select-none">
              Active Certifications & <span className="text-muted-foreground">Verified Standards</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mt-2 font-sans">
              Our factory units and raw materials supply chain are audited periodically by accredited third-party organizations to guarantee social and environmental compliance.
            </p>
          </div>
        </div>
        
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {standards.map((s, idx) => (
            <StaggerItem 
              key={idx} 
              className="bg-white dark:bg-card border border-border/10 p-6 flex flex-col justify-between min-h-[240px] rounded-[28px] hover:scale-[1.02] hover:shadow-sm transition-all duration-300 group text-left"
            >
              <div>
                {/* Dots + Status Badge Row */}
                <div className="flex justify-between items-center w-full mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(4)].map((_, dotIdx) => (
                      <span 
                        key={dotIdx} 
                        className={`w-1.5 h-1.5 rounded-full ${
                          dotIdx <= idx ? "bg-foreground" : "bg-neutral-200 dark:bg-neutral-800"
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-green-600 dark:text-green-400 px-2.5 py-1 border border-green-600/20 dark:border-green-400/20 bg-green-500/5 rounded-full select-none">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {s.status}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest">[ Standard 0{idx + 1} ]</span>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-foreground group-hover:text-brand-red transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2 font-sans">
                    {s.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

    </div>
  );
}
