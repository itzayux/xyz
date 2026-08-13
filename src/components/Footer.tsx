import React from 'react';
import { Gem, MapPin, Phone, Mail, Instagram, Facebook, Youtube, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#38080B] text-[#FDFCF8] pt-16 pb-12 border-t border-[#C5A059]/20 relative overflow-hidden">
      
      {/* Background Ambient Gold Light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 bg-[#C5A059]/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#C5A059]/20">
          
          {/* Brand & Tagline Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#5D0E11] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
                <Gem className="w-4 h-4" />
              </div>
              <span className="serif text-2xl font-bold tracking-[0.1em] text-[#FDFCF8]">
                {BUSINESS_INFO.name}
              </span>
            </div>

            <p className="sans text-xs text-[#FDFCF8]/70 font-light leading-relaxed max-w-md">
              {BUSINESS_INFO.tagline}. A premier luxury boutique showcasing handcrafted gold, solitaire diamond, and bridal creations.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://instagram.com/${BUSINESS_INFO.socials.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#5D0E11] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#5D0E11] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://facebook.com/${BUSINESS_INFO.socials.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#5D0E11] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#5D0E11] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`https://youtube.com/${BUSINESS_INFO.socials.youtube}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#5D0E11] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#5D0E11] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-6 space-y-4">
            <h4 className="sans text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059]">
              Contact & Store Info
            </h4>
            <div className="space-y-3 sans text-xs text-[#FDFCF8]/80 font-light">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>Address: {BUSINESS_INFO.address}, {BUSINESS_INFO.cityArea}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Phone: {BUSINESS_INFO.phone} | WhatsApp: {BUSINESS_INFO.whatsapp}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Email: {BUSINESS_INFO.email}</span>
              </p>
              <p className="flex items-center gap-3 text-[#C5A059]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Hours: {BUSINESS_INFO.openingHours}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between sans text-xs text-[#FDFCF8]/60 space-y-3 sm:space-y-0">
          <p>© {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="text-[10px] uppercase tracking-[0.15em]">
            Handcrafted Luxury Jewellery Showcase &bull; {BUSINESS_INFO.name}
          </p>
        </div>

      </div>
    </footer>
  );
};
