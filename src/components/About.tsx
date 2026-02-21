'use client';

import Image from 'next/image';
import { Flame, Heart, Leaf } from 'lucide-react';

const features = [
  {
    icon: Flame,
    title: 'Op Houtskool Gegrild',
    description: 'Ons vlees wordt traditioneel op houtskool bereid voor die onmiskenbare rokerige smaak.',
  },
  {
    icon: Heart,
    title: 'Met Passie Bereid',
    description: 'Elk gerecht wordt met liefde en vakmanschap gemaakt, volgens authentieke Turkse tradities.',
  },
  {
    icon: Leaf,
    title: 'Verse Ingrediënten',
    description: 'Dagelijks verse groenten, kruiden en vlees van de beste kwaliteit.',
  },
];

export default function About() {
  return (
    <section id="over-ons" className="section-padding bg-krem relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-kirmizi/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-altin/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-kirmizi mb-4">Ons Verhaal</p>
          <h2 className="font-display text-display-lg md:text-display-xl text-koyu mb-6">Over Harran</h2>
          <div className="accent-line mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=1000"
                alt="Turkse kebab bereiding"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-bej p-6 rounded-lg shadow-xl max-w-[200px] hidden md:block">
              <p className="font-display text-4xl font-bold text-kirmizi mb-1">4.4★</p>
              <p className="font-body text-sm text-gri-sicak">199+ Google Reviews</p>
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-altin/30 rounded-lg -z-10" />
          </div>

          <div className="lg:pl-8">
            <h3 className="font-display text-display-md text-koyu mb-6">
              De smaak van <span className="text-kirmizi italic">Turkije</span> in Rotterdam
            </h3>
            <div className="space-y-4 text-gri-sicak leading-relaxed">
              <p>
                Harran brengt de rijke smaken van de Turkse keuken naar Rotterdam.
                Vernoemd naar de historische stad Harran in Zuidoost-Turkije, een plek
                waar gastvrijheid en goed eten al duizenden jaren samenkomen.
              </p>
              <p>
                Onze kebabs worden dagelijks vers bereid en op traditionele wijze gegrild.
                Van sappige döner tot perfecte lahmacun — elk gerecht is een eerbetoon
                aan de Turkse culinaire traditie.
              </p>
              <p>
                Kom langs aan de Benthuizerstraat en proef het verschil.
                Bij Harran is iedereen welkom, altijd.
              </p>
            </div>
            <a href="#menu" className="btn-primary inline-block mt-8">Bekijk Ons Menu</a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card p-8 text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-kirmizi/10 rounded-full mb-6 group-hover:bg-kirmizi/20 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-kirmizi" />
              </div>
              <h4 className="font-display text-display-sm text-koyu mb-3">{feature.title}</h4>
              <p className="font-body text-gri-sicak">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
