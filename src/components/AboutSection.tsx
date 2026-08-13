import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, Gem } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export const AboutSection: React.FC = () => {
  const values = [
    {
      icon: Gem,
      title: 'Craftsmanship',
      description: 'Decades of goldsmith heritage passed down through master artisans dedicated to perfection.',
    },
    {
      icon: ShieldCheck,
      title: 'Uncompromised Quality',
      description: 'Every gold alloy, diamond clarity, and gemstone hue undergoes strict laboratory testing at XYZ.',
    },
    {
      icon: Heart,
      title: 'Sacred Trust',
      description: 'Building lifelong relationships with families across generations through absolute honesty and purity.',
    },
    {
      icon: Sparkles,
      title: 'Customer Delight',
      description: 'Personalized styling consultations and lifetime care services for every ornament acquired at XYZ.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FDFCF8] relative overflow-hidden border-b border-[#C5A059]/10">
      
      {/* Background Accent Lines */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#E5E1D8]/30 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold">
              Heritage & Distinction
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl serif text-[#5D0E11]">
            About <span className="italic text-[#C5A059] font-normal">{BUSINESS_INFO.name}</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* Story & Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Image Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden p-2 bg-[#5D0E11] shadow-2xl border border-[#C5A059]/30">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80"
                  alt={`About ${BUSINESS_INFO.name}`}
                  className="w-full h-full object-cover brightness-95 hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>
            
            {/* Overlay Badge */}
            <div className="absolute -bottom-6 -right-2 sm:bottom-6 sm:-right-6 bg-[#5D0E11] text-[#FDFCF8] p-5 border border-[#C5A059] shadow-xl max-w-xs">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-[#C5A059] shrink-0" />
                <div>
                  <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">Excellence in Gold</p>
                  <p className="sans text-xs text-[#E5E1D8] font-light mt-0.5">Hallmarked Purity Guaranteed at {BUSINESS_INFO.name}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Text Box */}
          <div className="lg:col-span-7 space-y-6 text-[#2D2D2D]">
            <h3 className="text-2xl sm:text-3xl serif text-[#5D0E11] leading-snug">
              A Legacy of Fine Gemology, Unyielding Passion, & Eternal Elegance
            </h3>

            <p className="sans text-sm sm:text-base leading-relaxed text-gray-700 font-light">
              Founded with a passion for exceptional design, <strong className="font-semibold text-[#5D0E11]">{BUSINESS_INFO.name}</strong> stands as a premier destination for fine handcrafted jewellery. We believe that every necklace, ring, bangle, and gem should hold a unique soul and tell a story of celebration.
            </p>

            <p className="sans text-sm sm:text-base leading-relaxed text-gray-700 font-light">
              From grand royal bridal trousseaus to contemporary solitaire statement pieces, our boutique bridges ancestral goldsmith artistry with modern sophistication. Every gem selected at <strong className="font-semibold text-[#5D0E11]">{BUSINESS_INFO.name}</strong> is meticulously inspected for cut, clarity, color, and provenance.
            </p>

            {/* Core Pillars */}
            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-[#C5A059]/20">
              <div className="p-4 bg-[#F5F2ED] border border-[#C5A059]/20">
                <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold">Purity Guarantee</p>
                <p className="sans text-xs text-gray-700 mt-1">100% BIS Hallmarked 22K/18K Gold & Certified Diamonds</p>
              </div>
              <div className="p-4 bg-[#F5F2ED] border border-[#C5A059]/20">
                <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold">Custom Atelier</p>
                <p className="sans text-xs text-gray-700 mt-1">Bespoke 3D render designs & tailored ornament crafting</p>
              </div>
            </div>

          </div>

        </div>

        {/* Four Core Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const IconComp = val.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-[#F5F2ED] border border-[#C5A059]/20 hover:border-[#C5A059] transition-all duration-300 hover:shadow-lg group"
              >
                <div className="w-12 h-12 rounded-full bg-[#5D0E11] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <IconComp className="w-6 h-6 text-[#C5A059]" />
                </div>
                <h4 className="text-lg serif text-[#5D0E11] font-semibold mb-2">
                  {val.title}
                </h4>
                <p className="sans text-xs text-gray-600 leading-relaxed font-light">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
