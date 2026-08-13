import React from 'react';
import { MapPin, Clock, Phone, MessageSquare, Navigation, Sparkles, Store } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

interface VisitUsSectionProps {
  onOpenInquiry: () => void;
}

export const VisitUsSection: React.FC<VisitUsSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="visit-us" className="py-20 lg:py-28 bg-[#FDFCF8] relative border-b border-[#C5A059]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold">
              Store Location & Hours
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl serif text-[#5D0E11]">
            Visit <span className="italic text-[#C5A059] font-normal">{BUSINESS_INFO.name}</span> Boutique
          </h2>
          <p className="sans text-xs sm:text-sm text-gray-600 font-light max-w-xl mx-auto">
            Experience our jewellery collections in person with a warm welcome from our knowledgeable specialists at {BUSINESS_INFO.name}.
          </p>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* Info Card + Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Information Card Column */}
          <div className="lg:col-span-5 bg-[#5D0E11] text-[#FDFCF8] p-8 sm:p-10 border border-[#C5A059]/30 shadow-2xl flex flex-col justify-between space-y-8 relative">
            <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-[#C5A059]/30 mt-3 mr-3 pointer-events-none hidden sm:block"></div>
            
            <div className="space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#38080B] border border-[#C5A059]/30 text-[#C5A059] sans text-[10px] uppercase tracking-[0.2em] font-semibold">
                <Store className="w-3.5 h-3.5" />
                <span>Boutique Address & Contact</span>
              </div>

              <h3 className="text-2xl serif font-bold text-[#FDFCF8]">
                {BUSINESS_INFO.name} Jewellery Showroom
              </h3>

              <div className="space-y-5 sans text-sm font-light">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#38080B] border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">Physical Address</p>
                    <p className="text-[#FDFCF8] font-normal text-sm mt-0.5">{BUSINESS_INFO.address}</p>
                    <p className="text-xs text-[#E5E1D8]">{BUSINESS_INFO.cityArea}</p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#38080B] border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">Opening Hours</p>
                    <p className="text-[#FDFCF8] font-normal text-sm mt-0.5">{BUSINESS_INFO.openingHours}</p>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#38080B] border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">Direct Phone & WhatsApp</p>
                    <p className="text-[#FDFCF8] font-normal text-sm mt-0.5">Phone: {BUSINESS_INFO.phone}</p>
                    <p className="text-[#FDFCF8] font-normal text-sm">WhatsApp: {BUSINESS_INFO.whatsapp}</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="pt-6 border-t border-[#C5A059]/20 space-y-3">
              <button
                onClick={onOpenInquiry}
                className="w-full py-3.5 px-4 bg-[#C5A059] text-[#5D0E11] font-semibold sans text-[10px] uppercase tracking-[0.2em] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                Contact / WhatsApp Store ({BUSINESS_INFO.whatsapp})
              </button>
            </div>

          </div>

          {/* Google Maps Style Container Column */}
          <div className="lg:col-span-7 border border-[#C5A059]/30 shadow-xl bg-[#38080B] relative flex flex-col min-h-[400px]">
            
            {/* Custom Map Header Bar */}
            <div className="bg-[#5D0E11] px-5 py-3 border-b border-[#C5A059]/30 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                <span className="sans text-[10px] uppercase tracking-[0.2em] text-[#FDFCF8] font-semibold">
                  Google Maps Location: {BUSINESS_INFO.mapsLocation}
                </span>
              </div>
              <span className="sans text-[9px] uppercase tracking-[0.2em] bg-[#38080B] text-[#C5A059] px-2.5 py-1 border border-[#C5A059]/20">
                Location Placeholder
              </span>
            </div>

            {/* Map Canvas Visual Area */}
            <div className="relative flex-grow bg-[#2A0608] overflow-hidden flex items-center justify-center p-6 text-center">
              
              {/* Map grid decoration styling */}
              <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
              
              {/* Simulated Map Roads & Pins Graphic */}
              <div className="relative z-10 max-w-md space-y-4 p-8 bg-[#5D0E11]/90 backdrop-blur-md border border-[#C5A059]/30 shadow-2xl">
                
                {/* Pin Icon */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C5A059] to-[#927131] mx-auto flex items-center justify-center p-0.5 shadow-xl animate-bounce">
                  <div className="w-full h-full bg-[#5D0E11] rounded-full flex items-center justify-center">
                    <Store className="w-7 h-7 text-[#C5A059]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-lg serif font-bold text-[#FDFCF8]">
                    {BUSINESS_INFO.name} Showroom
                  </h4>
                  <p className="sans text-[10px] text-[#C5A059] uppercase tracking-[0.2em] font-medium">
                    Map Location &rarr; {BUSINESS_INFO.mapsLocation}
                  </p>
                  <p className="sans text-xs text-[#FDFCF8]/80 font-light">
                    Address: {BUSINESS_INFO.address}, {BUSINESS_INFO.cityArea}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onOpenInquiry}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#C5A059] text-[#5D0E11] sans text-[10px] uppercase tracking-[0.2em] font-bold hover:brightness-110 transition-colors cursor-pointer shadow-md"
                  >
                    <Navigation className="w-4 h-4" />
                    Get Directions to {BUSINESS_INFO.name}
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
