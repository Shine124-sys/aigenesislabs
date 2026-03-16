import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import React from "react";

export const metadata = {
  title: "Datasets | AI Genesis Labs",
  description: "Access our curated datasets for AI, Robotics, and Bio-Engineering research.",
};

const datasets = [
  { name: "Global Swarm Telemetry DB", size: "12TB", type: "Sensor Data", format: "Parquet", open: true },
  { name: "Synthetic Protein Folding Multi-ome", size: "850GB", type: "Genomics", format: "FASTA/CSV", open: false },
  { name: "Edge Vision Nav-Logs v5", size: "4TB", type: "Computer Vision", format: "TFRecord", open: true },
  { name: "Nanotube Tensile Stress Corpus", size: "45GB", type: "Materials Science", format: "HDF5", open: true },
];

export default function DatasetsPage() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      
      <section className="relative pt-32 pb-16 overflow-hidden">
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--color-primary)] opacity-10 blur-[100px] pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Research Datasets
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            High-fidelity, curated data pools driving the next generation of artificial intelligence models.
          </p>
        </div>
      </section>

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[50vh]">
        <div className="glass-panel rounded-xl overflow-hidden border border-[var(--color-surface-border)]">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-[#001020] text-xs uppercase text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-4 border-b border-[var(--color-surface-border)]">Dataset Name</th>
                <th scope="col" className="px-6 py-4 border-b border-[var(--color-surface-border)]">Domain</th>
                <th scope="col" className="px-6 py-4 border-b border-[var(--color-surface-border)]">Size</th>
                <th scope="col" className="px-6 py-4 border-b border-[var(--color-surface-border)]">Format</th>
                <th scope="col" className="px-6 py-4 border-b border-[var(--color-surface-border)] text-right">Access</th>
              </tr>
            </thead>
            <tbody>
              {datasets.map((ds, index) => (
                <tr key={index} className="hover:bg-[rgba(0,229,255,0.05)] transition-colors border-b border-gray-800 last:border-0">
                  <td className="px-6 py-4 font-medium text-white">{ds.name}</td>
                  <td className="px-6 py-4">{ds.type}</td>
                  <td className="px-6 py-4 font-mono text-[var(--color-primary)]">{ds.size}</td>
                  <td className="px-6 py-4 font-mono">{ds.format}</td>
                  <td className="px-6 py-4 text-right">
                    {ds.open ? (
                      <button className="text-[var(--color-primary)] hover:text-white transition-colors uppercase text-xs font-bold tracking-wider mr-4">Download</button>
                    ) : (
                      <span className="text-gray-500 uppercase text-xs font-bold tracking-wider mr-4 flex items-center justify-end gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                        Request
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </main>
  );
}
