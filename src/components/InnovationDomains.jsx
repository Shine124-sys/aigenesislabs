import React from 'react';

const domains = [
  {
    title: "Intelligent Robotics",
    description: "Designing autonomous machines capable of learning and interacting with the physical world through sensor fusion, haptics, and swarm intelligence.",
    icon: (
      <svg className="w-10 h-10 text-[var(--color-primary)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
    ),
    areas: ["Autonomous robots", "Drone intelligence", "Human-robot interaction", "Swarm robotics"],
    apps: ["Smart factories", "Disaster response", "Agricultural drones"]
  },
  {
    title: "Artificial Intelligence Systems",
    description: "Developing advanced AI models that power next-generation machines, moving beyond predefined paths to navigate unstructured environments.",
    icon: (
      <svg className="w-10 h-10 text-[var(--color-accent)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
    ),
    areas: ["Computer vision", "Reinforcement learning", "Edge AI", "Autonomous decision systems"],
    apps: ["Robotics control", "Medical diagnostics", "Smart infrastructure"]
  },
  {
    title: "Bio-AI Engineering",
    description: "Using AI to understand and engineer biological systems, from drug discovery accelerating life-saving medicines to synthetic biology circuits.",
    icon: (
      <svg className="w-10 h-10 text-[var(--color-primary)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
    ),
    areas: ["Genomics analysis", "AI drug discovery", "Synthetic biology"],
    apps: ["Personalized medicine", "Bio-manufacturing", "Disease prediction"]
  },
  {
    title: "Advanced Materials & Nanotechnology",
    description: "Accelerating discovery of nanomaterials exhibiting unique quantum properties, predicting characteristics with ML to build intelligent materials.",
    icon: (
      <svg className="w-10 h-10 text-[var(--color-accent)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
    ),
    areas: ["AI-driven material discovery", "Nano sensors", "Energy materials"],
    apps: ["Next-gen batteries", "Smart sensors", "Lightweight aerospace"]
  }
];

export default function InnovationDomains() {
  return (
    <section id="domains" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">Core Innovation Domains</h2>
          <div className="w-24 h-1 bg-[var(--color-primary)] mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.7)]"></div>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">
            Our fields are deeply intertwined. Breakthroughs in nanomaterials lead to better sensors for drone swarms, while biological insights inspire new robotic algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {domains.map((domain, index) => (
            <div 
              key={index} 
              className="glass-panel p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,229,255,0.15)] group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)] opacity-5 rounded-bl-full transition-all duration-500 group-hover:scale-150 group-hover:opacity-10 z-0"></div>
              
              <div className="relative z-10">
                {domain.icon}
                <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">{domain.title}</h3>
                <p className="text-gray-400 mb-6 min-h-[80px] leading-relaxed">
                  {domain.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 border-t border-[var(--color-surface-border)] pt-4 mt-auto">
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--color-primary)] mb-2 uppercase tracking-wider">Research Areas</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      {domain.areas.map((area, i) => <li key={i}>• {area}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--color-accent)] mb-2 uppercase tracking-wider">Applications</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      {domain.apps.map((app, i) => <li key={i}>• {app}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
