"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CTASection() {
    return (
        <section id="contact" className="py-40 bg-black text-white relative overflow-hidden flex items-center justify-center">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#111] to-black" />

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-[clamp(2rem,4vw,3rem)] font-bold text-gray-400 mb-8"
                >
                    We love working with passionate people and brands.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <Link
                        href="mailto:hello@elva.agency"
                        className="group inline-flex items-center gap-4 text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tighter hover:text-[#FF6B6B] transition-colors"
                    >
                        <span>Let's collaborate</span>
                        <ArrowUpRight className="w-[clamp(2rem,5vw,4rem)] h-[clamp(2rem,5vw,4rem)] transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-16"
                >
                    <a href="mailto:hello@elva.agency" className="text-xl font-bold uppercase tracking-widest border-b-2 border-white/20 pb-1 hover:border-white transition-colors">
                        hello@elva.agency
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
