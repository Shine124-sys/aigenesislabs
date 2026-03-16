import React from 'react';

const programs = [
  {
    title: "Startup Incubation",
    icon: (
      <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
    ),
    description: "Support deep-tech startups with cutting-edge research, seed funding, and world-class mentorship to bring revolutionary ideas to market."
  },
  {
    title: "Research Fellowship",
    icon: (
      <svg className="w-8 h-8 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
    ),
    description: "Inviting visionary scientists, engineers, and brightest students globally to collaborate on breakthrough, paradigm-shifting projects."
  },
  {
    title: "Industry Collaboration",
    icon: (
      <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
    ),
    description: "Partner with massive enterprises and companies to develop customized next-generation technologies to solve their most complex constraints."
  },
  {
    title: "Open Innovation Challenges",
    icon: (
      <svg className="w-8 h-8 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
    ),
    description: "Global competitions launched to solve real-world problems. Innovators worldwide compete for grants to implement their solutions."
  }
];

export default function InnovationPrograms() {
  return (
    <section id="programs" className="py-24 bg-[rgba(0,10,24,0.4)] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,229,255,0.03)] to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">Innovation Programs</h2>
        <div className="w-24 h-1 bg-[var(--color-accent)] mx-auto rounded-full shadow-[0_0_10px_rgba(179,0,255,0.7)] mb-12"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div key={index} className="glass-panel p-6 rounded-xl hover:border-[var(--color-primary)] transition-all duration-300 group flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[rgba(0,229,255,0.1)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-[rgba(0,229,255,0.2)] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)]">
                {program.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{program.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
