import React from 'react';
import { Shield, Award, Users, CheckCircle2, Factory, Flame, ChevronRight, Phone, FileText } from 'lucide-react';
import { PageId } from '../types';

interface AboutUsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenWhatsApp: (msg?: string) => void;
  onOpenSpecs: () => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({
  onNavigate,
  onOpenWhatsApp,
  onOpenSpecs,
}) => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#0a0a0a] to-[#000000] border border-slate-800 rounded-2xl p-8 sm:p-12 overflow-hidden shadow-2xl">
        {/* Background image with dark overlay so the text stays readable */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://res.cloudinary.com/h0krm6ex/image/upload/v1788638140/Gemini_Generated_Image_90zo5g90zo5g90zo_1_ttsy89.jpg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/40 via-[#0a1120]/40 to-[#000000]/40" />

        <div className="relative max-w-3xl space-y-5">
          <h1 className="text-3xl sm:text-5xl font-extrabold font-tech text-white uppercase tracking-tight">
            ABOUT COMMERCIAL FIRE SERVICES
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Commercial Fire Services (CFS) is Pakistan's premier industrial life-safety and fire protection organization. We engineer, deploy, and maintain advanced fire suppression infrastructure and certified extinguishing equipment safeguarding high-risk enterprises nationwide.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('services')}
              className="px-6 py-3 bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-xs uppercase tracking-wider rounded transition-colors shadow-lg shadow-red-950/40"
            >
              Explore Services
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 bg-[#121212] hover:bg-slate-800 border border-slate-700 text-slate-200 font-tech font-bold text-xs uppercase tracking-wider rounded transition-colors"
            >
              Contact Engineering Team
            </button>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-8 space-y-4">
          <div className="flex items-center space-x-3 text-red-500">
            <Shield className="w-6 h-6" />
            <h2 className="text-xl font-tech font-bold text-white uppercase tracking-wider">
              Our Mission
            </h2>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            To provide uncompromised life-safety and asset protection through international-grade fire safety equipment, NFPA-aligned fixed suppression designs, and meticulous cylinder re-qualification. We empower safety managers and facility directors with certified technology to neutralize thermal and toxic hazards before escalation.
          </p>
        </div>

        <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-8 space-y-4">
          <div className="flex items-center space-x-3 text-amber-500">
            <Award className="w-6 h-6" />
            <h2 className="text-xl font-tech font-bold text-white uppercase tracking-wider">
              Our Vision
            </h2>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            To set the national standard for fire prevention and rescue engineering across Pakistan. By combining certified technical workshops, computer-aided hydraulic flow calculations, and continuous technician training, we deliver zero-failure safety architectures for critical industrial infrastructure.
          </p>
        </div>
      </section>

      {/* Core Engineering Disciplines */}
      <section className="space-y-6">
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-2xl font-tech font-extrabold text-white uppercase tracking-wider">
            Core Operational Competencies
          </h2>
          <p className="text-xs text-slate-400 font-mono-code mt-1">
            Standardized against NFPA, ISO 9001:2015, and Pakistan Civil Defence regulations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-3">
            <h3 className="font-tech font-bold text-white text-base uppercase">
              Engineered Fixed Suppression
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Design and commissioning of total-flooding clean agent systems (FM-200, Novec 1230), CO2 industrial deluge, and wet-chemical kitchen hood suppressions tailored for mission-critical IT hubs and manufacturing plants.
            </p>
          </div>

          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-3">
            <h3 className="font-tech font-bold text-white text-base uppercase">
              Certified Refilling & Hydro-Testing
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              High-pressure hydrostatic testing rigs up to 30 bar, zero-moisture chemical powder transfer, and high-purity nitrogen charging benches ensuring cylinder integrity and Civil Defence certification compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Industrial Sectors Protected */}
      <section className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-8 space-y-6">
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-2xl font-tech font-extrabold text-white uppercase tracking-wider">
            Industrial Sectors We Safeguard
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Over two decades of proven reliability protecting Pakistan's core commercial facilities.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
          <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg">
            <Factory className="w-6 h-6 text-red-400 mx-auto mb-2" />
            <p className="font-tech font-bold text-white text-xs uppercase">Textiles & Apparel</p>
          </div>
          <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg">
            <Flame className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <p className="font-tech font-bold text-white text-xs uppercase">Petrochemical</p>
          </div>
          <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg">
            <Shield className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="font-tech font-bold text-white text-xs uppercase">Data Centers</p>
          </div>
          <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg">
            <Award className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <p className="font-tech font-bold text-white text-xs uppercase">Pharmaceutical</p>
          </div>
          <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg">
            <Users className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <p className="font-tech font-bold text-white text-xs uppercase">Commercial Ports</p>
          </div>
          <div className="p-4 bg-[#121212] border border-slate-800/80 rounded-lg">
            <CheckCircle2 className="w-6 h-6 text-rose-400 mx-auto mb-2" />
            <p className="font-tech font-bold text-white text-xs uppercase">Distribution Hubs</p>
          </div>
        </div>
      </section>

      {/* Compliance & Standards Benchmarks */}
      <section className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-8 space-y-6">
        <h2 className="text-xl font-tech font-bold text-white uppercase tracking-wider">
          Licensing, Standards & Compliance
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-code">
          <div className="p-4 bg-[#121212] border border-slate-800 rounded">
            <p className="font-tech font-bold text-red-400 text-sm uppercase">FPAP</p>
            <p className="text-slate-300 mt-1">
              Fire Protection Association of Pakistan (Registered under the Societies Registration Act XXI of 1860, KAR No. 696 of 1999)
            </p>
          </div>
          <div className="p-4 bg-[#121212] border border-slate-800 rounded">
            <p className="font-tech font-bold text-blue-400 text-sm uppercase">NFPA CODES</p>
            <p className="text-slate-300 mt-1">Strict Adherence to NFPA 10, 12, 101 & 2001</p>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-gradient-to-r from-red-950/40 via-[#121212] to-[#0a0a0a] border border-red-900/50 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="font-tech font-bold text-xl text-white uppercase tracking-wider">
            Ready to Upgrade Your Facility Safety Infrastructure?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
            Consult directly with our technical audit specialists or request an official equipment quotation.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors"
          >
            Contact Us
          </button>
          <button
            onClick={() => onOpenWhatsApp('Hello, I am interested in learning more about Commercial Fire Services capabilities.')}
            className="px-5 py-2.5 bg-[#121212] hover:bg-slate-800 border border-slate-700 text-slate-200 font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors"
          >
            WhatsApp Inquiries
          </button>
        </div>
      </section>
    </div>
  );
};
