import React from 'react';
import { X, FileText, Download, CheckCircle, Shield } from 'lucide-react';

interface SpecSheetsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SpecSheetsModal: React.FC<SpecSheetsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sheets = [
    {
      title: '6KG DCP Portable Fire Extinguisher (Gloria Standard)',
      code: 'CFS-DS-DCP06',
      standard: 'ISO 9001 / EN3-7 / NFPA 10',
      size: '1.8 MB',
    },
    {
      title: 'FM-200® Clean Agent Suppression System Engineering Guide',
      code: 'CFS-DS-FM200',
      standard: 'NFPA 2001 / ISO 14520',
      size: '4.2 MB',
    },
    {
      title: 'Novec™ 1230 Sustainable Clean Agent Suppression',
      code: 'CFS-DS-NOVEC',
      standard: 'UL Listed / FM Approved',
      size: '2.9 MB',
    },
    {
      title: 'Pendent & Upright Automatic Sprinkler Heads Spec Sheet',
      code: 'CFS-DS-SPRINK',
      standard: 'NFPA 13 / UL 199',
      size: '1.2 MB',
    },
    {
      title: 'Annual Maintenance Contract (AMC) Refill & Testing Protocols',
      code: 'CFS-DS-AMC01',
      standard: 'Pak Civil Defence Standard Operating Procedures',
      size: '2.1 MB',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0a0a0a] border border-slate-700/80 rounded-xl max-w-2xl w-full p-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center text-white">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-tech font-bold text-white uppercase tracking-wider">
              Technical Specification Sheets
            </h3>
            <p className="text-xs text-slate-400 font-mono-code">
              Engineering Whitepapers & Compliance Datasheets
            </p>
          </div>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {sheets.map((s, idx) => (
            <div
              key={idx}
              className="p-3 bg-[#10192e] border border-slate-800 rounded-lg flex items-center justify-between hover:border-slate-700 transition-colors"
            >
              <div className="space-y-1">
                <h4 className="font-tech font-semibold text-white text-xs">{s.title}</h4>
                <div className="flex items-center space-x-3 text-[11px] font-mono-code text-slate-400">
                  <span className="text-red-400 font-medium">{s.code}</span>
                  <span>•</span>
                  <span>{s.standard}</span>
                  <span>•</span>
                  <span className="text-slate-400">{s.size}</span>
                </div>
              </div>
              <button
                onClick={() => alert(`Downloading specification datasheet: ${s.code}.pdf`)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-red-700 text-white rounded text-xs font-mono-code flex items-center space-x-1.5 transition-colors shrink-0 ml-3"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center space-x-1.5 text-emerald-400 font-mono-code text-[11px]">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Authenticated with Civil Defence Seals</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded font-tech text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
