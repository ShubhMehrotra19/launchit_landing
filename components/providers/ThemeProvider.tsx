"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => {
        // Initial check
        const storedTheme = localStorage.getItem("theme") as Theme;
        const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

        // On mobile, force system theme logic or just default?
        // User said: "For mobile screens, there will not be any toggle, the website will have same theme as the device."
        // This implies we should listen to system preference on mobile.

        const handleResize = () => {
            if (window.innerWidth < 768) {
                setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
            } else {
                // Restore stored theme or system on desktop
                if (storedTheme) {
                    setTheme(storedTheme);
                } else {
                    setTheme(systemTheme);
                }
            }
        };

        // Run once
        handleResize();

        window.addEventListener("resize", handleResize);

        // Listen for system theme changes if on mobile
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemChange = (e: MediaQueryListEvent) => {
            if (window.innerWidth < 768) {
                setTheme(e.matches ? "dark" : "light");
            }
        };
        mediaQuery.addEventListener("change", handleSystemChange);

        return () => {
            window.removeEventListener("resize", handleResize);
            mediaQuery.removeEventListener("change", handleSystemChange);
        };
    }, []);

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove("light", "dark");
        root.classList.add(theme);

        // Save to local storage only if desktop? 
        // If we save on mobile, it might persist to desktop.
        // Let's safe it anyway, but "handleResize" logic prioritizes system on mobile.
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        // Prevent toggle on mobile (though UI should hide button)
        if (window.innerWidth < 768) return;

        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
