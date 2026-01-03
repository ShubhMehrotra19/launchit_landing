"use client";

import Script from "next/script";

export function Background() {
    return (
        <>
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
        </>
    );
}
