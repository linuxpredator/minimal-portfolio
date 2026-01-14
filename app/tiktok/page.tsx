import { TikTokOSINT } from "../components/TikTokOSINT";
import Link from "next/link";

export default function TikTokPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans text-[#e5e5e5]">

            {/* Header */}
            <header className="w-full p-6 flex justify-between items-center bg-[#500000] border-b-2 border-[#3d0000] shadow-lg sticky top-0 z-50">
                <h1 className="text-2xl font-black italic tracking-tighter text-white">
                    OREN<span className="text-[#ff9600]">88</span>
                </h1>
                <nav className="hidden sm:flex gap-6 text-sm font-bold tracking-wide uppercase">
                    <Link href="/" className="hover:text-[#ff9600] transition-colors">Home</Link>
                    <Link href="#" className="hover:text-[#ff9600] transition-colors">Tools</Link>
                    <Link href="#" className="hover:text-[#ff9600] transition-colors">Contact</Link>
                </nav>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col items-center justify-center p-[clamp(1rem,4vw,2rem)]">

                {/* Hero Text */}
                <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h2 className="text-[clamp(2rem,5vw,3rem)] font-extrabold text-white leading-none mb-2 drop-shadow-md">
                        TikTok <span className="text-[#58cc02]">OSINT</span>
                    </h2>
                    <p className="text-[#ffcccc] font-bold uppercase tracking-widest text-xs sm:text-sm">
                        Discover Hidden Profile Details
                    </p>
                </div>

                {/* The Tool Component */}
                <TikTokOSINT />

            </main>

            {/* Footer */}
            <footer className="w-full p-6 text-center text-[#ffcccc] text-xs font-bold uppercase tracking-widest border-t-2 border-[#500000] bg-[#400000]">
                &copy; {new Date().getFullYear()} OREN88 TOOLS. ALL RIGHTS RESERVED.
            </footer>

        </div>
    );
}
