export type Language = 'ar' | 'fr' | 'en';

export type LocalizedText = {
  ar: string;
  fr: string;
  en: string;
};

export type CarCategory = 'economy' | 'suv' | 'sedan' | 'compact';

export type TransmissionType = 'manual' | 'automatic';

export type FuelType = 'diesel' | 'petrol' | 'hybrid';

export interface CarItem {
  id: string;
  name: string;
  modelYear: string;
  category: CarCategory;
  pricePerDay: number;
  transmission: TransmissionType;
  fuel: FuelType;
  seats: number;
  airConditioned: boolean;
  images: string[];
  badge?: LocalizedText;
  description: LocalizedText;
  available: boolean;
  featured: boolean;
}

export interface BranchInfo {
  id: 'ouarzazate' | 'delivery';
  city: LocalizedText;
  district: LocalizedText;
  address: LocalizedText;
  airportCoverage: LocalizedText;
  hours: LocalizedText;
  image: string;
}

export interface AgencySettings {
  brandName: string;
  brandSubtitle: string;
  logoUrl: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappPrimary: string;
  whatsappSecondary: string;
  email: string;
  website: string;
  instagramHandle: string;
  instagramUrl: string;
  promoBannerUrl: string;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  aboutTitle: LocalizedText;
  aboutBody: LocalizedText;
  termsNote: LocalizedText;
  branches: BranchInfo[];
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface RentalTermItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GalleryImageOption {
  url: string;
  label: string;
}

export interface PublicSiteData {
  cars: CarItem[];
  settings: AgencySettings;
  faqs: FaqItem[];
  terms: RentalTermItem[];
  gallery: GalleryImageOption[];
}

export interface BookingPayload {
  customerName: string;
  customerPhone: string;
  branchId:
    | 'ouarzazate'
    | 'ouarzazate-airport'
    | 'marrakech-airport'
    | 'agadir-airport'
    | 'all-morocco';
  carId: string;
  pickupDate: string;
  returnDate: string;
  notes?: string;
  language: Language;
}

export interface BookingConfirmation {
  referenceCode: string;
  customerName: string;
  customerPhone: string;
  branchLabel: string;
  carName: string;
  carModelYear: string;
  dailyRate: number;
  pickupDate: string;
  returnDate: string;
  days: number;
  estimatedTotal: number;
  createdAt: string;
}

export interface PrivateBookingRecord extends BookingConfirmation {
  id: string;
  carId: string;
  branchId: string;
  notes?: string;
  status: 'new' | 'confirmed' | 'archived';
}
