import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  ShoppingCart,
  Menu,
  X,
} from 'lucide-react';
import { PageId } from '../types';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenWhatsApp: (defaultMessage?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  onOpenWhatsApp,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'shop', label: 'Product' },
    { id: 'services', label: 'Services' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  const isNavActive = (id: PageId) =>
    currentPage === id ||
    (id === 'shop' && currentPage === 'product-detail') ||
    (id === 'services' && ['suppression', 'amc', 'risk'].includes(currentPage));

  const handleNav = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#000000] border-b border-[#1F2937]">
      {/* Single Unified Header Row */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5">
          {/* Left Section: Brand + Nav Links */}
          <div className="flex items-center min-w-0 flex-1 overflow-hidden">
            {/* Brand Group */}
            <div
              id="brand-logo"
              onClick={() => handleNav('home')}
              className="flex items-center cursor-pointer group select-none shrink-0 gap-2 sm:gap-4 min-w-0"
            >
              <img
                src="https://res.cloudinary.com/h0krm6ex/image/upload/v1788633912/Gemini_Generated_Image_2rg0d02rg0d02rg0-removebg-preview_cpsdds.png"
                alt="Commercial Fire Services"
                className="h-14 sm:h-20 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
              <span className="text-sm sm:text-lg font-extrabold tracking-wider text-white font-tech group-hover:text-red-400 transition-colors truncate min-w-0">
                COMMERCIAL FIRE SERVICES
              </span>
            </div>

            {/* Main Navigation Links - Glassmorphic Pill Capsule (same row) */}
            <nav
              className="hidden xl:flex items-center ml-8 xl:ml-10 rounded-full px-4 py-1.5"
              style={{
                gap: '1.25rem',
                background: 'rgba(18, 18, 20, 0.65)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                boxShadow:
                  'inset 0 1px 1px rgba(255, 255, 255, 0.2), 0 8px 24px rgba(0, 0, 0, 0.45)',
                position: 'relative',
              }}
            >
              {/* Metallic ambient sheen overlay */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 35%, rgba(255,255,255,0) 70%)',
                }}
              />
              {navItems.map((item) => {
                const isActive = isNavActive(item.id);
                return (
                  <button
                    key={item.id}
                    id={`nav-${item.id}`}
                    onClick={() => handleNav(item.id)}
                    className={`relative z-10 py-1.5 px-2 font-medium tracking-wide uppercase transition-colors text-[13px] rounded-full ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-2 right-2 h-[2px] bg-red-600 rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Section: Utility Icons + CTA */}
          <div className="flex items-center shrink-0 ml-3 sm:ml-4 xl:ml-6 gap-3 sm:gap-4">
            {/* Phone */}
            <a
              id="header-phone-link"
              href="tel:+923009272585"
              className="hidden md:flex p-2 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors"
              title="Call Helpline: +92 300 9272585"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Email */}
            <a
              id="header-email-link"
              href="mailto:commercialfireservices@gmail.com"
              className="hidden md:flex p-2 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors"
              title="Email: commercialfireservices@gmail.com"
            >
              <Mail className="w-4 h-4" />
            </a>

            {/* Quotation List Icon */}
            <button
              id="header-cart-btn"
              onClick={() => handleNav('cart')}
              className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors"
              title="Quotation List"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white font-mono-code font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-black">
                  {cartCount}
                </span>
              )}
            </button>

            {/* WhatsApp Quote Button */}
            <button
              id="header-whatsapp-btn"
              onClick={() => onOpenWhatsApp('Hello, I would like to request an official quotation for industrial fire protection equipment.')}
              className="hidden lg:flex items-center px-4 py-2 bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold text-xs tracking-wider uppercase rounded-md transition-all shadow-md shadow-red-950/40"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current mr-2" />
              <span>WhatsApp Quote</span>
            </button>

            {/* Mobile hamburger fallback */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-slate-300 hover:text-white active:bg-slate-800/60 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#000000] border-b border-slate-800 px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`text-left py-3 px-3 rounded font-tech text-sm uppercase tracking-wide ${
                  isNavActive(item.id)
                    ? 'bg-red-900/40 text-red-400 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:+923009272585"
                className="flex items-center justify-center gap-2 py-3 px-3 bg-[#121212] hover:bg-slate-800 text-slate-300 text-xs font-tech uppercase tracking-wider rounded font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </a>
              <a
                href="mailto:commercialfireservices@gmail.com"
                className="flex items-center justify-center gap-2 py-3 px-3 bg-[#121212] hover:bg-slate-800 text-slate-300 text-xs font-tech uppercase tracking-wider rounded font-semibold"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
            <button
              onClick={() => onOpenWhatsApp()}
              className="w-full py-3 bg-red-700 text-white font-tech text-xs uppercase rounded text-center font-semibold"
            >
              WhatsApp Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
