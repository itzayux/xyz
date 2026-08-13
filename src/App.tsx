import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { OwnerSection } from './components/OwnerSection';
import { GallerySection } from './components/GallerySection';
import { CollectionsSection } from './components/CollectionsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { VisitUsSection } from './components/VisitUsSection';
import { ContactSection } from './components/ContactSection';
import { SocialSection } from './components/SocialSection';
import { Footer } from './components/Footer';
import { InquiryDrawer } from './components/InquiryDrawer';

export default function App() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const handleOpenInquiry = (subject?: string) => {
    if (subject) {
      setPrefilledSubject(subject);
    } else {
      setPrefilledSubject('');
    }
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C221E] font-sans antialiased selection:bg-[#D4AF37]/20 selection:text-[#380B12]">
      
      {/* Sticky Luxury Navigation */}
      <Navbar onOpenInquiry={() => handleOpenInquiry()} />

      {/* Main Content Sections */}
      <main>
        {/* Section 1: Hero */}
        <Hero onOpenInquiry={() => handleOpenInquiry('Hero CTA Inquiry')} />

        {/* Section 2: About Shop */}
        <AboutSection />

        {/* Section 3: About Owner */}
        <OwnerSection />

        {/* Section 4: Jewellery Gallery */}
        <GallerySection onOpenInquiry={(title) => handleOpenInquiry(title)} />

        {/* Section 5: Collections */}
        <CollectionsSection onOpenInquiry={(title) => handleOpenInquiry(title)} />

        {/* Section 6: Why Choose Us */}
        <WhyChooseUs />

        {/* Section 7: Visit the Store */}
        <VisitUsSection onOpenInquiry={() => handleOpenInquiry('Visit Store Location Inquiry')} />

        {/* Section 8: Contact Section */}
        <ContactSection initialSubject={prefilledSubject} />

        {/* Section 9: Social Media & Marketing */}
        <SocialSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Quick Contact Drawer / Modal */}
      <InquiryDrawer
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        prefilledSubject={prefilledSubject}
      />

    </div>
  );
}
