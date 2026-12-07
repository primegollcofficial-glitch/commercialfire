import React, { useState } from 'react';
import { X, FileText, CheckCircle2, Building, Hash, Download } from 'lucide-react';
import { Product } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  itemsSummary?: { title: string; qty: number }[];
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  product,
  itemsSummary,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [ntn, setNtn] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(product?.minOrder || 10);
  const [submitted, setSubmitted] = useState(false);
  const [quoteRef, setQuoteRef] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `CFS-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setQuoteRef(ref);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0c1322] border border-slate-700/90 rounded-xl max-w-lg w-full p-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-tech font-bold text-white uppercase tracking-wider">
              Request Tender Quote
            </h3>
            <p className="text-xs text-slate-400 font-mono-code">
              Official Commercial Procurement RFQ
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <div>
              <h4 className="font-tech font-bold text-white text-base">
                Quotation Request Generated
              </h4>
              <p className="font-mono-code text-xs text-red-400 font-semibold mt-1">
                Reference ID: {quoteRef}
              </p>
            </div>
            <p className="text-xs text-slate-300 max-w-sm mx-auto">
              Our engineering sales division will dispatch a formal sealed quotation stamped with
              our Pakistan Civil Defence License within 4 hours.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  alert(`Downloading Official RFQ Sheet: ${quoteRef}.pdf`);
                  onClose();
                  setSubmitted(false);
                }}
                className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded font-tech text-xs uppercase flex items-center justify-center space-x-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Pro-Forma PDF</span>
              </button>
              <button
                onClick={() => {
                  onClose();
                  setSubmitted(false);
                }}
                className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white rounded font-tech text-xs uppercase"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {product && (
              <div className="bg-[#121212] p-3 rounded border border-slate-800 flex items-center space-x-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded"
                />
                <div>
                  <h4 className="font-tech font-bold text-white text-xs">{product.name}</h4>
                  <p className="text-[11px] text-slate-400 font-mono-code">
                    {product.subtitle}
                    {product.capacity ? ` | ${product.capacity}` : ''}
                  </p>
                </div>
              </div>
            )}

            {itemsSummary && itemsSummary.length > 0 && (
              <div className="bg-[#121212] p-3 rounded border border-slate-800 space-y-1.5 text-xs">
                <p className="font-tech text-slate-300 font-semibold uppercase">
                  Selected Quotation Items ({itemsSummary.length}):
                </p>
                {itemsSummary.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-[11px] text-slate-400 font-mono-code">
                    <span>{item.title}</span>
                    <span className="text-white">Qty: {item.qty}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1 flex items-center space-x-1">
                  <Building className="w-3 h-3 text-slate-400" />
                  <span>Enterprise / Mill *</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Sapphire Textiles"
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1 flex items-center space-x-1">
                  <Hash className="w-3 h-3 text-slate-400" />
                  <span>NTN / STRN No. *</span>
                </label>
                <input
                  type="text"
                  required
                  value={ntn}
                  onChange={(e) => setNtn(e.target.value)}
                  placeholder="e.g. 4293841-7"
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1">
                  Official Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="procurement@company.com"
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1">
                  Direct Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 0000000"
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            {product && (
              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1">
                  Estimated Quantity Required
                </label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white rounded font-tech font-bold uppercase tracking-wider text-xs transition-all shadow-lg shadow-red-950/50"
            >
              Submit Official RFQ Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
