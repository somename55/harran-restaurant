'use client';

import { MapPin, Phone, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Over Ons', href: '#over-ons' },
  { label: 'Menu', href: '#menu' },
  { label: 'Specialiteiten', href: '#specialiteiten' },
  { label: 'Contact', href: '#contact' },
  { label: 'Bestellen', href: '#bestellen' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-koyu text-white">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-kirmizi rounded-full flex items-center justify-center">
                <span className="text-white font-display font-bold text-2xl">H</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl tracking-tight">HARRAN</h3>
                <p className="text-xs tracking-widest uppercase text-altin-light">Pizza & Grill</p>
              </div>
            </div>
            <p className="font-display italic text-white/60 mb-6">
              Authentieke Turkse smaken in Rotterdam
            </p>
            <p className="font-body text-sm text-white/50 leading-relaxed">
              De lekkerste kebab, shoarma en pizza&apos;s van Rotterdam.
              Vers bereid met passie en de beste ingrediënten.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Snelle Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}
                    className="font-body text-sm text-white/60 hover:text-kirmizi transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-altin rounded-full group-hover:w-2 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-kirmizi flex-shrink-0 mt-0.5" />
                <div className="font-body text-sm text-white/60">
                  <p>Benthuizerstraat 38B</p>
                  <p>3036 CH Rotterdam</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-kirmizi flex-shrink-0" />
                <a href="tel:+31107370808" className="font-body text-sm text-white/60 hover:text-kirmizi transition-colors">
                  010 - 737 0808
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-kirmizi flex-shrink-0" />
                <a href="https://lomyu.com" target="_blank" rel="noopener noreferrer"
                  className="font-body text-sm text-white/60 hover:text-kirmizi transition-colors">
                  Online bestellen via lomyu.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Openingstijden</h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex justify-between text-white/60">
                <span>Maandag - Donderdag</span>
                <span>11:00 - 22:00</span>
              </li>
              <li className="flex justify-between text-white/60">
                <span>Vrijdag - Zaterdag</span>
                <span>11:00 - 23:00</span>
              </li>
              <li className="flex justify-between text-white/60">
                <span>Zondag</span>
                <span>12:00 - 22:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-white/40">
              © {currentYear} Harran Pizza & Grill Rotterdam. Alle rechten voorbehouden.
            </p>
            <p className="font-body text-sm text-white/30">
              Website door <a href="https://automatevia.com" target="_blank" rel="noopener noreferrer" className="hover:text-altin transition-colors">Automatevia</a>
            </p>
          </div>
        </div>
      </div>

      <div className="h-1 bg-gradient-to-r from-kirmizi via-altin to-kirmizi" />
    </footer>
  );
}
