export type PageId =
  | 'home'
  | 'about'
  | 'shop'
  | 'services'
  | 'faq'
  | 'contact'
  | 'suppression'
  | 'amc'
  | 'risk'
  | 'cart'
  | 'product-detail';

export type TechnicalCategory =
  | 'all'
  | 'fixed-systems'
  | 'maintenance'
  | 'risk-management'
  | 'fire-extinguishers'
  | 'fire-alarm-systems'
  | 'fire-suppression-systems'
  | 'co2-systems'
  | 'fm200-systems'
  | 'fire-hydrant-systems'
  | 'fire-hoses'
  | 'hose-reels'
  | 'fire-fighting-foam'
  | 'sprinklers'
  | 'smoke-detectors'
  | 'safety-signs'
  | 'fire-safety-equipment';

export interface ProductSpecification {
  agentType?: string;
  capacity?: string;
  fireRating?: string;
  operatingPressure?: string;
  dischargeTime?: string;
  temperatureRange?: string;
  maxCuttingForce?: string;
  operatingPressureBar?: string;
  maxSpreadingForce?: string;
  spreadingDistance?: string;
  pushingForce?: string;
  extendedLength?: string;
  certification?: string;
  classification?: string;
  tempRating?: string;
  threadSize?: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  category: TechnicalCategory;
  badge?: {
    text: string;
    variant: 'gold' | 'red' | 'blue' | 'green';
  };
  stockStatus: {
    status: 'in-stock' | 'low-stock' | 'pre-order';
    location: string;
    color: string;
  };
  image: string;
  thumbnails?: string[];
  minOrder?: number;
  /** Capacity / volume for items sold in sizes (e.g. "6 KG", "2\" x 30 m", "1%") */
  capacity?: string;
  description?: string;
  detailedDescription?: string;
  specifications: ProductSpecification;
  sku?: string;
  /** When true no fixed price is shown; buyers are asked to request a quotation. */
  priceOnRequest?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
}

export interface RefillConfig {
  facilityLocation: 'karachi' | 'lahore' | 'islamabad' | 'other';
  extinguishingAgent: 'dcp' | 'co2' | 'afff' | 'clean-agent';
  cylinderWeight: string;
  quantity: number;
  hydroTesting: boolean;
}

export interface SiteSurveyFormData {
  firstName: string;
  lastName: string;
  companyName: string;
  footage: string;
}

export interface CorporateProcurementDetails {
  companyName: string;
  ntnStrn: string;
  deliveryAddress: string;
}
