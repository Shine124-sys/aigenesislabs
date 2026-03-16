import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Helps & Resources | AI Genesis Labs",
  description: "Documentation, academic papers, and technical guides for our tools.",
};

const resources = [
  { group: "Documentation", items: ["Genesis Core OS Guide", "Swarm Telemetry API Docs", "Bio-Strand-XL Python SDK Usage"] },
  { group: "Academic Papers", items: ["Neuro-Symbolic Reasoning in Zero-Shot Nav: A Pre-Print", "Haptic Latency Tolerances in Orbital Assembly", "Ethical Frameworks for Autonomous Triage"] },
  { group: "Video Tutorials", items: ["Getting Started with the AI Robotics Base Kit V2", "Deploying Models to the Drone Hive", "Data Cleaning for Genomic Vectors"] }
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 bg-gradient-to-b from-[var(--color-primary)] to-transparent opacity-5 blur-[100px] pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Help, Reads & <span className="text-[var(--color-primary)]">Resources</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            Open access to our internal documentation, methodologies, and published findings.
          </p>
          
          <div className="flex justify-center mb-12">
             <div className="relative w-full max-w-2xl">
               <input type="text" placeholder="Search documentation, papers, tutorials..." className="w-full bg-[#000d1a] border border-gray-700 rounded-full py-4 px-6 text-white text-lg focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all shadow-[0_0_15px_rgba(0,229,255,0.1)]"/>
               <button className="absolute right-2 top-2 bg-[var(--color-primary)] p-2 rounded-full text-black hover:bg-white transition-colors">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
               </button>
             </div>
          </div>
        </div>
      </section>

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
           {resources.map((res, idx) => (
             <div key={idx}>
                <h3 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse"></span>
                  {res.group}
                </h3>
                <ul className="space-y-4">
                  {res.items.map((item, idy) => (
                    <li key={idy}>
                      <a href="#" className="flex items-start group">
                        <svg className="w-5 h-5 text-gray-600 mr-3 group-hover:text-[var(--color-primary)] transition-colors flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        <span className="text-gray-300 group-hover:text-white transition-colors">{item}</span>
                      </a>
                    </li>
                  ))}
                </ul>
             </div>
           ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
