"use client"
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
import { useEffect, useState } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Home() {
  gsap.registerPlugin(useGSAP);

  const [handle, setHandle] = useState(-1);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const deltaY = Math.sign(e.deltaY);
      setHandle(deltaY);
      console.log('Scroll delta:', deltaY);
    };

    document.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      document.removeEventListener("wheel", handleWheel);
    };
  }, []);

  useGSAP(() => {
    gsap.to("#upscroll", {
      y: (handle === -1) ? 0 : -200,
      duration: 0.5,
      overwrite: true,
      opacity: (handle === -1) ? 1 : 0,
      ease: "power1.out"
    });
  }, { dependencies: [handle] });

  return (
    <SmoothScroll>
      <Background />

      <div className="relative flex flex-col min-h-screen">
        <div id="upscroll" className="fixed top-0 left-0 w-full z-50">
          <Navbar />
        </div>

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