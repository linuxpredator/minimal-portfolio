'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const projects = [
    {
        name: "TikTok OSINT",
        description: "Advanced profile analysis and data extraction tool for TikTok.",
        tags: ["Next.js", "OSINT", "Tailwind"],
        link: "/tiktok",
        color: "bg-[#000000]"
    },
    {
        name: "MQL5 Trading Bot",
        description: "High-frequency trading algorithm for MetaTrader 5.",
        tags: ["C++", "MQL5", "Math"],
        link: "#",
        color: "bg-[#2563eb]"
    },
    {
        name: "Market Data Pipeline",
        description: "Real-time websocket aggregator for crypto exchanges.",
        tags: ["Node.js", "Redis", "WebSockets"],
        link: "#",
        color: "bg-[#ea580c]"
    }
]

export function Projects() {
    return (
        <section className="py-32 px-6 bg-white">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-bold mb-20 text-[#1c1917]">Selected Work</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <Link key={i} href={project.link} className="group block">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="space-y-4"
                            >
                                {/* Card Graphic */}
                                <div className={`aspect-[4/3] rounded-2xl ${project.color} group-hover:scale-[1.02] transition-transform duration-500 ease-out flex items-center justify-center relative overflow-hidden`}>
                                    <span className="text-white font-bold text-3xl opacity-20 group-hover:opacity-40 transition-opacity">{project.name}</span>
                                </div>

                                {/* Info */}
                                <div className="flex justify-between items-start">
                                    <h3 className="text-2xl font-bold text-[#1c1917] group-hover:text-amber-600 transition-colors">{project.name}</h3>
                                    <div className="flex gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs font-bold uppercase border border-[#e5e5e5] px-2 py-1 rounded-full text-[#78716c]">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-lg text-[#78716c]">{project.description}</p>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
