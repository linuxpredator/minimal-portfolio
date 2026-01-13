"use client";

import { motion } from "framer-motion";

const partners = [
    { name: "Google", desc: "Digital Transformation & Strategy" },
    { name: "Spotify", desc: "Mobile App Experience Design" },
    { name: "Nike", desc: "Global E-Commerce Rebrand" },
    { name: "Tesla", desc: "In-Car UI/UX System" },
    { name: "Airbnb", desc: "Design System Architecture" }
];

export function PartnersSection() {
    return (
        <section className="py-32 bg-white text-black overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
                <h2 className="text-[clamp(3rem,6vw,5rem)] font-black leading-[0.9] tracking-tighter">
                    CLIENT<br />PARTNERS
                </h2>
                <p className="text-[#999] font-bold uppercase tracking-widest text-sm mb-2">Trusted by industry leaders</p>
            </div>

            {/* Horizontal Scroll Area */}
            <div className="w-full overflow-x-auto no-scrollbar pb-12 pl-6 md:pl-[calc((100vw-1400px)/2+3rem)] pr-6">
                <div className="flex gap-8 w-max">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={partner.name}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="w-[300px] md:w-[400px] bg-[#F8F8F8] p-10 rounded-3xl flex flex-col justify-between h-[320px] shrink-0 hover:bg-[#F0F0F0] transition-colors cursor-pointer group"
                        >
                            <h3 className="text-4xl font-black tracking-tighter group-hover:scale-105 transition-transform origin-left">{partner.name}</h3>
                            <div className="space-y-4">
                                <div className="w-12 h-1 bg-black/10 group-hover:bg-[#FF6B6B] transition-colors" />
                                <p className="text-lg font-medium text-[#666] leading-tight">{partner.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
