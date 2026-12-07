import React from 'react';
import { Shield, Award, Phone, Mail, FileText, ChevronRight } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenSpecs?: () => void;
  onNavigate?: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenSpecs, onNavigate }) => {
  return (
    <footer className="bg-[#060912] border-t border-[#3b1720] text-slate-400 text-xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand & Licensing */}
          <div className="space-y-4">
            <div className="text-white">
              <span className="font-tech font-extrabold text-lg tracking-wider text-white uppercase block">
                COMMERCIAL FIRE SERVICES
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Comprehensive Fire Protection Solutions You Can Trust. Safeguarding lives and property with advanced industrial systems across Pakistan.
            </p>
            <div className="font-mono-code text-[11px] text-slate-400 space-y-1 pt-2">
              <p>© 2024 Commercial Fire Services.</p>
              <p className="text-slate-400">NTN: 4293841-7</p>
            </div>
          </div>

          {/* Col 2: Certifications */}
          <div className="space-y-3">
            <h4 className="font-tech font-bold text-white uppercase tracking-wider text-xs flex items-center space-x-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>Certifications</span>
            </h4>
            <ul className="space-y-2 text-slate-400 text-xs font-mono-code">
              <li className="hover:text-slate-200 cursor-pointer flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>FPAP — Fire Protection Association of Pakistan</span>
              </li>
              <li className="hover:text-slate-200 cursor-pointer flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>NFPA Compliance</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="font-tech font-bold text-white uppercase tracking-wider text-xs">
              Navigation
            </h4>
            <ul className="space-y-2 text-slate-400 text-xs font-tech uppercase tracking-wide">
              <li>
                <button
                  onClick={() => onNavigate?.('home')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('shop')}
                  className="hover:text-white transition-colors"
                >
                  Product Center
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('services')}
                  className="hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('faq')}
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Direct Inquiries */}
          <div className="space-y-3">
            <h4 className="font-tech font-bold text-white uppercase tracking-wider text-xs flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-red-500" />
              <span>Legal & Contact</span>
            </h4>
            <div className="space-y-2 text-xs">
              <button
                onClick={onOpenPrivacy}
                className="text-slate-400 hover:text-white transition-colors flex items-center space-x-1"
              >
                <FileText className="w-3 h-3 text-slate-500" />
                <span>Privacy Policy & Terms</span>
              </button>
              <div className="pt-2 space-y-1.5 font-mono-code text-[11px]">
                <a
                  href="tel:+922134941940"
                  className="flex items-center space-x-2 text-slate-300 hover:text-red-400 transition-colors"
                >
                  <Phone className="w-3 h-3 text-red-500" />
                  <span>021-34941940</span>
                </a>
                <a
                  href="tel:+923009272585"
                  className="flex items-center space-x-2 text-slate-300 hover:text-red-400 transition-colors"
                >
                  <Phone className="w-3 h-3 text-red-500" />
                  <span>+92 300 9272585</span>
                </a>
                <a
                  href="mailto:commercialfireservices@gmail.com"
                  className="flex items-center space-x-2 text-slate-300 hover:text-red-400 transition-colors break-all"
                >
                  <Mail className="w-3 h-3 text-red-500" />
                  <span>commercialfireservices@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
          <p>© 2024 Commercial Fire Services Pakistan. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <span className="text-emerald-400 flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Operational Systems Active</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
