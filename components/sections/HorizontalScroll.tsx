"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Icon } from "@iconify/react";

const projects = [
    {
        title: "Apex Finance",
        category: "Fintech Platform",
        image: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        desc: "A complete overhaul of a legacy banking platform."
    },
    {
        title: "Lumina Art",
        category: "NFT Marketplace",
        image: "linear-gradient(135deg, #2e1065 0%, #4c1d95 100%)",
        desc: "Immersive gallery experience for digital collectors."
    },
    {
        title: "Vortex Auto",
        category: "EV Dashboard",
        image: "linear-gradient(135deg, #064e3b 0%, #065f46 100%)",
        desc: "In-car interface design for next-gen electric vehicles."
    },
    {
        title: "Solstice",
        category: "Luxury Travel",
        image: "linear-gradient(135deg, #7c2d12 0%, #9a3412 100%)",
        desc: "Booking engine for high-end experiential travel."
    },
];

export function HorizontalScroll() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[#050505]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                {/* Section Title Overlay */}
                <div className="absolute top-12 left-12 z-20">
                    <span className="text-xs font-mono text-brand-sky uppercase tracking-[0.2em] mb-2 block">Selected Work</span>
                    <h2 className="text-3xl font-serif text-white">Our Portfolio</h2>
                </div>

                <motion.div style={{ x }} className="flex gap-12 px-24">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative h-[60vh] w-[40vw] flex-shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] hover:border-brand-sky/50 transition-colors duration-500 cursor-pointer"
                        >
                            {/* Mock Image Placeholder */}
                            <div className="absolute inset-0 z-0" style={{ background: project.image }}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                                {/* Abstract shapes */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/10 animate-spin-slow"></div>
                            </div>

                            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 to-transparent z-10 flex flex-col justify-end h-1/2">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-xs font-mono text-brand-sky mb-2 block">{project.category}</span>
                                    <h3 className="text-3xl font-serif text-white mb-2">{project.title}</h3>
                                    <p className="text-white/60 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{project.desc}</p>
                                </div>

                                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
                                        <Icon icon="lucide:arrow-up-right" className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* End Card */}
                    <div className="relative h-[60vh] w-[20vw] flex-shrink-0 flex items-center justify-center">
                        <div className="text-center">
                            <h3 className="text-2xl font-serif text-white mb-4">View All<br />Projects</h3>
                            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors mx-auto">
                                <Icon icon="lucide:arrow-right" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
