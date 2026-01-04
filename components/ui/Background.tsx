"use client";

import Script from "next/script";

export function Background() {
    return (
        <div className="hidden md:block">
            <div
                className="aura-background-component top-0 w-full h-screen -z-10 fixed"
                data-alpha-mask="80"
                style={{
                    maskImage: "linear-gradient(transparent, black 0%, black 80%, transparent)",
                    WebkitMaskImage: "linear-gradient(transparent, black 0%, black 80%, transparent)",
                }}
            >
                <div className="aura-background-component top-0 w-full -z-10 absolute h-full">
                    <div
                        data-us-project="FixNvEwvWwbu3QX9qC3F"
                        className="absolute w-full h-full left-0 top-0 -z-10"
                    ></div>
                </div>
            </div>
            <Script
                src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js"
                strategy="lazyOnload"
                onLoad={() => {
                    // @ts-expect-error UnicornStudio is a global
                    if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
                        // @ts-expect-error UnicornStudio is a global
                        window.UnicornStudio.init();
                        // @ts-expect-error UnicornStudio is a global
                        window.UnicornStudio.isInitialized = true;
                    }
                }}
            />
            <div className="fixed inset-0 grid-bg pointer-events-none z-0"></div>
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[1] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        </div>
    );
}
