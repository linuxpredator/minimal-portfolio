'use client';

import { motion } from 'framer-motion';

export function Hero() {
    const names = Array(5).fill("Hello, I'm Helmi Razali");

    return (
        <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
            <div className="max-w-4xl w-full z-10">
                {/* Repeated Name Animation */}
                <div className="mb-8 space-y-[-0.2em]">
                    {names.map((name, i) => (
                        <motion.h1
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1 - i * 0.15, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                            className={`text-[clamp(3rem,8vw,6rem)] font-bold text-[#1c1917] leading-none tracking-tight ${i > 0 ? 'text-opacity-20' : ''}`}
                            style={{ opacity: 1 - i * 0.2 }}
                        >
                            {name}
                        </motion.h1>
                    ))}
                </div>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-xl md:text-2xl text-[#57534e] max-w-2xl mb-12 leading-relaxed font-medium"
                >
                    Building algorithmic trading systems and OSINT tools.
                    Obsessed with clean code and high-performance applications.
                </motion.p>

                {/* CTA */}
                <motion.a
                    href="#contact"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="inline-block bg-[#1c1917] text-[#f5f5f4] px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform active:scale-95"
                >
                    Get in touch
                </motion.a>
            </div>
        </section>
    );
}
