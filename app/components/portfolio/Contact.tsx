'use client';

import { motion } from 'framer-motion';

export function Contact() {
    return (
        <section id="contact" className="py-32 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-8 text-[#1c1917]"
                >
                    Let's build something impossible.
                </motion.h2>
                <p className="text-xl text-[#78716c] mb-12 max-w-2xl mx-auto">
                    I'm currently accepting new projects. <br />
                    Tell me about your idea and I'll tell you how we can make it real.
                </p>
                <a
                    href="mailto:helmi@uthm.edu.my"
                    className="inline-block bg-[#1c1917] text-[#f5f5f4] px-10 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform shadow-2xl"
                >
                    helmi@uthm.edu.my
                </a>

                <div className="mt-24 pt-12 border-t border-[#e5e5e5] flex flex-col md:flex-row justify-between items-center text-[#a8a29e] text-sm font-bold uppercase tracking-widest gap-6">
                    <span>&copy; {new Date().getFullYear()} Helmi. All rights reserved.</span>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-[#1c1917] transition-colors">Twitter</a>
                        <a href="#" className="hover:text-[#1c1917] transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-[#1c1917] transition-colors">GitHub</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
