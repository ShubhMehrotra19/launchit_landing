"use client";

import { useEffect, useState } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Navbar } from "./Navbar";

export function NavbarController() {
    gsap.registerPlugin(useGSAP);
    const [handle, setHandle] = useState(-1);

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;
        const handleWheel = (e: WheelEvent) => {
            const deltaY = Math.sign(e.deltaY);
            setHandle(deltaY);

            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                setHandle(0);
            }, 350);
        };

        document.addEventListener("wheel", handleWheel, { passive: true });
        return () => {
            document.removeEventListener("wheel", handleWheel);
            clearTimeout(timeoutId);
        };
    }, []);

    useGSAP(() => {
        gsap.to("#upscroll-nav", {
            y: (handle === -1 || handle === 0) ? 0 : -200,
            duration: 0.5,
            overwrite: true,
            opacity: (handle === -1 || handle === 0) ? 1 : 0,
            ease: "power1.out"
        });
    }, { dependencies: [handle] });

    return (
        <div id="upscroll-nav" className="fixed top-0 left-0 w-full z-50">
            <Navbar />
        </div>
    );
}
