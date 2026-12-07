import React from 'react';
import { X, Shield } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0a0a0a] border border-slate-700 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          <Shield className="w-6 h-6 text-red-500" />
          <h3 className="font-tech font-bold text-white text-lg uppercase">
            Commercial Fire Services | Compliance & Privacy
          </h3>
        </div>

        <div className="space-y-3 text-xs text-slate-300 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
          <p>
            <strong>Civil Defence Standards:</strong> Commercial Fire Services operates strictly
            in accordance with the statutory mandates of the Pakistan Civil Defence Directorate,
            the National Fire Protection Association (NFPA), and ISO 9001:2015 Quality Management
            Systems.
          </p>
          <p>
            <strong>Corporate Data Confidentiality:</strong> All facility schematics, CAD egress
            blueprints, and proprietary manufacturing plant data submitted during site surveys or
            tender procurement RFQs are protected under strict non-disclosure obligations.
          </p>
          <p>
            <strong>Procurement & Tax Compliance:</strong> Tax invoices, NTN references (NTN:
            4293841-7), and STRN disclosures comply with Federal Board of Revenue (FBR) standard
            sales tax rules for commercial safety hardware.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2 bg-red-600 hover:bg-red-500 text-white rounded font-tech text-xs uppercase"
        >
          Accept & Close
        </button>
      </div>
    </div>
  );
};
