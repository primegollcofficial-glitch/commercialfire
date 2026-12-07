import { Product, ProductSpecification, TechnicalCategory, CartItem } from '../types';

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'All Products',
  'fixed-systems': 'Fixed Systems',
  'fire-extinguishers': 'Fire Extinguishers',
  'fire-alarm-systems': 'Fire Alarm Systems',
  'fire-suppression-systems': 'Fire Suppression Systems',
  'co2-systems': 'CO₂ Systems',
  'fm200-systems': 'FM-200 Systems',
  'fire-hydrant-systems': 'Fire Hydrant Systems',
  'fire-hoses': 'Fire Hoses',
  'hose-reels': 'Hose Reels',
  'fire-fighting-foam': 'Fire Fighting Foam',
  sprinklers: 'Sprinklers',
  'smoke-detectors': 'Smoke Detectors',
  'safety-signs': 'Safety Signs',
  'fire-safety-equipment': 'Fire & Safety Equipment',
  maintenance: 'Maintenance',
  'risk-management': 'Risk Management',
};

/** All products are sold on request — no fixed prices are published. */

type BadgeVariant = 'gold' | 'red' | 'blue' | 'green';

interface Seed {
  name: string;
  subtitle: string;
  category: TechnicalCategory;
  price: number;
  capacity?: string;
  badge?: { text: string; variant: BadgeVariant };
  description?: string;
  minOrder?: number;
  specs?: Partial<ProductSpecification>;
  image?: string;
  gallery?: string[];
}

