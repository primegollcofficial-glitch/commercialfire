import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, MessageSquare, Phone, HelpCircle } from 'lucide-react';
import { PageId } from '../types';

interface FAQPageProps {
  onNavigate: (page: PageId) => void;
  onOpenWhatsApp: (msg?: string) => void;
}

interface FAQItem {
  id: string;
  category: 'refill' | 'suppression' | 'amc' | 'procurement';
  question: string;
  answer: string;
}

export const FAQPage: React.FC<FAQPageProps> = ({ onNavigate, onOpenWhatsApp }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      category: 'refill',
      question: 'How often must industrial fire extinguishers be hydro-tested and refilled?',
      answer:
        'According to NFPA 10 and Pakistan Civil Defence mandates, all portable fire extinguishers require an annual physical inspection. Hydrostatic pressure testing must be carried out every 5 years for CO2, water, and wet chemical cylinders, and every 12 years (or 5 years in aggressive industrial environments) for dry chemical powder (DCP) cylinders. Any extinguisher that has been discharged — even partially — must be depressurized, refilled, and recertified immediately.',
    },
    {
      id: 'faq-2',
      category: 'refill',
      question: 'What is the procedure followed during hydrostatic shell testing?',
      answer:
        'Cylinders are emptied, internally inspected with specialized endoscopes, and placed inside a water jacket test chamber. They are pressurized to their proof test pressure (typically 25 to 30 bar for low-pressure cylinders and up to 250 bar for high-pressure seamless CO2 cylinders). The elastic volumetric expansion is measured digitally. Cylinders passing the test receive a stamped hydro-test collar and computerized calibration certificate.',
    },
    {
      id: 'faq-3',
      category: 'suppression',
      question: 'Why choose FM-200 or Novec 1230 instead of water sprinklers in IT data centers?',
      answer:
        'Water-based sprinkler activation in high-density server rooms and telecommunications exchanges results in irreversible water damage, electrical short-circuits, and severe business downtime. Clean agents (FM-200 and Novec 1230) extinguish fires chemically and thermally in under 10 seconds, are non-conductive, leave zero particulate residue, and permit personnel to safely occupy or evacuate the enclosure without suffocation risk under designed concentrations.',
    },
    {
      id: 'faq-4',
      category: 'suppression',
      question: 'What is the difference between FM-200 and Novec 1230 fluids?',
      answer:
        'Both are clean agent total flooding gases complying with NFPA 2001. FM-200 (HFC-227ea) is a hydrofluorocarbon with a proven multi-decade record and zero ozone depletion. Novec 1230 (FK-5-1-12) is a fluoroketone with zero ozone depletion and a Global Warming Potential (GWP) of less than 1, offering the highest environmental sustainability and wide safety margins for occupied technical facilities.',
    },
    {
      id: 'faq-6',
      category: 'amc',
      question: 'What is included under a CFS Annual Maintenance Contract (AMC)?',
      answer:
        'A CFS Industrial AMC provides comprehensive life-safety assurance: quarterly on-site visual and barometric inspections, testing of gauge mechanisms, nozzle and hose cleanouts, verification of weight/fill levels, issuance of tamper-evident seals and inspection tags, standby replacement cylinders during workshop overhauls, and official audit documentation for Pakistan Civil Defence and insurance underwriters.',
    },
    {
      id: 'faq-7',
      category: 'amc',
      question: 'Does Commercial Fire Services provide loaner cylinders during refilling?',
      answer:
        'Yes. To ensure zero disruption to your facility safety coverage, our mobile service fleet delivers calibrated standby replacement cylinders whenever your primary units are removed for hydro-testing or chemical recharging at our certified workshop benches.',
    },
    {
      id: 'faq-8',
      category: 'procurement',
      question: 'How do I place an order or request an official corporate quotation?',
      answer:
        'You can browse our Product Center, add the required equipment to your Quotation List, and generate an official RFQ with your NTN/corporate details. Alternatively, click the WhatsApp Quote button or submit an inquiry via our Contact form to receive an itemized commercial quotation with delivery lead times.',
    },
    {
      id: 'faq-9',
      category: 'procurement',
      question: 'What are the delivery and deployment timelines across Pakistan?',
      answer:
        'Standard stock items (portable extinguishers, fire hose reels, smoke detectors, branch pipes) are typically dispatched within 24 to 48 hours. Custom-engineered fixed suppression cylinders are prepared within 3 to 7 business days following technical layout approval.',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'refill', label: 'Extinguishers & Refilling' },
    { id: 'suppression', label: 'Suppression Systems' },
    { id: 'amc', label: 'AMC & Compliance' },
    { id: 'procurement', label: 'Procurement & Quotations' },
  ];

  const filteredFaqs = faqs.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="text-3xl sm:text-5xl font-extrabold font-tech text-white uppercase tracking-tight">
          FREQUENTLY ASKED QUESTIONS
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Technical specifications, regulatory compliance standards, cylinder refilling protocols, and procurement guidelines for enterprise facility managers and safety officers.
        </p>
      </div>

      {/* Search Bar & Category Filters */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <input
            type="text"
            placeholder="Search questions or keywords (e.g. hydro-test, FM-200, AMC, pressure)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121212] border border-slate-700/80 rounded px-4 py-2.5 pl-10 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 pb-4 border-b border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 font-tech text-xs uppercase tracking-wider rounded transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-red-700 text-white font-bold'
                  : 'bg-[#121212] text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-4 max-w-4xl">
        {filteredFaqs.length === 0 ? (
          <div className="p-8 text-center bg-[#0a0a0a] border border-slate-800 rounded-xl space-y-2">
            <p className="text-white font-tech text-base uppercase">No matching questions found</p>
            <p className="text-slate-400 text-xs">
              Try adjusting your search query or select another category filter.
            </p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#0a0a0a] border border-slate-800 rounded-xl overflow-hidden transition-colors hover:border-slate-700"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 select-none focus:outline-none"
                >
                  <h3 className="font-tech font-bold text-white text-sm sm:text-base uppercase tracking-wide">
                    {faq.question}
                  </h3>
                  <div className="p-1 rounded bg-[#131e36] text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-red-400" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-800/80">
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Direct Assistance CTA */}
      <section className="bg-gradient-to-r from-[#0a0a0a] via-[#000000] to-[#0a0a0a] border border-slate-800 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="font-tech font-bold text-lg text-white uppercase tracking-wider">
            Have a Specific Question About Your Facility?
          </h3>
          <p className="text-slate-300 text-xs max-w-md">
            Our certified life-safety consultants are available to review your requirements and provide engineering feedback.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors"
          >
            Contact Safety Consultant
          </button>
          <button
            onClick={() => onOpenWhatsApp('Hello, I have a technical question regarding industrial fire protection.')}
            className="px-5 py-2.5 bg-[#121212] hover:bg-slate-800 border border-slate-700 text-slate-200 font-tech font-bold text-xs uppercase rounded tracking-wider transition-colors"
          >
            WhatsApp Support
          </button>
        </div>
      </section>
    </div>
  );
};
