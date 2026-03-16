import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Facilities from "@/components/Facilities";
import React from "react";
import Image from "next/image";

export const metadata = {
  title: "Facilities | AI Genesis Labs",
  description: "Virtual tour of our state-of-the-art innovation lab facilities.",
};

export default function FacilitiesPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 uppercase tracking-widest">
            The <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-transparent bg-clip-text">Compound</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            A 500,000 sq.ft state-of-the-art facility where theoretical research meets physical reality.
          </p>
        </div>
      </section>

      <Facilities />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="glass-panel p-6 rounded-xl relative overflow-hidden group h-[200px] flex items-end">
            <div className="absolute inset-0 bg-[#000d1a] z-0 opacity-80 group-hover:opacity-40 transition-opacity"></div>
            {/* Using synthetic grid patterns simulating blueprints */}
            <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMjBoMjBWMEgwem0xOSAxOWgtMThWMWgxOHYxOHoiIGZpbGw9IiMwMGU1ZmYiIGZpbGwtb3BhY2l0eT0iMC41Ii8+PC9zdmc+')] pointer-events-none"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-1 tracking-wide">Nanomaterial Clean Room</h3>
              <p className="text-gray-400 text-sm">ISO Class 1 environment for molecular assembly.</p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl relative overflow-hidden group h-[200px] flex items-end">
            <div className="absolute inset-0 bg-[#000d1a] z-0 opacity-80 group-hover:opacity-40 transition-opacity"></div>
            <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMjBoMjBWMEgwem0xOSAxOWgtMThWMWgxOHYxOHoiIGZpbGw9IiNiMzAwZmYiIGZpbGwtb3BhY2l0eT0iMC41Ii8+PC9zdmc+')] pointer-events-none"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-1 tracking-wide">Genesis AI Supercluster</h3>
              <p className="text-gray-400 text-sm">100 PetaFLOP computing power driving our LLMs.</p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl relative overflow-hidden group h-[200px] flex items-end">
            <div className="absolute inset-0 bg-[#000d1a] z-0 opacity-80 group-hover:opacity-40 transition-opacity"></div>
            <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMjBoMjBWMEgwem0xOSAxOWgtMThWMWgxOHYxOHoiIGZpbGw9IiMwMDhiYTMiIGZpbGwtb3BhY2l0eT0iMC41Ii8+PC9zdmc+')] pointer-events-none"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-1 tracking-wide">Drone Arena (Hive)</h3>
              <p className="text-gray-400 text-sm">30,000 cu.ft autonomous swarm testing ground.</p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
