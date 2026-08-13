import React, { useState } from 'react';
import { Menu, X, Phone, Gem, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Owner', href: '#owner' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Collections', href: '#collections' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Visit Us', href: '#visit-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="relative w-full z-50 bg-[#FDFCF8] border-b border-[#C5A059]/40 py-4 sm:py-5 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with XYZ placeholder */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-3 cursor-pointer"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C5A059] via-[#E7D192] to-[#927131] p-[1.5px] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#5D0E11] rounded-full flex items-center justify-center">
                <Gem className="w-5 h-5 text-[#C5A059] group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="serif text-2xl font-bold tracking-widest text-[#5D0E11] group-hover:text-[#9B7819] transition-colors">
                {BUSINESS_INFO.name}
              </span>
              <span className="text-[9px] sans uppercase tracking-[0.25em] text-[#9B7819] font-bold -mt-1">
                Luxury Jewellery
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="sans text-[11px] uppercase tracking-[0.2em] font-bold text-[#5D0E11] hover:text-[#9B7819] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#5D0E11] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={onOpenInquiry}
              id="header-contact-btn"
              className="bg-[#5D0E11] border border-[#5D0E11] px-5 py-2.5 sans text-[10px] uppercase tracking-[0.2em] text-[#FDFCF8] hover:bg-[#C5A059] hover:border-[#C5A059] hover:text-[#5D0E11] transition-all font-bold flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059] group-hover:text-[#5D0E11]" />
              <span>Contact Us</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={onOpenInquiry}
              className="p-2 text-[#5D0E11] hover:text-[#9B7819] transition-colors"
              aria-label="Call or Contact"
            >
              <Phone className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#5D0E11] hover:text-[#9B7819] transition-colors focus:outline-none"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFCF8] border-b border-[#C5A059]/40 px-6 py-6 shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="sans text-xs uppercase tracking-[0.2em] font-bold text-[#5D0E11] hover:text-[#9B7819] py-2 border-b border-[#C5A059]/20 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3 bg-[#5D0E11] text-[#FDFCF8] font-bold sans text-[10px] uppercase tracking-[0.2em] rounded-xs flex items-center justify-center gap-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                Contact Us ({BUSINESS_INFO.name})
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

