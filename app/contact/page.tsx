import { CTASection } from "../components/agency/CTASection";

export default function ContactPage() {
    return (
        <main className="md:pt-32 min-h-screen bg-white">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                {/* Reusing CTA Section style but as main content */}
                <CTASection />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-32 border-t border-gray-100">
                    <div>
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Locations</h3>
                        <div className="space-y-8">
                            <div>
                                <h4 className="text-2xl font-bold mb-2">New York</h4>
                                <p className="text-gray-500">123 Broadway, Suite 400<br />New York, NY 10013</p>
                            </div>
                            <div>
                                <h4 className="text-2xl font-bold mb-2">London</h4>
                                <p className="text-gray-500">45 Shoreditch High St<br />London E1 6JJ</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6">New Business</h3>
                        <a href="mailto:hello@elva.agency" className="text-2xl font-bold underline decoration-2 underline-offset-4 hover:text-[#FF6B6B] transition-colors">
                            hello@elva.agency
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}
