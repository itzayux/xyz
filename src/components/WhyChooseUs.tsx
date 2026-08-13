import React from 'react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data/jewelleryData';
import { Award, ShieldCheck, Sparkles, Eye, HeartHandshake } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const icons = [ShieldCheck, Award, Sparkles, Eye, HeartHandshake];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#5D0E11] text-[#FDFCF8] relative overflow-hidden border-b border-[#C5A059]/10">
      
      {/* Ambient background gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold">
              The Standard of Perfection
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl serif text-[#FDFCF8]">
            Why Choose <span className="italic text-[#C5A059] font-normal">{BUSINESS_INFO.name}</span>
          </h2>
          <p className="sans text-xs sm:text-sm text-[#FDFCF8]/80 font-light max-w-xl mx-auto">
            Discover what sets {BUSINESS_INFO.name} apart as a preferred fine jewellery boutique.
          </p>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* 5 Key Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const IconComponent = icons[index % icons.length];
            return (
              <div
                key={index}
                className="p-8 bg-[#38080B]/90 border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 hover:shadow-[0_0_25px_rgba(197,160,89,0.2)] group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-[#5D0E11] border border-[#C5A059]/50 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <h3 className="text-xl serif font-semibold text-[#FDFCF8] mb-3 group-hover:text-[#C5A059] transition-colors">
                    {item.title}
                  </h3>
                  <p className="sans text-xs sm:text-sm text-[#FDFCF8]/80 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#C5A059]/20 flex items-center justify-between sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059]">
                  <span>{BUSINESS_INFO.name} Promise</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></span>
                </div>
              </div>
            );
          })}

          {/* Bonus CTA Box */}
          <div className="p-8 bg-[#C5A059] text-[#5D0E11] flex flex-col justify-between shadow-xl relative border border-[#C5A059]">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#5D0E11]/30 mt-3 mr-3 pointer-events-none hidden sm:block"></div>
            <div>
              <p className="sans text-[10px] uppercase tracking-[0.2em] font-bold">Personalized Experience</p>
              <h3 className="text-2xl serif font-bold mt-2 mb-3">
                Experience {BUSINESS_INFO.name} Hospitality
              </h3>
              <p className="sans text-xs font-light leading-relaxed opacity-90">
                Visit our boutique or schedule a private consultation with our jewellery specialists.
              </p>
            </div>
            <div className="pt-6">
              <a
                href="#visit-us"
                className="inline-block px-6 py-3 bg-[#5D0E11] text-[#FDFCF8] font-semibold sans text-[10px] uppercase tracking-[0.2em] hover:bg-[#38080B] transition-colors shadow-md"
              >
                Plan Your Visit &rarr;
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
