import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnovationPrograms from "@/components/InnovationPrograms";
import React from "react";

export const metadata = {
  title: "Innovation Programs | AI Genesis Labs",
  description: "Join our programs: Incubation, Fellowships, and Industry Challenges.",
};

export default function ProgramsPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-4 overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--color-accent)] opacity-10 blur-[150px] pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Innovation Programs
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            We provide the infrastructure, funding, and mentorship to turn theoretical breakthroughs into global solutions.
          </p>
        </div>
      </section>

      <InnovationPrograms />
      
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-10 rounded-2xl text-center border-[var(--color-primary)]">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Collaborate?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether you are a researcher looking for a fellowship, a startup seeking incubation, or an enterprise looking for cutting-edge solutions, our doors are open. Applications are reviewed on a rolling basis.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="px-8 py-4 bg-[var(--color-primary)] text-[#00050b] font-bold rounded hover:bg-[#00e5ff] transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                Apply for Fellowship
             </button>
             <button className="px-8 py-4 bg-transparent border border-[var(--color-primary)] text-white font-bold rounded hover:bg-[rgba(0,229,255,0.1)] transition-all">
                Pitch Your Startup
             </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
