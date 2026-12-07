import React, { useState } from 'react';
import {
  ShieldAlert,
  Calendar,
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Compass,
  FileCheck,
  UserCheck,
  Building,
  Layers,
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { PageId, SiteSurveyFormData } from '../types';

interface RiskConsultancyPageProps {
  onNavigatePage: (page: PageId) => void;
  onOpenSpecs: () => void;
  onEmergencyCall: () => void;
  onOpenWhatsApp: (msg?: string) => void;
}

export const RiskConsultancyPage: React.FC<RiskConsultancyPageProps> = ({
  onNavigatePage,
  onOpenSpecs,
  onEmergencyCall,
  onOpenWhatsApp,
}) => {
  const [formData, setFormData] = useState<SiteSurveyFormData>({
    firstName: '',
    lastName: '',
    companyName: '',
    footage: '10,000 - 50,000 sq ft',
  });

  const [submitted, setSubmitted] = useState(false);
  const [surveyRef, setSurveyRef] = useState('');
  const [showMethodologyModal, setShowMethodologyModal] = useState(false);

  const handleSubmitSurvey = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `SRV-${Math.floor(100000 + Math.random() * 900000)}`;
    setSurveyRef(ref);
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar */}
        <Sidebar
          activeCategory="risk-management"
          onSelectCategory={(cat) => {
            if (cat === 'all') onNavigatePage('shop');
            else if (cat === 'fixed-systems') onNavigatePage('suppression');
          }}
          onNavigatePage={onNavigatePage}
          onOpenSpecSheets={onOpenSpecs}
          onEmergencyCall={onEmergencyCall}
          onSupportClick={() =>
            onOpenWhatsApp('Consultancy advisory support requested for Risk Assessment.')
          }
        />

        {/* Main Content Area */}
        <main className="flex-1 space-y-12">
          {/* Top Hero with Site Survey Request Form */}
          <div className="bg-[#0a0a0a] border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left text */}
              <div className="lg:col-span-7 space-y-5">
                <h1 className="text-3xl sm:text-4xl font-extrabold font-tech text-white uppercase tracking-tight">
                  Expert Risk Assessment & Safety Audits
                </h1>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Comprehensive site evaluations engineered for enterprise facilities. We identify
                  vulnerabilities before they become emergencies, ensuring strict NFPA compliance
                  and operational continuity.
                </p>

                <div className="pt-2 flex flex-wrap gap-4 font-tech text-xs uppercase tracking-wider">
                  <a
                    href="#survey-form"
                    className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded flex items-center space-x-2 transition-all shadow-lg shadow-red-950/50"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Survey</span>
                  </a>

                  <button
                    onClick={() => setShowMethodologyModal(true)}
                    className="px-5 py-3 bg-[#121212] hover:bg-slate-800 text-slate-200 border border-slate-700 rounded font-semibold transition-colors"
                  >
                    View Audit Methodology
                  </button>
                </div>
              </div>

              {/* Right Form Card: Request Site Survey */}
              <div
                id="survey-form"
                className="lg:col-span-5 bg-[#0a0a0a] border border-slate-700/80 rounded-xl p-6 shadow-xl space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-tech font-bold text-white text-base uppercase">
                      Request Site Survey
                    </h3>
                    <p className="text-[11px] text-slate-400 font-mono-code">
                      Deploy a certified safety engineer to your facility.
                    </p>
                  </div>
                  <span className="text-amber-400 text-xs font-mono-code font-bold uppercase flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>Quick Response</span>
                  </span>
                </div>

                {submitted ? (
                  <div className="py-6 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                    <h4 className="font-tech font-bold text-white text-base">
                      Survey Request Dispatched
                    </h4>
                    <p className="text-xs font-mono-code text-red-400 font-bold">
                      Reference: {surveyRef}
                    </p>
                    <p className="text-xs text-slate-300">
                      Our Lead Auditor will contact {formData.firstName} within 2 hours to confirm inspection schematics.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-2 px-4 py-1.5 bg-slate-800 text-white text-xs font-tech rounded"
                    >
                      New Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitSurvey} className="space-y-3 font-mono-code text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 mb-1">First Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({ ...formData, firstName: e.target.value })
                          }
                          className="w-full bg-[#121212] border border-slate-700 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-red-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 mb-1">Last Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({ ...formData, lastName: e.target.value })
                          }
                          className="w-full bg-[#121212] border border-slate-700 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 mb-1">
                        Company / Facility Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        className="w-full bg-[#121212] border border-slate-700 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 mb-1">
                        Facility Square Footage (Approx)
                      </label>
                      <select
                        value={formData.footage}
                        onChange={(e) =>
                          setFormData({ ...formData, footage: e.target.value })
                        }
                        className="w-full bg-[#121212] border border-slate-700 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-red-500"
                      >
                        <option value="< 10,000 sq ft">&lt; 10,000 sq ft</option>
                        <option value="10,000 - 50,000 sq ft">10,000 - 50,000 sq ft</option>
                        <option value="50,000 - 150,000 sq ft">50,000 - 150,000 sq ft</option>
                        <option value="> 150,000 sq ft">&gt; 150,000 sq ft</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white rounded font-tech font-bold uppercase tracking-wider text-xs transition-all shadow-md shadow-red-950/50"
                    >
                      Initiate Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Audit & Consultancy Services Section */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-slate-800">
              <h2 className="text-xl sm:text-2xl font-tech font-extrabold text-white uppercase tracking-wider">
                Audit & Consultancy Services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Emergency Evacuation Plans with Blueprint graphic */}
              <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between hover:border-red-600/60 transition-all shadow-lg group">
                <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                  <img
                    src="/src/assets/images/fire_cad_evac_1788382591226.jpg"
                    alt="CAD Architectural Emergency Evacuation Blueprint"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-cyan-950/80 backdrop-blur-sm border border-cyan-700/60 rounded text-[10px] font-mono-code text-cyan-300 font-bold uppercase">
                    CAD SCHEMATIC // EVAC-LAYER
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-emerald-950/80 backdrop-blur-sm border border-emerald-700/60 rounded text-[10px] font-mono-code text-emerald-300 font-bold">
                    ● NFPA 101 EGRESS
                  </span>
                </div>

                <div className="p-6 pt-3 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-tech font-bold text-white text-base uppercase">
                      Emergency Evacuation Plans
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed mt-1">
                      Custom-engineered evacuation strategies utilizing CAD modeling. We design
                      optimal egress routes, calculate evacuation times, and provide clear, compliant
                      signage schematics for maximum personnel safety during critical incidents.
                    </p>
                  </div>

                  <button
                    onClick={onOpenSpecs}
                    className="text-red-400 hover:text-red-300 font-tech font-semibold text-xs flex items-center space-x-1 uppercase pt-2"
                  >
                    <span>View Sample Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card 2: Compliance Audits */}
              <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between hover:border-red-600/60 transition-all shadow-lg group">
                <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80"
                    alt="Compliance Audit Inspections"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-emerald-950/80 border border-emerald-800/60 backdrop-blur-sm flex items-center justify-center text-emerald-400">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm border border-slate-700 rounded text-[10px] font-mono-code text-slate-300">
                    ISO & CIVIL DEFENCE
                  </span>
                </div>

                <div className="p-6 pt-3 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-tech font-bold text-white text-base uppercase">
                      Compliance Audits
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed mt-1">
                      Rigorous inspections against local civil defense regulations and international
                      NFPA standards. Detailed deficit reporting, gap analysis, and certified roadmap
                      to prevent statutory fines and factory shutdowns.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowMethodologyModal(true)}
                    className="text-red-400 hover:text-red-300 font-tech font-semibold text-xs flex items-center space-x-1 uppercase pt-2"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card 3: Hazard Identification */}
              <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between hover:border-red-600/60 transition-all shadow-lg group">
                <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80"
                    alt="Hazard Identification and Thermal Scanning"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-amber-950/80 border border-amber-800/60 backdrop-blur-sm flex items-center justify-center text-amber-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm border border-slate-700 rounded text-[10px] font-mono-code text-amber-300">
                    THERMAL RISK SCAN
                  </span>
                </div>

                <div className="p-6 pt-3 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-tech font-bold text-white text-base uppercase">
                      Hazard Identification
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed mt-1">
                      Proactive identification of chemical, electrical, and structural fire hazards
                      within complex industrial environments. Thermographic panel scans and hazardous
                      materials storage verification.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowMethodologyModal(true)}
                    className="text-red-400 hover:text-red-300 font-tech font-semibold text-xs flex items-center space-x-1 uppercase pt-2"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card 4: Led by Master Auditors */}
              <div className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 hover:border-red-600/60 transition-all shadow-lg group">
                <div className="w-28 h-28 rounded-xl overflow-hidden shrink-0 border border-slate-700 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80"
                    alt="Master Safety Auditor"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="font-tech font-bold text-white text-base uppercase">
                    Engr. Tariq Mehmood, PE, CFPS
                  </h3>
                  <p className="text-xs text-red-400 font-mono-code font-bold uppercase">
                    Head of Technical Audit
                  </p>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Over 22 years leading life-safety inspections for commercial ports, textile processing mills, and pharmaceutical clean rooms across Pakistan.
                  </p>
                  <p className="text-[11px] font-mono-code text-emerald-400 font-semibold">
                    Certified NFPA Fire Protection Specialist (#CFPS-8492)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Methodology Modal */}
      {showMethodologyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0a] border border-slate-700 rounded-xl max-w-lg w-full p-6 space-y-4">
            <h3 className="font-tech font-bold text-white text-lg uppercase">
              NFPA Audit Methodology
            </h3>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed font-sans">
              <p>
                1. <strong>Phase I: Preliminary Blueprint Review</strong> — Review of CAD layouts, egress widths, and hazard zoning according to NFPA 101 Life Safety Code.
              </p>
              <p>
                2. <strong>Phase II: Physical Site Inspection</strong> — Thermal camera inspections of distribution boards, hydraulic flow tests on fire hydrants, and clean agent cylinder pressure checks.
              </p>
              <p>
                3. <strong>Phase III: Deficit & Compliance Reporting</strong> — Delivery of formal Civil Defence compliance report stamped by certified Master Safety Engineers.
              </p>
            </div>
            <button
              onClick={() => setShowMethodologyModal(false)}
              className="w-full py-2 bg-red-600 text-white rounded font-tech text-xs uppercase"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
