import React from 'react';
import Image from 'next/image';

const facilitiesList = [
  "Robotics Lab",
  "AI Computing Cluster",
  "Drone Testing Arena",
  "Nanomaterials Research Lab",
  "Biotechnology Lab",
  "Prototyping Workshop"
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">World-Class Facilities</h2>
          <div className="w-24 h-1 bg-[var(--color-primary)] mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.7)]"></div>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">
            Experience an advanced innovation lab where theoretical models become tangible reality.
          </p>
        </div>

        <div className="glass-panel p-2 rounded-2xl relative z-10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[rgba(0,229,255,0.3)]">
          <div className="relative h-[60vh] min-h-[400px] w-full rounded-xl overflow-hidden group">
            <Image 
              src="/hero-lab.jpeg" 
              alt="AI Genesis Lab Core Facility" 
              fill
              className="object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-in-out"
              priority
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#00050b] via-transparent to-transparent opacity-90"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {facilitiesList.map((facility, idx) => (
                  <div key={idx} className="bg-[rgba(0,10,20,0.6)] backdrop-blur-md border border-[rgba(0,229,255,0.2)] rounded px-4 py-3 flex items-center space-x-3 hover:bg-[rgba(0,10,20,0.8)] transition-colors">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-primary)] shadow-[0_0_8px_#00e5ff]"></div>
                    <span className="text-white font-medium text-sm md:text-base">{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
