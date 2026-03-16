import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Idea List Labs | AI Genesis Labs",
  description: "Explore ongoing experiments, open prompts, and future concepts at AI Genesis Labs.",
};

const ideas = [
  { 
    title: "Self-Replicating Nanobot Safety Protocols", 
    status: "Active Research",
    desc: "Developing algorithmic constraints to ensure molecular assemblers cannot exceed predefined reproduction limits.",
    tags: ["Nanotech", "Safety", "AI"]
  },
  { 
    title: "Orbital Data Centers via Asteroid Mining", 
    status: "Conceptual",
    desc: "Feasibility study on using drone swarms to construct and power server clusters in Low Earth Orbit using extraterrestrial materials.",
    tags: ["Robotics", "Infrastructure"]
  },
  { 
    title: "Direct Brain-Computer Interface (BCI) for LLM Prompting", 
    status: "Prototyping",
    desc: "Translating EEG motor imagery directly into high-fidelity prompt tokens for internal testing of Genesis-LLM-100B.",
    tags: ["Bio-AI", "HCI"]
  },
  { 
    title: "Autonomous Disaster Relief Drones capable of Triage", 
    status: "Partner Search",
    desc: "Seeking NGO partners to beta-test drones equipped with thermal imaging and medical AI to autonomously prioritize rescue operations.",
    tags: ["Drones", "Healthcare", "Computer Vision"]
  }
];

export default function IdeasPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-16 overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGgyMHYyMEgyMHoiIGZpbGw9IiNiMzAwZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-50 z-0 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 uppercase tracking-widest font-mono">
            Idea List Labs
          </h1>
          <div className="w-24 h-1 bg-[var(--color-accent)] mx-auto rounded-full shadow-[0_0_10px_rgba(179,0,255,0.7)] mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-16">
            An open ledger of our wildest concepts, ongoing rapid-prototyping, and moonshot projects. We believe radical transparency breeds innovation.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {ideas.map((idea, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-xl border-t-4 border-[var(--color-accent)] hover:-translate-y-2 transition-transform duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white max-w-[80%]">{idea.title}</h3>
                  <span className="text-[10px] font-mono text-[var(--color-accent)] border border-[var(--color-accent)] px-2 py-1 rounded bg-[rgba(179,0,255,0.1)] whitespace-nowrap">
                    {idea.status}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-6 min-h-[60px]">{idea.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {idea.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
