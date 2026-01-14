"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MouseEvent, useRef } from "react";

interface GravityCardProps {
    title: string;
    description: string;
    href: string;
    delay?: number;
}

export const GravityCard = ({ title, description, href, delay = 0 }: GravityCardProps) => {
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 10;

        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
    };

    return (
        <Link href={href}>
            <div
                className={`group relative`}
                style={{ animationDelay: `${delay}ms` }}
            >
                <div
                    ref={cardRef}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="relative w-full p-6 bg-black border border-[#003B00] hover:border-[#00FF41] transition-all duration-200 ease-out rounded-lg overflow-hidden"
                    style={{ willChange: "transform" }}
                >
                    {/* Grid Background Effect */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#003b0020_1px,transparent_1px),linear-gradient(to_bottom,#003b0020_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                    {/* Glow Effect on Hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-[radial-gradient(circle_at_center,#00FF41_0%,transparent_70%)] transition-opacity duration-300 pointer-events-none" />

                    <div className="relative z-10 flex justify-between items-start">
                        <div>
                            <h3 className="text-xl font-bold text-[#00FF41] mb-2 group-hover:text-white transition-colors">
                                {title}
                            </h3>
                            <p className="text-sm text-[#00FF41]/60 group-hover:text-[#00FF41]/80 transition-colors">
                                {description}
                            </p>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-[#003B00] group-hover:text-[#00FF41] transition-colors" />
                    </div>
                </div>
            </div>
        </Link>
    );
};
