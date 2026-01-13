"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import Image from "next/image";

export function VideoHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    // Parallax effect for the background
    const y = useTransform(scrollY, [0, 1000], [0, 400]);
    const opacity = useTransform(scrollY, [0, 600], [1, 0.4]);

    return (
        <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-white">
            {/* Background Layer */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/hero-cinematic-dark.png"
                    alt="Cinematic Background"
                    fill
                    className="object-cover opacity-80"
                    priority
                />
                {/* Simulate Video Grain/Overlay */}
                <div className="absolute inset-0 bg-black/40" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-12 text-center md:text-left">
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="text-[clamp(3.5rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter"
                    >
                        WE CREATE<br />
                        MEMORABLE<br />
                        EXPERIENCES.
                    </motion.h1>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-8 md:mt-12 flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-8"
                >
                    <p className="text-lg md:text-xl text-gray-300 max-w-md font-medium leading-relaxed">
                        A premium creative agency engaged in designing the future of digital interactions.
                    </p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 md:left-12 transform -translate-x-1/2 md:translate-x-0 z-20"
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-white/60">Scroll</span>
                    <div className="w-[1px] h-12 bg-white/20 overflow-hidden relative">
                        <motion.div
                            animate={{ y: ["-100%", "100%"] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            className="absolute inset-0 w-full h-full bg-white"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
