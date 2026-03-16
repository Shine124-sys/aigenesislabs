"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-[var(--color-surface-border)] glass-panel rounded-none">
      <div className="max-w-[1600px] flex flex-wrap items-center justify-between mx-auto p-4">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
          <div className="text-[var(--color-primary)] font-bold text-xl xl:text-2xl tracking-tighter flex items-center gap-2">
            <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-transparent bg-clip-text">
              AI GENESIS
            </span>
            <span className="text-white fade-in hidden sm:inline">LABS</span>
          </div>
        </Link>
        
        {/* Mobile Hamburger & Partner Button */}
        <div className="flex xl:order-2 space-x-3 xl:space-x-0 rtl:space-x-reverse">
          <button
            type="button"
            className="text-white bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary)] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:shadow-[0_0_25px_rgba(0,229,255,0.6)] hidden sm:block"
          >
            Partner With Us
          </button>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            type="button" 
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg xl:hidden hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            <span className="sr-only">Open main menu</span>
            <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
            </svg>
          </button>
        </div>

        {/* Links Container */}
        <div className={`${isOpen ? "block" : "hidden"} items-center justify-center w-full xl:flex xl:w-auto xl:order-1 flex-1 xl:px-4 mt-4 xl:mt-0`} id="navbar-sticky">
          <ul className="flex flex-col p-4 xl:p-0 text-sm xl:text-sm 2xl:text-base font-medium xl:space-x-3 2xl:space-x-4 rtl:space-x-reverse xl:flex-row pb-0 mb-0 border border-gray-800 xl:border-0 rounded-lg bg-[#000d1a] xl:bg-transparent overflow-y-auto max-h-[70vh] xl:max-h-full xl:overflow-visible xl:flex-wrap xl:justify-center text-center">
            <li className="my-1 xl:my-0">
              <Link href="/domains" className="block py-2 px-3 text-white rounded-sm hover:text-[var(--color-primary)] transition-colors xl:p-0">
                Domains
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/programs" className="block py-2 px-3 text-white rounded-sm hover:text-[var(--color-primary)] transition-colors xl:p-0">
                Programs
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/kits" className="block py-2 px-3 text-white rounded-sm hover:text-[var(--color-primary)] transition-colors xl:p-0">
                Dev Kits
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/facilities" className="block py-2 px-3 text-white rounded-sm hover:text-[var(--color-primary)] transition-colors xl:p-0">
                Facilities
              </Link>
            </li>
            
            <li className="text-gray-600 hidden 2xl:block mx-2">|</li>
            
            <li className="my-1 xl:my-0 lg:ml-0 xl:ml-3">
              <Link href="/models" className="block py-2 px-3 text-gray-400 font-medium rounded-sm hover:text-[var(--color-accent)] transition-colors xl:p-0">
                Models
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/datasets" className="block py-2 px-3 text-gray-400 font-medium rounded-sm hover:text-[var(--color-accent)] transition-colors xl:p-0">
                Datasets
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/experiments" className="block py-2 px-3 text-gray-400 font-medium rounded-sm hover:text-[var(--color-accent)] transition-colors xl:p-0">
                Experiments
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/analysis" className="block py-2 px-3 text-gray-400 font-medium rounded-sm hover:text-[var(--color-accent)] transition-colors xl:p-0">
                Analysis
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/ideas" className="block py-2 px-3 text-gray-400 font-medium rounded-sm hover:text-[var(--color-accent)] transition-colors xl:p-0">
                Ideas Labs
              </Link>
            </li>
            <li className="my-1 xl:my-0">
              <Link href="/resources" className="block py-2 px-3 text-gray-400 font-medium rounded-sm hover:text-[var(--color-accent)] transition-colors xl:p-0">
                Resources
              </Link>
            </li>
          </ul>
        </div>
        
      </div>
    </nav>
  );
}
