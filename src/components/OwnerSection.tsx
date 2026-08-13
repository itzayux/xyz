import React from 'react';
import { Quote, Sparkles, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export const OwnerSection: React.FC = () => {
  return (
    <section id="owner" className="py-20 lg:py-28 bg-[#5D0E11] text-[#FDFCF8] relative overflow-hidden">
      
      {/* Background Gold Ambient Glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold">
              Leadership & Vision
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl serif text-[#FDFCF8]">
            Meet the Owner: <span className="italic text-[#C5A059] font-normal">{BUSINESS_INFO.ownerName}</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center bg-[#38080B]/90 border border-[#C5A059]/30 p-8 sm:p-12 shadow-2xl backdrop-blur-sm relative">
          <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-[#C5A059]/30 mt-4 mr-4 pointer-events-none hidden sm:block"></div>
          
          {/* Owner Photo Column */}
          <div className="lg:col-span-5 relative mx-auto lg:mx-0 w-full max-w-md">
            
            {/* Corner Gold Filigree Frames */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t border-l border-[#C5A059] z-20"></div>
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b border-r border-[#C5A059] z-20"></div>

            <div className="relative overflow-hidden border border-[#C5A059]/30 shadow-2xl group">
              <img
                src={BUSINESS_INFO.ownerImage}
                alt={`Owner of ${BUSINESS_INFO.name} - ${BUSINESS_INFO.ownerName}`}
                className="w-full h-auto aspect-[4/5] object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#38080B] via-transparent to-transparent opacity-60"></div>
              
              {/* Photo Caption Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#5D0E11]/90 backdrop-blur-md p-3 border border-[#C5A059]/30 text-center">
                <p className="serif text-base font-bold text-[#FDFCF8]">{BUSINESS_INFO.ownerName}</p>
                <p className="sans text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-medium">{BUSINESS_INFO.ownerRole}</p>
              </div>
            </div>
          </div>

          {/* Biography & Philosophy Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#5D0E11] border border-[#C5A059]/30 text-[#C5A059] sans text-[10px] uppercase tracking-[0.2em] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#E7D192]" />
              <span>Master Goldsmith & Visionary</span>
            </div>

            <h3 className="text-2xl sm:text-3xl serif text-[#FDFCF8] leading-tight">
              A Personal Note From <span className="text-[#C5A059]">{BUSINESS_INFO.ownerName}</span>
            </h3>

            <p className="sans text-sm sm:text-base text-[#FDFCF8]/85 font-light leading-relaxed">
              {BUSINESS_INFO.ownerBio}
            </p>

            <p className="sans text-sm sm:text-base text-[#FDFCF8]/85 font-light leading-relaxed">
              "Under the stewardship of <strong className="text-[#C5A059] font-medium">{BUSINESS_INFO.ownerName}</strong>, {BUSINESS_INFO.name} has consistently maintained an unblemished tradition of hallmarked purity, artisan dignity, and personalized customer care. Every family that enters our boutique becomes part of our enduring story."
            </p>

            {/* Quote Callout */}
            <div className="p-6 bg-[#5D0E11] border-l-2 border-[#C5A059] space-y-3 relative">
              <Quote className="w-8 h-8 text-[#C5A059]/30 absolute top-4 right-4" />
              <p className="serif italic text-base text-[#FDFCF8] leading-relaxed relative z-10">
                "{BUSINESS_INFO.ownerPhilosophy}"
              </p>
              <div className="flex items-center gap-2 pt-1">
                <div className="w-6 h-[1px] bg-[#C5A059]"></div>
                <span className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">
                  — {BUSINESS_INFO.ownerName}
                </span>
              </div>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span className="sans text-[10px] uppercase tracking-[0.2em] text-[#E5E1D8] font-medium">30+ Years Mastery</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span className="sans text-[10px] uppercase tracking-[0.2em] text-[#E5E1D8] font-medium">100% Purity Certified</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
