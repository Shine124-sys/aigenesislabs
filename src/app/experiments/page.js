import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "My Labs for Experiments | AI Genesis Labs",
  description: "Live feeds and interactive metrics from our ongoing lab experiments.",
};

const experiments = [
  {
    id: "EXP-742A",
    name: "Swarm Node Auto-Calibration V3",
    status: "Live",
    domain: "Robotics",
    liveMetrics: { uptime: "42h 12m", efficiency: "98.4%", activeNodes: 450 },
    type: "Hardware Trial"
  },
  {
    id: "EXP-899B",
    name: "Synthetic Enzyme Thermal Stress Test",
    status: "Running",
    domain: "Bio-AI",
    liveMetrics: { temp: "450K", stability: "88.2%", cycle: 14002 },
    type: "Wet Lab"
  },
  {
    id: "EXP-102C",
    name: "Zero-Shot Logic Reasoning (Genesis-100B)",
    status: "Computing",
    domain: "AI Systems",
    liveMetrics: { tokensSec: "12,040", accuracy: "94.1%", loss: "0.012" },
    type: "Software Eval"
  }
];

export default function ExperimentsPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-br from-[var(--color-primary)] to-transparent opacity-5 blur-[100px] pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-primary)] bg-[rgba(0,229,255,0.1)] mb-6">
             <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
             <span className="text-[var(--color-primary)] text-xs font-mono tracking-widest uppercase">Live Feeds Active</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            My Labs for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] animate-glow">Experiments</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real-time telemetry and overview metrics from ongoing trials across all our physical and virtual sandbox environments.
          </p>
        </div>
      </section>

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           
           {/* Detailed Experiment Card */}
           {experiments.map((exp, idx) => (
             <div key={idx} className="glass-panel rounded-xl overflow-hidden border border-[var(--color-surface-border)] flex flex-col group hover:border-[var(--color-primary)] transition-all">
               {/* Terminal Header */}
               <div className="bg-[#00050b] px-4 py-2 border-b border-gray-800 flex justify-between items-center">
                  <span className="text-gray-500 font-mono text-xs">{exp.id}</span>
                  <div className="flex items-center gap-2">
                     <span className="text-xs font-bold text-[var(--color-primary)] animate-pulse uppercase tracking-wider">{exp.status}</span>
                  </div>
               </div>
               
               <div className="p-6 flex-grow flex flex-col justify-between relative">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMjBoMjBWMEgwem0xOSAxOWgtMThWMWgxOHYxOHoiIGZpbGw9IiMwMGU1ZmYiIGZpbGwtb3BhY2l0eT0iMC4wMSIvPjwvc3ZnPg==')] z-0 pointer-events-none opacity-50"></div>
                  
                  <div className="relative z-10 mb-8">
                    <span className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">{exp.domain} • {exp.type}</span>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[var(--color-primary)] transition-colors">{exp.name}</h3>
                  </div>
                  
                  {/* Live Metrics Grid */}
                  <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-[rgba(0,229,255,0.1)] pt-4">
                     {Object.entries(exp.liveMetrics).map(([key, val], i) => (
                        <div key={i}>
                           <span className="block text-gray-500 text-[10px] uppercase font-mono tracking-wider mb-1">{key}</span>
                           <span className="block text-white font-mono text-lg">{val}</span>
                        </div>
                     ))}
                  </div>
               </div>
             </div>
           ))}

           {/* Placeholder for camera feed or graph */}
           <div className="glass-panel p-6 rounded-xl border border-[var(--color-surface-border)] h-full min-h-[300px] flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-black opacity-60 z-0"></div>
              {/* Synthetic grid representing a visual feed */}
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGgyMHYyMEgyMHoiIGZpbGw9IiM2NjY2NjYiIGZpbGwtb3BhY2l0eT0iMC41IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=')]"></div>
              
              <div className="relative z-10 w-16 h-16 rounded-full border-2 border-dashed border-gray-600 animate-[spin_10s_linear_infinite] flex items-center justify-center mb-4">
                 <div className="w-2 h-2 rounded-full bg-gray-500"></div>
              </div>
              <p className="relative z-10 text-gray-500 font-mono text-sm tracking-widest uppercase">Visual Feed Standby</p>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
