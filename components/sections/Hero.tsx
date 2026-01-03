"use client";

import { Beam } from "@/components/ui/Beam";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="container lg:px-12 lg:pt-0 min-h-[1000px] flex flex-col lg:flex-row z-10 mr-auto ml-auto pt-0 pr-6 pl-6 relative items-center">
            {/* Left Column: Copy */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center pt-32 pb-20 lg:py-0 z-20">
                <motion.h4
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-xs font-mono tracking-[0.2em] text-white/40 uppercase mb-8 flex items-center gap-2"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-obsidria-deep opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white/80"></span>
                    </span>
                    Creative Agency
                </motion.h4>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="lg:text-7xl leading-[1.1] text-obsidria-accent text-glow text-5xl italic tracking-tight font-serif mb-6"
                >
                    We craft digital <br />
                    <span className="text-white opacity-90">experiences that matter.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="font-sans text-xl lg:text-2xl font-light text-white/70 leading-relaxed tracking-tight max-w-xl mb-12"
                >
                    A premium web design agency defining the future of digital interaction.
                    We blend aesthetics with performance to build brands that leave a legacy.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-6 gap-x-6 gap-y-6 items-start sm:items-center"
                >
                    {/* Animated Shiny CTA Button */}
                    <ShinyButton>Start a Project</ShinyButton>

                    {/* Gradient Pill Button with Icon */}
                    <button
                        className="hover:bg-white/10 hover:text-white transition-all flex text-sm font-medium text-slate-300 bg-white/5 rounded-full pt-3 pr-6 pb-3 pl-6 gap-x-2 gap-y-2 items-center group cursor-pointer hover:scale-[102%] duration-200 transition-all"
                        style={
                            {
                                boxShadow:
                                    "0 4px 20px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
                                position: "relative",
                                "--border-gradient":
                                    "linear-gradient(180deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.15))",
                                "--border-radius-before": "9999px",
                            } as React.CSSProperties
                        }
                    >
                        <span className="text-sm font-medium tracking-tight">View Our Work</span>
                        <Icon
                            icon="lucide:arrow-right"
                            width={16} height={16}
                            className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                        />
                    </button>
                </motion.div>
            </div>

            {/* Right Column: Visuals (Abstract Design Elements) */}
            <div className="lg:w-1/2 lg:h-[800px] flex w-full h-[500px] relative perspective-1000 items-center justify-center -z-0">
                {/* Replaced financial data viz with abstract design composition */}
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
                    viewBox="0 0 600 600"
                >
                    <defs>
                        <radialGradient id="center-glow" cx="0.5" cy="0.5" r="0.5">
                            <stop offset="0" stopColor="#B477FF" stopOpacity="0.2" />
                            <stop offset="1" stopColor="#B477FF" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Aesthetic Beams */}
                    <g className="opacity-40">
                        <path
                            d="M 50 50 C 200 50, 200 550, 550 550"
                            fill="none"
                            stroke="#B477FF"
                            strokeWidth="0.5"
                            className="beam-line animate-beam opacity-30"
                        ></path>
                        <path
                            d="M 550 50 C 400 50, 400 550, 50 550"
                            fill="none"
                            stroke="#B477FF"
                            strokeWidth="0.5"
                            className="beam-line animate-beam opacity-30"
                            style={{ animationDelay: "-2s" }}
                        ></path>
                    </g>

                    <g transform="translate(300, 300)">
                        <circle r="150" fill="url(#center-glow)" className="animate-pulse"></circle>
                        {/* Design Rings */}
                        <ellipse cx="0" cy="0" rx="200" ry="100" fill="none" stroke="white" strokeOpacity="0.05" className="animate-spin-slow"></ellipse>
                        <ellipse cx="0" cy="0" rx="100" ry="200" fill="none" stroke="white" strokeOpacity="0.05" className="animate-spin-slow-reverse"></ellipse>
                    </g>
                </svg>

                {/* Floating Interface Elements */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="absolute top-[20%] right-[10%] bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl w-48"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-obsidria-deep to-purple-600"></div>
                        <div className="h-2 w-20 bg-white/20 rounded-full"></div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-1.5 w-full bg-white/10 rounded-full"></div>
                        <div className="h-1.5 w-2/3 bg-white/10 rounded-full"></div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="absolute bottom-[25%] left-[5%] bg-[#0A0A0A] border border-white/10 p-4 rounded-xl shadow-2xl w-56 transform -rotate-3"
                >
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-mono text-white/50">UI_COMPONENT</span>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
                            <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
                            <div className="w-2 h-2 rounded-full bg-green-500/20"></div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <div className="flex-1 h-20 bg-white/5 rounded-lg border border-dashed border-white/10 flex items-center justify-center">
                            <Icon icon="lucide:image" className="text-white/20" />
                        </div>
                        <div className="flex-1 flex flex-col gap-2">
                            <div className="h-8 bg-obsidria-deep/20 rounded-md border border-obsidria-deep/30"></div>
                            <div className="flex-1 bg-white/5 rounded-md"></div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
