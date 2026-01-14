export default function CapabilitiesPage() {
    const services = [
        {
            category: "Strategy",
            items: ["Brand Positioning", "Digital Transformation", "Content Strategy", "Market Analysis"]
        },
        {
            category: "Design",
            items: ["UI/UX Design", "Design Systems", "Brand Identity", "Motion Design"]
        },
        {
            category: "Technology",
            items: ["Web Development", "Mobile Applications", "E-Commerce", "Creative Coding"]
        }
    ];

    return (
        <main className="pt-32 min-h-screen bg-white">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-32">
                <h1 className="text-[clamp(3.5rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter mb-20">
                    OUR<br />CAPABILITIES
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {services.map((service) => (
                        <div key={service.category} className="space-y-8">
                            <h2 className="text-3xl font-bold border-b-2 border-black pb-4">{service.category}</h2>
                            <ul className="space-y-4">
                                {service.items.map((item) => (
                                    <li key={item} className="text-xl font-medium text-gray-600 hover:text-black transition-colors cursor-default">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
