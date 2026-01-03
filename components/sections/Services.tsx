"use client";

import { Beam } from "@/components/ui/Beam";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Icon } from "@iconify/react";

export function Services() {
    return (
        <section className="flex flex-col overflow-hidden lg:px-12 z-10 bg-black/50 w-full border-white/5 border-t pt-32 pr-6 pb-32 pl-6 relative backdrop-blur-3xl items-center">
            {/* Clean Background Line */}
            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            {/* Section Header */}
            <div className="flex flex-col items-center text-center max-w-3xl mb-24 relative z-10">
                {/* Hero-Inspired Vertical Beam Animation */}
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-48 w-6 overflow-hidden flex justify-center">
                    <Beam />
                </div>

                <div className="flex items-center gap-3 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-sky opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-sky"></span>
                    </span>
                    <span className="text-xs font-mono text-brand-sky uppercase tracking-[0.2em] font-medium">
                        Our Expertise
                    </span>
                </div>

                <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-white mb-8">
                    Design that drives
                    <span className="text-white/60"> real impact.</span>
                </h2>

                <p className="text-xl text-white/60 leading-relaxed max-w-2xl font-light tracking-tight">
                    We offer a comprehensive suite of digital services designed to elevate your brand
                    and engage your audience at every touchpoint.
                </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 z-10 w-full max-w-7xl relative gap-x-6 gap-y-6">

                {/* Card 1: UI/UX Design */}
                <SpotlightCard>
                    <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
                        UI/UX Design
                    </h3>
                    <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
                        We craft intuitive, user-centric interfaces that are visually stunning and scientifically
                        formulated to convert visitors into loyal customers.
                    </p>

                    <div className="relative z-10 mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col shadow-2xl items-center justify-center p-8">
                        {/* Abstract UI Composition */}
                        <div className="w-full max-w-[200px] aspect-[3/4] bg-white/5 rounded-xl border border-white/10 relative overflow-hidden transform rotate-[-5deg] hover:rotate-0 transition-all duration-500">
                            <div className="h-32 bg-gradient-to-b from-brand-sky/20 to-transparent"></div>
                            <div className="absolute bottom-4 left-4 right-4 h-2 bg-white/10 rounded-full"></div>
                            <div className="absolute bottom-8 left-4 w-12 h-12 rounded-full bg-brand-sky/20 border border-brand-sky/50 flex items-center justify-center">
                                <Icon icon="lucide:mouse-pointer-2" className="text-brand-sky w-5 h-5" />
                            </div>
                        </div>
                    </div>
                </SpotlightCard>

                {/* Card 2: Development */}
                <SpotlightCard className="lg:-mt-8 lg:mb-8 z-20">
                    <div className="absolute inset-0 bg-[#050505] rounded-[31px] m-[1px] overflow-hidden -z-10" />
                    <div className="flex items-center gap-3 mb-4">
                        <div className="relative">
                            <div className="absolute inset-0 bg-brand-sky/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <Icon icon="lucide:code-2" className="text-brand-sky relative z-10" width={24} height={24} />
                        </div>
                        <h3 className="text-2xl font-semibold tracking-tight text-white group-hover:text-white transition-colors">
                            Web Development
                        </h3>
                    </div>
                    <p className="text-base text-white/50 leading-relaxed mb-12 font-light group-hover:text-white/70 transition-colors">
                        From blazing fast landing pages to complex web applications. We build robust,
                        scalable solutions using modern tech stacks like Next.js.
                    </p>

                    <div className="mt-auto relative w-full h-80 flex items-center justify-center perspective-1000">
                        {/* Code/Tech Visualization */}
                        <div className="w-full h-full p-6 font-mono text-xs text-brand-sky/60 bg-[#080808] rounded-xl border border-white/5 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                            </div>
                            <div className="mt-8 space-y-1">
                                <p><span className="text-purple-400">const</span> <span className="text-yellow-200">Agency</span> = () ={">"} {"{"}</p>
                                <p className="pl-4"><span className="text-purple-400">return</span> (</p>
                                <p className="pl-8 text-white">{"<Obsidria"}</p>
                                <p className="pl-12 text-brand-sky">quality={"'Premium'"}</p>
                                <p className="pl-12 text-brand-sky">performance={"'100%'"}</p>
                                <p className="pl-8 text-white">{"/>"}</p>
                                <p className="pl-4">);</p>
                                <p>{"};"}</p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none"></div>
                        </div>
                    </div>
                </SpotlightCard>

                {/* Card 3: Branding */}
                <SpotlightCard>
                    <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 relative z-10">
                        Brand Identity
                    </h3>
                    <p className="text-base text-white/50 leading-relaxed mb-12 relative z-10 font-light">
                        We define your visual language. Logos, typography, and color systems that
                        communicate your core values and differentiate you in the market.
                    </p>

                    <div className="relative mt-auto w-full h-72 rounded-2xl border border-white/10 bg-[#0A0A0A] p-7 flex flex-col justify-center items-center shadow-2xl">
                        {/* Color Palette / Branding viz */}
                        <div className="flex gap-4">
                            <div className="w-16 h-24 rounded-lg bg-brand-sky shadow-[0_0_20px_rgba(180,119,255,0.2)] transform -translate-y-4"></div>
                            <div className="w-16 h-24 rounded-lg bg-[#351662] transform translate-y-0"></div>
                            <div className="w-16 h-24 rounded-lg bg-white transform -translate-y-2"></div>
                        </div>
                        <div className="mt-6 flex flex-col items-center gap-2">
                            <div className="text-2xl font-serif italic text-white">Obsidria</div>
                            <div className="h-px w-12 bg-white/20"></div>
                        </div>
                    </div>
                </SpotlightCard>
            </div>

            {/* CTA Button */}
            <div className="mt-24 relative z-10">
                <button className="group relative px-9 py-4 rounded-full bg-white text-black font-semibold text-sm transition-all duration-300 hover:bg-[#e5e5e5] flex items-center gap-3 overflow-hidden tracking-tight">
                    <span className="relative z-10">See All Services</span>
                    <Icon icon="lucide:arrow-right" className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" width={16} height={16} />
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0"></div>
                </button>
            </div>

        </section>
    );
}
