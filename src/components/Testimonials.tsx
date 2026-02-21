'use client';

import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Beste kebab van Rotterdam! Het vlees is altijd vers en sappig. De knoflooksaus is verslavend. We komen hier elke week.",
    author: "Ahmed B.",
    role: "Vaste klant",
    rating: 5,
  },
  {
    quote: "De mix grill is fenomenaal. Grote porties, geweldige smaken en super vriendelijk personeel. Aanrader!",
    author: "Jessica M.",
    role: "Google Review",
    rating: 5,
  },
  {
    quote: "Eindelijk een plek waar de lahmacun net zo smaakt als in Turkije. De pizza's zijn ook top. Mijn nieuwe favoriete restaurant!",
    author: "Mehmet K.",
    role: "Google Review",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-koyu relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-60 h-60 border border-white rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/50 rounded-full" />
      </div>

      <div className="container-custom relative">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-altin-light mb-4">Wat Onze Gasten Zeggen</p>
          <h2 className="font-display text-display-lg md:text-display-xl text-white mb-6">Recensies</h2>
          <div className="h-0.5 bg-altin w-20 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm p-8 rounded-lg relative group hover:bg-white/15 transition-colors">
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 bg-kirmizi rounded-full flex items-center justify-center">
                  <Quote className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex gap-1 mb-4 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-altin" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-body text-white/90 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="border-t border-white/20 pt-4">
                <p className="font-display font-semibold text-white">{testimonial.author}</p>
                <p className="font-body text-sm text-white/60">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="font-body text-white/60 mb-4">4.4 ★ gemiddeld · 199+ reviews</p>
          <a href="https://www.google.com/maps/place/Harran/data=!4m7!3m6!1s0x47c434a1d0e2a5f7:0x3f5a0e5b8e5b5e5b!8m2!3d51.9244!4d4.4777!16s" target="_blank" rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2">
            Bekijk Alle Reviews
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
