import React from 'react';

const kits = [
  { name: "AI Robotics Kit", desc: "Learn autonomous robotics and machine vision fundamentals." },
  { name: "Smart Drone Kit", desc: "Build AI-powered drones with autonomous navigation capabilities." },
  { name: "Edge AI Kit", desc: "Deploy powerful optimized AI models heavily on embedded hardware." },
  { name: "Bio-AI Learning Kit", desc: "Analyze biological data using state-of-the-art machine learning." }
];

export default function DevKits() {
  return (
    <section id="kits" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">
              Technology Development <span className="text-[var(--color-primary)]">Kits</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Innovation labs create developer kits so others can build on their foundational technology. Get your hands on our bleeding-edge hardware and software stacks.
            </p>
            
            <div className="space-y-4">
              {kits.map((kit, index) => (
                <div key={index} className="flex items-start bg-[rgba(0,20,40,0.4)] border border-[rgba(0,229,255,0.1)] rounded-lg p-4 hover:border-[var(--color-primary)] transition-colors duration-300">
                  <div className="flex-shrink-0 mt-1">
                    <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-white">{kit.name}</h4>
                    <p className="text-gray-400 text-sm mt-1">{kit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
              <button className="px-8 py-3 bg-transparent border-2 border-[var(--color-accent)] text-white font-bold rounded hover:bg-[var(--color-accent)] transition-all duration-300 shadow-[0_0_15px_rgba(179,0,255,0.3)] hover:shadow-[0_0_25px_rgba(179,0,255,0.6)]">
                Pre-order Developer Kits
              </button>
            </div>
          </div>
          
          {/* Decorative Kit Visual */}
          <div className="w-full lg:w-1/2 relative min-h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-accent)] rounded-full blur-[100px] opacity-20 animate-pulse"></div>
            <div className="glass-panel p-2 absolute inset-0 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full border border-gray-700 rounded-xl bg-[#00050b] flex flex-col items-center justify-center relative overflow-hidden">
                {/* Simulated circuit lines */}
                <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMGwyMCAyME0yMCAwbC0yMCAyMCIgc3Ryb2tlPSIjMDBlNTVmIiBzdHJva2Utd2lkdGg9IjAuNSIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC41Ii8+PC9zdmc+')]"></div>
                
                <div className="relative z-10 w-48 h-48 rounded-full border border-[var(--color-primary)] flex items-center justify-center p-4">
                  <div className="w-full h-full rounded-full border-2 border-dashed border-[var(--color-accent)] animate-[spin_10s_linear_infinite] flex items-center justify-center">
                    <div className="w-1/2 h-1/2 bg-[var(--color-primary)] rounded-md shadow-[0_0_30px_#00e5ff] animate-pulse"></div>
                  </div>
                </div>
                
                <div className="relative z-10 mt-8 font-mono text-[var(--color-primary)] text-sm tracking-widest uppercase">
                  System Initialization...
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
