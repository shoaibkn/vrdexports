"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Envelope, Phone, MapPin, Anchor, CheckCircle } from "@phosphor-icons/react";
import { FadeIn } from "@/components/motion/fade-in";

function ContactForm() {
  const searchParams = useSearchParams();
  const modelParam = searchParams.get("model") || "";

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    model: "",
    quantity: "500",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  useEffect(() => {
    if (modelParam) {
      setFormData((prev) => ({ ...prev, model: modelParam }));
    }
  }, [modelParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setFormData({
        name: "",
        company: "",
        email: "",
        model: "",
        quantity: "500",
        message: "",
      });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-card/10 border border-border p-6 md:p-8">
      {status === "success" ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <CheckCircle className="h-12 w-12 text-green-500 mb-6" />
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-foreground mb-2">
            Inquiry received successfully
          </h3>
          <p className="text-xs text-muted-foreground max-w-sm leading-relaxed mb-6">
            Thank you for reaching out. A representative from our Agra export division will verify your company details and respond with a spec sheet quote within 24 hours.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="font-mono text-[10px] uppercase tracking-widest text-brand-red border border-border py-2 px-4 hover:bg-card transition-colors font-bold"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-mono text-xs uppercase tracking-wider">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-muted-foreground text-[10px] tracking-widest">Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="bg-black/40 border border-border p-3 outline-none focus:border-neutral-500 text-foreground"
                placeholder="JOHN DOE"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="company" className="text-muted-foreground text-[10px] tracking-widest">Company Name *</label>
              <input
                type="text"
                id="company"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                className="bg-black/40 border border-border p-3 outline-none focus:border-neutral-500 text-foreground"
                placeholder="ACME RETAIL"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-muted-foreground text-[10px] tracking-widest">Corporate Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="bg-black/40 border border-border p-3 outline-none focus:border-neutral-500 text-foreground"
                placeholder="PURCHASING@ACME.COM"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="model" className="text-muted-foreground text-[10px] tracking-widest">Footwear Model Reference</label>
              <input
                type="text"
                id="model"
                name="model"
                value={formData.model}
                onChange={handleChange}
                className="bg-black/40 border border-border p-3 outline-none focus:border-neutral-500 text-foreground"
                placeholder="E.G. CHELSEA-BOOT-01"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quantity" className="text-muted-foreground text-[10px] tracking-widest">Est. Order Quantity (Pairs)</label>
            <select
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="bg-black/40 border border-border p-3 outline-none focus:border-neutral-500 text-foreground"
            >
              <option value="500">500 PAIRS (MOQ)</option>
              <option value="1000">1,000 PAIRS</option>
              <option value="5000">5,000 PAIRS</option>
              <option value="10000">10,000+ PAIRS</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-muted-foreground text-[10px] tracking-widest">Inquiry details *</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="bg-black/40 border border-border p-3 outline-none focus:border-neutral-500 text-foreground resize-none"
              placeholder="SPECIFY YOUR MATERIAL, SOLE, COLOR, AND TIMELINE REQUIREMENTS."
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-4 bg-brand-red text-white font-bold hover:bg-brand-red/90 active:scale-[0.99] transition-all flex items-center justify-center gap-1.5 shadow-md"
          >
            {status === "loading" ? "TRANSMITTING INQUIRY..." : "SUBMIT EXPORT INQUIRY"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="w-full min-h-screen py-16">
      <div className="w-full px-4 md:px-10">
        
        {/* Header */}
        <div className="border-b border-border pb-10 mb-16">
          <FadeIn direction="up" delay={0.1} duration={0.6}>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">[ Logistics & Desk ]</span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase mb-6 text-foreground">
              Begin production run
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Connect with our export division to request pricing, secure sample molds, or schedule a physical factory audit in Agra.
            </p>
          </FadeIn>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Info panel */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="border border-border p-6 flex flex-col gap-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground pb-4 border-b border-border">
                Agra Factory coordinates
              </h3>
              
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-brand-red flex-shrink-0 mt-0.5" />
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground leading-relaxed">
                  <p className="text-foreground font-semibold mb-1">FACTORY UNIT</p>
                  <p>Industrial Area, Sector 5</p>
                  <p>Sikandra, Agra – 282007</p>
                  <p>Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Envelope className="h-5 w-5 text-brand-red flex-shrink-0 mt-0.5" />
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground leading-relaxed">
                  <p className="text-foreground font-semibold mb-1">EMAIL INQUIRIES</p>
                  <p>sales@vrdexports.com</p>
                  <p>export@vrdexports.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-brand-red flex-shrink-0 mt-0.5" />
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground leading-relaxed">
                  <p className="text-foreground font-semibold mb-1">CALL DESK</p>
                  <p>+91 (562) 400-0982</p>
                  <p>+91 (983) 701-4456</p>
                </div>
              </div>
            </div>

            <div className="border border-border p-6 flex flex-col gap-4 bg-card/5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                <Anchor className="h-5 w-5 text-brand-red" />
                Shipping & Ports
              </h3>
              <p className="font-mono text-[10px] text-muted-foreground uppercase leading-relaxed">
                We manage full logistics chains. Our primary cargo routing coordinates:
                <br /><br />
                • <strong>Dry Port (ICD):</strong> ICD Loni / ICD Dadri, Delhi NCR (for customs clearance)
                <br />
                • <strong>Sea Port:</strong> Mundra Port (Gujarat) or Nhava Sheva (Mumbai)
                <br />
                • <strong>Air Port:</strong> Indira Gandhi International Airport (DEL), New Delhi
              </p>
            </div>
          </div>

          {/* Right: Contact Form Panel */}
          <div className="lg:col-span-7">
            <Suspense fallback={
              <div className="border border-border bg-card/10 p-8 flex items-center justify-center font-mono text-xs uppercase text-muted-foreground">
                Initializing Form Components...
              </div>
            }>
              <ContactForm />
            </Suspense>
          </div>

        </div>

      </div>
    </div>
  );
}
