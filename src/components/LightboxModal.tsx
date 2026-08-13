import React from 'react';
import { X, Sparkles, Phone, MessageSquare, ShieldCheck, Gem } from 'lucide-react';
import { GalleryItem, BUSINESS_INFO } from '../data/jewelleryData';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onOpenInquiry: (itemTitle?: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose, onOpenInquiry }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2D0709]/80 backdrop-blur-md animate-in fade-in duration-300">
      
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Box */}
      <div className="relative w-full max-w-4xl bg-[#5D0E11] text-[#FDFCF8] border border-[#C5A059]/40 shadow-2xl overflow-hidden z-10 my-auto animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#38080B]/80 text-[#FDFCF8] hover:text-[#C5A059] border border-[#C5A059]/30 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          
          {/* Image Container */}
          <div className="md:col-span-7 bg-[#38080B] relative flex items-center justify-center min-h-[300px] md:min-h-[480px]">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover max-h-[550px]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-3 left-3 px-3 py-1 bg-[#5D0E11]/90 backdrop-blur-sm border border-[#C5A059]/30 sans text-[9px] uppercase tracking-[0.2em] text-[#C5A059]">
              {item.categoryLabel}
            </div>
          </div>

          {/* Details Sidebar */}
          <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 sans text-[10px] text-[#C5A059] uppercase tracking-[0.2em] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{BUSINESS_INFO.name} Showcase</span>
              </div>

              <h3 className="text-2xl serif text-[#FDFCF8] font-semibold leading-tight">
                {item.title}
              </h3>

              <div className="w-12 h-[1px] bg-[#C5A059]"></div>

              <p className="sans text-xs sm:text-sm text-[#FDFCF8]/80 font-light leading-relaxed">
                {item.description}
              </p>

              {/* Material Composition */}
              <div className="p-3.5 bg-[#38080B] border border-[#C5A059]/20 space-y-1">
                <div className="flex items-center gap-2 sans text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C5A059]">
                  <Gem className="w-3.5 h-3.5" />
                  <span>Specification / Purity</span>
                </div>
                <p className="sans text-xs text-[#E5E1D8] font-light">
                  {item.materials}
                </p>
              </div>

              <div className="flex items-center gap-2 sans text-[10px] uppercase tracking-[0.15em] text-[#E5E1D8]/80 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                <span>100% Certified Purity at {BUSINESS_INFO.name}</span>
              </div>
            </div>

            {/* Inquire Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[#C5A059]/20">
              <p className="sans text-[10px] uppercase tracking-[0.2em] text-center text-[#C5A059] font-medium">
                Inquire about this piece at {BUSINESS_INFO.name}
              </p>

              <button
                onClick={() => {
                  onClose();
                  onOpenInquiry(item.title);
                }}
                className="w-full py-3 px-4 bg-[#C5A059] text-[#5D0E11] font-semibold sans text-[10px] uppercase tracking-[0.2em] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                Inquire on WhatsApp / Phone ({BUSINESS_INFO.phone})
              </button>

              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 border border-[#C5A059]/30 sans text-[10px] text-[#FDFCF8] uppercase tracking-[0.2em] hover:bg-[#38080B] transition-colors cursor-pointer"
              >
                Continue Viewing Gallery
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
