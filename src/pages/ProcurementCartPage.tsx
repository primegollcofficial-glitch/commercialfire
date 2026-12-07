import React from 'react';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  FileSpreadsheet,
} from 'lucide-react';
import { CartItem, PageId } from '../types';

interface ProcurementCartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onRequestRFQ: (items: { title: string; qty: number }[]) => void;
  onNavigate: (page: PageId) => void;
}

export const ProcurementCartPage: React.FC<ProcurementCartPageProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onRequestRFQ,
  onNavigate,
}) => {
  const handleRequestRFQClick = () => {
    const summary = cart.map((i) => ({
      title: i.product.name,
      qty: i.quantity,
    }));
    onRequestRFQ(summary);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#121212] border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-tech font-bold text-white uppercase tracking-wider">
          Quotation List Is Empty
        </h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          No items added yet. Add products to your quotation list to request an official
          quotation for fire safety equipment.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-tech font-bold text-xs uppercase tracking-wider rounded"
        >
          Explore Product Center
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
        <div className="w-9 h-9 rounded-lg bg-red-700/30 border border-red-600/50 flex items-center justify-center text-red-400">
          <ShoppingCart className="w-5 h-5" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-tech font-extrabold text-white uppercase tracking-wider">
          Quotation List
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Quotation Items */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden shadow-lg">
            {/* Mobile card list (visible on small screens) */}
            <div className="divide-y divide-slate-800 lg:hidden">
              {cart.map((item) => (
                <div key={item.id} className="p-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded object-cover border border-slate-800 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-tech font-bold text-white text-sm leading-snug">
                        {item.product.name}
                      </p>
                      <span className="inline-block mt-1 text-[10px] font-bold text-amber-400 uppercase">
                        PRICE ON REQUEST
                      </span>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-slate-500 hover:text-red-400 p-2 transition-colors shrink-0"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase mb-1">Qty</p>
                      <div className="inline-flex items-center border border-slate-700 bg-[#121212] rounded">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                          }
                          className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center text-sm font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop table (visible on large screens) */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left text-xs font-mono-code">
                <thead className="bg-[#121212] text-slate-400 border-b border-slate-800 uppercase text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4">Item Specification</th>
                    <th className="py-3.5 px-3 text-center">Qty</th>
                    <th className="py-3.5 px-3 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {cart.map((item) => (
                    <tr key={item.id} className="hover:bg-[#121212] transition-colors">
                      {/* Item Spec */}
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded object-cover border border-slate-800 shrink-0"
                          />
                          <div>
                            <p className="font-tech font-bold text-white text-sm">
                              {item.product.name}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {item.product.subtitle}
                            </p>
                            <span className="inline-block mt-1 text-[10px] font-bold text-amber-400 uppercase">
                              PRICE ON REQUEST
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Qty Stepper */}
                      <td className="py-4 px-3 text-center">
                        <div className="inline-flex items-center border border-slate-700 bg-[#121212] rounded">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                            }
                            className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      {/* Remove Action */}
                      <td className="py-4 px-3 text-right">
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-slate-500 hover:text-red-400 p-2 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: RFQ Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-5 shadow-xl">
            <h3 className="font-tech font-bold text-white text-base uppercase tracking-wider pb-3 border-b border-slate-800">
              Quotation Request
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed">
              Add the items you need to this list, then submit an official RFQ. Our engineering
              sales division will dispatch a formal quotation, including pricing and
              availability, within 4 hours.
            </p>

            <div className="text-xs font-mono-code text-slate-400 space-y-2">
              <div className="flex justify-between">
                <span>Items In List:</span>
                <span className="text-white font-semibold">{cart.length}</span>
              </div>
            </div>

            <div className="pt-3 space-y-3">
              <button
                id="btn-request-rfq"
                onClick={handleRequestRFQClick}
                className="w-full py-3 px-4 bg-red-600 hover:bg-red-500 text-white font-tech font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center space-x-2 transition-all shadow-lg shadow-red-950/50 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Request Official RFQ</span>
              </button>
            </div>

            {/* Encrypted Note */}
            <div className="pt-3 border-t border-slate-800 flex items-start space-x-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>
                All inquiries are handled confidentially and compliant with Pakistan
                commercial procurement standards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};