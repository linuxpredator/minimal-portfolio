"use client";

import { motion } from "framer-motion";
import { Smile } from "lucide-react";

export function PhilosophySection() {
    return (
        <section id="company" className="py-32 bg-[#F8F8F8] text-black overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 lg:gap-32">

                {/* Left Column - Heading */}
                <div className="flex-1 relative">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.8 }}
                        className="text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.05] tracking-tight uppercase"
                    >
                        We specialize in turning <span className="text-[#FF6B6B]">complexity</span> into <span className="underline decoration-4 underline-offset-8">commerce.</span>
                    </motion.h2>

                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                        className="absolute -top-12 -left-12 opacity-10 pointer-events-none"
                    >
                        <Smile className="w-64 h-64" />
                    </motion.div>
                </div>

                {/* Right Column - Body */}
                <div className="lg:w-[40%] flex flex-col justify-center space-y-8">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl font-medium leading-relaxed text-[#666]"
                    >
                        Elva is a digital product studio that builds brands, websites, and applications for the world’s most ambitious companies. Use us to design your next product, build your next website, or launch your next venture.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-lg md:text-xl font-medium leading-relaxed text-[#666]"
                    >
                        We believe in the power of simplicity. We strip away the non-essential to reveal the core of your brand, creating experiences that are not just beautiful, but meaningful.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <button className="px-8 py-4 bg-black text-white rounded-full font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform">
                            Our Philosophy
                        </button>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
