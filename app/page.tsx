"use client"
import { useState, useEffect } from "react";
import { Background } from "@/components/ui/Background";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { HorizontalScroll } from "@/components/sections/HorizontalScroll";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { CallToAction } from "@/components/sections/CallToAction";
import { Features } from "@/components/sections/Features";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  const [showBackground, setShowBackground] = useState(false);

  useEffect(() => {
    setShowBackground(true);
  }, []);

  return (
    <>
      {showBackground && <Background />}

      <div className="relative flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Services />
          <HorizontalScroll />
          <Process />
          <Features />
          <Testimonials />
          <CallToAction />
        </main>

        <Footer />
      </div>
    </>
  );
}
