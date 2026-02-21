'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => setIsLoaded(true), []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2050"
          alt="Gegrild vlees op houtskool"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-koyu/70 via-koyu/50 to-koyu/80" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-altin/20 rounded-full animate-float opacity-50" />
      <div className="absolute bottom-40 right-20 w-20 h-20 border border-kirmizi/20 rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 container-custom text-center text-white">
        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="font-body text-sm uppercase tracking-[0.3em] text-altin-light mb-6">
            Welkom bij
          </p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight">
            HARRAN
          </h1>

          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-altin" />
            <div className="w-2 h-2 bg-kirmizi rotate-45" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-altin" />
          </div>

          <p className="font-display italic text-xl sm:text-2xl md:text-3xl text-white/90 mb-4 max-w-2xl mx-auto">
            Pizza & Grill
          </p>

          <p className="font-body text-lg text-white/70 mb-12 max-w-xl mx-auto">
            Authentieke Turkse kebab, shoarma en grillgerechten. Vers bereid met passie sinds dag één.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <a href="#menu" className="btn-primary">Bekijk Menu</a>
            <a href="#bestellen" className="btn-secondary border-white text-white hover:bg-white hover:text-koyu">
              Online Bestellen
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#over-ons" className="flex flex-col items-center text-white/60 hover:text-white transition-colors">
          <span className="text-xs uppercase tracking-widest mb-2">Ontdek</span>
          <ChevronDown size={24} />
        </a>
      </div>

      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-center">
        <span className="text-xs uppercase tracking-[0.3em] text-white/40">
          Rotterdam • Benthuizerstraat • ★ 4.4
        </span>
      </div>
    </section>
  );
}
