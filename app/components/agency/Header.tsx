"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Work", href: "#work" },
        { name: "Company", href: "#company" },
        { name: "Capabilities", href: "#capabilities" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md py-4 border-b border-black/5" : "bg-transparent py-6 md:py-8"
                }`}
        >
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="relative z-50 group">
                    <span className={`text-2xl font-black tracking-tighter transition-colors ${scrolled || mobileMenuOpen ? "text-black" : "text-white"}`}>
                        ELVA<span className="text-[#FF6B6B]">.</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-bold uppercase tracking-widest hover:opacity-50 transition-opacity ${scrolled ? "text-black" : "text-white"}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="mailto:hello@elva.agency"
                        className={`text-sm font-bold uppercase tracking-widest border-b-2 border-current pb-0.5 hover:opacity-50 transition-opacity ${scrolled ? "text-black" : "text-white"}`}
                    >
                        hello@elva.agency
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden relative z-50 p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? (
                        <X className="w-8 h-8 text-black" />
                    ) : (
                        <Menu className={`w-8 h-8 ${scrolled ? "text-black" : "text-white"}`} />
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center p-6 md:hidden"
                    >
                        <nav className="flex flex-col items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-4xl font-black text-black tracking-tight"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="mailto:hello@elva.agency"
                                className="text-xl font-bold text-[#666] mt-8 underline decoration-2 underline-offset-4"
                            >
                                hello@elva.agency
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
