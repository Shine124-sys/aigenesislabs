import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnovationDomains from "@/components/InnovationDomains";
import React from "react";

export const metadata = {
  title: "Innovation Domains | AI Genesis Labs",
  description: "Explore our core innovation domains: Robotics, AI Systems, Bio-AI, and Nanotechnology.",
};

export default function DomainsPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[var(--color-primary)] opacity-5 blur-[120px] pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] animate-glow">
              Innovation Domains
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Deep dive into the core foundations of our research and how these interconnected fields are shaping the Genesis Era.
          </p>
        </div>
      </section>

      {/* Reusing Component Structure for detailed view */}
      <InnovationDomains />
      
      {/* Detailed Domain Expansion Sections */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-white mb-4 border-l-4 border-[var(--color-primary)] pl-4">Intelligent Robotics Ecosystem</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Our robotics division focuses on creating machines that can not just operate, but adapt. Through sophisticated swarm intelligence algorithms, our robots can coordinate across massive scale, acting as a single cohesive unit for complex tasks from interstellar construction to micro-scale medical interventions.
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Swarm coordination protocols</li>
                <li>Advanced haptic feedback for teleoperation</li>
                <li>Self-healing robotic materials</li>
              </ul>
            </div>
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              <div className="glass-panel p-2 rounded-2xl h-[300px] flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(0,229,255,0.2)] to-transparent group-hover:opacity-100 transition-opacity"></div>
                {/* Abstract visualization */}
                <div className="grid grid-cols-4 gap-4 p-8 w-full h-full opacity-50">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="bg-[var(--color-primary)] rounded-sm animate-pulse" style={{ animationDelay: `${i * 100}ms`, height: `${Math.random() * 100 + 20}%`}}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-center">
             <div className="w-full lg:w-1/2">
              <div className="glass-panel p-2 rounded-2xl h-[300px] flex items-center justify-center relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-tl from-[rgba(179,0,255,0.2)] to-transparent group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-48 h-48 rounded-full border-2 border-dashed border-[var(--color-accent)] animate-[spin_20s_linear_infinite] flex items-center justify-center">
                    <div className="w-1/2 h-1/2 bg-[var(--color-accent)] rounded-full blur-[20px] shadow-[0_0_50px_#b300ff] animate-pulse"></div>
                  </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 h-full">
              <h2 className="text-3xl font-bold text-white mb-4 border-l-4 border-[var(--color-accent)] pl-4">Next-Gen AI Architectures</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                We are pioneering neuro-symbolic AI systems that combine the learning capability of deep neural networks with the reasoning power of symbolic logic. This allows our autonomous systems to make explainable, safe, and highly efficient decisions in zero-shot environments without relying purely on massive datasets.
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Neuro-symbolic reasoning engines</li>
                <li>Ultra-low latency Edge AI processing</li>
                <li>Explainable decision trees for critical systems</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
