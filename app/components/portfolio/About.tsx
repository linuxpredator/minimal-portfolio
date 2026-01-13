'use client';

import { motion } from 'framer-motion';

export function About() {
    return (
        <section className="py-32 px-6">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 md:gap-32">
                <div className="md:w-1/3">
                    <span className="text-sm font-bold uppercase tracking-widest text-[#a8a29e] sticky top-32">About Me</span>
                </div>

                <div className="md:w-2/3 space-y-8 text-xl md:text-2xl leading-relaxed text-[#44403c] font-medium">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        I am a specialized developer with a focus on <strong>Algorithmic Trading</strong> and <strong>OSINT</strong> (Open Source Intelligence). I build tools that gather data, analyze patterns, and execute decisions with speed and precision.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Previously focused on systems architecture, I now help clients turn complex data requirements into elegant, high-performance software solutions.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Currently available for selected freelance projects and consulting.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
