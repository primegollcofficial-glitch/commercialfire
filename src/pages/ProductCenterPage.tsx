import React, { useState } from 'react';
import {
  ShoppingCart,
  FileText,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Eye,
  ArrowLeft,
} from 'lucide-react';
import { Product, TechnicalCategory, PageId } from '../types';
import { PRODUCTS } from '../data/mockData';
import { Sidebar } from '../components/Sidebar';

interface ProductCenterPageProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onRequestQuote: (product: Product) => void;
  onOpenWhatsApp: (msg?: string) => void;
  onNavigatePage: (page: PageId) => void;
  onOpenSpecs: () => void;
  onEmergencyCall: () => void;
  searchFilter: string;
  activeCategory: TechnicalCategory;
  onCategoryChange: (category: TechnicalCategory) => void;
}

export const ProductCenterPage: React.FC<ProductCenterPageProps> = ({
  onSelectProduct,
  onAddToCart,
  onRequestQuote,
  onOpenWhatsApp,
  onNavigatePage,
  onOpenSpecs,
  onEmergencyCall,
  searchFilter,
  activeCategory,
  onCategoryChange,
}) => {
  const [currentPageNum, setCurrentPageNum] = useState<number>(1);

  const PAGE_SIZE = 6;

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesSearch =
      !searchFilter ||
      p.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchFilter.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesCategory =
      activeCategory === 'all' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(currentPageNum, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleProducts = filteredProducts.slice(startIndex, startIndex + PAGE_SIZE);

  const selectCategory = (cat: TechnicalCategory) => {
    onCategoryChange(cat);
    setCurrentPageNum(1);
  };

  const pageNumbers: number[] = [];
  for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar */}
        <Sidebar
          activeCategory={activeCategory}
          onSelectCategory={selectCategory}
          onNavigatePage={onNavigatePage}
          onOpenSpecSheets={onOpenSpecs}
          onEmergencyCall={onEmergencyCall}
          onSupportClick={() => onOpenWhatsApp('Technical support requested for product center items.')}
        />

        {/* Main Products Grid Area */}
        <main className="flex-1 space-y-6">
          {/* Header Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              {activeCategory !== 'all' && (
                <button
                  onClick={() => selectCategory('all')}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#121212] border border-slate-700/80 rounded text-xs font-tech text-slate-300 hover:text-white hover:border-red-600 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to All Catalogue</span>
                </button>
              )}
              <h1 className="text-xl sm:text-2xl font-tech font-extrabold text-white uppercase tracking-wider">
                Product Center | Shop
              </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 text-xs font-mono-code">
              <div className="px-3 py-1.5 bg-[#121212] border border-slate-700/80 rounded text-slate-300 flex items-center space-x-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <span>{filteredProducts.length} Items</span>
              </div>
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {visibleProducts.map((product) => {
              return (
                <div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  className="bg-[#0a0a0a] border border-slate-800/90 rounded-xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between group shadow-lg"
                >
                  {/* Top Image Container */}
                  <div className="relative w-full h-52 sm:h-60 lg:h-56 overflow-hidden bg-[#121212]">
                    {/* Badge */}
                    {product.badge && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 border border-amber-500/60 bg-amber-500/10 text-amber-400 text-[10px] font-mono-code font-bold uppercase rounded tracking-wider">
                          <CheckCircle className="w-2.5 h-2.5" />
                          <span>{product.badge.text}</span>
                        </span>
                      </div>
                    )}

                    {/* Quick View trigger */}
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="absolute top-3 right-3 z-10 p-2 bg-slate-800/80 hover:bg-red-600 text-slate-300 hover:text-white rounded transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    {/* Full-bleed image */}
                    <div
                      onClick={() => onSelectProduct(product)}
                      className="w-full h-full cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4 border-t border-slate-800/70">
                    <div>
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="font-tech font-bold text-white text-base hover:text-red-400 cursor-pointer transition-colors"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono-code mt-0.5">
                        {product.subtitle}
                      </p>
                      {product.capacity && (
                        <span className="inline-flex items-center mt-2 px-2 py-0.5 bg-[#121212] border border-slate-700 text-red-400 text-[10px] font-mono-code font-bold uppercase rounded">
                          {product.capacity}
                        </span>
                      )}
                    </div>

                    {/* Pricing */}
                    <div>
                      <div className="text-lg font-mono-code font-bold text-amber-400 tracking-tight">
                        Ask for Quotation
                      </div>
                      {product.minOrder && (
                        <p className="text-[10px] text-slate-400 font-mono-code">
                          per unit (min order {product.minOrder})
                        </p>
                      )}
                    </div>

                    {/* Stock Status Indicator */}
                    <div className="flex items-center space-x-2 text-[11px] font-mono-code">
                      <span
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: product.stockStatus.color }}
                      />
                      <span className="text-slate-300">
                        {product.stockStatus.status === 'in-stock'
                          ? `In Stock - ${product.stockStatus.location}`
                          : `Low Stock - ${product.stockStatus.location}`}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 space-y-2">
                      <button
                        onClick={() => onRequestQuote(product)}
                        className="w-full py-2 px-3 bg-amber-600 hover:bg-amber-700 text-white font-tech font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center space-x-2 transition-all shadow-md shadow-amber-950/40"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Request Quote</span>
                      </button>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="w-full py-1.5 px-3 bg-[#121212] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 rounded font-tech text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Quotation List</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <div className="pt-8 border-t border-slate-800/80 flex items-center justify-center space-x-2 font-mono-code text-xs">
            <button
              onClick={() => setCurrentPageNum(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-[#121212] hover:bg-slate-800 text-slate-400 hover:text-white rounded transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {pageNumbers.map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPageNum(page)}
                className={`w-8 h-8 rounded flex items-center justify-center font-bold ${
                  currentPage === page
                    ? 'bg-red-600 text-white'
                    : 'bg-[#121212] text-slate-300 hover:bg-slate-800'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPageNum(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 bg-[#121212] hover:bg-slate-800 text-slate-400 hover:text-white rounded transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
