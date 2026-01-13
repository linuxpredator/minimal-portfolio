"use client";

import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">

                {/* Logo Repeat */}
                <div className="w-full overflow-hidden mb-24 opacity-20 pointer-events-none select-none">
                    <h1 className="text-[12vw] font-black leading-none whitespace-nowrap tracking-tighter">
                        ELVA ELVA ELVA ELVA ELVA
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">

                    {/* Column 1 */}
                    <div className="space-y-6">
                        <Link href="/" className="text-3xl font-black tracking-tight block mb-8">ELVA.</Link>
                        <p className="text-gray-500 font-medium max-w-xs">
                            Designing the future of digital interactions.
                        </p>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-[#666]">Sitemap</h4>
                        <Link href="#work" className="text-lg font-bold hover:text-[#999] transition-colors">Work</Link>
                        <Link href="#company" className="text-lg font-bold hover:text-[#999] transition-colors">Company</Link>
                        <Link href="#capabilities" className="text-lg font-bold hover:text-[#999] transition-colors">Capabilities</Link>
                        <Link href="#contact" className="text-lg font-bold hover:text-[#999] transition-colors">Contact</Link>
                    </div>

                    {/* Column 3 */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-[#666]">Socials</h4>
                        <Link href="#" className="text-lg font-bold hover:text-[#999] transition-colors">Instagram</Link>
                        <Link href="#" className="text-lg font-bold hover:text-[#999] transition-colors">Twitter / X</Link>
                        <Link href="#" className="text-lg font-bold hover:text-[#999] transition-colors">LinkedIn</Link>
                        <Link href="#" className="text-lg font-bold hover:text-[#999] transition-colors">Behance</Link>
                    </div>

                    {/* Column 4 */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-[#666]">Legal</h4>
                        <Link href="#" className="text-lg font-bold hover:text-[#999] transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-lg font-bold hover:text-[#999] transition-colors">Terms of Service</Link>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm font-bold text-[#444] uppercase tracking-widest">
                    <p>&copy; {new Date().getFullYear()} Elva Agency. All rights reserved.</p>
                    <p>Designed with Passion.</p>
                </div>
            </div>
        </footer>
    );
}
