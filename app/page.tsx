import { Background } from "@/components/ui/Background";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services"; // Renamed from Features
import { HorizontalScroll } from "@/components/sections/HorizontalScroll";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process"; // Renamed from Exchange
import { CallToAction } from "@/components/sections/CallToAction";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      {/* Global Background */}
      <Background />

      <div className="relative flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Hero />
          <Marquee />
          <Services />
          <HorizontalScroll />
          <Process />
          <Testimonials />
          <CallToAction />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
