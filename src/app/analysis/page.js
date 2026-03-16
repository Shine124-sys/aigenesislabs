import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Analysis | AI Genesis Labs",
  description: "Proprietary research analysis, market predictions, and technical insights.",
};

export default function AnalysisPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Lab Analysis & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] animate-glow">Insights</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mb-12">
            AI-driven market predictions, technical trend reports, and deep dives published by our lead researchers.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Featured Analysis */}
            <div className="lg:col-span-2 glass-panel p-8 rounded-xl relative overflow-hidden group hover:border-[var(--color-primary)] transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)] opacity-5 rounded-bl-full transition-all group-hover:scale-[3] duration-700 z-0"></div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[rgba(0,229,255,0.1)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded uppercase tracking-wider border border-[var(--color-primary)]">Robotics</span>
                    <span className="text-gray-500 text-sm">March 2026</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4">The Convergence of Swarm Logic and Edge Processing in Manufacturing</h2>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    Our latest analysis reveals a 400% efficiency increase in automated assembly lines when delegating decision-making from centralized servers directly to edge-processed swarm nodes.
                  </p>
                </div>
                <button className="flex items-center text-white font-bold group-hover:text-[var(--color-primary)] transition-colors">
                  Read Full Report <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </button>
              </div>
            </div>

            {/* Sidebar List */}
            <div className="space-y-4">
              <div className="bg-[#00050b] border border-gray-800 p-5 rounded-lg hover:border-[var(--color-accent)] transition-colors group cursor-pointer">
                 <div className="text-[var(--color-accent)] text-xs font-mono mb-2">Genomics • Trending</div>
                 <h4 className="text-white font-bold text-sm mb-2 group-hover:text-[var(--color-accent)] transition-colors">CRISPR Error Rates using Bio-Strand-XL Preds</h4>
                 <p className="text-gray-500 text-xs">A validation study on predictive genetic engineering.</p>
              </div>
              <div className="bg-[#00050b] border border-gray-800 p-5 rounded-lg hover:border-gray-500 transition-colors group cursor-pointer">
                 <div className="text-gray-400 text-xs font-mono mb-2">Materials • Archival</div>
                 <h4 className="text-white font-bold text-sm mb-2 group-hover:text-gray-300 transition-colors">Graphene vs Carbon Nanotubes in Battery Tech</h4>
                 <p className="text-gray-500 text-xs">Historical lab analysis from Q4 2025.</p>
              </div>
              <div className="bg-[#00050b] border border-gray-800 p-5 rounded-lg hover:border-[var(--color-primary)] transition-colors group cursor-pointer">
                 <div className="text-[var(--color-primary)] text-xs font-mono mb-2">AI Systems • New</div>
                 <h4 className="text-white font-bold text-sm mb-2 group-hover:text-[var(--color-primary)] transition-colors">LLM Hallucination Mitigation via Symbolic Logic</h4>
                 <p className="text-gray-500 text-xs">Techniques for combining neural nets with hard constraints.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
