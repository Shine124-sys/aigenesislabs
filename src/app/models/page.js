import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import React from "react";

export const metadata = {
  title: "AI Models | AI Genesis Labs",
  description: "Explore our proprietary models and open-source world AI models for research.",
};

const internalModels = [
  { name: "Genesis-LLM-100B", desc: "Neuro-symbolic large language model optimized for logical reasoning.", params: "100 Billion", domain: "General AI" },
  { name: "Bio-Strand-XL", desc: "Transformer-based sequence generation for synthetic DNA designing.", params: "12 Billion", domain: "Bio-AI" },
  { name: "SwarmMind-Core", desc: "Multi-agent reinforcement learning matrix for robotic coordination.", params: "N/A (Dynamic)", domain: "Robotics" }
];

const externalResearchModels = [
  { name: "Llama 3 (Meta)", desc: "Open weights model for comparative reasoning tasks.",  link: "#" },
  { name: "Stable Diffusion 3", desc: "Generative image foundation model for material visualization.", link: "#" },
  { name: "AlphaFold 3 (Google)", desc: "Protein structure prediction utilized in our pipelines.", link: "#" },
  { name: "Mistral-Large", desc: "High-efficiency inference framework for edge integrations.", link: "#" },
];

export default function ModelsPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-accent)] opacity-10 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            AI <span className="text-[var(--color-accent)]">Models</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our proprietary foundation models alongside curated global open-weights models for unconstrained research.
          </p>
        </div>
      </section>

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-[var(--color-primary)] pl-4">Proprietary Models</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {internalModels.map((model, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-xl hover:shadow-[0_0_20px_rgba(0,229,255,0.2)] transition-shadow">
              <h3 className="text-xl font-bold text-white mb-2">{model.name}</h3>
              <p className="text-[var(--color-primary)] text-sm mb-4 font-mono">{model.domain} | {model.params}</p>
              <p className="text-gray-400 text-sm mb-6">{model.desc}</p>
              <button className="text-sm font-bold border border-[var(--color-primary)] text-white px-4 py-2 rounded hover:bg-[var(--color-primary)] hover:text-black transition-colors w-full">
                Request API Access
              </button>
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-[var(--color-accent)] pl-4">World's Open Models for Research</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {externalResearchModels.map((em, idx) => (
             <a key={idx} href={em.link} className="bg-[#000d1a] border border-gray-800 p-5 rounded-lg hover:border-[var(--color-accent)] transition-colors group">
                <h4 className="text-white font-semibold mb-2 group-hover:text-[var(--color-accent)] transition-colors">{em.name}</h4>
                <p className="text-gray-500 text-xs">{em.desc}</p>
             </a>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
