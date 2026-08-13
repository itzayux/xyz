import React, { useState, useEffect } from 'react';
import { X, Phone, MessageSquare, Mail, MapPin, Send, CheckCircle2, Sparkles, Gem } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledSubject?: string;
}

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({ isOpen, onClose, prefilledSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setFormData((prev) => ({
        ...prev,
        message: `Inquiry for ${BUSINESS_INFO.name}: ${prefilledSubject}`,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        message: `Inquiry regarding ${BUSINESS_INFO.name} fine jewellery collections.`,
      }));
    }
  }, [prefilledSubject, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D0709]/80 backdrop-blur-md animate-in fade-in duration-300">
      
      {/* Background overlay */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Dialog container */}
      <div className="relative w-full max-w-lg bg-[#5D0E11] text-[#FDFCF8] p-6 sm:p-8 border border-[#C5A059]/40 shadow-2xl z-10 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
        <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#C5A059]/30 mt-3 mr-3 pointer-events-none hidden sm:block"></div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#FDFCF8] hover:text-[#C5A059] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">
            <Gem className="w-4 h-4" />
            <span>Direct Inquiry &bull; {BUSINESS_INFO.name}</span>
          </div>
          <h3 className="text-2xl serif font-bold text-[#FDFCF8]">
            Contact {BUSINESS_INFO.name}
          </h3>
          <p className="sans text-xs text-[#E5E1D8]/80 font-light">
            Connect directly with {BUSINESS_INFO.name} specialists via phone, WhatsApp, or instant message.
          </p>
        </div>

        {/* Quick Contact Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="p-3 bg-[#38080B] border border-[#C5A059]/30 text-center hover:border-[#C5A059] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#C5A059] mx-auto mb-1" />
            <span className="sans text-[9px] uppercase tracking-[0.2em] font-bold block text-[#FDFCF8]">Call Store</span>
            <span className="sans text-[10px] text-[#C5A059]">{BUSINESS_INFO.phone}</span>
          </a>

          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-[#38080B] border border-[#C5A059]/30 text-center hover:border-[#C5A059] transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#C5A059] mx-auto mb-1" />
            <span className="sans text-[9px] uppercase tracking-[0.2em] font-bold block text-[#FDFCF8]">WhatsApp</span>
            <span className="sans text-[10px] text-[#C5A059]">{BUSINESS_INFO.whatsapp}</span>
          </a>
        </div>

        {submitted ? (
          <div className="p-6 bg-[#38080B] border border-[#C5A059] text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#C5A059] mx-auto" />
            <h4 className="text-lg serif font-bold text-[#FDFCF8]">Inquiry Sent!</h4>
            <p className="sans text-xs text-[#FDFCF8]/80 font-light">
              Thank you for contacting <strong className="text-[#C5A059]">{BUSINESS_INFO.name}</strong>. We will get back to you immediately.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-[#C5A059]/20">
            <div>
              <label className="block sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 bg-[#38080B] border border-[#C5A059]/30 sans text-xs text-[#FDFCF8] placeholder-[#E5E1D8]/40 focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div>
              <label className="block sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1">
                Phone / WhatsApp Number *
              </label>
              <input
                type="text"
                required
                placeholder={BUSINESS_INFO.phone}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 bg-[#38080B] border border-[#C5A059]/30 sans text-xs text-[#FDFCF8] placeholder-[#E5E1D8]/40 focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div>
              <label className="block sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1">
                Message / Custom Design Request
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 bg-[#38080B] border border-[#C5A059]/30 sans text-xs text-[#FDFCF8] placeholder-[#E5E1D8]/40 focus:outline-none focus:border-[#C5A059]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#C5A059] text-[#5D0E11] font-bold sans text-[10px] uppercase tracking-[0.2em] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
              Send Direct Message to {BUSINESS_INFO.name}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
