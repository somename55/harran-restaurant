'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#over-ons', label: 'Over Ons' },
    { href: '#menu', label: 'Menu' },
    { href: '#specialiteiten', label: 'Specialiteiten' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-bej/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-kirmizi rounded-full flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">H</span>
              </div>
              <div className="hidden sm:block">
                <h1 className={`font-display font-bold text-xl tracking-tight transition-colors duration-300 ${
                  isScrolled ? 'text-koyu' : 'text-white'
                }`}>
                  HARRAN
                </h1>
                <p className={`text-xs tracking-widest uppercase transition-colors ${
                  isScrolled ? 'text-kirmizi' : 'text-altin-light'
                }`}>Pizza & Grill</p>
              </div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className={`nav-link ${isScrolled ? 'text-koyu' : 'text-white hover:text-white/80'}`}>
                {link.label}
              </a>
            ))}
            <a href="#bestellen" className="btn-primary ml-4">Bestellen</a>
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors ${isScrolled ? 'text-koyu' : 'text-white'}`}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <div className={`md:hidden absolute top-full left-0 right-0 bg-bej shadow-xl transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
        }`}>
          <div className="container-custom py-6 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="nav-link text-koyu py-3 border-b border-gri-acik">
                {link.label}
              </a>
            ))}
            <a href="#bestellen" onClick={() => setIsMobileMenuOpen(false)}
              className="btn-primary text-center mt-4">Bestellen</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
