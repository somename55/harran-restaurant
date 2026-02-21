'use client';

import Image from 'next/image';
import { useState } from 'react';

const categories = ['Alle', 'Kebab', 'Pizza', 'Shoarma', 'Grill', 'Bijgerechten'];

const menuItems = [
  {
    name: 'Döner Kebab',
    description: 'Sappige döner van het spit, geserveerd met verse salade en knoflooksaus',
    price: '11.50',
    category: 'Kebab',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800',
    tag: 'Favoriet',
  },
  {
    name: 'İskender Kebab',
    description: 'Döner op warm pidebrood met tomatensaus, yoghurt en gesmolten boter',
    price: '15.95',
    category: 'Kebab',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=800',
    tag: 'Chef\'s Choice',
  },
  {
    name: 'Adana Kebab',
    description: 'Pittig gehakt op de spies, gegrild op houtskool met gegrilde groenten',
    price: '14.95',
    category: 'Kebab',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800',
    tag: 'Pittig',
  },
  {
    name: 'Shoarma Schotel',
    description: 'Malse shoarma met rijst, salade, hummus en warme pitabroodjes',
    price: '13.95',
    category: 'Shoarma',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800',
    tag: null,
  },
  {
    name: 'Lahmacun',
    description: 'Turkse pizza met gekruid gehakt, verse groenten en citroen',
    price: '8.50',
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800',
    tag: 'Klassiek',
  },
  {
    name: 'Pizza Harran Special',
    description: 'Huisgemaakte pizza met döner, paprika, ui, kaas en speciale saus',
    price: '14.50',
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800',
    tag: 'Special',
  },
  {
    name: 'Mix Grill',
    description: 'Combinatie van adana, kip şiş, lam en köfte met gegrilde groenten',
    price: '18.95',
    category: 'Grill',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800',
    tag: 'Voor 2',
  },
  {
    name: 'Kip Şiş Kebab',
    description: 'Gemarineerde kipspiesjes gegrild op houtskool met rijst en salade',
    price: '13.50',
    category: 'Grill',
    image: 'https://images.unsplash.com/photo-1532636875304-0c89f8a88834?q=80&w=800',
    tag: null,
  },
  {
    name: 'Hummus & Pita',
    description: 'Romige hummus met olijfolie, paprikapoeder en warm pitabrood',
    price: '6.50',
    category: 'Bijgerechten',
    image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=800',
    tag: 'Vegetarisch',
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Alle');
  const filteredItems = activeCategory === 'Alle'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding bg-bej relative">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231C1917' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="container-custom relative">
        <div className="text-center mb-12">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-kirmizi mb-4">Proef de Smaak</p>
          <h2 className="font-display text-display-lg md:text-display-xl text-koyu mb-6">Ons Menu</h2>
          <div className="accent-line mx-auto mb-6" />
          <p className="font-body text-gri-sicak max-w-2xl mx-auto">
            Van sappige kebabs tot knapperige pizza&apos;s — alles vers bereid met de beste ingrediënten.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-body text-sm transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-kirmizi text-white'
                  : 'bg-krem text-gri-sicak hover:bg-gri-acik'
              }`}>
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div key={index} className="card group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={item.image} alt={item.name} fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-koyu/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {item.tag && (
                  <span className="absolute top-4 left-4 bg-kirmizi text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                    {item.tag}
                  </span>
                )}
                <div className="absolute bottom-4 right-4 bg-bej/95 backdrop-blur-sm text-koyu font-display font-bold text-lg px-4 py-2 rounded shadow-lg">
                  €{item.price}
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-body uppercase tracking-wider text-altin">{item.category}</span>
                <h3 className="font-display text-display-sm text-koyu mt-2 mb-3 group-hover:text-kirmizi transition-colors">
                  {item.name}
                </h3>
                <p className="font-body text-sm text-gri-sicak leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
