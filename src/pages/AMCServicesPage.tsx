import React, { useState } from 'react';
import {
  ShieldCheck,
  Calendar,
  FileDown,
  Cloud,
  Wind,
  Droplets,
  Shield,
  Plus,
  Minus,
  CheckCircle2,
  AlertTriangle,
  Clock,
  MapPin,
  FileText,
} from 'lucide-react';
import { RefillConfig } from '../types';

interface AMCServicesPageProps {
  onOpenSpecs: () => void;
  onOpenWhatsApp: (msg?: string) => void;
}

export const AMCServicesPage: React.FC<AMCServicesPageProps> = ({
  onOpenSpecs,
  onOpenWhatsApp,
}) => {
  const [config, setConfig] = useState<RefillConfig>({
    facilityLocation: 'karachi',
    extinguishingAgent: 'dcp',
    cylinderWeight: '6 KG',
    quantity: 5,
    hydroTesting: true,
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingFacility, setBookingFacility] = useState('');
  const [bookingDate, setBookingDate] = useState('');

  // Unit rate calculations based on agent and weight
  const getAgentRate = () => {
    const weightNum = parseInt(config.cylinderWeight) || 6;
    switch (config.extinguishingAgent) {
      case 'dcp':
        return weightNum * 416.6; // 6kg is ~2,500
      case 'co2':
        return weightNum * 750;
      case 'afff':
        return weightNum * 600;
      case 'clean-agent':
        return weightNum * 1800;
      default:
        return 2500;
    }
  };

  const agentRatePerUnit = Math.round(getAgentRate());
  const agentTotal = agentRatePerUnit * config.quantity;

  const hydroTestPerUnit = config.hydroTesting ? 1500 : 0;
  const hydroTotal = hydroTestPerUnit * config.quantity;

  const logistics = 1200;

  const preGst = agentTotal + hydroTotal + logistics;
  const gst = Math.round(preGst * 0.18);
  const estimatedTotal = preGst + gst;

  const getAgentLabel = () => {
    switch (config.extinguishingAgent) {
      case 'dcp':
        return 'DCP';
      case 'co2':
        return 'CO2';
      case 'afff':
        return 'AFFF FOAM';
      case 'clean-agent':
        return 'CLEAN AGENT';
    }
  };

  const handleBookPickup = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `AMC-PU-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
    setBookingConfirmed(true);
    setShowBookingModal(false);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="space-y-3 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-tech text-white uppercase tracking-tight">
          Interactive Refill Estimator & AMC Service
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Calculate precise refilling costs, schedule on-site hydro-testing, and manage your
          Annual Maintenance Contracts with technical precision.
        </p>
      </div>

      {bookingConfirmed && (
        <div className="bg-[#0a0a0a] border border-emerald-600/70 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center space-x-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 shrink-0" />
            <div>
              <h4 className="font-tech font-bold text-white text-base">
                Refill & Testing Pickup Scheduled!
              </h4>
              <p className="text-xs font-mono-code text-slate-300">
                Service Order Ref: <span className="text-red-400 font-bold">{bookingRef}</span> | Facility: {bookingFacility} | Date: {bookingDate || 'Priority Dispatch'}
              </p>
            </div>
          </div>
          <button
            onClick={() =>
              onOpenWhatsApp(
                `Regarding Refill Booking Ref: ${bookingRef} for ${config.quantity} units of ${config.cylinderWeight} ${getAgentLabel()}. Facility: ${bookingFacility}`
              )
            }
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-tech text-xs uppercase shrink-0"
          >
            Track in WhatsApp
          </button>
        </div>
      )}

      {/* Estimator Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Configuration Specs */}
        <div className="lg:col-span-7 bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-8 shadow-xl">
          <h3 className="font-tech font-bold text-white text-base uppercase tracking-wider pb-3 border-b border-slate-800 flex items-center justify-between">
            <span>Configuration Specs</span>
            <span className="text-xs text-red-400 font-mono-code">CIVIL DEFENCE TESTED</span>
          </h3>

          {/* 01 FACILITY LOCATION */}
          <div className="space-y-3">
            <label className="block text-xs font-mono-code text-slate-300 uppercase tracking-wider">
              01 FACILITY LOCATION:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-tech">
              {[
                { id: 'karachi', label: 'Karachi', sub: 'HQ HUB' },
              ].map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setConfig({ ...config, facilityLocation: loc.id as any })}
                  className={`p-3 rounded border text-left transition-all ${
                    config.facilityLocation === loc.id
                      ? 'bg-red-950/60 border-red-600 text-white shadow-md'
                      : 'bg-[#121212] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <p className="font-bold">{loc.label}</p>
                  <p className="text-[10px] text-slate-400 font-mono-code">{loc.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 02 EXTINGUISHING AGENT */}
          <div className="space-y-3">
            <label className="block text-xs font-mono-code text-slate-300 uppercase tracking-wider">
              02 EXTINGUISHING AGENT:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-tech">
              {[
                { id: 'dcp', label: 'DCP Powder', icon: Cloud },
                { id: 'co2', label: 'CO2 Gas', icon: Wind },
                { id: 'afff', label: 'AFFF Foam', icon: Droplets },
                { id: 'clean-agent', label: 'Clean Agent', icon: Shield },
              ].map((ag) => {
                const Icon = ag.icon;
                const isSelected = config.extinguishingAgent === ag.id;
                return (
                  <button
                    key={ag.id}
                    onClick={() => setConfig({ ...config, extinguishingAgent: ag.id as any })}
                    className={`p-3 rounded border flex flex-col items-center justify-center space-y-2 transition-all ${
                      isSelected
                        ? 'bg-red-950/60 border-red-600 text-white shadow-md'
                        : 'bg-[#121212] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-red-400' : 'text-slate-400'}`} />
                    <span className="font-bold text-center text-[11px]">{ag.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 03 CAPACITY & VOLUME */}
          <div className="space-y-3">
            <label className="block text-xs font-mono-code text-slate-300 uppercase tracking-wider">
              03 CAPACITY & VOLUME:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] font-mono-code text-slate-400 block mb-1">
                  Cylinder Weight
                </span>
                <select
                  value={config.cylinderWeight}
                  onChange={(e) => setConfig({ ...config, cylinderWeight: e.target.value })}
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 font-mono-code"
                >
                  <option value="1 KG">1 KG Compact</option>
                  <option value="2 KG">2 KG Vehicle</option>
                  <option value="4 KG">4 KG Standard</option>
                  <option value="6 KG">6 KG Commercial (Default)</option>
                  <option value="9 KG">9 KG Industrial</option>
                  <option value="25 KG">25 KG Trolley Unit</option>
                  <option value="50 KG">50 KG Heavy Trolley</option>
                </select>
              </div>

              <div>
                <span className="text-[11px] font-mono-code text-slate-400 block mb-1">
                  Unit Quantity
                </span>
                <div className="flex items-center border border-slate-700 bg-[#121212] rounded px-1 py-0.5">
                  <button
                    onClick={() =>
                      setConfig({ ...config, quantity: Math.max(1, config.quantity - 1) })
                    }
                    className="p-1.5 hover:bg-slate-700 text-slate-400 hover:text-white rounded"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="flex-1 text-center font-mono-code font-bold text-white text-sm">
                    {config.quantity}
                  </span>
                  <button
                    onClick={() => setConfig({ ...config, quantity: config.quantity + 1 })}
                    className="p-1.5 hover:bg-slate-700 text-slate-400 hover:text-white rounded"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Hydro-testing Checkbox */}
          <div className="p-4 bg-[#121212] border border-slate-700/80 rounded-lg flex items-start space-x-3 cursor-pointer"
            onClick={() => setConfig({ ...config, hydroTesting: !config.hydroTesting })}
          >
            <input
              type="checkbox"
              checked={config.hydroTesting}
              onChange={() => {}} // handled by div
              className="mt-1 w-4 h-4 rounded border-slate-700 text-red-600 focus:ring-red-500 cursor-pointer"
            />
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-tech font-bold text-white text-xs">
                  On-Site Hydro-Testing
                </span>
                <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/40 text-amber-400 text-[10px] font-mono-code font-bold uppercase rounded">
                  RECOMMENDED
                </span>
                <span className="text-slate-400 text-xs font-mono-code">
                  + PKR 1,500 per unit
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Mandatory every 5 years under Civil Defence rules. Hydraulic pressure testing of cylinder structural integrity on premises with digital gauge report.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: LIVE ESTIMATION VIEW */}
        <div className="lg:col-span-5 bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6 shadow-xl lg:sticky lg:top-28">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="font-tech font-bold text-white text-base uppercase tracking-wider">
              LIVE ESTIMATION VIEW
            </h3>
            <span className="flex items-center space-x-1.5 text-amber-400 font-mono-code text-[11px]">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>REAL-TIME</span>
            </span>
          </div>

          <div className="space-y-3 font-mono-code text-xs">
            <div className="flex justify-between text-slate-300">
              <span className="uppercase">
                AGENT LOAD ({getAgentLabel()} {config.cylinderWeight}) X {config.quantity}:
              </span>
              <span className="text-white font-semibold">PKR {agentTotal.toLocaleString()}</span>
            </div>

            {config.hydroTesting && (
              <div className="flex justify-between text-slate-300">
                <span className="uppercase">HYDRO-TEST PROTOCOL X {config.quantity}:</span>
                <span className="text-white font-semibold">PKR {hydroTotal.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-300">
              <span className="uppercase">
                LOGISTICS ({config.facilityLocation.toUpperCase()} HUB):
              </span>
              <span className="text-white font-semibold">PKR {logistics.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>GST (18%):</span>
              <span className="text-white font-semibold">PKR {gst.toLocaleString()}</span>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-baseline">
              <span className="font-tech font-bold text-sm uppercase text-slate-200">
                ESTIMATED PROJECTION:
              </span>
              <span className="font-tech font-bold text-2xl text-rose-300">
                PKR {estimatedTotal.toLocaleString()}
              </span>
            </div>

            <p className="text-[11px] text-slate-400 italic pt-1">
              Final quote confirmed upon physical inspection.
            </p>
          </div>

          {/* CTAs */}
          <div className="pt-3 space-y-3">
            <button
              onClick={() => setShowBookingModal(true)}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-tech font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center space-x-2 transition-all shadow-lg shadow-red-950/60"
            >
              <Calendar className="w-4 h-4" />
              <span>Book On-Site Pickup</span>
            </button>

            <button
              onClick={onOpenSpecs}
              className="w-full py-2.5 px-4 bg-[#121212] hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg font-tech text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors"
            >
              <FileDown className="w-4 h-4 text-red-400" />
              <span>GENERATE SPEC SHEET PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0a] border border-slate-700 rounded-xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-tech font-bold text-white text-lg uppercase">
              Schedule Refill & Test Pickup
            </h3>
            <form onSubmit={handleBookPickup} className="space-y-3">
              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1">
                  Facility Name / Mill *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lucky Cement Factory Unit 2"
                  value={bookingFacility}
                  onChange={(e) => setBookingFacility(e.target.value)}
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-code text-slate-300 mb-1">
                  Preferred Pickup Date *
                </label>
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full bg-[#121212] border border-slate-700 rounded px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="p-3 bg-[#121212] rounded border border-slate-800 text-xs font-mono-code text-slate-300">
                Summary: {config.quantity} units x {config.cylinderWeight} ({getAgentLabel()})
                <br />
                Estimated: PKR {estimatedTotal.toLocaleString()}
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 py-2 bg-slate-800 text-slate-300 rounded font-tech text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-red-600 text-white rounded font-tech text-xs font-bold uppercase"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Certified Refilling & Hydro-Testing Laboratory Showcase */}
      <section className="space-y-6 pt-4 border-t border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-slate-800">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-tech text-white uppercase tracking-wider">
              Certified Refilling & Hydro-Testing Laboratory
            </h2>
          </div>
          <p className="text-xs font-mono-code text-slate-400">
            FPAP & NFPA Certified Refilling & Hydro-Testing Workshop
          </p>
        </div>

        {/* Large Laboratory Image Banner */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0a0a0a] shadow-2xl relative">
          <div className="h-64 sm:h-96 w-full relative overflow-hidden group">
            <img
              src="/src/assets/images/fire_refill_station_1788382568979.jpg"
              alt="Certified Fire Extinguisher Refilling & Hydro-Testing Station"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#000000]/90 backdrop-blur-md p-4 rounded-xl border border-slate-700/80 shadow-2xl">
              <div>
                <h3 className="font-tech font-bold text-white text-base sm:text-lg uppercase">
                  Automated Chemical Recovery & 30-Bar Hydrostatic Rig
                </h3>
              </div>
              <div className="flex items-center space-x-3 text-xs font-mono-code">
                <span className="px-2.5 py-1 bg-emerald-950/80 border border-emerald-600/60 text-emerald-400 rounded font-bold">
                  ● 100% PRESSURE VERIFIED
                </span>
                <span className="px-2.5 py-1 bg-blue-950/80 border border-blue-600/60 text-cyan-300 rounded font-bold">
                  ANNUAL RFID TAGGED
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Quality Protocol Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden shadow-lg group hover:border-red-600/60 transition-all">
            <div className="h-32 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80"
                alt="Hydrostatic Testing"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-950/80 border border-red-700/60 rounded text-[10px] font-mono-code text-red-300 font-bold">
                PHASE 01
              </span>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Hydrostatic Shell Stress
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Water jacket volumetric expansion test up to 30 bar to eliminate micro-fracture failure.
              </p>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden shadow-lg group hover:border-red-600/60 transition-all">
            <div className="h-32 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80"
                alt="Automated Chemical Powder Refill"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-950/80 border border-red-700/60 rounded text-[10px] font-mono-code text-red-300 font-bold">
                PHASE 02
              </span>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Automated Powder Filling
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Zero-moisture vacuum transfer of high-potency MAP 50% / 90% chemical agent.
              </p>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden shadow-lg group hover:border-red-600/60 transition-all">
            <div className="h-32 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d0fbb186156f?auto=format&fit=crop&w=600&q=80"
                alt="Nitrogen Pressurization"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-950/80 border border-red-700/60 rounded text-[10px] font-mono-code text-red-300 font-bold">
                PHASE 03
              </span>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Nitrogen Pressurization
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Charged with 99.9% dry industrial grade nitrogen propellant at calibrated 15 bar.
              </p>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden shadow-lg group hover:border-red-600/60 transition-all">
            <div className="h-32 w-full relative overflow-hidden bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
                alt="ISO Certification Tagging"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-950/80 border border-red-700/60 rounded text-[10px] font-mono-code text-red-300 font-bold">
                PHASE 04
              </span>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-tech font-bold text-white text-sm uppercase">
                Inspection Seal & Collar
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Numbered tamper-evident security seal with verification QR code and next test date.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
