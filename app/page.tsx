import { Background } from "@/components/ui/Background";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { HorizontalScroll } from "@/components/sections/HorizontalScroll";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { CallToAction } from "@/components/sections/CallToAction";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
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
