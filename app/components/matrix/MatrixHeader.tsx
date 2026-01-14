"use client";

import { Wifi, Github, CheckCircle } from "lucide-react";

export const MatrixHeader = () => {
    return (
        <header className="fixed top-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference bg-black/20 backdrop-blur-sm border-b border-[#003B00]">
            <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tighter text-[#00FF41] drop-shadow-[0_0_10px_rgba(0,255,65,0.5)]">
                    &lt;HELMI_DEV /&gt;
                </h1>
                <div className="hidden sm:flex items-center gap-2 text-xs text-[#003B00] bg-[#00FF41]/10 px-2 py-1 rounded">
                    <span className="animate-pulse w-2 h-2 rounded-full bg-[#00FF41]"></span>
                    <span className="text-[#00FF41]">SYSTEM ONLINE</span>
                </div>
            </div>

            <div className="flex gap-6 text-xs font-mono">
                <div className="flex items-center gap-2 text-[#00FF41]/80 hover:text-[#00FF41] transition-colors cursor-default">
                    <Github className="w-4 h-4" />
                    <span className="hidden md:inline">Connected: Main Branch</span>
                </div>
                <div className="flex items-center gap-2 text-[#00FF41]/80 hover:text-[#00FF41] transition-colors cursor-default">
                    <Wifi className="w-4 h-4" />
                    <span className="hidden md:inline">Vercel: Deployed</span>
                </div>
            </div>
        </header>
    );
};
