import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem, BUSINESS_INFO } from '../data/jewelleryData';
import { LightboxModal } from './LightboxModal';
import { Sparkles, Eye, ArrowUpRight, Filter } from 'lucide-react';

interface GallerySectionProps {
  onOpenInquiry: (itemTitle?: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenInquiry }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Creations' },
    { id: 'necklaces', label: 'Necklaces' },
    { id: 'rings', label: 'Rings' },
    { id: 'earrings', label: 'Earrings' },
    { id: 'bangles', label: 'Bangles & Bracelets' },
    { id: 'bridal', label: 'Bridal Sets' },
    { id: 'antique', label: 'Antique & Temple' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FDFCF8] relative border-b border-[#C5A059]/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold">
              Curated Showcase
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl serif text-[#5D0E11]">
            The <span className="italic text-[#C5A059] font-normal">{BUSINESS_INFO.name}</span> Fine Gallery
          </h2>
          <p className="sans text-xs sm:text-sm text-gray-600 font-light max-w-xl mx-auto">
            Explore our handcrafted jewellery portfolio. Each masterpiece is individually crafted at {BUSINESS_INFO.name} with certified gold, solitaires, and precious gemstones.
          </p>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12" id="gallery-filter-tabs">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 sans text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#5D0E11] text-[#C5A059] border border-[#C5A059] shadow-md'
                    : 'bg-[#F5F2ED] text-gray-700 border border-[#C5A059]/20 hover:border-[#C5A059] hover:text-[#5D0E11]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="luxury-card group bg-[#F5F2ED] border border-[#C5A059]/20 hover:border-[#C5A059] cursor-pointer shadow-sm relative flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] sm:aspect-[1/1] relative overflow-hidden bg-[#38080B]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Gradient Shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#5D0E11]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="sans text-[10px] text-[#C5A059] font-medium uppercase tracking-[0.2em] flex items-center gap-1.5">
                    <Eye className="w-4 h-4" /> Click to view details
                  </span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-[#5D0E11]/90 backdrop-blur-md px-3 py-1 sans text-[9px] uppercase tracking-[0.2em] text-[#C5A059] border border-[#C5A059]/30">
                  {item.categoryLabel}
                </div>

                {/* Expand Icon */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-[#5D0E11]/80 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Text Info */}
              <div className="p-5 space-y-2 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg serif text-[#5D0E11] font-semibold group-hover:text-[#C5A059] transition-colors">
                    {item.title}
                  </h3>
                  <p className="sans text-xs text-gray-600 font-light line-clamp-2 mt-1">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#C5A059]/20 flex items-center justify-between sans text-[10px] text-[#C5A059] font-medium uppercase tracking-[0.15em]">
                  <span>{item.materials}</span>
                  <span className="text-[#5D0E11] font-bold group-hover:translate-x-1 transition-transform">
                    View &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-16 p-8 bg-[#5D0E11] text-[#FDFCF8] border border-[#C5A059]/30 text-center space-y-4 shadow-xl relative">
          <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#C5A059]/30 mt-3 mr-3 pointer-events-none hidden sm:block"></div>
          <h3 className="text-xl sm:text-2xl serif">
            Looking for Custom Fine Jewellery Designed Exclusively for You?
          </h3>
          <p className="sans text-xs sm:text-sm text-[#FDFCF8]/80 max-w-2xl mx-auto font-light leading-relaxed">
            At <strong className="text-[#C5A059] font-medium">{BUSINESS_INFO.name}</strong>, our master artisans craft bespoke pieces tailored to your exact specifications, stone choice, and gold karat preferences.
          </p>
          <button
            onClick={() => onOpenInquiry('Custom Bespoke Jewellery Inquiry')}
            className="bg-[#C5A059] px-8 py-3.5 sans text-[10px] uppercase tracking-[0.2em] font-semibold text-[#5D0E11] hover:brightness-110 transition-all cursor-pointer shadow-md inline-block"
          >
            Request Bespoke Design at {BUSINESS_INFO.name}
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onOpenInquiry={onOpenInquiry}
      />
    </section>
  );
};
