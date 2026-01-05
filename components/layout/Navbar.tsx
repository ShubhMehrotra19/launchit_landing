"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useTheme } from "@/components/providers/ThemeProvider";

interface NavbarProps {
    className?: string;
}

export function Navbar({ className }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav
            className={cn(
                "fixed -translate-x-1/2 hidden md:flex transition-all duration-300 hover:border-white/20 hover:shadow-obsidria-primary/5 bg-gradient-to-br from-white/10 to-white/0 w-fit max-w-[100vw] z-50 rounded-full ring-white/10 ring-1 pt-1.5 pr-1.5 pb-1.5 pl-4 top-6 left-1/2 shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] backdrop-blur-xl items-center justify-between",
                className,
                scrolled ? "bg-white/10" : "bg-transparent"
            )}
        >
            <div onClick={() => window.location.reload()} className="flex gap-2.5 items-center mr-8 cursor-pointer">
                <div className="relative flex items-center justify-center">
                    <Image src="/logo.svg" alt="Logo" width={32} height={32} />
                </div>
                <span className="font-sans font-medium text-base tracking-tight text-foreground">
                    Obsidria
                </span>
            </div>

            <div className="hidden md:flex items-center gap-6 mr-8">
                <button
                    onClick={() => scrollToSection("services")}
                    className="text-xs font-medium text-foreground/50 hover:text-foreground cursor-pointer transition-colors"
                >
                    Services
                </button>
                <button
                    onClick={() => scrollToSection("work")}
                    className="text-xs font-medium text-foreground/50 hover:text-foreground cursor-pointer transition-colors"
                >
                    Work
                </button>
                <button
                    onClick={() => scrollToSection("process")}
                    className="text-xs font-medium text-foreground/50 hover:text-foreground cursor-pointer transition-colors"
                >
                    Process
                </button>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white cursor-pointer"
                    aria-label="Toggle Theme"
                >
                    {theme === "dark" ? (
                        <Icon icon="solar:sun-bold-duotone" width={20} height={20} />
                    ) : (
                        <Icon icon="solar:moon-bold-duotone" className="text-foreground/50" width={20} height={20} />
                    )}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-obsidria-primary hover:text-white cursor-pointer transition-colors group">
                    Get in Touch
                    <Icon
                        icon="solar:arrow-right-bold-duotone"
                        className="group-hover:translate-x-0.5 transition-transform"
                    />
                </button>
            </div>
        </nav>
    );
}
