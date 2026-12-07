import React from 'react';
import {
  ShieldAlert,
  ArrowRight,
  Cloud,
  Droplets,
  Utensils,
  CheckCircle,
  Cpu,
  Layers,
  FileText,
} from 'lucide-react';
import { PageId } from '../types';

interface SuppressionSystemsPageProps {
  onNavigatePage: (page: PageId) => void;
  onOpenSpecs: () => void;
  onOpenWhatsApp: (msg?: string) => void;
  onRequestSurvey: () => void;
}

export const SuppressionSystemsPage: React.FC<SuppressionSystemsPageProps> = ({
  onNavigatePage,
  onOpenSpecs,
  onOpenWhatsApp,
  onRequestSurvey,
}) => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0a0a0a] to-[#000000] border border-slate-800 rounded-2xl p-8 sm:p-12 overflow-hidden shadow-2xl relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-3xl sm:text-5xl font-extrabold font-tech text-white uppercase tracking-tight">
              Fixed Suppression Systems
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Engineered for critical environments where water-based suppression is not viable.
              Our clean agent and localized suppression systems protect high-value assets and
              ensure rapid extinguishment with minimal downtime.
            </p>

            <div className="pt-2">
              <button
                onClick={onRequestSurvey}
                className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-tech font-bold text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-xl shadow-red-950/50 flex items-center space-x-2 transition-all group"
              >
                <span>Request Installation Survey</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl relative h-64 sm:h-80 lg:h-[336px] group">
              <img
                src="/src/assets/images/gas_suppression_bank_1788382611431.jpg"
                alt="Clean Agent Gas Suppression Cylinder Bank"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-[#000000]/90 backdrop-blur-md p-3 rounded-lg border border-slate-800 text-xs font-mono-code flex justify-between items-center text-slate-300">
                <span className="font-tech uppercase text-red-400 font-bold">FM-200 & NOVEC CYLINDER BANK</span>
                <span className="text-emerald-400 font-bold flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>DISCHARGE READY</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Architectures */}
      <section className="space-y-6">
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-xl sm:text-2xl font-tech font-extrabold text-white uppercase tracking-wider">
            System Architectures
          </h2>
          <p className="text-xs text-slate-400 font-mono-code mt-1">
            Engineered against NFPA 2001, NFPA 12, and NFPA 96 codes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: FM-200 */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between hover:border-red-600/60 transition-all shadow-lg group">
            <div className="h-40 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://res.cloudinary.com/h0krm6ex/image/upload/v1788982398/Gemini_Generated_Image_h0sgcph0sgcph0sg_dzdnyg.jpg"
                alt="FM-200 Server Room"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-red-950/80 border border-red-800/60 flex items-center justify-center text-red-400">
                <Cloud className="w-5 h-5" />
              </div>
            </div>
            <div className="p-5 pt-3 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-tech font-bold text-white text-base uppercase">
                  FM-200® Total Flooding
                </h3>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  Clean agent gaseous suppression for occupied server spaces. Rapid extinguishing in under 10 seconds with zero particulate residue.
                </p>
                <div className="pt-2">
                  <span className="text-[10px] font-mono-code text-slate-500 uppercase block font-bold mb-0.5">
                    APPLICATIONS:
                  </span>
                  <p className="text-[11px] font-mono-code text-slate-300">
                    Data Centers, Telecom, Control Rooms
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenSpecs}
                className="w-full py-2 bg-[#121212] hover:bg-red-700 hover:text-white text-slate-300 rounded font-tech text-xs uppercase tracking-wider transition-colors"
              >
                View Specs
              </button>
            </div>
          </div>

          {/* Card 2: Novec 1230 */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between hover:border-red-600/60 transition-all shadow-lg group">
            <div className="h-40 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://res.cloudinary.com/h0krm6ex/image/upload/v1788982551/Gemini_Generated_Image_8jzu7h8jzu7h8jzu_mvdspa.jpg"
                alt="Novec 1230 Sensitive Electronics"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-blue-950/80 border border-blue-800/60 flex items-center justify-center text-blue-400">
                <Droplets className="w-5 h-5" />
              </div>
            </div>
            <div className="p-5 pt-3 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-tech font-bold text-white text-base uppercase">
                  Novec™ 1230 Fluid
                </h3>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  Advanced fluoroketone fluid with zero ozone depletion and &lt;1 GWP. High safety margins for critical electronics and archives.
                </p>
                <div className="pt-2">
                  <span className="text-[10px] font-mono-code text-slate-500 uppercase block font-bold mb-0.5">
                    APPLICATIONS:
                  </span>
                  <p className="text-[11px] font-mono-code text-slate-300">
                    Archives, Medical Labs, Clean Rooms
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenSpecs}
                className="w-full py-2 bg-[#121212] hover:bg-red-700 hover:text-white text-slate-300 rounded font-tech text-xs uppercase tracking-wider transition-colors"
              >
                View Specs
              </button>
            </div>
          </div>

          {/* Card 3: Kitchen Hood */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between hover:border-red-600/60 transition-all shadow-lg group">
            <div className="h-40 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://res.cloudinary.com/h0krm6ex/image/upload/v1788982579/Gemini_Generated_Image_85z6lg85z6lg85z6_sew7ap.jpg"
                alt="Commercial Kitchen Hood Suppression"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-amber-950/80 border border-amber-800/60 flex items-center justify-center text-amber-400">
                <Utensils className="w-5 h-5" />
              </div>
            </div>
            <div className="p-5 pt-3 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-tech font-bold text-white text-base uppercase">
                  Kitchen Hood Systems
                </h3>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  Wet chemical potassium solution engineered for commercial cooking appliances and ductwork. Rapid saponification extinguishes burning oils instantly.
                </p>
                <div className="pt-2">
                  <span className="text-[10px] font-mono-code text-slate-500 uppercase block font-bold mb-0.5">
                    APPLICATIONS:
                  </span>
                  <p className="text-[11px] font-mono-code text-slate-300">
                    Hotel Kitchens, Food Courts, Bakeries
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenSpecs}
                className="w-full py-2 bg-[#121212] hover:bg-red-700 hover:text-white text-slate-300 rounded font-tech text-xs uppercase tracking-wider transition-colors"
              >
                View Specs
              </button>
            </div>
          </div>

          {/* Card 4: CO2 Total Flooding */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between hover:border-red-600/60 transition-all shadow-lg group">
            <div className="h-40 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://res.cloudinary.com/h0krm6ex/image/upload/v1788982585/Gemini_Generated_Image_l5f8cyl5f8cyl5f8_is86uj.jpg"
                alt="CO2 High Pressure Industrial Vault Flooding"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-purple-950/80 border border-purple-800/60 flex items-center justify-center text-purple-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
            </div>
            <div className="p-5 pt-3 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-tech font-bold text-white text-base uppercase">
                  CO2 High-Pressure Flooding
                </h3>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  High-pressure total flooding for normally unmanned industrial enclosures. Displaces oxygen rapidly to quench high-voltage electrical equipment.
                </p>
                <div className="pt-2">
                  <span className="text-[10px] font-mono-code text-slate-500 uppercase block font-bold mb-0.5">
                    APPLICATIONS:
                  </span>
                  <p className="text-[11px] font-mono-code text-slate-300">
                    Generator Vaults, Transformers, Paint Booths
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenSpecs}
                className="w-full py-2 bg-[#121212] hover:bg-red-700 hover:text-white text-slate-300 rounded font-tech text-xs uppercase tracking-wider transition-colors"
              >
                View Specs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparative Specifications Table */}
      <section className="space-y-4">
        <div className="pb-2 border-b border-slate-800">
          <h2 className="text-xl font-tech font-extrabold text-white uppercase tracking-wider">
            Comparative Specifications
          </h2>
        </div>

        <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono-code">
              <thead className="bg-[#121212] text-slate-400 border-b border-slate-800 uppercase text-[11px]">
                <tr>
                  <th className="py-3.5 px-6">Agent Type</th>
                  <th className="py-3.5 px-6">Discharge Time</th>
                  <th className="py-3.5 px-6">Ozone Depletion</th>
                  <th className="py-3.5 px-6">Primary Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                <tr className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-6 font-tech font-bold text-white text-sm">FM-200®</td>
                  <td className="py-4 px-6 text-slate-300">&lt; 10 Seconds</td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/50 text-amber-400 rounded text-[10px] font-bold">
                      Zero
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-300">Occupied Tech Spaces</td>
                </tr>
                <tr className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-6 font-tech font-bold text-white text-sm">Novec™ 1230</td>
                  <td className="py-4 px-6 text-slate-300">&lt; 10 Seconds</td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/50 text-amber-400 rounded text-[10px] font-bold">
                      Zero
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-300">High-Value Archives / Green Tech</td>
                </tr>
                <tr className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-6 font-tech font-bold text-white text-sm">CO2 Flooding</td>
                  <td className="py-4 px-6 text-slate-300">60 Seconds</td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/50 text-amber-400 rounded text-[10px] font-bold">
                      Zero
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-300">Unoccupied Industrial Spaces</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
