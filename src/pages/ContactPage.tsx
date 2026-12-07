import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, Clock, MapPin, ShieldCheck, CheckCircle2, Send } from 'lucide-react';
import { PageId } from '../types';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenWhatsApp: (msg?: string) => void;
  onEmergencyCall: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenWhatsApp,
  onEmergencyCall,
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    inquiryType: 'Product Procurement',
    message: '',
  });

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-3xl sm:text-5xl font-extrabold font-tech text-white uppercase tracking-tight">
          CONTACT US
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Connect directly with our certified life-safety engineers, procurement officers, and emergency technical support personnel across Pakistan.
        </p>
      </div>

      {/* Main Grid: Direct Channels & Interactive Inquiry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Communication Channels */}
        <div className="lg:col-span-5 space-y-6">
          {/* Direct Contact Cards */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-6">
            <h2 className="text-xl font-tech font-bold text-white uppercase tracking-wider pb-3 border-b border-slate-800">
              Direct Contact Lines
            </h2>

            <div className="space-y-4">
              {/* Telephone */}
              <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg space-y-1.5">
                <div className="flex items-center space-x-2 text-red-500">
                  <Phone className="w-4 h-4" />
                  <span className="font-tech font-bold text-xs uppercase tracking-wider text-slate-300">
                    Office Landline
                  </span>
                </div>
                <a
                  href="tel:+922134941940"
                  className="text-lg font-mono-code font-bold text-white hover:text-red-400 transition-colors block"
                >
                  021-34941940
                </a>
                <p className="text-slate-400 text-xs font-mono-code">
                  Official office and corporate inquiries
                </p>
              </div>

              {/* 24/7 Helpline */}
              <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg space-y-1.5">
                <div className="flex items-center space-x-2 text-red-500">
                  <Phone className="w-4 h-4" />
                  <span className="font-tech font-bold text-xs uppercase tracking-wider text-slate-300">
                    24/7 Helpline & Emergency Support
                  </span>
                </div>
                <a
                  href="tel:+923009272585"
                  className="text-lg font-mono-code font-bold text-white hover:text-red-400 transition-colors block"
                >
                  +92 300 9272585
                </a>
                <a
                  href="tel:+923282007928"
                  className="text-lg font-mono-code font-bold text-white hover:text-red-400 transition-colors block"
                >
                  +92 328 2007928
                </a>
                <p className="text-slate-400 text-xs font-mono-code">
                  Emergency dispatch and immediate technical assistance
                </p>
              </div>

              {/* Email */}
              <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg space-y-1.5">
                <div className="flex items-center space-x-2 text-red-500">
                  <Mail className="w-4 h-4" />
                  <span className="font-tech font-bold text-xs uppercase tracking-wider text-slate-300">
                    Official Email Inquiries
                  </span>
                </div>
                <a
                  href="mailto:commercialfireservices@gmail.com"
                  className="text-sm font-mono-code font-bold text-white hover:text-red-400 transition-colors block break-all"
                >
                  commercialfireservices@gmail.com
                </a>
                <p className="text-slate-400 text-xs font-mono-code">
                  Official quotes, RFQ submissions & corporate documentation
                </p>
              </div>

              {/* WhatsApp */}
              <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400">
                  <MessageSquare className="w-4 h-4" />
                  <span className="font-tech font-bold text-xs uppercase tracking-wider text-slate-300">
                    WhatsApp Rapid Assistance
                  </span>
                </div>
                <p className="text-slate-400 text-xs">
                  Connect instantly with our technical duty officer for live equipment consultation and quick quotation.
                </p>
                <button
                  onClick={() => onOpenWhatsApp('Hello Commercial Fire Services, I would like to make an inquiry.')}
                  className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>

          {/* Head Office Address */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="font-tech font-bold text-white text-sm uppercase tracking-wider flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>Head Office</span>
            </h3>
            <p className="text-xs sm:text-sm font-mono-code text-slate-300 leading-relaxed">
              Shop #92, Iqbal Colony, Rabia Manzil, Near Teen Hatti.
              <br />
              Karachi, Sindh, Pakistan.
            </p>
            <div className="rounded-lg overflow-hidden border border-slate-800">
              <iframe
                title="Commercial Fire Services - Location Map"
                src="https://www.google.com/maps?q=24.8917371,67.0461601&z=17&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Operating Hours & Compliance */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="font-tech font-bold text-white text-sm uppercase tracking-wider flex items-center space-x-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Operational Schedules</span>
            </h3>

            <div className="space-y-2 text-xs font-mono-code text-slate-300">
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span>Monday – Saturday</span>
                <span className="text-white font-bold">08:30 – 18:00 PKT</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span>Sunday</span>
                <span className="text-slate-400">Emergency Callout Only</span>
              </div>
              <div className="flex justify-between py-1.5 text-emerald-400 font-bold">
                <span>Emergency Technical Service</span>
                <span>24/7 On-Call Fleet</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry Submission Form */}
        <div className="lg:col-span-7 bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-xl font-tech font-bold text-white uppercase tracking-wider">
              Send Official Inquiry
            </h2>
            <p className="text-xs text-slate-400 font-mono-code mt-1">
              Submit your project requirements for certified life-safety equipment or maintenance.
            </p>
          </div>

          {submittedRef ? (
            <div className="p-8 bg-[#121212] border border-emerald-600/70 rounded-xl text-center space-y-4 shadow-xl">
              <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
              <div className="space-y-1">
                <h3 className="font-tech font-bold text-white text-xl uppercase">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="text-xs font-mono-code text-red-400 font-bold">
                  Tracking Reference: {submittedRef}
                </p>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                Thank you for contacting Commercial Fire Services. Our duty engineer will review your facility requirements and respond within 2 to 4 business hours.
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSubmittedRef(null)}
                  className="px-4 py-2 bg-[#121212] hover:bg-slate-700 text-slate-200 rounded text-xs font-tech uppercase"
                >
                  Submit Another Inquiry
                </button>
                <button
                  onClick={() => onNavigate('shop')}
                  className="px-4 py-2 bg-red-700 hover:bg-red-600 text-white rounded text-xs font-tech uppercase font-bold"
                >
                  Browse Products
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-code text-slate-300 mb-1 uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Muhammad Farooq"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#121212] border border-slate-700/80 rounded px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-slate-300 mb-1 uppercase">
                    Company / Facility Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Al-Karam Textiles / Lucky Cement"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-[#121212] border border-slate-700/80 rounded px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-code text-slate-300 mb-1 uppercase">
                    Official Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="safety@company.com.pk"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#121212] border border-slate-700/80 rounded px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-slate-300 mb-1 uppercase">
                    Contact Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0300-XXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#121212] border border-slate-700/80 rounded px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1 uppercase">
                  Service / Inquiry Category *
                </label>
                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="w-full bg-[#121212] border border-slate-700/80 rounded px-3.5 py-2 text-xs text-white focus:outline-none focus:border-red-500 font-mono-code"
                >
                  <option value="Product Procurement">Product Procurement (Extinguishers, Alarms, Hoses)</option>
                  <option value="AMC & Refilling">AMC Refill & Hydro-Testing Contract</option>
                  <option value="Fixed Suppression">Fixed Clean Agent Suppression (FM-200 / Novec 1230)</option>
                  <option value="Risk Assessment">Facility Risk Assessment & NFPA Safety Audit</option>
                  <option value="General Technical Query">General Technical Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1 uppercase">
                  Project Details / Requirements *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your facility square footage, quantity of cylinders, equipment models required, or specific compliance deadlines..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#121212] border border-slate-700/80 rounded px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center space-x-2 shadow-lg shadow-red-950/40"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Official Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
