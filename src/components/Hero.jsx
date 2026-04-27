import React from 'react';

const Hero = () => {
  return (
    <div className="relative bg-black min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <img 
          src="/images/watch.png" 
          alt="Premium Watch Background" 
          className="w-full h-full object-cover opacity-40 blur-[2px] scale-105"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs uppercase tracking-widest font-semibold mb-6">
            <span>New Collection 2026</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
            Elevate Your <br />
            <span className="text-amber-500 italic">Presence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-300 mb-10 leading-relaxed max-w-xl">
            Discover our curated collection of premium watch straps, leather belts, and luxury bags designed for the modern connoisseur.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#shop" 
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-md font-medium transition-colors tracking-wide uppercase text-sm"
            >
              Shop Collection
            </a>
            
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 hidden md:flex flex-col items-center animate-bounce text-zinc-500">
        <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-px h-8 bg-zinc-500" />
      </div>
    </div>
  );
};

export default Hero;
