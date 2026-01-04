"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

/* eslint-disable @next/next/no-img-element */
export function Process() {
    return (
        <section id="process" className="lg:px-12 flex flex-col overflow-hidden z-10 bg-[#030303]/50 w-full border-white/5 border-t px-6 py-32 relative backdrop-blur-xl items-center">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_200px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] opacity-70 pointer-events-none"></div>

            <div className="max-w-7xl w-full relative z-10">
                <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-12 mb-20">
                    <div className="flex flex-col gap-6 max-w-3xl">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-white/50">
                                04
                            </span>
                            <span className="text-xs font-mono text-stone-50/90 uppercase tracking-[0.2em]">
                                Workflow
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-white leading-[1.1]">
                            From Concept to
                            <span className="text-white/40 italic">
                                {" "}
                                Digital Reality.
                            </span>
                        </h2>
                    </div>

                    <div className="max-w-sm pb-2">
                        <p className="text-white/50 text-sm leading-relaxed font-light">
                            We follow a rigorous, data-driven process to ensure every pixel serves a purpose
                            and every line of code contributes to performance.
                        </p>
                    </div>
                </div>

                <div className="w-full rounded-[24px] border border-white/10 bg-[#080808] overflow-hidden flex flex-col lg:flex-row relative group">
                    <div className="lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center items-start z-10 relative bg-[#080808]">
                        <h3 className="text-3xl md:text-4xl font-serif font-medium text-white mb-6 tracking-tight">
                            A Strategic Approach.
                        </h3>

                        <div className="space-y-8 mb-10 w-full">
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono text-white/70 shrink-0">01</div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Discovery & Strategy</h4>
                                    <p className="text-white/50 text-sm font-light">Analyzing your brand, audience, and market position.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono text-white/70 shrink-0">02</div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Design & UX</h4>
                                    <p className="text-white/50 text-sm font-light">Crafting high-fidelity visuals and interactive prototypes.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono text-white/70 shrink-0">03</div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">Development & Launch</h4>
                                    <p className="text-white/50 text-sm font-light">Pixel-perfect implementation and rigourous testing.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 w-full sm:w-auto">
                            <button className="px-8 py-3.5 hover:bg-obsidria-primary bg-white/80 text-[#030303] font-semibold text-sm rounded-full hover:text-white/80 transition-colors flex items-center justify-center gap-2 min-w-[140px] cursor-pointer">
                                Start Your Project
                            </button>
                        </div>
                    </div>

                    <div className="lg:w-1/2 bg-[#050505] relative min-h-[400px] border-t lg:border-t-0 lg:border-l border-white/5 overflow-hidden flex items-center justify-center">
                        <div className="relative w-full h-full flex items-center justify-center perspective-1000">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ staggerChildren: 0.2 }}
                                className="relative flex flex-col gap-6 transform lg:rotate-y-[-12deg] lg:rotate-x-12 rotate-0"
                            >

                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, x: -50, y: 20 },
                                        visible: { opacity: 1, x: 0, y: 0 }
                                    }}
                                    whileHover={{ scale: 1.05, x: 10, transition: { duration: 0.2 } }}
                                    className="w-full max-w-xs lg:w-64 h-24 bg-[#0A0A0A] border border-white/10 rounded-xl p-4 shadow-xl flex items-center gap-4 cursor-pointer"
                                >
                                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                                        <Icon icon="lucide:search" className="text-stone-50" />
                                    </div>
                                    <div className="h-2 w-24 bg-white/10 rounded-full"></div>
                                </motion.div>

                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, x: -50, y: 20 },
                                        visible: { opacity: 1, x: 0, y: 0 }
                                    }}
                                    whileHover={{ scale: 1.05, x: 42, transition: { duration: 0.2 } }}
                                    className="w-full max-w-xs lg:w-64 h-24 bg-[#0A0A0A] border border-white/10 rounded-xl p-4 shadow-xl flex items-center gap-4 lg:ml-8 cursor-pointer"
                                >
                                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                                        <Icon icon="lucide:pen-tool" className="text-stone-50" />
                                    </div>
                                    <div className="h-2 w-24 bg-white/10 rounded-full"></div>
                                </motion.div>

                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, x: -50, y: 20 },
                                        visible: { opacity: 1, x: 0, y: 0 }
                                    }}
                                    whileHover={{ scale: 1.05, x: 74, transition: { duration: 0.2 } }}
                                    className="w-full max-w-xs lg:w-64 h-24 bg-[#0A0A0A] border border-white/10 rounded-xl p-4 shadow-xl flex items-center gap-4 lg:ml-16 cursor-pointer"
                                >
                                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                                        <Icon icon="lucide:terminal" className="text-stone-50" />
                                    </div>
                                    <div className="h-2 w-24 bg-white/10 rounded-full"></div>
                                </motion.div>

                            </motion.div>

                            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
