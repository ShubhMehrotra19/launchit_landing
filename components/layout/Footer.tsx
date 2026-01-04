"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="lg:px-12 flex flex-col z-10 overflow-hidden bg-[#030303] w-full border-white/5 border-t pt-12 pr-6 pb-12 pl-6 relative items-center">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_200px] [mask-image:linear-gradient(to_bottom,transparent,black_20%)] pointer-events-none" />

            <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 relative z-10">
                <div className="lg:col-span-3 flex flex-col gap-8">
                    <div className="flex items-center gap-3">
                        <div className="relative flex items-center justify-center w-10 h-10 bg-white/5 rounded-xl border border-white/10 shadow-[0_0_15px_rgba(56,189,248,0.15)]">
                            <Image
                                src="/logo.svg"
                                alt="Obsidria"
                                width={40}
                                height={40}
                            />
                        </div>
                        <span className="font-serif font-medium text-2xl tracking-tight text-white">
                            Obsidria Studio
                        </span>
                    </div>
                    <p className="text-white/40 text-sm leading-relaxed max-w-[280px] font-light">
                        Crafting immersive digital experiences that blend aesthetics with performance.
                        Defining the future of interaction.
                    </p>
                    <div className="flex gap-5 mt-4">
                        <Link
                            href="#"
                            className="text-white/30 hover:text-white transition-colors"
                        >
                            <Icon icon="ri:twitter-x-fill" />
                        </Link>
                        <Link
                            href="#"
                            className="text-white/30 hover:text-white transition-colors"
                        >
                            <Icon icon="ri:instagram-fill" />
                        </Link>
                        <Link
                            href="#"
                            className="text-white/30 hover:text-white transition-colors"
                        >
                            <Icon icon="ri:linkedin-fill" />
                        </Link>
                        <Link
                            href="#"
                            className="text-white/30 hover:text-white transition-colors"
                        >
                            <Icon icon="ri:dribbble-fill" />
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-2 flex flex-col gap-6 pt-2">
                    <h4 className="text-white font-medium text-sm tracking-wide">
                        Services
                    </h4>
                    <ul className="flex flex-col gap-3.5">
                        {[
                            "Web Design",
                            "Development",
                            "Brand Strategy",
                            "SEO Optimization",
                        ].map((item) => (
                            <li key={item}>
                                <Link
                                    href="#"
                                    className={cn(
                                        "text-white/40 hover:text-obsidria-primary text-sm transition-colors font-light flex items-center gap-2"
                                    )}
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="lg:col-span-2 flex flex-col gap-6 pt-2">
                    <h4 className="text-white font-medium text-sm tracking-wide">
                        Agency
                    </h4>
                    <ul className="flex flex-col gap-3.5">
                        {["Our Work", "About Us", "Contact", "Careers"].map((item) => (
                            <li key={item}>
                                <Link
                                    href="#"
                                    className="text-white/40 hover:text-obsidria-primary text-sm transition-colors font-light"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-row gap-4 lg:gap-4 mt-8 lg:mt-0">
                    <ActionCard
                        title="Start a Project"
                        icon="solar:rocket-bold-duotone"
                    />
                    <ActionCard
                        title="View Portfolio"
                        icon="solar:gallery-wide-bold-duotone"
                    />
                </div>
            </div>

            <div className="w-full max-w-7xl mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
                <span className="text-white/20 text-xs font-mono tracking-wide">
                    © {new Date().getFullYear()} Obsidria Studio. All rights reserved.
                </span>

                <div className="flex items-center gap-8">
                    <span className="text-white/20 text-xs font-mono">Designed in 2026</span>
                </div>
            </div>
        </footer>
    );
}

function ActionCard({ title, icon }: { title: string; icon: string }) {
    return (
        <Link
            href="#"
            className="flex-1 group relative p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 flex flex-col justify-between h-36 lg:h-40 overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex justify-between items-start relative z-10">
                <span className="text-white font-medium text-sm tracking-wide">
                    {title}
                </span>
                <Icon
                    icon="solar:arrow-right-up-bold-duotone"
                    className="text-white/20 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                />
            </div>
            <div className="relative z-10 flex items-end justify-between">
                <Icon
                    icon={icon}
                    className="text-obsidria-primary/60 w-8 h-8 group-hover:scale-110 transition-transform duration-300"
                />
            </div>
        </Link>
    );
}
