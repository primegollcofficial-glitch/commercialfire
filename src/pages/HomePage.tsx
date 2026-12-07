import React, { useRef } from 'react';
import {
  FileText,
  Award,
  Flame,
  ArrowRight,
  Bell,
  ShieldCheck,
  Droplets,
} from 'lucide-react';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecs: () => void;
  onEmergencyCall: () => void;
  onOpenWhatsApp: (msg?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenSpecs,
  onEmergencyCall,
  onOpenWhatsApp,
}) => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-[#0a0a0a] via-[#000000] to-[#000000]">
        {/* Background image with dark overlays so the text stays readable */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://res.cloudinary.com/h0krm6ex/image/upload/v1788633234/Gemini_Generated_Image_n6zid2n6zid2n6zi_ampzbw.jpg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/30 via-[#000000]/20 to-[#000000]/30" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[100svh] flex flex-col items-center justify-center text-center py-16">
          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] xl:text-6xl font-black font-tech text-white leading-tight tracking-tight uppercase max-w-4xl">
            COMPREHENSIVE{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-rose-300">
              Fire Protection
            </span>{' '}
            Solutions You Can Trust
          </h1>

          {/* Subheading */}
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-sans mt-6">
            Advanced engineering and industrial-grade reliability for enterprise facility
            managers, safety inspectors, and procurement officers across Pakistan.
          </p>

          {/* CTAs */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              id="hero-emergency-btn"
              onClick={onEmergencyCall}
              className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-tech font-bold text-sm tracking-wider uppercase rounded shadow-xl shadow-red-950/60 flex items-center space-x-2 transition-all group"
            >
              <span>EMERGENCY RESPONSE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-specs-btn"
              onClick={onOpenSpecs}
              className="px-6 py-3.5 bg-[#121b2d] hover:bg-[#18243b] text-slate-200 border border-slate-700 rounded font-tech font-semibold text-sm tracking-wider uppercase flex items-center space-x-2 transition-colors"
            >
              <FileText className="w-4 h-4 text-red-400" />
              <span>VIEW SPECS</span>
            </button>
          </div>

          {/* Quick Trust Tickers */}
          <div className="pt-10 grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-800/90 text-xs font-mono-code text-slate-400 w-full max-w-3xl">
            <div>
              <p className="text-white font-bold font-tech text-lg">24/7</p>
              <p className="text-[11px] text-slate-400">Emergency Dispatch</p>
            </div>
            <div>
              <p className="text-white font-bold font-tech text-lg">100%</p>
              <p className="text-[11px] text-slate-400">Civil Defence Compliant</p>
            </div>
            <div>
              <p className="text-white font-bold font-tech text-lg">Karachi HQ</p>
              <p className="text-[11px] text-slate-400">Serving Pakistan Nationwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Fire Protection Range */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-tech text-white uppercase tracking-wider">
            Complete Fire Protection, One Source
          </h2>
          <p className="text-xs font-mono-code text-slate-400 mt-1">
            Certified equipment and engineered systems for every fire risk
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Range 1: Portable Extinguishers */}
          <div className="group relative bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-4 transition-all hover:border-red-600/60 hover:shadow-lg shadow-md overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="p-3 bg-red-950/50 border border-red-800/60 rounded-lg text-red-400 transition-colors group-hover:bg-red-800/40">
                <Flame className="w-6 h-6" />
              </span>
              <span className="font-mono-code text-[10px] text-red-400 font-bold uppercase tracking-wider">
                Portable
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Fire Extinguishers
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                DCP, CO₂, Halotron, AFFF and water extinguishers from 1kg to 50kg — ISO certified with 5-year shell warranty.
              </p>
            </div>
          </div>

          {/* Range 2: Detection & Alarm Systems */}
          <div className="group relative bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-4 transition-all hover:border-red-600/60 hover:shadow-lg shadow-md overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="p-3 bg-blue-950/50 border border-blue-800/60 rounded-lg text-blue-400 transition-colors group-hover:bg-blue-800/40">
                <Bell className="w-6 h-6" />
              </span>
              <span className="font-mono-code text-[10px] text-blue-400 font-bold uppercase tracking-wider">
                Detection
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Fire Alarm Systems
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Addressable & conventional panels, smoke and heat detectors, call points, sounders and zone indicators.
              </p>
            </div>
          </div>

          {/* Range 3: Fixed Suppression Systems */}
          <div className="group relative bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-4 transition-all hover:border-red-600/60 hover:shadow-lg shadow-md overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="p-3 bg-emerald-950/50 border border-emerald-800/60 rounded-lg text-emerald-400 transition-colors group-hover:bg-emerald-800/40">
                <ShieldCheck className="w-6 h-6" />
              </span>
              <span className="font-mono-code text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                Engineered
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Fixed Suppression
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                FM-200, Novec 1230 and CO₂ total flooding systems engineered to NFPA 12 / NFPA 2001.
              </p>
            </div>
          </div>

          {/* Range 4: Hydrant & Fire Fighting Equipment */}
          <div className="group relative bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-4 transition-all hover:border-red-600/60 hover:shadow-lg shadow-md overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="p-3 bg-amber-950/50 border border-amber-800/60 rounded-lg text-amber-400 transition-colors group-hover:bg-amber-800/40">
                <Droplets className="w-6 h-6" />
              </span>
              <span className="font-mono-code text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                Suppression
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Hydrants & Hoses
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Hydrant cabinets, landing valves, 30m hose reels, branch pipes, foam concentrates and monitors.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-xs uppercase rounded tracking-wider transition-all shadow-lg shadow-red-950/40"
          >
            <span>Browse Product Centre</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onOpenWhatsApp('Hello Commercial Fire Services, I would like a quotation for fire protection equipment.')}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#121212] hover:bg-slate-800 border border-slate-700 text-slate-200 font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors"
          >
            <span>Request a Quote</span>
          </button>
        </div>
      </section>

      {/* Equipment Specs Quick Strip */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-tech font-bold text-xl text-white uppercase tracking-wider">
                Fire Safety Equipment Portfolio
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onNavigate('shop')}
                className="px-4 py-2 bg-[#141e33] hover:bg-red-700 hover:text-white text-slate-300 font-tech text-xs uppercase rounded transition-colors"
              >
                Extinguishers
              </button>
              <button
                onClick={() => onNavigate('suppression')}
                className="px-4 py-2 bg-[#141e33] hover:bg-red-700 hover:text-white text-slate-300 font-tech text-xs uppercase rounded transition-colors"
              >
                Hydrants & Fixed
              </button>
              <button
                onClick={() => onNavigate('shop')}
                className="px-4 py-2 bg-[#141e33] hover:bg-red-700 hover:text-white text-slate-300 font-tech text-xs uppercase rounded transition-colors"
              >
                Sprinklers
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lower Section: Certified Excellence & Strategic Regional Presence */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Certified Excellence */}
          <div className="lg:col-span-6 bg-[#0a0a0a] border border-slate-800/80 rounded-xl p-8 space-y-6">
            <h3 className="text-xl font-tech font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Award className="w-5 h-5 text-red-500" />
              <span>Certified Excellence</span>
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Rigorous adherence to international and local safety standards. Our operational protocols
              are audited to ensure fail-safe reliability in critical moments.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-[#121212] border border-slate-700/60 rounded text-center">
                <p className="font-tech font-bold text-red-400 text-xs uppercase">FPAP</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Fire Protection Association of Pakistan</p>
              </div>
              <div className="p-3 bg-[#121212] border border-slate-700/60 rounded text-center">
                <p className="font-tech font-bold text-emerald-400 text-xs uppercase">NFPA COMPLIANT</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Codes 10, 13, 2001</p>
              </div>
            </div>
          </div>

          {/* Right: Strategic Regional Presence */}
          <div className="lg:col-span-6 bg-[#0a0a0a] border-l-4 border-l-red-600 border border-slate-800/80 rounded-xl p-8 space-y-5">
            <h3 className="text-xl font-tech font-bold text-white uppercase tracking-wider">
              Strategic Regional Presence
            </h3>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong className="font-tech text-white">Plot No. 93, Iqbal Colony, Near Teen Hatti.</strong>
              <span className="block text-slate-400 mt-1">
                Headquartered in Karachi, serving enterprise life-safety operations nationwide.
              </span>
            </p>
            <div className="rounded-lg overflow-hidden border border-slate-800">
              <iframe
                src="https://maps.google.com/maps?q=24.891777,67.045921&z=15&output=embed"
                title="Commercial Fire Services Location - Plot 93 Iqbal Colony Near Teen Hatti"
                className="w-full h-72 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href="https://maps.app.goo.gl/D7jhjQDHtuRtxDV29"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-mono-code text-red-400 hover:text-red-300 transition-colors"
            >
              <span>View on Google Maps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