const placeholderSlot = (label: string): string => {
  const safe = label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><rect width='100%' height='100%' fill='%230f172a'/><rect x='24' y='24' width='552' height='552' fill='none' stroke='%23334155' stroke-width='2' stroke-dasharray='8 6'/><text x='50%' y='46%' fill='%23475569' font-family='monospace' font-size='18' text-anchor='middle'>IMAGE SLOT</text><text x='50%' y='56%' fill='%23e2e8f0' font-family='monospace' font-size='22' font-weight='bold' text-anchor='middle'>${safe}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

let counter = 0;

const build = (seed: Seed): Product => {
  counter += 1;
  return {
    id: `catalog-${counter}`,
    name: seed.name,
    subtitle: seed.subtitle,
    price: seed.price,
    category: seed.category,
    badge: seed.badge,
    stockStatus: {
      status: 'in-stock',
      location: 'Karachi HQ',
      color: '#10b981',
    },
    image: seed.image ?? (seed.gallery && seed.gallery[0]) ?? placeholderSlot(seed.name),
    thumbnails: seed.gallery ?? (seed.image ? [seed.image] : [placeholderSlot(seed.name)]),
    minOrder: seed.minOrder,
    capacity: seed.capacity,
    description: seed.description,
    specifications: seed.specs ?? {},
    priceOnRequest: true,
  };
};

const P = (seed: Seed): Product => build(seed);

export const PRODUCTS: Product[] = [
  // ── FIRE EXTINGUISHERS ─────────────────────────────────────────────
  P({ name: 'Water Fire Extinguisher', subtitle: 'Stored Pressure · 9 Litre', category: 'fire-extinguishers', price: 6500, capacity: '9 L', description: 'Clean water extinguisher for Class A fires (wood, paper, textiles).', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788903272/5E6F8586-E558-4014-A835-64E5442A1536_fgj7tv.png', specs: { agentType: 'Water (H2O)', capacity: '9 L', fireRating: '13A', operatingPressure: '14 Bar @ 20°C', dischargeTime: '> 45 Seconds' } }),
  P({ name: 'Foam Fire Extinguisher (AFFF)', subtitle: 'Stored Pressure · 9 Litre', category: 'fire-extinguishers', price: 8500, capacity: '9 L', description: 'AFFF foam extinguisher for Class A and Class B flammable liquid fires.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788903271/IMG_0663_vbw7j9.jpg', specs: { agentType: 'AFFF 3% Foam Concentrate', capacity: '9 L', fireRating: '27A / 144B', operatingPressure: '14 Bar @ 20°C', dischargeTime: '> 45 Seconds' } }),
  P({ name: 'Wet Chemical Fire Extinguisher', subtitle: 'Class K Kitchen · 6 Litre', category: 'fire-extinguishers', price: 16500, capacity: '6 L', description: 'Specialized wet chemical agent for commercial kitchens and deep fat fryers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788903270/IMG_0666_ifxljp.jpg', specs: { agentType: 'Wet Chemical (Potassium Acetate)', capacity: '6 L', fireRating: '75F / 13A', operatingPressure: '12 Bar @ 20°C' } }),
  P({ name: 'Automatic Fire Extinguisher (Fire Ball)', subtitle: 'Self-Activating · Ceiling Mountable', category: 'fire-extinguishers', price: 4200, capacity: '1.3 KG', description: 'Automatic self-activating extinguisher ball that deploys on heat contact.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788903270/IMG_0667_gau9u2.jpg', specs: { agentType: 'ABC Dry Chemical Powder', capacity: '1.3 KG', tempRating: '68°C Activation', certification: 'CE / ROHS' } }),

  // ── CHINA-MADE EXTINGUISHERS (WITH CAPACITY) ───────────────────────
  P({ name: 'DCP Fire Extinguisher 2KG', subtitle: 'Made in China · ABC Powder', category: 'fire-extinguishers', price: 2800, capacity: '2 KG', description: '2kg ABC DCP extinguisher. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789066526/8c263156ea120fff95f5780b60ca05bf.jpg_720x720q80.jpg__j0fmww.webp', specs: { agentType: 'ABC Dry Chemical Powder', capacity: '2 KG', fireRating: '8A / 55B / C', certification: 'ISO 9001' } }),
  P({ name: 'DCP Fire Extinguisher 4KG', subtitle: 'Made in China · ABC Powder', category: 'fire-extinguishers', price: 3200, capacity: '4 KG', description: '4kg ABC DCP extinguisher. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789065530/4kg-Dcp-Fire-Extinguisher-Price-in-Pakistan_zw7kfo.webp', specs: { agentType: 'ABC Dry Chemical Powder', capacity: '4 KG', fireRating: '13A / 89B / C', certification: 'ISO 9001' } }),
  P({ name: 'DCP Fire Extinguisher 6KG', subtitle: 'Made in China · ABC Powder', category: 'fire-extinguishers', price: 3500, capacity: '6 KG', description: '6kg ABC DCP extinguisher. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789065386/image_2025-05-03_190752194-500x500_q5gph1.webp', specs: { agentType: 'ABC Dry Chemical Powder', capacity: '6 KG', fireRating: '21A / 144B / C', certification: 'ISO 9001' } }),
  P({ name: 'DCP Fire Extinguisher 50KG', subtitle: 'Made in China · Trolley Unit', category: 'fire-extinguishers', price: 29500, capacity: '50 KG', description: '50kg ABC DCP trolley extinguisher. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789070178/dcp-powdered-fire-extinguisher_sf9ve9.jpg', specs: { agentType: 'ABC Dry Chemical Powder', capacity: '50 KG', fireRating: '233A / 610B', certification: 'ISO 9001' } }),
  P({ name: 'Halotron Fire Extinguisher 2KG', subtitle: 'Made in China · Clean Agent', category: 'fire-extinguishers', price: 7200, capacity: '2 KG', badge: { text: 'Clean Agent', variant: 'blue' }, description: 'Clean halotron agent for electronics and server rooms. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789070040/OIP_2_uzvmw8.webp', specs: { agentType: 'Halotron I (HFC-141b)', capacity: '2 KG', fireRating: '1A / 10B', certification: 'UL Listed' } }),
  P({ name: 'Halotron Fire Extinguisher 4KG', subtitle: 'Made in China · Clean Agent', category: 'fire-extinguishers', price: 10800, capacity: '4 KG', description: 'Clean halotron agent for high-value electronics. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789070714/R_fmcreh.jpg', specs: { agentType: 'Halotron I (HFC-141b)', capacity: '4 KG', fireRating: '2A / 20B', certification: 'UL Listed' } }),
  P({ name: 'Halotron Fire Extinguisher 6KG', subtitle: 'Made in China · Clean Agent', category: 'fire-extinguishers', price: 14500, capacity: '6 KG', description: 'Clean halotron agent for data centers. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789070447/6kg-halotron-hokran_al00tw.jpg', specs: { agentType: 'Halotron I (HFC-141b)', capacity: '6 KG', fireRating: '3A / 30B', certification: 'UL Listed' } }),
  P({ name: 'CO₂ Fire Extinguisher 3KG', subtitle: 'Made in China · Carbon Dioxide', category: 'fire-extinguishers', price: 8200, capacity: '3 KG', description: '3kg pure CO₂ extinguisher. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789069059/3-kg-co2-carbon-dioxide-fire-extinguisher_vokkg7.jpg', gallery: ['https://res.cloudinary.com/h0krm6ex/image/upload/v1789069059/3-kg-co2-carbon-dioxide-fire-extinguisher_vokkg7.jpg', 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789069054/3KG-CO2-HOKRAN_dvrb9u.jpg'], specs: { agentType: 'Carbon Dioxide', capacity: '3 KG', fireRating: '34B', operatingPressure: '50 Bar @ 20°C' } }),
  P({ name: 'CO₂ Fire Extinguisher 5KG', subtitle: 'Made in China · Carbon Dioxide', category: 'fire-extinguishers', price: 13500, capacity: '5 KG', description: '5kg pure CO₂ extinguisher. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789064840/OIP_22_vhilf9.webp', specs: { agentType: 'Carbon Dioxide', capacity: '5 KG', fireRating: '55B', operatingPressure: '50 Bar @ 20°C' } }),
  P({ name: 'CO₂ Fire Extinguisher 25KG', subtitle: 'Made in China · Carbon Dioxide', category: 'fire-extinguishers', price: 47000, capacity: '25 KG', description: '25kg pure CO₂ extinguisher. Warranty: Shell 5 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789069402/OIP_ihpt3f.webp', specs: { agentType: 'Carbon Dioxide', capacity: '25 KG', operatingPressure: '50 Bar @ 20°C' } }),
  P({ name: 'Water Stored Pressure Extinguisher 10L', subtitle: 'Made in China · Water', category: 'fire-extinguishers', price: 6500, capacity: '10 L', description: '10L stored pressure water extinguisher. Warranty: Shell 3 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788903272/5E6F8586-E558-4014-A835-64E5442A1536_fgj7tv.png', specs: { agentType: 'Water (H2O)', capacity: '10 L', fireRating: '13A', operatingPressure: '14 Bar @ 20°C' } }),
  P({ name: 'Water Stored Pressure Extinguisher 50L', subtitle: 'Made in China · Water Trolley', category: 'fire-extinguishers', price: 29000, capacity: '50 L', description: '50L stored pressure water trolley. Warranty: Shell 3 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789070856/1731902923-TW50-AP-01-A_rgp1ty.png', specs: { agentType: 'Water (H2O)', capacity: '50 L', fireRating: '27A', operatingPressure: '14 Bar @ 20°C' } }),
  P({ name: 'AFFF Stored Pressure Extinguisher 10L', subtitle: 'Made in China · Foam', category: 'fire-extinguishers', price: 6800, capacity: '10 L', description: '10L AFFF foam extinguisher. Warranty: Shell 3 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788903271/IMG_0663_vbw7j9.jpg', specs: { agentType: 'AFFF 3% Foam Concentrate', capacity: '10 L', fireRating: '21A / 144B' } }),
  P({ name: 'AFFF Stored Pressure Extinguisher 50L', subtitle: 'Made in China · Foam Trolley', category: 'fire-extinguishers', price: 30000, capacity: '50 L', description: '50L AFFF foam trolley. Warranty: Shell 3 years / Component 1 year.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789069519/OIP_1_nod832.webp', specs: { agentType: 'AFFF 3% Foam Concentrate', capacity: '50 L', fireRating: '27A / 233B' } }),

  // ── FIRE ALARM SYSTEMS ─────────────────────────────────────────────
  P({ name: 'Conventional Fire Alarm Control Panel', subtitle: 'Zone-Based · 4/8 Zones', category: 'fire-alarm-systems', price: 24500, description: 'Cost-effective conventional control panel with 4–8 detection zones.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788957907/4-Zone-Conventional-Fire-Alarm-Control-Panel_lyayyq.avif', specs: { operatingPressure: '220V AC 50Hz', certification: 'EN 54-2 / EN 54-4' } }),
  P({ name: 'Addressable Fire Alarm Control Panel', subtitle: 'Loop Protocol · 127 Points', category: 'fire-alarm-systems', price: 98000, description: 'Intelligent addressable loop panel for large commercial complexes.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788960747/2-Loop-Addressable-Fire-Alarm-Panel-apollo_jipj2e.webp', specs: { operatingPressure: '220V AC 50Hz / 24V DC', certification: 'EN 54-2 / LPCB' } }),
  P({ name: 'Manual Call Point', subtitle: 'Break Glass · Addressable', category: 'fire-alarm-systems', price: 1800, description: 'Break-glass manual call point for fire alarm activation.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788960888/OIP_yheaby.webp', specs: { tempRating: '-10°C to +55°C', certification: 'EN 54-11' } }),
  P({ name: 'Fire Alarm Sounder', subtitle: 'High Output Siren · 24V', category: 'fire-alarm-systems', price: 1600, description: 'High output wall-mounted alarm sounder.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788961021/high-quality-fire-alarm-sounder-set-1000x1000_ixmme3.webp', specs: { operatingPressure: '24V DC', certification: 'EN 54-3' } }),
  P({ name: 'Fire Alarm Bell', subtitle: 'Electric Gong · 6"', category: 'fire-alarm-systems', price: 2300, description: 'Electric fire alarm bell for industrial environments.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788961117/61zJFs-J-WL_zrgzkf.jpg', specs: { operatingPressure: '24V DC', tempRating: '-10°C to +50°C', certification: 'EN 54-3' } }),
  P({ name: 'Heat Detector', subtitle: 'Rate of Rise · 60°C', category: 'fire-alarm-systems', price: 1450, description: 'Heat detector for kitchens, boiler rooms and dusty areas.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788961290/OIP_1_ymurpj.webp', specs: { tempRating: '60°C Fixed / 10°C Rate of Rise', operatingPressure: '24V DC', certification: 'EN 54-5 / ISO' } }),
  P({ name: 'Fire Alarm Indicator', subtitle: 'Zone LED Indicator', category: 'fire-alarm-systems', price: 1250, description: 'Visual zone indication for fire alarm loops.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789071203/ravel-sounder-cum-strobe-re-24ss-500x500_rjba6c.webp', specs: { certification: 'EN 54-17' } }),
  P({ name: 'Emergency Fire Alarm Accessories', subtitle: 'End of Line · Resistors & Bases', category: 'fire-alarm-systems', price: 400, minOrder: 20, description: 'Detector bases, EOL devices and loop accessories.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789071284/Buy-Fire-Alarm-Accessories-Modules-Hooters-Detectors-_-Checklist-1024x576_ol7pg6.webp', specs: { certification: 'EN 54 compliant' } }),

  // ── FIRE SUPPRESSION SYSTEMS ───────────────────────────────────────
  P({ name: 'Fire Suppression Detector', subtitle: 'Smoke / Heat / Linear Cable', category: 'fire-suppression-systems', price: 3200, description: 'Detection devices for total flooding suppression systems.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788965006/4b1d03d5ff0bc0b_gkvoby.png', specs: { operatingPressure: '24V DC', certification: 'EN 54-5 / UL' } }),
  P({ name: 'Suppression System Control Panel', subtitle: 'Release & Monitor Panel', category: 'fire-suppression-systems', price: 54000, description: 'Control panel with agent release, abort and discharge monitoring.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788965183/Fire-Suppression-Control-Panel-Fire-Suppression-and-Detection-System_pmogqd.avif', specs: { operatingPressure: '220V AC / 24V DC standby', certification: 'EN 12094-1 / UL 864' } }),
  P({ name: 'Suppression Nozzle Heads', subtitle: 'Atomizing Discharge Nozzles', category: 'fire-suppression-systems', price: 4800, minOrder: 4, description: 'High-pressure discharge nozzles for clean agent flooding.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788965317/OIP_2_rkvqxf.webp', specs: { classification: 'BS / EN 12094-9' } }),
  P({ name: 'Suppression Piping & Accessories', subtitle: 'Seamless Steel · Fitted', category: 'fire-suppression-systems', price: 12500, description: 'Seamless steel pipe, fittings and hangers for agent distribution.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788965627/OIP_3_qfkveh.webp', specs: { classification: 'EN 10255 / ISO 4200' } }),
  P({ name: 'Multi-Cylinder Suppression System', subtitle: 'Complete Flooding Installation', category: 'fire-suppression-systems', price: 450000, badge: { text: 'Engineered Solution', variant: 'red' }, description: 'Complete multi-cylinder engineered total flooding system (per zone).', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788965802/Control_Fire_C02_System_y28bjr.jpg', specs: { classification: 'NFPA 12 / NFPA 2001' } }),

  // ── CO₂ SYSTEMS ────────────────────────────────────────────────────
  P({ name: 'CO₂ Flooding Suppression System', subtitle: 'Total Flooding · Engineered', category: 'co2-systems', price: 385000, badge: { text: 'NFPA 12', variant: 'blue' }, description: 'Complete engineered CO₂ total flooding system for enclosures.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788965908/OIP_4_tf68fb.webp', specs: { certification: 'NFPA 12 / ISO 6183' } }),
  P({ name: 'CO₂ Storage Cylinder Bank', subtitle: 'High Pressure · 45kg & 65kg', category: 'co2-systems', price: 185000, description: 'High-pressure CO₂ cylinder bank with manifold assembly.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788966051/OIP_5_dwehvv.webp', specs: { agentType: 'Carbon Dioxide', capacity: '45 KG / 65 KG', operatingPressure: '60 Bar @ 21°C' } }),
  P({ name: 'CO₂ Suppression Agent Refill', subtitle: 'Pure CO₂ · Per Cylinder', category: 'co2-systems', price: 9500, capacity: '45 KG', description: 'Refilling service for fixed CO₂ suppression cylinders.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788966350/Gemini_Generated_Image_3i7iie3i7iie3i7i_lktc7n.jpg', specs: { agentType: 'Carbon Dioxide', certification: 'ISO 5923' } }),

  // ── FM-200 SYSTEMS ─────────────────────────────────────────────────
  P({ name: 'FM-200 Suppression System', subtitle: 'Clean Agent · Engineered', category: 'fm200-systems', price: 520000, badge: { text: 'NFPA 2001', variant: 'blue' }, description: 'Complete FM-200 total flooding suppression system (per zone).', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788966477/OIP_6_ybvzzc.webp', specs: { agentType: 'FM-200 (HFC-227ea)', classification: 'NFPA 2001' } }),
  P({ name: 'FM-200 Clean Agent Refill', subtitle: 'HFC-227ea · Per Kg', category: 'fm200-systems', price: 3200, capacity: '1 KG', description: 'FM-200 clean agent refill, sold per kilogram.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788966734/Gemini_Generated_Image_x226asx226asx226_ypnd2p.jpg', specs: { agentType: 'FM-200 (HFC-227ea)', certification: 'UL Listed' } }),
  P({ name: 'FM-200 Discharge Nozzles', subtitle: 'Atomizing · Bullseye Type', category: 'fm200-systems', price: 5600, minOrder: 4, description: 'Bullseye-style discharge nozzles for FM-200 systems.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788966872/OIP_7_pzm1dr.webp', specs: { classification: 'EN 12094-9' } }),

  // ── FIRE HYDRANT SYSTEMS ───────────────────────────────────────────
  P({ name: 'Fire Hydrant Cabinet', subtitle: 'Double Door · Powder Coated', category: 'fire-hydrant-systems', price: 28500, description: 'Recessed or surface mounted fire hydrant cabinet, electro-galvanized steel.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788966966/OIP_8_nt5ptl.webp', specs: { classification: 'BS 5041 / NFPA 14' } }),
  P({ name: 'Fire Hydrant Valve', subtitle: 'Gunmetal · Instantaneous', category: 'fire-hydrant-systems', price: 14500, description: 'Cast gunmetal hydrant valve with instantaneous couplings.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788967045/OIP_9_cssc5d.webp', specs: { classification: 'BS 5041 / EN 12845' } }),
  P({ name: 'Landing Valve (65mm)', subtitle: 'Flanged Inlet · Fire Brigade', category: 'fire-hydrant-systems', price: 11900, description: 'Oblique pattern landing valve with flanged inlet for fire brigade use.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788967207/OIP_11_ts4tcf.webp', specs: { capacity: '65mm (2.5")', operatingPressure: '15 Bar', certification: 'BS 5041 Part 1' } }),
  P({ name: 'Hose Nozzle', subtitle: 'Adjustable · Brass', category: 'fire-hydrant-systems', price: 2600, description: 'Adjustable spray/jet brass hose nozzle.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788967393/OIP_12_iwvkol.webp', specs: { capacity: '63mm / 1.5"', certification: 'BS 336' } }),
  P({ name: 'Branch Pipe', subtitle: 'Ball Valve Type', category: 'fire-hydrant-systems', price: 6200, description: 'Fire brigade branch pipe with ball valve control.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788967610/OIP_13_lhibfx.webp', specs: { certification: 'BS 336' } }),
  P({ name: 'Fire Hose Couplings (Set)', subtitle: 'Instantaneous · Gunmetal', category: 'fire-hydrant-systems', price: 2900, description: 'Instantaneous female/male hose couplings.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788967764/731f930c-aa40-4d7b-9784-cc93b46c2ded.png', specs: { capacity: '63mm', certification: 'BS 336' } }),
  P({ name: 'Hydrant Adapters (Set)', subtitle: 'Reducer / Cap / Gasket', category: 'fire-hydrant-systems', price: 2100, description: 'Reducers, blank caps and gasket sets for hydrant systems.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788967915/OIP_14_mb22hf.webp', specs: { classification: 'BS 336 compatible' } }),
  P({ name: 'Hydrant Accessories & Fittings', subtitle: 'Full Installation Kit', category: 'fire-hydrant-systems', price: 4800, description: 'Brackets, glands and fittings for hydrant pipe installation.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788968023/OIP_15_ch0shy.webp', specs: { classification: 'EN 12845' } }),

  // ── FIRE HOSES ─────────────────────────────────────────────────────
  P({ name: 'Fire Hose Complete Set 1" × 30m', subtitle: 'EDPM Lining · Instantaneous', category: 'fire-hoses', price: 8900, capacity: '1" × 30 m', description: 'Complete 1-inch fire hose set with couplings.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788974037/OIP_16_ns7doh.webp', specs: { capacity: '1" × 30 m', operatingPressure: '15 Bar Test', certification: 'BS EN 14540 / ISO' } }),
  P({ name: 'Fire Hose Complete Set 2" × 30m', subtitle: 'EDPM Lining · Instantaneous', category: 'fire-hoses', price: 25000, capacity: '2" × 30 m', description: 'Complete 2-inch fire hose set with gunmetal couplings.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788974279/2_7841647d-f1ca-4f97-9c46-6bc78c2964bb_mscue8.webp', specs: { capacity: '2" × 30 m', operatingPressure: '15 Bar Test', certification: 'BS EN 14540 / ISO' } }),
  P({ name: 'Fire Hose Complete Set 2.5" × 30m', subtitle: 'EDPM Lining · Fire Brigade', category: 'fire-hoses', price: 32000, capacity: '2.5" × 30 m', description: 'Complete 2.5-inch fire brigade hose set with couplings.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788974852/2-5-Inch-EPDM-Lining-Rubber-Fire-Hose_bni2ig.avif', specs: { capacity: '2.5" × 30 m', operatingPressure: '15 Bar Test', certification: 'BS EN 14540 / ISO' } }),

  // ── HOSE REELS ─────────────────────────────────────────────────────
  P({ name: 'Fire Hose Reel System', subtitle: 'Wall Mounted · 30m Semi-Rigid', category: 'hose-reels', price: 25000, badge: { text: 'EN 671-1', variant: 'blue' }, description: 'Wall-mounted fire hose reel with 30m semi-rigid hose.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789993935/LWVTTu_bgdbfa.jpg', specs: { capacity: '30 m Semi-Rigid', operatingPressure: '12 Bar', certification: 'EN 671-1' } }),
  P({ name: 'Hose Reel Cabinet', subtitle: 'Recessed / Surface · Powder Coated', category: 'hose-reels', price: 17500, description: 'Steel housing for fire hose reel system.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788975458/c5130772-ba4e-4be2-be58-1116329da02f_uzl3g5.jpg', specs: { certification: 'EN 671-1' } }),
  P({ name: 'Hose Reel Nozzle & Accessories', subtitle: 'Dual Jet/Spray · Brass', category: 'hose-reels', price: 3900, description: 'Dual jet/spray brass nozzle and reel accessories.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788975459/Gemini_Generated_Image_nytf2tnytf2tnytf_g7zlfk.jpg', specs: { certification: 'EN 671-2' } }),

  // ── FIRE FIGHTING FOAM ─────────────────────────────────────────────
  P({ name: 'AFFF Foam Concentrate 1%', subtitle: 'ISO Certified · Alcohol Resistant', category: 'fire-fighting-foam', price: 200, capacity: '1%', description: 'AFFF foam concentrate for Class B fires, 1% proportioning.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788976032/f9705a3d-9aeb-4ce8-8722-f818686e3527.png', specs: { agentType: 'AFFF', capacity: '1%' } }),
  P({ name: 'AFFF Foam Concentrate 3%', subtitle: 'ISO Certified · Alcohol Resistant', category: 'fire-fighting-foam', price: 400, capacity: '3%', description: 'AFFF foam concentrate for Class B fires, 3% proportioning.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788976173/Gemini_Generated_Image_dyq3rtdyq3rtdyq3_h4xzso.jpg', specs: { agentType: 'AFFF', capacity: '3%' } }),
  P({ name: 'AFFF Foam Concentrate 6%', subtitle: 'ISO Certified · Alcohol Resistant', category: 'fire-fighting-foam', price: 850, capacity: '6%', description: 'AFFF foam concentrate for Class B fires, 6% proportioning.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788976252/fa3cfc07-7a81-4747-905a-73fe80c12cfd.png', specs: { agentType: 'AFFF', capacity: '6%' } }),
  P({ name: 'Fluoro Protein Foam Concentrate 1%', subtitle: 'ISO Certified', category: 'fire-fighting-foam', price: 250, capacity: '1%', description: 'Fluoro protein foam for hydrocarbon fires, 1% proportioning.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788976428/0b3599ee-e137-4f98-a7f9-69324fb05ebf.png', specs: { agentType: 'Fluoro Protein', capacity: '1%' } }),
  P({ name: 'Fluoro Protein Foam Concentrate 3%', subtitle: 'ISO Certified', category: 'fire-fighting-foam', price: 550, capacity: '3%', description: 'Fluoro protein foam for hydrocarbon fires, 3% proportioning.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788976535/Gemini_Generated_Image_5o25wd5o25wd5o25_htupt4.jpg', specs: { agentType: 'Fluoro Protein', capacity: '3%' } }),
  P({ name: 'Fluoro Protein Foam Concentrate 6%', subtitle: 'ISO Certified', category: 'fire-fighting-foam', price: 900, capacity: '6%', description: 'Fluoro protein foam for hydrocarbon fires, 6% proportioning.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788976677/Gemini_Generated_Image_djey4mdjey4mdjey_eevta0.jpg', specs: { agentType: 'Fluoro Protein', capacity: '6%' } }),
P({ name: 'Foam Making Branch Pipe FB-5', subtitle: 'Foam Induction · 5 LPM', category: 'fire-fighting-foam', price: 9800, description: 'Foam making branch pipe FB-5 for foam application.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788976985/Gemini_Generated_Image_olbe1kolbe1kolbe_nosiwz.jpg', specs: { capacity: '5% Induction', classification: 'FB-5' } }),

  P({ name: 'Foam Making Branch Pipe FB-10', subtitle: 'Foam Induction · 10 LPM', category: 'fire-fighting-foam', price: 12800, description: 'Foam making branch pipe FB-10 for high output foam application.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788977121/Gemini_Generated_Image_57bpob57bpob57bp_jaflmu.jpg', specs: { capacity: '10% Induction', classification: 'FB-10' } }),
  // ── SPRINKLERS ─────────────────────────────────────────────────────
P({ name: 'Sprinkler Head (UL Listed Korea)', subtitle: '68°C · 1/2" NPT · Chrome', category: 'sprinklers', price: 1400, badge: { text: 'UL Listed', variant: 'blue' }, description: 'UL listed pendent sprinkler head imported from Korea, 68°C rating.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788979302/Gemini_Generated_Image_9f2gpl9f2gpl9f2g_kmblpd.jpg', specs: { tempRating: '68°C (155°F)', threadSize: '1/2" NPT', certification: 'UL / FM' } }),

  P({ name: 'Sprinkler Head (China)', subtitle: '68°C · 1/2" NPT · Chrome', category: 'sprinklers', price: 700, description: 'Pendent sprinkler head imported from China, 68°C rating.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788979443/Gemini_Generated_Image_jffm81jffm81jffm_fvzdt4.jpg', specs: { tempRating: '68°C (155°F)', threadSize: '1/2" NPT' } }),
  // ── SMOKE DETECTORS ────────────────────────────────────────────────
  P({ name: 'Smoke Detector - China', subtitle: 'Optical · 9V Battery', category: 'smoke-detectors', price: 3200, capacity: '9V', minOrder: 20, description: 'Optical smoke detector with 9V battery operation (China).', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788979897/Gemini_Generated_Image_mqkyncmqkyncmqky_p0opid.jpg', specs: { operatingPressure: '9V DC', tempRating: '-10°C to +50°C' } }),
  P({ name: 'Smoke Detector - UK / USA / Mexico', subtitle: 'Optical · 9V Battery', category: 'smoke-detectors', price: 3600, capacity: '9V', minOrder: 10, description: 'Premium optical smoke detector imported from UK, USA or Mexico.', gallery: ['https://res.cloudinary.com/h0krm6ex/image/upload/v1788980266/Screenshot_2026-09-09_115724_wqan4e.png', 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788980147/Gemini_Generated_Image_xhktg7xhktg7xhkt_z6djuw.jpg', 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788980142/Gemini_Generated_Image_rctwmgrctwmgrctw_xzsnz1.jpg'], specs: { operatingPressure: '9V DC', tempRating: '-10°C to +50°C', certification: 'EN 14604 / UL 217' } }),

  // ── SAFETY SIGNS ───────────────────────────────────────────────────
  P({ name: 'Danger Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'Danger category safety signage, ISO 7010 compliant.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788983346/Screenshot_2026-09-09_124756_qrzptr.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Construction Site Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'Construction site safety signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984742/Screenshot_2026-09-09_125017_a5epvo.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Hazardous Area Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 500, description: 'Hazardous area warning signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984744/Screenshot_2026-09-09_125125_gzmynt.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'No Unauthorised Admittance Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'Restricted access admittance signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984747/Screenshot_2026-09-09_125249_qsvrvz.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Caution Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 400, description: 'Caution category safety signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984749/Screenshot_2026-09-09_125425_rsswky.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Slow Down Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'Vehicle slow-down safety signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984751/Screenshot_2026-09-09_125540_gueitm.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Watch for Pedestrians Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'Pedestrian awareness safety signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984754/Screenshot_2026-09-09_125631_gdjedi.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Fire Extinguisher Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 380, description: 'Fire extinguisher location signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984756/Screenshot_2026-09-09_125721_nponyt.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Warning Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'General warning safety signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984759/Screenshot_2026-09-09_125806_u8i1d6.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Surveillance Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'CCTV surveillance awareness signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984735/Screenshot_2026-09-09_130952_vjzef6.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Exit Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 520, description: 'Emergency exit directional signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984764/Screenshot_2026-09-09_125945_zhvxrq.png', specs: { certification: 'ISO 7010 / NFPA 101' } }),
  P({ name: 'No Parking Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'No parking restriction signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984766/Screenshot_2026-09-09_130100_nt1ol7.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Private Property Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'Private property notice signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984769/Screenshot_2026-09-09_130149_m2i94g.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'No Trespassing Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'No trespassing restriction signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789038472/8a25ce23-498a-4a69-903c-703b5b65706b.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'No Loitering / Soliciting Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'No loitering / soliciting restriction signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984723/Screenshot_2026-09-09_130357_n2oxwi.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Forklift Warning Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'Forklift traffic awareness signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984726/Screenshot_2026-09-09_130503_oe7nkh.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'PPE Required Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'Personal protective equipment mandatory signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984728/Screenshot_2026-09-09_130624_dc4hrw.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Assembly Point Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 520, description: 'Emergency assembly point signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984731/Screenshot_2026-09-09_130735_hniha9.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'No Entry Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'No entry restriction signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984733/Screenshot_2026-09-09_130829_svvnby.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'CCTV / Video Monitoring Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 450, description: 'CCTV video monitoring awareness signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984761/Screenshot_2026-09-09_125843_vqinh1.png', specs: { certification: 'ISO 7010' } }),
  P({ name: 'Posted / Notice Signs', subtitle: 'Photo Luminescent · Aluminium', category: 'safety-signs', price: 420, description: 'Posted notice and policy signage.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1788984739/Screenshot_2026-09-09_131119_mptsgk.png', specs: { certification: 'ISO 7010' } }),

  // ── FIRE & SAFETY EQUIPMENT ────────────────────────────────────────
  P({ name: 'Fire Blanket', subtitle: 'Fiberglass · 1.8m × 1.2m', category: 'fire-safety-equipment', price: 2800, description: 'Emergency fire blanket for kitchen and personal safety.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/247_Home_Rescue_fire_blanket.jpg/960px-247_Home_Rescue_fire_blanket.jpg', specs: { capacity: '1.8m × 1.2m', certification: 'EN 1869' } }),
  P({ name: 'Safety Helmet', subtitle: 'ABS · Adjustable Ratchet', category: 'fire-safety-equipment', price: 1900, description: 'Industrial safety helmet with ratchet adjustment.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789063304/0009350_fire-resistant-abs-firefighter-helmet-with-pvc-half-goggle_625_v3mz9v.webp', specs: { certification: 'EN 397' } }),
  P({ name: 'Ear Muffs (Ear Protection)', subtitle: 'SNR 30dB · Industrial', category: 'fire-safety-equipment', price: 1400, description: 'Industrial ear protection muffs.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Ear_muff_white_bg.jpg/960px-Ear_muff_white_bg.jpg', specs: { classification: 'SNR 30dB' } }),
  P({ name: 'Safety Goggles', subtitle: 'Anti-Fog · Chemical', category: 'fire-safety-equipment', price: 750, description: 'Anti-fog chemical safety goggles.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Safety_Goggles.jpg/960px-Safety_Goggles.jpg', specs: { certification: 'EN 166' } }),
  P({ name: 'Respiratory / Gas Mask', subtitle: 'Cartridge Type · Full Face', category: 'fire-safety-equipment', price: 6800, description: 'Full face respirator with replaceable cartridges.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/S10_Gas_Mask_Respirator.jpg/960px-S10_Gas_Mask_Respirator.jpg', specs: { certification: 'EN 136 / EN 14387' } }),
  P({ name: 'Fire Gloves', subtitle: 'Heat Resistant · 400°C', category: 'fire-safety-equipment', price: 3600, description: 'Heat-resistant fire gloves for handling emergencies.', image: 'https://images.unsplash.com/photo-1652739267757-a316c778067c?auto=format&fit=crop&w=800&q=80', specs: { tempRating: '400°C', certification: 'EN 659' } }),
  P({ name: 'Fire Axe', subtitle: 'Steel Head · Fibreglass Handle', category: 'fire-safety-equipment', price: 5200, description: 'Emergency fire axe for rescue operations.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789071654/60p36c_hz5wsy.jpg', specs: { certification: 'NFPA 1977' } }),
  P({ name: "Fireman's Helmet", subtitle: 'Firefighter · Heat Resistant', category: 'fire-safety-equipment', price: 9500, description: 'Structural firefighting helmet.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789063304/0009350_fire-resistant-abs-firefighter-helmet-with-pvc-half-goggle_625_v3mz9v.webp', specs: { certification: 'EN 443' } }),
  P({ name: "Fireman's Protective Suit", subtitle: 'Turnout Gear · Full Set', category: 'fire-safety-equipment', price: 88000, badge: { text: 'NFPA 1971', variant: 'red' }, description: 'Full structural firefighting turn-out suit.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789071559/fire-jacket-complete-6_zb5jjp.jpg', specs: { tempRating: 'NFPA 1971', certification: 'EN 469' } }),
  P({ name: 'Safety Cones', subtitle: 'Set of 4 · Reflective', category: 'fire-safety-equipment', price: 3200, description: 'Reflective traffic safety cones (set of 4).', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789063396/images_akcc2v.jpg', specs: {} }),
  P({ name: 'Fire Ball / Automatic Extinguisher Ball', subtitle: 'Self-Activating · 1.3kg', category: 'fire-safety-equipment', price: 4200, capacity: '1.3 KG', description: 'Automatic extinguisher ball for unmanned areas.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789063126/Fire-Ball-2_l2gikx.png', specs: { agentType: 'ABC Powder', capacity: '1.3 KG', tempRating: '68°C Activation' } }),
  P({ name: 'Fire Bucket with Stand', subtitle: 'Set of 4 · Round', category: 'fire-safety-equipment', price: 4900, description: 'Fire buckets with stand (set of 4).', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789063255/fire-bucket-with-canopy-stand-500x500_cjzjmv.webp', specs: {} }),
  P({ name: 'Fire Bell (Manual)', subtitle: 'Classic Strike Gong', category: 'fire-safety-equipment', price: 3200, description: 'Manual strike fire bell for alerts.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789071789/manual-rotate-fire-alarm-bell_1640x1640_c5sesw.webp', specs: {} }),

  // ── OTHER FIRE EQUIPMENT / ACCESSORIES ─────────────────────────────
  P({ name: 'DCP / Halotron / AFFF / Wet Chemical Valve', subtitle: 'New Spare Valve', category: 'fire-safety-equipment', price: 1300, description: 'Replacement discharge valve for DCP, Halotron, AFFF and Wet Chemical extinguishers.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Gauge_of_fire_extinguisher.jpg/960px-Gauge_of_fire_extinguisher.jpg', specs: { classification: 'Brass / Drop Type' } }),
  P({ name: 'CO₂ Extinguisher Valve', subtitle: 'New Spare Valve', category: 'fire-safety-equipment', price: 1850, description: 'Replacement brass valve for CO₂ extinguishers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789063124/OIP_18_mvaeqz.webp', specs: { classification: 'Brass Screw Thread' } }),
  P({ name: 'Deep Trolley Valve', subtitle: 'New Spare Valve', category: 'fire-safety-equipment', price: 3800, description: 'Spare valve for deep-type trolley extinguishers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789071888/H35668c88e06648579b759418ba4c9241U.jpg_720x720q50_je726r.avif', specs: {} }),
  P({ name: 'CO₂ Trolley Valve', subtitle: 'New Spare Valve', category: 'fire-safety-equipment', price: 4500, description: 'Spare valve for CO₂ trolley extinguishers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789071957/kleistro-026n-00_mbyqyc.jpg', specs: {} }),
  P({ name: 'Standard Size Stands', subtitle: 'Extinguisher Floor Stands', category: 'fire-safety-equipment', price: 1350, description: 'Standard size stands for fire extinguishers.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Fire_extinguisher_in_wall_mount.jpg/960px-Fire_extinguisher_in_wall_mount.jpg', specs: {} }),
  P({ name: 'DCP Discharge Pipe', subtitle: 'Spare Discharge Hose', category: 'fire-safety-equipment', price: 450, description: 'Spare discharge pipe for DCP extinguishers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789062602/4kg-DCP-Fire-Extinguisher-Discharging-Hose_syq8fh.avif', specs: {} }),
  P({ name: 'AFFF / Halotron Discharge Pipe', subtitle: 'Spare Discharge Hose', category: 'fire-safety-equipment', price: 450, description: 'Spare discharge pipe for AFFF and Halotron extinguishers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789064324/OIP_20_gzcsow.webp', specs: {} }),
  P({ name: 'DCP Trolley Discharge Pipe', subtitle: 'Spare Discharge Hose', category: 'fire-safety-equipment', price: 3500, description: 'Spare discharge pipe for DCP trolley units.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789064002/OIP_19_ufkdpm.webp', specs: {} }),
  P({ name: 'CO₂ Discharge Pipe (3kg)', subtitle: 'Spare Discharge Hose', category: 'fire-safety-equipment', price: 4500, capacity: '3 KG', description: 'Spare discharge pipe for 3kg CO₂ extinguishers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789064492/OIP_21_nddzc8.webp', specs: { capacity: '3 KG' } }),
  P({ name: 'CO₂ Discharge Pipe (5kg)', subtitle: 'Spare Discharge Hose', category: 'fire-safety-equipment', price: 4500, capacity: '5 KG', description: 'Spare discharge pipe for 5kg CO₂ extinguishers.', image: 'https://res.cloudinary.com/h0krm6ex/image/upload/v1789064476/5kg-co2-fire-extinguisher-hose-horn_zgcycq.jpg', specs: { capacity: '5 KG' } }),
];

const findProduct = (keyword: string): Product | undefined =>
  PRODUCTS.find((p) => p.name.toLowerCase().includes(keyword.toLowerCase()));

export const INITIAL_CART: CartItem[] = (() => {
  const a = findProduct('DCP Fire Extinguisher 6KG');
  const b = findProduct('Sprinkler Head (UL Listed Korea)');
  const items: CartItem[] = [];
  if (a) {
    items.push({
      id: 'cart-1',
      productId: a.id,
      product: a,
      quantity: 12,
    });
  }
  if (b) {
    items.push({
      id: 'cart-2',
      productId: b.id,
      product: b,
      quantity: 50,
    });
  }
  return items;
})();