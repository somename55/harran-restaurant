'use client';

import { Truck, Clock, Users, Phone, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Bezorging',
    description: 'Wij bezorgen in heel Rotterdam-West. Snel, warm en vers bij u thuis.',
  },
  {
    icon: Clock,
    title: 'Afhalen',
    description: 'Bestel vooruit en haal uw bestelling op — klaar wanneer u er bent.',
  },
  {
    icon: Users,
    title: 'Groepsbestelling',
    description: 'Feestje of vergadering? Wij verzorgen grote bestellingen met korting.',
  },
];

const packages = [
  {
    name: 'Kebab Pakket',
    description: 'Perfect voor een gezellig avondje met vrienden',
    includes: ['4x Döner Kebab', '2x Lahmacun', 'Grote salade', 'Sauzen & brood'],
  },
  {
    name: 'Grill Pakket',
    description: 'Het ultieme grillfeest voor het hele gezin',
    includes: ['Mix Grill voor 4', 'Hummus & brood', 'Gegrilde groenten', 'Ayran & fris'],
  },
  {
    name: 'Op Maat',
    description: 'Stel zelf uw bestelling samen',
    includes: ['Persoonlijk advies', 'Menu op maat', 'Dieetwensen mogelijk', 'Flexibele opties'],
  },
];

export default function Specialties() {
  return (
    <section id="specialiteiten" className="section-padding bg-bej relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23B91C1C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="container-custom relative">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-kirmizi mb-4">Service</p>
          <h2 className="font-display text-display-lg md:text-display-xl text-koyu mb-6">Bestellen & Bezorgen</h2>
          <div className="accent-line mx-auto mb-6" />
          <p className="font-body text-gri-sicak max-w-2xl mx-auto text-lg">
            Geniet van Harran thuis of bij ons in de zaak.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-kirmizi/10 rounded-full mb-6 group-hover:bg-kirmizi group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-10 h-10 text-kirmizi group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-display-sm text-koyu mb-3">{feature.title}</h3>
              <p className="font-body text-gri-sicak">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <div key={index} className={`card p-8 relative ${index === 1 ? 'md:-mt-4 md:mb-4 border-2 border-kirmizi overflow-visible' : ''}`}>
              {index === 1 && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-kirmizi text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                  Populair
                </span>
              )}
              <h3 className="font-display text-display-sm text-koyu mb-2">{pkg.name}</h3>
              <p className="font-body text-gri-sicak mb-6">{pkg.description}</p>
              <ul className="space-y-3">
                {pkg.includes.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-body text-sm text-koyu">
                    <CheckCircle className="w-5 h-5 text-zeytin flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div id="bestellen" className="bg-gradient-to-r from-kirmizi to-kirmizi-dark rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="font-display text-display-md mb-4">Direct Bestellen?</h3>
          <p className="font-body text-white/80 mb-8 max-w-xl mx-auto">
            Bel ons op of bestel online. Wij zorgen ervoor dat uw bestelling snel en vers bij u is.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+31107370808" className="btn-gold inline-flex items-center gap-2">
              <Phone className="w-5 h-5" />
              010 - 737 0808
            </a>
            <a href="https://lomyu.com" target="_blank" rel="noopener noreferrer"
              className="btn-secondary border-white text-white hover:bg-white hover:text-kirmizi inline-flex items-center gap-2">
              Online Bestellen
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
