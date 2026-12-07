import React, { useState } from 'react';
import {
  ChevronRight,
  MessageSquare,
  FileDown,
  FileText,
  Flame,
  Award,
  Timer,
  ShieldCheck,
  CheckCircle,
  ArrowLeft,
} from 'lucide-react';
import { Product, PageId } from '../types';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  backLabel?: string;
  onAddToCart: (product: Product, quantity?: number) => void;
  onRequestQuote: (product: Product) => void;
  onOpenWhatsApp: (msg?: string) => void;
  onOpenSpecs: () => void;
  onNavigate: (page: PageId) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  backLabel,
  onAddToCart,
  onRequestQuote,
  onOpenWhatsApp,
  onOpenSpecs,
  onNavigate,
}) => {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [qty, setQty] = useState(1);

  const thumbnails = product.thumbnails && product.thumbnails.length > 0
    ? product.thumbnails
    : [product.image];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs font-mono-code text-slate-400">
        <button
          onClick={() => onNavigate('shop')}
          className="hover:text-white transition-colors"
        >
          Product Center
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <button
          onClick={onBack}
          className="hover:text-white transition-colors capitalize"
        >
          {backLabel || 'Back to Catalogue'}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-white font-semibold">{product.name}</span>
      </nav>

      {/* Back to Catalogue link */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-1.5 text-xs text-slate-400 hover:text-red-400 font-mono-code transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to {backLabel || 'Catalogue'}</span>
      </button>

      {/* Main Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="w-full h-[280px] sm:h-[380px] lg:h-[420px] bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-slate-800 rounded-2xl p-4 sm:p-6 flex items-center justify-center relative shadow-2xl">
            <img
              src={selectedImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain filter drop-shadow-2xl"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex items-center space-x-3 overflow-x-auto pb-2">
            {thumbnails.map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(thumb)}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg p-1.5 bg-[#0a0a0a] border transition-all shrink-0 ${
                  selectedImage === thumb
                    ? 'border-red-500 shadow-md shadow-red-950/40'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <img
                  src={thumb}
                  alt={`thumbnail-${idx}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded"
                />
              </button>
            ))}
            <div
              onClick={onOpenSpecs}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-[#121212] border border-dashed border-slate-700 flex flex-col items-center justify-center text-[10px] font-mono-code text-slate-400 hover:text-white cursor-pointer transition-colors shrink-0"
            >
              <span>+2 MORE</span>
              <span className="text-[9px] text-red-400">CAD VIEW</span>
            </div>
          </div>
        </div>

        {/* Right Column: Spec & Procurement Details */}
        <div className="lg:col-span-6 space-y-6">
          {/* Title & Subtitle */}
          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-tech text-white uppercase tracking-tight">
              {product.name}
            </h1>
            <p className="text-slate-400 font-mono-code text-sm mt-1">
              {product.subtitle}
            </p>
          </div>

          {/* Price & Availability */}
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="text-2xl sm:text-3xl font-bold font-mono-code text-amber-400">
              Ask for Quotation
            </span>
            <span className="text-xs font-mono-code text-emerald-400 font-semibold uppercase">
              In Stock · Industrial Grade
            </span>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm leading-relaxed font-sans border-l-2 border-red-600 pl-4 bg-[#121212]/40 py-2">
            {product.detailedDescription || product.description}
          </p>

          {/* Action CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                id="btn-whatsapp-inquiry-detail"
                onClick={() =>
                  onOpenWhatsApp(
                    `Commercial inquiry for ${product.name}. Required quantity: ${qty} units.`
                  )
                }
                className="flex-1 py-3 px-4 bg-[#102422] hover:bg-[#153531] border border-emerald-700/50 text-emerald-300 hover:text-white rounded-lg font-tech font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-lg"
              >
                <MessageSquare className="w-4 h-4 fill-current text-emerald-400" />
                <span>WHATSAPP INQUIRY</span>
              </button>

              <button
                id="btn-add-cart-detail"
                onClick={() => onRequestQuote(product)}
                className="flex-1 py-3 px-4 bg-amber-600 hover:bg-amber-700 shadow-amber-950/60 text-white rounded-lg font-tech font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-lg"
              >
                <FileText className="w-4 h-4" />
                <span>REQUEST QUOTATION</span>
              </button>
            </div>
          </div>

          {/* 4 Feature Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 bg-[#0a0a0a] border border-slate-800 rounded-lg text-center space-y-1">
              <Flame className="w-4 h-4 text-red-400 mx-auto" />
              <p className="text-[10px] font-tech font-bold text-white uppercase">
                NFPA COMPLIANT
              </p>
            </div>
            <div className="p-3 bg-[#0a0a0a] border border-slate-800 rounded-lg text-center space-y-1">
              <Award className="w-4 h-4 text-amber-400 mx-auto" />
              <p className="text-[10px] font-tech font-bold text-white uppercase">
                CE CERTIFIED
              </p>
            </div>
            <div className="p-3 bg-[#0a0a0a] border border-slate-800 rounded-lg text-center space-y-1">
              <Timer className="w-4 h-4 text-emerald-400 mx-auto" />
              <p className="text-[10px] font-tech font-bold text-white uppercase">
                15 SEC DISCHARGE
              </p>
            </div>
            <div className="p-3 bg-[#0a0a0a] border border-slate-800 rounded-lg text-center space-y-1">
              <ShieldCheck className="w-4 h-4 text-blue-400 mx-auto" />
              <p className="text-[10px] font-tech font-bold text-white uppercase">
                5 YEAR WARRANTY
              </p>
            </div>
          </div>

          {/* Technical Specifications Section */}
          <div className="pt-6 border-t border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-tech font-bold text-white uppercase tracking-wider text-sm">
                Technical Specifications
              </h3>
              <button
                onClick={onOpenSpecs}
                className="px-3 py-1 bg-[#121212] hover:bg-slate-800 border border-slate-700 text-red-400 hover:text-red-300 rounded text-xs font-mono-code flex items-center space-x-1.5 transition-colors uppercase font-semibold"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>DATASHEET</span>
              </button>
            </div>

            {/* Spec Table */}
            <div className="bg-[#0a0a0a] border border-slate-800/80 rounded-lg overflow-hidden text-xs font-mono-code divide-y divide-slate-800">
              {(product.capacity || product.specifications.capacity) && (
                <div className="grid grid-cols-2 p-3">
                  <span className="text-slate-400 uppercase">CAPACITY / VOLUME</span>
                  <span className="text-white font-medium">
                    {product.capacity || product.specifications.capacity}
                  </span>
                </div>
              )}
              {product.specifications.agentType && (
                <div className="grid grid-cols-2 p-3 bg-[#0a0a0a]">
                  <span className="text-slate-400 uppercase">AGENT TYPE</span>
                  <span className="text-white font-medium">{product.specifications.agentType}</span>
                </div>
              )}
              {product.specifications.fireRating && (
                <div className="grid grid-cols-2 p-3">
                  <span className="text-slate-400 uppercase">FIRE RATING</span>
                  <span className="text-white font-medium">{product.specifications.fireRating}</span>
                </div>
              )}
              {product.specifications.operatingPressure && (
                <div className="grid grid-cols-2 p-3 bg-[#0a0a0a]">
                  <span className="text-slate-400 uppercase">OPERATING PRESSURE</span>
                  <span className="text-white font-medium">{product.specifications.operatingPressure}</span>
                </div>
              )}
              {product.specifications.dischargeTime && (
                <div className="grid grid-cols-2 p-3">
                  <span className="text-slate-400 uppercase">DISCHARGE TIME</span>
                  <span className="text-white font-medium">{product.specifications.dischargeTime}</span>
                </div>
              )}
              {product.specifications.temperatureRange && (
                <div className="grid grid-cols-2 p-3 bg-[#0a0a0a]">
                  <span className="text-slate-400 uppercase">TEMPERATURE RANGE</span>
                  <span className="text-white font-medium">{product.specifications.temperatureRange}</span>
                </div>
              )}
              {product.specifications.tempRating && (
                <div className="grid grid-cols-2 p-3">
                  <span className="text-slate-400 uppercase">TEMP RATING</span>
                  <span className="text-white font-medium">{product.specifications.tempRating}</span>
                </div>
              )}
              {product.specifications.threadSize && (
                <div className="grid grid-cols-2 p-3 bg-[#0a0a0a]">
                  <span className="text-slate-400 uppercase">THREAD SIZE</span>
                  <span className="text-white font-medium">{product.specifications.threadSize}</span>
                </div>
              )}
              {product.specifications.certification && (
                <div className="grid grid-cols-2 p-3">
                  <span className="text-slate-400 uppercase">CERTIFICATION</span>
                  <span className="text-white font-medium">{product.specifications.certification}</span>
                </div>
              )}
              {product.specifications.classification && (
                <div className="grid grid-cols-2 p-3 bg-[#0a0a0a]">
                  <span className="text-slate-400 uppercase">CLASSIFICATION</span>
                  <span className="text-white font-medium">{product.specifications.classification}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
