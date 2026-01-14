import { PhilosophySection } from "../components/agency/PhilosophySection";
import { PartnersSection } from "../components/agency/PartnersSection";
import Image from "next/image";

export default function CompanyPage() {
    return (
        <main className="pt-32 min-h-screen bg-white">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-20">
                <h1 className="text-[clamp(3.5rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter mb-12">
                    WE ARE<br />ELVA.
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <div className="text-xl md:text-2xl font-medium leading-relaxed text-[#000]">
                        <p className="mb-8">
                            Founded in 2025, we are a collective of designers, engineers, and strategists united by a single purpose: to build digital experiences that matter.
                        </p>
                        <p>
                            We don't just design websites; we craft brand ecosystems.
                        </p>
                    </div>
                    <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                        {/* Placeholder for team image */}
                        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest">
                            Team Photo
                        </div>
                    </div>
                </div>
            </div>

            <PhilosophySection />
            <PartnersSection />
        </main>
    );
}
