import React, { useState } from 'react';
import {
  ShieldCheck,
  Cpu,
  FileCheck2,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Flame,
  Phone,
  MessageSquare,
  FileText,
  Bell,
  Droplets,
  Snowflake,
  Wind,
  CookingPot,
  Package,
  Waves,
  Gauge,
  CloudRain,
  DoorOpen,
  Lightbulb,
  HardHat,
} from 'lucide-react';
import { PageId } from '../types';

interface ServicesPageProps {
  onNavigatePage: (page: PageId) => void;
  onOpenSpecs: () => void;
  onOpenWhatsApp: (msg?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigatePage,
  onOpenSpecs,
  onOpenWhatsApp,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'amc' | 'suppression' | 'audit'>('all');

  const services = [
    {
      id: 'amc',
      title: 'Annual Maintenance Contracts (AMC) & Refilling',
      subtitle: 'Periodic hydro-testing, cylinder recertification, and on-site chemical replenishment',
      description:
        'Ensures your facility complies 100% with Pakistan Civil Defence and NFPA 10 mandates. We perform automated vacuum chemical transfers (MAP 50%/90%), high-precision dry nitrogen pressurization at 15 bar, and volumetric hydro-testing up to 30 bar on digital barometric benches.',
      features: [
        'Quarterly or bi-annual certified site inspections',
        '30-Bar hydrostatic shell stress testing with digital logs',
        'Tamper-evident verification collar and barcoded QR tags',
        'Emergency cylinder replacement units provided during servicing',
      ],
      actionLabel: 'Launch AMC Refill Estimator',
      actionPage: 'amc' as PageId,
    },
    {
      id: 'suppression',
      title: 'Fixed Fire Suppression Systems',
      subtitle: 'Engineered gaseous and wet chemical clean agent total flooding installations',
      description:
        'Designed for high-value environments where water sprinkler deployment causes irreversible collateral damage. Our systems include FM-200 and Novec 1230 total flooding for mission-critical IT server rooms and electrical archives, CO2 high-pressure suppression for transformer vaults, and wet chemical saponification systems for commercial kitchen exhaust hoods.',
      features: [
        'Sub-10 second rapid extinguishing with zero residue',
        'Dielectric non-conductive protection for active servers',
        'Pneumatic and electrical linear heat detection actuators',
        'NFPA 2001, NFPA 12, and NFPA 96 hydraulic flow modeling',
      ],
      actionLabel: 'Explore Fixed Suppression',
      actionPage: 'suppression' as PageId,
    },
    {
      id: 'audit',
      title: 'Risk Assessment & Safety Audits',
      subtitle: 'Comprehensive on-site evaluations, CAD egress mapping, and compliance gap analysis',
      description:
        'Our certified fire protection specialists (CFPS) inspect industrial plants to calculate thermal fuel load, assess fire compartmentation, model evacuation routes under NFPA 101, and verify civil defence compliance. Facilities receive an exhaustive audit report and actionable roadmap.',
      features: [
        'NFPA 101 CAD emergency evacuation route modeling',
        'Infrared thermographic scanning of electrical switchgear panels',
        'Hazardous chemical storage and dust explosion risk evaluation',
        'Civil Defence deficit gap analysis and certification assistance',
      ],
      actionLabel: 'Request On-Site Site Survey',
      actionPage: 'risk' as PageId,
    },
  ];

  const filteredServices = activeTab === 'all' ? services : services.filter((s) => s.id === activeTab);

  const coreValues = [
    { icon: ShieldCheck, title: 'Safe Environment' },
    { icon: Cpu, title: 'Reliable Systems' },
    { icon: CheckCircle2, title: 'Quality Service' },
    { icon: Phone, title: '24/7 Support' },
  ];

  const serviceCards = [
    {
      icon: Bell,
      title: 'Fire Alarm System',
      description:
        'Design, supply, installation, testing & commissioning of conventional & addressable fire alarm systems.',
    },
    {
      icon: Droplets,
      title: 'Fire Hydrant',
      description:
        'Installation, testing & maintenance of wet, dry, pre-action & deluge fire hydrant systems.',
    },
    {
      icon: Flame,
      title: 'Fire Extinguisher',
      description:
        'Supply, refilling, installation & maintenance of all types of fire extinguishers.',
    },
    {
      icon: Snowflake,
      title: 'Fire Suppression (FM-200, Novec)',
      description:
        'Supply, installation & maintenance of FM-200 & Novec 1230 fire suppression systems.',
    },
    {
      icon: Wind,
      title: 'Aspiration System',
      description:
        'Early smoke detection aspirating systems for critical areas.',
    },
    {
      icon: CookingPot,
      title: 'Kitchen Hood Fire Suppression',
      description:
        'Supply, installation & maintenance of kitchen hood fire suppression systems to protect your kitchen and staff.',
    },
    {
      icon: Package,
      title: 'Complete Safety Equipment',
      description:
        'We provide a complete range of fire & safety equipment for all types of environments.',
    },
  ];

  const solutionSteps = [
    'Site Survey & Risk Assessment',
    'Design & Engineering',
    'Supply & Installation',
    'Testing & Commissioning',
    'Maintenance & AMC',
    '24/7 Support & After Sales Service',
  ];

  const products = [
    { icon: Droplets, name: 'Fire Hose Reel' },
    { icon: Waves, name: 'Fire Hose Pipe' },
    { icon: Gauge, name: 'Fire Pump System' },
    { icon: CloudRain, name: 'Sprinkler System' },
    { icon: DoorOpen, name: 'Exit Sign' },
    { icon: Lightbulb, name: 'Emergency Light' },
    { icon: HardHat, name: 'PPE & Safety Gear' },
  ];

  const brandLogos = [
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789145959/OIP_qgaggx.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146036/OIP_1_zxy4j1.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146079/893-8939987_tyco-fire-protection-products-logo_sum6ij.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146122/OIP_2_o6yz4l.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146170/logo-c_pasrfs.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146218/OIP_3_efzclq.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146275/OIP_4_hdxisk.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146355/9618cb84173eb9e6bc49c7cda39344b0_taek4f.jpg',
    'https://res.cloudinary.com/h0krm6ex/image/upload/f_auto,q_auto,w_200,h_120,c_fit,fl_preserve_transparency/v1789146509/Victaulic_wlwkps.jpg',
  ];

  const standards = ['NFPA', 'UL', 'FM Approved'];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-3xl sm:text-5xl font-extrabold font-tech text-white uppercase tracking-tight">
          INDUSTRIAL FIRE PROTECTION & SAFETY SERVICES
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          CFS delivers end-to-end fire engineering across Pakistan — from scheduled cylinder hydro-testing and annual maintenance contracts to bespoke clean-agent total flooding design and life-safety audits.
        </p>
      </div>

      {/* Tagline & Core Values */}
      <section className="space-y-8">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#0a0a0a] via-[#121212] to-[#0a0a0a] border border-slate-800 rounded-2xl px-6 py-12 sm:px-12 text-center">
          <div className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://res.cloudinary.com/h0krm6ex/image/upload/v1788638140/Gemini_Generated_Image_90zo5g90zo5g90zo_1_ttsy89.jpg)',
            }}
          />
          <div className="relative">
            <ShieldCheck className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-tech text-white uppercase tracking-tight">
              Your Safety Is Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-rose-300">
                Priority
              </span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4 max-w-2xl mx-auto">
              Every system we engineer, install, and maintain is built around one non-negotiable commitment: protecting people and property across every environment we serve.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {coreValues.map((value) => (
            <div key={value.title} className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 text-center">
              <value.icon className="w-8 h-8 text-red-400 mx-auto mb-3" />
              <p className="font-tech font-bold text-sm sm:text-base text-white uppercase tracking-wider">
                {value.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Services */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-tech text-white uppercase tracking-wider">
              Our Services
            </h2>
            <p className="text-xs text-slate-400 font-mono-code mt-1">
              Complete fire protection solutions across all environments
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {serviceCards.map((service) => (
            <div
              key={service.title}
              className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 space-y-3 shadow-lg hover:border-red-600/60 transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-red-950/80 border border-red-800/60 flex items-center justify-center text-red-400">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="font-tech font-bold text-white text-base uppercase">
                {service.title}
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* End-to-End Solutions */}
      <section className="space-y-6">
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-tech text-white uppercase tracking-wider">
            End-to-End Solutions
          </h2>
          <p className="text-xs text-slate-400 font-mono-code mt-1">
            One accountable partner from first site visit to lifetime support
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {solutionSteps.map((step, idx) => (
            <div
              key={step}
              className="relative bg-[#0a0a0a] border border-slate-800 rounded-xl p-5 pt-6 text-center shadow-lg"
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-red-600 text-white font-tech font-bold text-xs flex items-center justify-center">
                {idx + 1}
              </span>
              <p className="font-tech font-semibold text-xs sm:text-sm text-slate-200 uppercase tracking-wide leading-snug pt-1">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Range of Fire & Safety Products */}
      <section className="space-y-6">
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-tech text-white uppercase tracking-wider">
            Our Range of Fire & Safety Products
          </h2>
          <p className="text-xs text-slate-400 font-mono-code mt-1">
            Certified equipment for every fire & life-safety requirement
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 text-center shadow-lg hover:border-red-600/60 transition-colors"
            >
              <product.icon className="w-7 h-7 text-red-400 mx-auto mb-3" />
              <p className="font-tech font-bold text-xs text-white uppercase tracking-wide">
                {product.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trusted Brands & Compliance */}
      <section className="space-y-6">
        <div className="pb-3 border-b border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-tech text-white uppercase tracking-wider">
            Trusted Brands & Compliance
          </h2>
          <p className="text-xs text-slate-400 font-mono-code mt-1">
            Partnering with the world's leading fire safety manufacturers
          </p>
        </div>

        {/* Partner brand logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {brandLogos.map((logo) => (
            <div
              key={logo}
              className="h-20 bg-[#121212] border border-slate-700 rounded-lg flex items-center justify-center px-3"
            >
              <img
                src={logo}
                alt="Partner brand logo"
                loading="lazy"
                className="max-h-12 max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <span className="text-xs font-mono-code text-slate-400 uppercase tracking-wider">
            Standards & Certifications:
          </span>
          {standards.map((std) => (
            <span
              key={std}
              className="px-3 py-1.5 bg-[#0a0a0a] border border-red-800/60 rounded text-[11px] font-tech font-bold text-red-400 uppercase tracking-wider"
            >
              {std}
            </span>
          ))}
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 font-tech text-xs uppercase tracking-wider rounded transition-colors ${
            activeTab === 'all'
              ? 'bg-red-700 text-white font-bold'
              : 'bg-[#121212] text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          All Engineering Services
        </button>
        <button
          onClick={() => setActiveTab('amc')}
          className={`px-4 py-2 font-tech text-xs uppercase tracking-wider rounded transition-colors ${
            activeTab === 'amc'
              ? 'bg-red-700 text-white font-bold'
              : 'bg-[#121212] text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          AMC & Cylinder Refilling
        </button>
        <button
          onClick={() => setActiveTab('suppression')}
          className={`px-4 py-2 font-tech text-xs uppercase tracking-wider rounded transition-colors ${
            activeTab === 'suppression'
              ? 'bg-red-700 text-white font-bold'
              : 'bg-[#121212] text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Fixed Suppression Systems
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 font-tech text-xs uppercase tracking-wider rounded transition-colors ${
            activeTab === 'audit'
              ? 'bg-red-700 text-white font-bold'
              : 'bg-[#121212] text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Risk Assessment & Audits
        </button>
      </div>

      {/* Services List */}
      <div className="space-y-8">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-[#0a0a0a] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6 shadow-xl hover:border-slate-700 transition-colors"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
              <div>
                <h2 className="text-xl sm:text-2xl font-tech font-bold text-white uppercase tracking-wider">
                  {service.title}
                </h2>
                <p className="text-xs text-slate-400 font-mono-code mt-1">
                  {service.subtitle}
                </p>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <button
                  onClick={() => onNavigatePage(service.actionPage)}
                  className="px-4 py-2 bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-xs uppercase tracking-wider rounded flex items-center space-x-1.5 transition-colors"
                >
                  <span>{service.actionLabel}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {service.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {service.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-2.5 p-3 bg-[#121212] border border-slate-800/70 rounded"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Consultation Banner */}
      <section className="bg-gradient-to-r from-[#0a0a0a] via-[#000000] to-[#0a0a0a] border border-slate-800 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="font-tech font-bold text-xl text-white uppercase tracking-wider">
            Need a Custom Engineering Consultation?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
            Our certified fire safety engineers can assist with NFPA blueprint reviews, hydraulic calculations, or comprehensive tender specifications.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigatePage('contact')}
            className="px-5 py-2.5 bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors"
          >
            Contact Safety Team
          </button>
          <button
            onClick={() => onOpenWhatsApp('Hello, I would like to request an industrial fire engineering consultation.')}
            className="px-5 py-2.5 bg-[#121212] hover:bg-slate-800 border border-slate-700 text-slate-200 font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors flex items-center space-x-2"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Consultation</span>
          </button>
        </div>
      </section>
    </div>
  );
};
