'use client';

import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adres',
    lines: ['Benthuizerstraat 38B', '3036 CH Rotterdam'],
    link: 'https://maps.google.com/?q=Benthuizerstraat+38B+3036+CH+Rotterdam',
  },
  {
    icon: Phone,
    title: 'Telefoon',
    lines: ['010 - 737 0808'],
    link: 'tel:+31107370808',
  },
  {
    icon: Clock,
    title: 'Openingstijden',
    lines: ['Ma - Do: 11:00 - 22:00', 'Vr - Za: 11:00 - 23:00', 'Zo: 12:00 - 22:00'],
    link: null,
  },
  {
    icon: Mail,
    title: 'Online Bestellen',
    lines: ['Via lomyu.com'],
    link: 'https://lomyu.com',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-krem relative overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-altin/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-kirmizi/5 rounded-full blur-3xl" />

      <div className="container-custom relative">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-kirmizi mb-4">Kom Langs</p>
          <h2 className="font-display text-display-lg md:text-display-xl text-koyu mb-6">Contact & Locatie</h2>
          <div className="accent-line mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          <div className="flex flex-col">
            <h3 className="font-display text-display-md text-koyu mb-8">
              Bezoek ons in <span className="text-kirmizi">Rotterdam</span>
            </h3>
            <p className="font-body text-gri-sicak mb-10 leading-relaxed">
              Gelegen aan de Benthuizerstraat in Rotterdam. Kom langs voor de lekkerste
              kebab, shoarma en pizza&apos;s van de buurt. Afhalen of bezorgen — u kiest!
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10 flex-grow">
              {contactInfo.map((item, index) => (
                <div key={index} className="bg-bej p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-kirmizi/10 rounded-full flex items-center justify-center group-hover:bg-kirmizi/20 transition-colors">
                      <item.icon className="w-5 h-5 text-kirmizi" />
                    </div>
                    <div>
                      <h4 className="font-display text-koyu font-semibold mb-2">{item.title}</h4>
                      {item.lines.map((line, i) => (
                        item.link ? (
                          <a key={i} href={item.link} target={item.link.startsWith('http') ? '_blank' : undefined}
                            rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="block font-body text-sm text-gri-sicak hover:text-kirmizi transition-colors">
                            {line}
                          </a>
                        ) : (
                          <p key={i} className="font-body text-sm text-gri-sicak">{line}</p>
                        )
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order CTA instead of reservation form */}
          <div className="bg-koyu text-white p-8 md:p-10 rounded-lg shadow-2xl flex flex-col h-full">
            <h3 className="font-display text-display-md mb-2">Direct Bestellen</h3>
            <p className="font-body text-white/60 mb-8">
              Bestel eenvoudig online of bel ons voor uw bestelling.
            </p>

            <div className="space-y-6 flex-grow flex flex-col justify-center">
              <a href="tel:+31107370808"
                className="flex items-center gap-4 bg-white/10 hover:bg-white/20 p-6 rounded-lg transition-colors group">
                <div className="w-14 h-14 bg-kirmizi rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-display font-semibold text-lg">Bel Ons</p>
                  <p className="font-body text-white/60">010 - 737 0808</p>
                </div>
              </a>

              <a href="https://lomyu.com" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white/10 hover:bg-white/20 p-6 rounded-lg transition-colors group">
                <div className="w-14 h-14 bg-altin rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-semibold text-lg">Online Bestellen</p>
                  <p className="font-body text-white/60">Via lomyu.com</p>
                </div>
              </a>

              <a href="https://maps.google.com/?q=Benthuizerstraat+38B+3036+CH+Rotterdam" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white/10 hover:bg-white/20 p-6 rounded-lg transition-colors group">
                <div className="w-14 h-14 bg-zeytin rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-display font-semibold text-lg">Route Plannen</p>
                  <p className="font-body text-white/60">Benthuizerstraat 38B, Rotterdam</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-16 relative rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps?q=Benthuizerstraat+38B,+3036+CH+Rotterdam,+Netherlands&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
            title="Harran Pizza & Grill locatie"
          />
        </div>
      </div>
    </section>
  );
}
