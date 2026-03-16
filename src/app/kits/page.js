import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DevKits from "@/components/DevKits";
import React from "react";

export const metadata = {
  title: "Dev Kits | AI Genesis Labs",
  description: "Explore our AI Robotics Kits, Smart Drones, and Bio-AI SDKs.",
};

export default function KitsPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-4 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-[var(--color-primary)] opacity-5 blur-[120px] pointer-events-none -z-10 animate-float" />
        <div className="absolute top-2/3 right-1/4 translate-x-1/2 w-[400px] h-[400px] bg-[var(--color-accent)] opacity-5 blur-[100px] pointer-events-none -z-10 animate-pulse" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Developer <span className="text-[var(--color-primary)] font-mono">Kits</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Hardware and software stacks designed to accelerate your R&D pipelines.
          </p>
        </div>
      </section>

      <DevKits />

      {/* Kit Specifications */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-10 text-center">Technical Specifications</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="glass-panel p-8 rounded-xl border border-[var(--color-surface-border)] hover:border-[var(--color-primary)] transition-colors">
              <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-4">AI Robotics Base Kit V2</h3>
              <ul className="text-gray-300 space-y-3 font-mono text-sm leading-relaxed">
                 <li><span className="text-white font-semibold flex w-32 inline-block">Compute:</span> 64-Core Neural Processor (NP-X)</li>
                 <li><span className="text-white font-semibold flex w-32 inline-block">Vision:</span> Stereoscopic LiDAR / 4K RGB</li>
                 <li><span className="text-white font-semibold flex w-32 inline-block">Actuation:</span> 12-DoF Micro-Servos (Haptic Feedback)</li>
                 <li><span className="text-white font-semibold flex w-32 inline-block">OS:</span> Genesis Core OS (Linux kernel based)</li>
              </ul>
              <button className="mt-8 px-6 py-2 bg-transparent border border-[var(--color-primary)] text-white font-bold rounded hover:bg-[rgba(0,229,255,0.1)] transition-all w-full tracking-wider">
                Download Datasheet
              </button>
           </div>
           
           <div className="glass-panel p-8 rounded-xl border border-[var(--color-surface-border)] hover:border-[var(--color-accent)] transition-colors">
              <h3 className="text-2xl font-bold text-[var(--color-accent)] mb-4">Bio-AI SDK & Synthesizer</h3>
              <ul className="text-gray-300 space-y-3 font-mono text-sm leading-relaxed">
                 <li><span className="text-white font-semibold flex w-32 inline-block">Software:</span> Genesis Genomics Pipeline v4</li>
                 <li><span className="text-white font-semibold flex w-32 inline-block">Models:</span> Pre-trained Protein Folding & CRISPR prediction</li>
                 <li><span className="text-white font-semibold flex w-32 inline-block">Hardware Interface:</span> Standard USB-C Synthesizer Bridge</li>
                 <li><span className="text-white font-semibold flex w-32 inline-block">Cloud:</span> 1TB Secure Genomic Data Lake Access</li>
              </ul>
              <button className="mt-8 px-6 py-2 bg-transparent border border-[var(--color-accent)] text-white font-bold rounded hover:bg-[rgba(179,0,255,0.1)] transition-all w-full tracking-wider">
                Download Documentation
              </button>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
