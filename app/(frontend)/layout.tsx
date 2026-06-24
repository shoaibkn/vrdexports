import { Header } from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { TextHoverRadius } from "@/components/motion/TextHoverRadius";
import { CustomCursor } from "@/components/motion/CustomCursor";

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <TextHoverRadius radius={130} />
      <CustomCursor />
      <div className="relative flex min-h-screen flex-col bg-background bg-grid-pattern text-foreground">
        {/* Top Grid Border Overlay */}
        <div className="pointer-events-none fixed inset-0 z-40 h-full w-full border-x border-border/40" />
        
        {/* Layout Navigation */}
        <Header />
        
        {/* Main Content Area */}
        <main className="flex-grow w-full z-10">
          {children}
        </main>
        
        {/* Layout Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
