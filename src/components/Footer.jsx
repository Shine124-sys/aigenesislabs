import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#01050a] border-t border-[rgba(0,229,255,0.1)] relative z-10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
              <div className="text-[var(--color-primary)] font-bold text-2xl tracking-tighter flex items-center gap-2">
                <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-transparent bg-clip-text">
                  AI GENESIS
                </span>
                <span className="text-white">LABS</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              We build breakthrough technologies that solve global challenges in automation, healthcare, materials science, and intelligent systems.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">Core</h3>
            <ul className="space-y-3">
              <li><Link href="/domains" className="text-gray-400 hover:text-[var(--color-primary)] transition-colors text-sm">Innovation Domains</Link></li>
              <li><Link href="/programs" className="text-gray-400 hover:text-[var(--color-primary)] transition-colors text-sm">Programs</Link></li>
              <li><Link href="/kits" className="text-gray-400 hover:text-[var(--color-primary)] transition-colors text-sm">Dev Kits</Link></li>
              <li><Link href="/facilities" className="text-gray-400 hover:text-[var(--color-primary)] transition-colors text-sm">Facilities</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">Research & Data</h3>
            <ul className="space-y-3">
              <li><Link href="/models" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors text-sm">AI Models</Link></li>
              <li><Link href="/datasets" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors text-sm">Datasets</Link></li>
              <li><Link href="/experiments" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors text-sm">Live Experiments</Link></li>
              <li><Link href="/analysis" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors text-sm">Lab Analysis</Link></li>
              <li><Link href="/ideas" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors text-sm">Idea List Labs</Link></li>
            </ul>
          </div>
          
          <div>
             <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">Open Hub</h3>
             <ul className="space-y-3">
              <li><Link href="/resources" className="text-gray-400 hover:text-[var(--color-primary)] transition-colors text-sm">Resources & Helps</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-[var(--color-primary)] transition-colors text-sm">Methodology</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[var(--color-primary)] transition-colors text-sm">Papers</a></li>
             </ul>
          </div>
          
        </div>
        
        <div className="border-t border-[rgba(0,229,255,0.05)] pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} AI Genesis Labs. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
