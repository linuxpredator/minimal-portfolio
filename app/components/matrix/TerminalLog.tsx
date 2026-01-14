"use client";

import { useEffect, useState } from "react";

const logs = [
    "Initializing system...",
    "Loading assets...",
    "Connecting to satellite...",
    "Decrypting files...",
    "Access granted.",
    "Welcome, User.",
];

export const TerminalLog = () => {
    const [lines, setLines] = useState<string[]>([]);

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex < logs.length) {
                setLines((prev) => [...prev, logs[currentIndex]]);
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 800);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-sm mt-8 p-4 border border-[#003B00] bg-black/80 rounded font-mono text-xs text-[#00FF41]/80">
            <div className="flex items-center gap-2 mb-2 border-b border-[#003B00] pb-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                <span className="ml-auto opacity-50">TERMINAL</span>
            </div>
            <div className="flex flex-col gap-1 h-32 overflow-y-auto no-scrollbar">
                {lines.map((line, i) => (
                    <div key={i} className="flex gap-2">
                        <span className="opacity-50">&gt;</span>
                        <span className="animate-in fade-in slide-in-from-left-2">{line}</span>
                    </div>
                ))}
                <div className="flex gap-2 animate-pulse">
                    <span className="opacity-50">&gt;</span>
                    <span className="w-2 h-4 bg-[#00FF41]"></span>
                </div>
            </div>
        </div>
    );
};
