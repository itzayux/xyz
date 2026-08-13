import React from 'react';
import { COLLECTIONS, BUSINESS_INFO } from '../data/jewelleryData';
import { Sparkles, ArrowRight } from 'lucide-react';

interface CollectionsSectionProps {
  onOpenInquiry: (collectionName?: string) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="collections" className="py-20 lg:py-28 bg-[#FDFCF8] relative border-b border-[#C5A059]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold">
              Signature Curation
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl serif text-[#5D0E11]">
            Signature <span className="italic text-[#C5A059] font-normal">{BUSINESS_INFO.name}</span> Collections
          </h2>
          <p className="sans text-xs sm:text-sm text-gray-600 font-light max-w-xl mx-auto">
            Each collection represents a distinct theme of craftsmanship, designed to celebrate life's most precious occasions.
          </p>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="group relative bg-[#5D0E11] text-[#FDFCF8] border border-[#C5A059]/30 shadow-xl transition-all duration-500 hover:border-[#C5A059] hover:shadow-[0_20px_40px_rgba(93,14,17,0.25)] flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="aspect-[16/9] relative overflow-hidden bg-[#38080B]">
                <img
                  src={col.imageUrl}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5D0E11] via-[#5D0E11]/40 to-transparent"></div>

                {/* Top Badge */}
                <div className="absolute top-4 left-4 bg-[#38080B]/90 backdrop-blur-md px-3 py-1 border border-[#C5A059]/40 sans text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">
                  {col.itemCount}
                </div>
              </div>

              {/* Content Info */}
              <div className="p-6 sm:p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{col.subtitle}</span>
                  </p>
                  <h3 className="text-2xl serif font-semibold text-[#FDFCF8]">
                    {col.name}
                  </h3>
                  <p className="sans text-xs sm:text-sm text-[#FDFCF8]/80 font-light leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between">
                  <span className="sans text-[10px] uppercase tracking-[0.15em] text-[#E5E1D8] font-light">
                    Exclusively at {BUSINESS_INFO.name}
                  </span>
                  <button
                    onClick={() => onOpenInquiry(`Inquiry for ${col.name}`)}
                    className="sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059] hover:text-[#E7D192] flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
                  >
                    <span>Inquire Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
