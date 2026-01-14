import MatrixRain from "./components/matrix/MatrixRain";
import { MatrixHeader } from "./components/matrix/MatrixHeader";
import { GravityCard } from "./components/matrix/GravityCard";
import { TerminalLog } from "./components/matrix/TerminalLog";

export default function Home() {
  return (
    <div className="relative min-h-screen text-[#00FF41] font-mono overflow-hidden">
      <MatrixRain />
      <MatrixHeader />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen pt-20 px-4">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter drop-shadow-[0_0_15px_rgba(0,255,65,0.8)]">
            DIGITAL MATRIX
          </h2>
          <p className="text-[#00FF41]/60 text-lg uppercase tracking-[0.2em]">
            System Integrity Verified
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mb-12">
          <GravityCard
            title="TikTok OSINT"
            description="Advanced profile analysis and data extraction tool."
            href="/tiktok"
            delay={100}
          />
          <GravityCard
            title="Project Archives"
            description="Encrypted repository of past systems and protocols."
            href="#"
            delay={200}
          />
          <GravityCard
            title="System Diagnostics"
            description="Real-time performance monitoring and logs."
            href="#"
            delay={300}
          />
          <GravityCard
            title="Contact Admin"
            description="Secure communication channel."
            href="#"
            delay={400}
          />
        </div>

        {/* Terminal Section */}
        <TerminalLog />
      </main>
    </div>
  );
}
