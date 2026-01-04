"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { Icon } from "@iconify/react";

export function HeroVisuals() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Mouse position values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation for mouse movement
    const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Transform values for 3D effect
    const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

    // Parallax layers
    const layer1X = useTransform(springX, [-0.5, 0.5], [-20, 20]);
    const layer1Y = useTransform(springY, [-0.5, 0.5], [-20, 20]);

    const layer2X = useTransform(springX, [-0.5, 0.5], [30, -30]);
    const layer2Y = useTransform(springY, [-0.5, 0.5], [30, -30]);

    const layer3X = useTransform(springX, [-0.5, 0.5], [-40, 40]);
    const layer3Y = useTransform(springY, [-0.5, 0.5], [-40, 40]);


    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const x = (e.clientX - rect.left) / width - 0.5;
        const y = (e.clientY - rect.top) / height - 0.5;

        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full h-[600px] flex items-center justify-center perspective-1000"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
        >
            {/* Background Glow */}
            <motion.div
                style={{
                    x: layer1X,
                    y: layer1Y,
                    rotateX,
                    rotateY,
                }}
                className="absolute inset-0 flex items-center justify-center -z-10"
            >
                <div className="w-[500px] h-[500px] bg-brand-sky/20 rounded-full blur-[100px] opacity-60 mix-blend-screen animate-pulse"></div>
            </motion.div>

            {/* Main Dashboard Card */}
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    z: 0,
                }}
                className="relative w-[380px] h-[500px] bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-2xl shadow-black/50 overflow-hidden flex flex-col"
            >
                {/* Window Controls */}
                <div className="h-12 border-b border-white/5 flex items-center px-6 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>

                {/* Dashboard Content */}
                <div className="p-6 flex-1 flex flex-col gap-6">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-white/40 text-[10px] font-mono uppercase tracking-widest mb-1">Total Balance</div>
                            <div className="text-3xl font-serif text-white">$124,592.42</div>
                        </div>
                        <div className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-1">
                            <Icon icon="lucide:trending-up" className="w-3 h-3 text-emerald-500" />
                            <span className="text-xs text-emerald-500 font-medium">+12.5%</span>
                        </div>
                    </div>

                    {/* Chart Mockup */}
                    <div className="h-32 w-full relative">
                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path d="M0,64 C20,60 40,70 60,50 C80,30 100,20 120,40 C140,60 160,50 180,30 C200,10 220,20 240,40 C260,60 280,50 300,30 C320,10 330,80 330,80 L330,128 L0,128 Z" fill="url(#chartGradient)" />
                            <path d="M0,64 C20,60 40,70 60,50 C80,30 100,20 120,40 C140,60 160,50 180,30 C200,10 220,20 240,40 C260,60 280,50 300,30 C320,10 330,80 330,80" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                        </svg>

                        {/* Interactive Point on Chart */}
                        <motion.div
                            className="absolute top-[30px] right-[50px] w-3 h-3 bg-brand-sky rounded-full shadow-[0_0_15px_rgba(56,189,248,0.8)] border border-white"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>

                    {/* List Items */}
                    <div className="flex-1 space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="group flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i === 1 ? 'bg-orange-500/20 text-orange-400' : i === 2 ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>
                                    <Icon icon={i === 1 ? "lucide:bitcoin" : i === 2 ? "lucide:gem" : "lucide:activity"} className="w-4 h-4" />
                                </div>
                                <div className="flex-1">
                                    <div className="h-2 w-16 bg-white/20 rounded-full mb-1.5"></div>
                                    <div className="h-1.5 w-10 bg-white/10 rounded-full"></div>
                                </div>
                                <div className="text-right">
                                    <div className="h-2 w-12 bg-white/20 rounded-full mb-1.5 ml-auto"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Floating Elements - Layer 2 (Closer) */}
            <motion.div
                style={{
                    x: layer2X,
                    y: layer2Y,
                    rotateX,
                    rotateY,
                    z: 50,
                }}
                className="absolute top-1/4 -left-12 bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-xl w-48"
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#0A0A0A] rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        </div>
                    </div>
                    <div>
                        <div className="text-white text-xs font-medium">Alex Morgan</div>
                        <div className="text-white/40 text-[10px]">Product Lead</div>
                    </div>
                </div>
                <div className="flex gap-1 mt-2">
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-brand-sky rounded-full"></div>
                    </div>
                </div>
            </motion.div>

            <motion.div
                style={{
                    x: layer3X,
                    y: layer3Y,
                    rotateX,
                    rotateY,
                    z: 80,
                }}
                className="absolute bottom-1/4 -right-8 bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-xl w-40 flex flex-col items-center text-center"
            >
                <div className="w-10 h-10 rounded-full bg-brand-sky/20 flex items-center justify-center mb-3">
                    <Icon icon="lucide:zap" className="w-5 h-5 text-brand-sky" />
                </div>
                <div className="text-2xl font-serif text-white mb-1">98.5%</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40">Efficiency</div>
            </motion.div>

        </motion.div>
    );
}
