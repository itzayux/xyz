import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

interface ContactSectionProps {
  initialSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: initialSubject ? `Inquiry regarding: ${initialSubject}` : '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 6000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#5D0E11] text-[#FDFCF8] relative overflow-hidden border-b border-[#C5A059]/10">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
            <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Online Assistance</span>
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl serif text-[#FDFCF8]">
            Online <span className="italic text-[#C5A059] font-normal">Inquiry</span>
          </h2>
          <p className="sans text-xs sm:text-sm text-[#FDFCF8]/80 font-light max-w-xl mx-auto">
            Have a question about our jewellery collections or custom pieces? Submit your query online and our specialists will assist you directly.
          </p>
          <div className="w-12 h-[1px] bg-[#C5A059] mx-auto mt-4"></div>
        </div>

        {/* Online Inquiry Form Box */}
        <div className="bg-[#38080B] p-6 sm:p-10 border border-[#C5A059]/30 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#C5A059]/30 mt-3 mr-3 pointer-events-none hidden sm:block"></div>

          {isSubmitted ? (
            <div className="p-8 bg-[#5D0E11] border border-[#C5A059] text-center space-y-3 animate-in fade-in duration-300">
              <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
              <h3 className="text-xl serif text-[#FDFCF8] font-bold">Inquiry Successfully Submitted!</h3>
              <p className="sans text-xs text-[#FDFCF8]/80 font-light max-w-md mx-auto">
                Thank you for contacting us. Our jewellery specialist will review your inquiry and get back to you promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#5D0E11] border border-[#C5A059]/30 sans text-xs text-[#FDFCF8] placeholder-[#E5E1D8]/40 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter contact number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#5D0E11] border border-[#C5A059]/30 sans text-xs text-[#FDFCF8] placeholder-[#E5E1D8]/40 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#5D0E11] border border-[#C5A059]/30 sans text-xs text-[#FDFCF8] placeholder-[#E5E1D8]/40 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1.5">
                  Your Message / Inquiry Details
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about the jewellery design, collection, or custom request you are interested in..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#5D0E11] border border-[#C5A059]/30 sans text-xs text-[#FDFCF8] placeholder-[#E5E1D8]/40 focus:outline-none focus:border-[#C5A059]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 bg-[#C5A059] text-[#5D0E11] font-bold sans text-[10px] uppercase tracking-[0.2em] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
                Submit Online Inquiry
              </button>
            </form>
          )}

        </div>

      </div>
    </section>
  );
};
