import React, { useState } from 'react';
import { X, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMessage?: string;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  onClose,
  initialMessage = '',
}) => {
  const [message, setMessage] = useState(
    initialMessage ||
      'Hello Commercial Fire Services, I would like to request an official quotation for industrial fire protection equipment.'
  );
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = `*Industrial Fire Protection Inquiry*\nFrom: ${contactPerson || 'Procurement Officer'}\nCompany: ${companyName || 'Enterprise Facility'}\n\n${message}`;
    const url = `https://wa.me/923009272585?text=${encodeURIComponent(formatted)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0a0a0a] border border-slate-700/80 rounded-xl max-w-lg w-full p-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white">
            <MessageSquare className="w-5 h-5 fill-current" />
          </div>
          <div>
            <h3 className="text-lg font-tech font-bold text-white uppercase tracking-wider">
              WhatsApp Tender Inquiry
            </h3>
            <p className="text-xs text-slate-400 font-mono-code">
              Official Helpline: +92 300 9272585
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <p className="font-tech font-bold text-white text-base">
              Redirecting to WhatsApp Commercial Fire Services...
            </p>
            <p className="text-xs text-slate-400">
              Your inquiry has been formulated with standard civil defence compliance headers.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSend} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1">
                  Contact Person *
                </label>
                <input
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="e.g. Eng. Tariq Khan"
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1">
                  Company / Mill *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Engro Polymer / Textile Unit"
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono-code text-slate-300 mb-1">
                Equipment & Technical Requirements
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="bg-[#121212] p-3 rounded border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Response Window: &lt; 15 mins during business hours</span>
              <span className="text-emerald-400 font-mono-code font-bold">● ONLINE NOW</span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-tech font-bold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 transition-all shadow-lg shadow-emerald-950/40"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Launch WhatsApp Chat</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
