"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface Project {
    id: string;
    title: string;
    category: string;
    image: string;
    href: string;
}

const projects: Project[] = [
    {
        id: "tiktok-osint",
        title: "TikTok OSINT",
        category: "Data Intelligence · Tool",
        image: "/project_finance_app.png", // Reusing generated image as placeholder
        href: "/tiktok"
    },
    {
        id: "etude-fashion",
        title: "Étude Mode",
        category: "E-Commerce · Strategy",
        image: "/project_fashion_showcase.png",
        href: "#"
    },
    {
        id: "fintech-core",
        title: "Nova Bank",
        category: "Fintech · App Design",
        image: "/project_finance_app.png",
        href: "#"
    }
];

export function WorkGrid() {
    return (
        <section id="work" className="py-32 bg-white text-black">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <h2 className="text-[clamp(3rem,6vw,5rem)] font-black leading-[0.9] tracking-tighter">
                        SELECTED<br />WORK
                    </h2>
                    <p className="md:max-w-xs text-lg font-medium text-gray-500 mb-2">
                        Showcasing our finest digital craftsmanship and strategic thinking.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <Link href={project.href} className="block">
                                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-6">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-2xl font-bold tracking-tight group-hover:underline decoration-2 underline-offset-4">
                                        {project.title}
                                    </h3>
                                    <span className="text-sm font-bold uppercase tracking-widest text-[#999]">
                                        {project.category}
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
