import React from 'react';
import { Instagram, Facebook, Youtube, Share2, Sparkles, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export const SocialSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#FDFCF8] relative border-b border-[#C5A059]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold flex items-center gap-2">
              <Instagram className="w-3.5 h-3.5" />
              <span>Follow Our Journey</span>
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl serif text-[#5D0E11]">
            Connect With <span className="italic text-[#C5A059] font-normal">{BUSINESS_INFO.name}</span> Online
          </h2>
          <p className="sans text-xs sm:text-sm text-gray-600 font-light max-w-xl mx-auto">
            Discover behind-the-scenes artisan videos, new design drops, and bridal styling inspiration on our social media handles.
          </p>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* Social Handle Badges Strip */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          
          <a
            href={`https://instagram.com/${BUSINESS_INFO.socials.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#5D0E11] text-[#C5A059] border border-[#C5A059] sans text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm hover:brightness-110 transition-all cursor-pointer"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Instagram: {BUSINESS_INFO.socials.instagram}</span>
            <ExternalLink className="w-3 h-3 text-[#C5A059]/70" />
          </a>

          <a
            href={`https://facebook.com/${BUSINESS_INFO.socials.facebook}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#5D0E11] text-[#C5A059] border border-[#C5A059] sans text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm hover:brightness-110 transition-all cursor-pointer"
          >
            <Facebook className="w-3.5 h-3.5" />
            <span>Facebook: {BUSINESS_INFO.socials.facebook}</span>
            <ExternalLink className="w-3 h-3 text-[#C5A059]/70" />
          </a>

          <a
            href={`https://youtube.com/${BUSINESS_INFO.socials.youtube}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#5D0E11] text-[#C5A059] border border-[#C5A059] sans text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm hover:brightness-110 transition-all cursor-pointer"
          >
            <Youtube className="w-3.5 h-3.5" />
            <span>YouTube: {BUSINESS_INFO.socials.youtube}</span>
            <ExternalLink className="w-3 h-3 text-[#C5A059]/70" />
          </a>

          <div className="px-5 py-2.5 bg-[#5D0E11] text-[#C5A059] border border-[#C5A059] sans text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm">
            <Share2 className="w-3.5 h-3.5" />
            <span>Pinterest: {BUSINESS_INFO.socials.pinterest}</span>
          </div>

        </div>

      </div>
    </section>
  );
};
