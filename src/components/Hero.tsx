import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, Gem } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

interface HeroProps {
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  const handleScrollToGallery = (e: React.MouseEvent) => {
    e.preventDefault();
    const gallerySection = document.querySelector('#gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-12 pb-16 lg:pt-20 lg:pb-24 flex items-center bg-[#5D0E11] overflow-hidden">
      {/* Subtle luxury ambient lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#38080B]/40 rounded-full blur-3xl pointer-events-none"></div>

      {/* Decorative gold grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:32px_32px] opacity-5 pointer-events-none"></div>

      {/* Vertical decorative tag for desktop editorial look */}
      <div className="hidden xl:flex absolute top-32 right-12 text-[10px] sans uppercase tracking-[0.3em] text-[#C5A059]/60 items-center space-x-4 z-20" style={{ writingMode: 'vertical-rl' }}>
        <span>Established Fine Boutique</span>
        <div className="h-12 w-[1px] bg-[#C5A059]/40"></div>
        <span>{BUSINESS_INFO.name} Jewellery</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Brand Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#38080B] border border-[#C5A059]/30 text-[#C5A059] sans text-[11px] uppercase tracking-[0.3em] font-medium shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-[#E7D192] animate-pulse" />
              <span>{BUSINESS_INFO.name} Fine Jewellery Boutique</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl serif font-normal text-[#FDFCF8] leading-[1.1] tracking-tight">
              Where <span className="italic text-[#C5A059]">Craftsmanship</span> Meets Timeless Splendour
            </h1>

            {/* Subtext with XYZ Business Name */}
            <p className="text-sm sm:text-base text-[#FDFCF8]/85 max-w-2xl mx-auto lg:mx-0 sans font-light leading-relaxed">
              Welcome to <strong className="text-[#C5A059] font-medium">{BUSINESS_INFO.name}</strong>, where every piece is an immortal creation of gold, diamond, and precious gems. Handcrafted with reverence for tradition and designed for modern distinction.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#gallery"
                onClick={handleScrollToGallery}
                id="hero-explore-btn"
                className="w-full sm:w-auto bg-[#C5A059] px-8 py-4 sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#5D0E11] hover:brightness-110 transition-all flex items-center justify-center gap-3 cursor-pointer shadow-md"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenInquiry}
                id="hero-contact-btn"
                className="w-full sm:w-auto border border-[#C5A059] px-8 py-4 sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#FDFCF8] hover:bg-[#C5A059] hover:text-[#5D0E11] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Contact Us ({BUSINESS_INFO.name})</span>
              </button>
            </div>

            {/* Trust Features Strip */}
            <div className="pt-8 border-t border-[#C5A059]/20 grid grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span className="sans text-[10px] text-[#E5E1D8] tracking-[0.15em] uppercase font-medium">100% Hallmarked</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span className="sans text-[10px] text-[#E5E1D8] tracking-[0.15em] uppercase font-medium">Bespoke Designs</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Gem className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span className="sans text-[10px] text-[#E5E1D8] tracking-[0.15em] uppercase font-medium">Certified Gems</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Filigree Frame */}
              <div className="absolute -inset-3 rounded-none bg-gradient-to-tr from-[#C5A059]/40 via-transparent to-[#C5A059]/20 p-[1px] blur-xs"></div>
              
              {/* Main Hero Card Container */}
              <div className="relative overflow-hidden shadow-2xl bg-[#38080B] border border-[#C5A059]/30">
                <div className="aspect-[4/5] relative overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
                    alt="XYZ Royal Jewellery Collection"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5D0E11]/90 via-transparent to-transparent opacity-80"></div>

                  {/* Floating Highlight Badge */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#5D0E11]/90 backdrop-blur-md border border-[#C5A059]/30 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="sans text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">Featured Masterpiece</p>
                        <p className="serif text-base text-[#FDFCF8] font-medium mt-0.5">{BUSINESS_INFO.name} Royal Choker</p>
                      </div>
                      <span className="px-3 py-1 sans text-[9px] font-bold uppercase tracking-widest bg-[#C5A059] text-[#5D0E11]">
                        Exclusive
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-l border-b border-[#C5A059] pointer-events-none hidden sm:block"></div>
              <div className="absolute -top-4 -right-4 w-16 h-16 border-r border-t border-[#C5A059] pointer-events-none hidden sm:block"></div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
