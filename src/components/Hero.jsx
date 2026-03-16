export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-primary)] opacity-10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[var(--color-accent)] opacity-10 rounded-full blur-[100px] pointer-events-none -z-10 animate-float" />
      
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl mb-6">
            Welcome to the <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] animate-glow inline-block mt-2">
              AI Genesis Era
            </span>
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg lg:text-xl text-gray-300 mb-10 leading-relaxed basis-full">
            Building breakthrough technologies that solve global challenges in automation, healthcare, materials science, and intelligent systems. The convergence of cutting-edge innovation starts here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="#domains"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-base font-bold text-black transition-all duration-200 bg-[var(--color-primary)] border border-transparent rounded-lg hover:bg-[#00e5ff] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] "
              style={{ boxShadow: '0 0 20px rgba(0, 229, 255, 0.5)' }}
            >
              Explore Innovation Domains
            </a>
            <a
              href="#programs"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-transparent border border-[var(--color-primary)] rounded-lg hover:bg-[rgba(0,229,255,0.1)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)]"
            >
              Join Our Programs
            </a>
          </div>
        </div>
      </div>
      
      {/* Grid overlay for high-tech feel */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGgyMHYyMEgyMHoiIGZpbGw9IiMwMGU1ZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-20 z-0 pointer-events-none" />
    </section>
  );
}
