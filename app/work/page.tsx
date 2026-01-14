import { WorkGrid } from "../components/agency/WorkGrid";

export default function WorkPage() {
    return (
        <main className="pt-32 min-h-screen bg-white">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-20">
                <h1 className="text-[clamp(3.5rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter">
                    OUR<br />WORK
                </h1>
                <p className="text-xl text-gray-500 mt-8 max-w-2xl">
                    A collection of projects that define our approach to digital product design.
                </p>
            </div>

            {/* Reusing WorkGrid for now, but in a real scenario this might be a more extensive list */}
            <WorkGrid />
        </main>
    );
}
