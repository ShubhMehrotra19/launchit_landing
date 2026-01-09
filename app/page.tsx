"use client";
import { Background } from "@/components/ui/Background";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { HorizontalScroll } from "@/components/sections/HorizontalScroll";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { CallToAction } from "@/components/sections/CallToAction";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Features } from "@/components/sections/Features";
import { Pricing } from "@/components/sections/Pricing";

export default function Home() {
  gsap.registerPlugin(useGSAP);

  const [handle, setHandle] = useState(-1);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const handleWheel = (e: WheelEvent) => {
      const deltaY = Math.sign(e.deltaY);
      setHandle(deltaY);

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setHandle(0);
      }, 350);
    };

    document.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      document.removeEventListener("wheel", handleWheel);
      clearTimeout(timeoutId);
    };
  }, []);

  useGSAP(
    () => {
      gsap.to("#upscroll", {
        y: handle === -1 || handle === 0 ? 0 : -200,
        duration: 0.5,
        overwrite: true,
        opacity: handle === -1 || handle === 0 ? 1 : 0,
        ease: "power1.out",
      });
    },
    { dependencies: [handle] },
  );

  return (
    <>
      <Background />

      <div className="relative flex flex-col min-h-screen">
        <div id="upscroll" className="fixed top-0 left-0 w-full z-50">
          <Navbar />
        </div>

        <main className="flex-grow">
          <Hero />
          <Services />
          <HorizontalScroll />
          <Process />
          <Features />
          <Pricing />
          <Testimonials />
          <CallToAction />
        </main>

        <Footer />
      </div>
    </>
  );
}
