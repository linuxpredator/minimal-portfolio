"use client";

import { Search, Loader2 } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
    onSearch: (username: string) => void;
    isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
    const [username, setUsername] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim()) {
            onSearch(username.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
                </div>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter Username"
                    className={`block w-full h-[52px] rounded-2xl border-2 border-slate-200 bg-white pl-[clamp(2.5rem,10vw,3.5rem)] pr-[clamp(4rem,14vw,6rem)] placeholder-slate-400 focus:border-[#1cb0f6] focus:ring-0 transition-all outline-none font-extrabold ${username ? '!text-[#e5e5e5] !bg-slate-800 !border-slate-800 font-extrabold text-[clamp(1.125rem,4vw,1.5rem)] tracking-wide caret-yellow-400' : 'text-slate-700 text-[clamp(1rem,3vw,1.25rem)]'}`}
                    style={username ? { color: '#fcd34d' } : {}}
                />
                <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="h-[clamp(32px,8vw,36px)] px-4 rounded-xl bg-[#1cb0f6] text-white font-extrabold border-b-4 border-[#1899d6] active:border-b-0 active:translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center uppercase tracking-wider text-[clamp(0.6rem,2vw,0.75rem)]"
                    >
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <span>GO</span>
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}
