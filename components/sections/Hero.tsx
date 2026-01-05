"use client";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="container lg:px-12 lg:pt-0 min-h-[1000px] flex flex-col lg:flex-row z-10 mr-auto ml-auto pt-0 pr-6 pl-6 relative items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center pt-32 pb-20 lg:py-0 z-20">
                <motion.h4
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-xs font-mono tracking-[0.2em] text-foreground/40 uppercase mb-8 flex items-center gap-2"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-obsidria-deep opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/80"></span>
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
                    <span className="text-foreground opacity-90">experiences that matter.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="font-sans text-xl lg:text-2xl font-light text-foreground/70 leading-relaxed tracking-tight max-w-xl mb-12"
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
                    <ShinyButton>Start a Project</ShinyButton>

                    <button
                        className="hover:bg-obsidria-primary/90 dark:hover:bg-white/10 hover:text-foreground/50 transition-all flex text-sm font-medium dark:text-slate-300 text-foreground/50 bg-obsidria-primary dark:bg-white/5 rounded-full pt-3 pr-6 pb-3 pl-6 gap-x-2 gap-y-2 items-center group cursor-pointer hover:scale-[102%] duration-200 transition-all"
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
                        <span
                            className="text-sm font-medium tracking-tight text-foreground/60"
                            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            View Our Work
                        </span>
                        <Icon
                            icon="lucide:arrow-right"
                            width={16} height={16}
                            className="text-foreground/60 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                        />
                    </button>
                </motion.div>
            </div>

            <div className="lg:w-1/2 lg:h-[800px] flex w-full h-[500px] relative perspective-1000 items-center justify-center -z-0">

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: [0, -15, 0],
                    }}
                    transition={{
                        duration: 0.8,
                        delay: 0.5,
                        y: {
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    }}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    className="absolute top-[15%] right-[5%] bg-white/90 dark:bg-white/5 backdrop-blur-md border border-black/10 dark:border-white/10 p-5 rounded-2xl shadow-2xl w-52 z-20 cursor-default"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-obsidria-primary to-obsidria-accent flex items-center justify-center text-foreground/50 font-bold text-sm">JS</div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-black rounded-full flex items-center justify-center">
                                <div className="w-2.5 h-2.5 bg-obsidria-primary rounded-full animate-pulse"></div>
                            </div>
                        </div>
                        <div>
                            <div className="text-sm font-medium text-foreground dark:text-foreground/60">Project Status</div>
                            <div className="text-[10px] text-foreground/50 text-foreground/60">Just Now</div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between text-xs text-foreground/60">
                            <span>Design System</span>
                            <span className="text-green-400">Done</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-1.5 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 1.5, delay: 1 }}
                                className="bg-gradient-to-r from-obsidria-primary to-obsidria-accent h-full rounded-full"
                            ></motion.div>
                        </div>
                        <div className="flex justify-between text-xs text-foreground/50 dark:text-foreground/50/40">
                            <span>Development</span>
                            <span className="text-obsidria-primary">In Progress</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-1.5 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "75%" }}
                                transition={{ duration: 1.5, delay: 1.2 }}
                                className="bg-obsidria-primary h-full rounded-full"
                            ></motion.div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    variants={{
                        initial: { opacity: 0, scale: 0.9, y: 20 },
                        animate: {
                            opacity: 1,
                            scale: 1,
                            y: [0, -20, 0],
                            transition: {
                                duration: 0.8,
                                delay: 0.7,
                                y: {
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 0.5
                                }
                            }
                        },
                        hover: {
                            scale: 1.05,
                            rotate: -2,
                            transition: { duration: 0.3 }
                        }
                    }}
                    className="absolute bottom-[20%] left-[5%] bg-white/90 dark:bg-white/5 backdrop-blur-md border border-black/10 dark:border-white/10 p-6 rounded-2xl shadow-2xl w-64 transform -rotate-3 z-30 cursor-default group"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-2xl pointer-events-none"></div>

                    <div className="flex justify-between items-center mb-6 relative z-10">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-mono dark:text-foreground/50/40 text-foreground/50 uppercase tracking-widest mb-1">Performance</span>
                            <span className="text-xl font-medium dark:text-foreground/50 text-foreground tracking-tight flex items-center gap-2">
                                98.5%
                                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500 font-medium">+12%</span>
                            </span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/5 dark:bg-black/5 flex items-center justify-center border border-white/10">
                            <Icon icon="lucide:activity" className="text-obsidria-primary w-4 h-4" />
                        </div>
                    </div>

                    <div className="flex gap-2 items-end h-24 mb-4 relative z-10 px-1">
                        {[45, 70, 55, 90, 65, 80, 75].map((height, i) => {
                            return (
                                <motion.div
                                    key={i}
                                    variants={{
                                        initial: { height: 0 },
                                        hover: { height: `${height}%`, transition: { duration: 0.4, delay: i * 0.05 } }
                                    }}
                                    className="w-full bg-white/5 dark:bg-black/5 rounded-sm relative overflow-hidden group-hover:bg-white/10 transition-colors"
                                >
                                    <div className="absolute bottom-0 w-full bg-gradient-to-t from-obsidria-primary/80 to-obsidria-accent/20 h-full opacity-80"></div>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-white/5 relative z-10">
                        <div className="flex gap-4">
                            <div className="text-center">
                                <div className="text-[8px] dark:text-foreground/50/40 text-foreground/50 uppercase mb-0.5">Speed</div>
                                <div className="text-xs dark:text-foreground/50 text-foreground font-medium">0.8s</div>
                            </div>
                            <div className="text-center">
                                <div className="text-[8px] dark:text-foreground/50/40 text-foreground/50 uppercase mb-0.5">SEO</div>
                                <div className="text-xs dark:text-foreground/50 text-foreground font-medium">100</div>
                            </div>
                            <div className="text-center">
                                <div className="text-[8px] dark:text-foreground/50/40 text-foreground/50 uppercase mb-0.5">Uptime</div>
                                <div className="text-xs dark:text-foreground/50 text-foreground font-medium">99.9%</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
