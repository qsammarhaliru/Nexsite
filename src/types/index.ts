export type UserRole = 
  | 'Quantity Surveyor'
  | 'Supplier'
  | 'Contractor'
  | 'Developer'
  | 'Client'
  | 'Consultant'
  | 'Manufacturer'
  | 'Administrator';

export type VerificationStatus = 'Pending' | 'Verified' | 'Gold Verified' | 'Rejected';

export interface UserProfile {
  uid: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  companyName?: string;
  niqsRegNo?: string; // For Quantity Surveyors
  corenRegNo?: string; // For Engineers/Consultants
  cacNumber?: string; // For Registered Businesses
  state: string;
  lga: string;
  address?: string;
  avatarUrl?: string;
  bio?: string;
  verificationStatus: VerificationStatus;
  createdAt: string;
}

export interface SupplierStorefront {
  id: string;
  userId: string;
  companyName: string;
  logo: string;
  banner: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  whatsapp?: string;
  state: string;
  lga: string;
  address: string;
  verificationStatus: VerificationStatus;
  rating: number;
  reviewCount: number;
  businessHours: string;
  cacNumber: string;
  yearEstablished: number;
  deliveryCoverage: string[]; // List of states covered
}

export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string; // e.g. "50kg Bag", "Tonne", "m³", "Sheet", "Length"
  specification: string; // e.g. "BS 4449 Grade 500B", "NIS 444:2014 CEM I 42.5N"
  standardPriceNaira: number;
  priceRange: { min: number; max: number };
  popularBrands: string[];
  description: string;
  image: string;
  verifiedSupplierCount: number;
  lastUpdated: string;
  priceTrendPercentage: number; // positive or negative
}

export interface SupplierProduct {
  id: string;
  supplierId: string;
  materialId: string;
  materialName: string;
  category: string;
  brand: string;
  priceNaira: number;
  unit: string;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Made to Order';
  deliveryTime: string; // e.g. "Same Day Delivery", "24-48 Hours", "3-5 Days"
  minOrderQuantity: number;
  notes?: string;
  lastPriceUpdate: string;
}

export interface DailyPricePoint {
  id: string;
  materialId: string;
  materialName: string;
  state: string;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
  date: string; // YYYY-MM-DD
}

export interface PriceHistoryRecord {
  date: string;
  price: number;
}

export interface RFQItem {
  materialId: string;
  materialName: string;
  quantity: number;
  unit: string;
  specNotes?: string;
}

export interface RFQQuotationResponse {
  id: string;
  supplierId: string;
  supplierName: string;
  supplierLogo: string;
  supplierPhone: string;
  supplierState: string;
  unitPrices: { materialId: string; price: number }[];
  deliveryFeeNaira: number;
  totalNaira: number;
  validUntil: string;
  deliveryDays: number;
  terms: string;
  status: 'Pending' | 'Accepted' | 'Declined';
  createdAt: string;
}

export interface RFQ {
  id: string;
  rfqNumber: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  userPhone: string;
  projectTitle: string;
  deliveryState: string;
  deliveryLGA: string;
  deliveryAddress: string;
  items: RFQItem[];
  targetSupplierIds?: string[]; // Empty means broadcast to region
  status: 'Draft' | 'Submitted' | 'Quotes Received' | 'Completed' | 'Cancelled';
  responses: RFQQuotationResponse[];
  createdAt: string;
  deadlineDate: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: string;
  rfqId?: string;
  read: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'price_alert' | 'rfq_update' | 'verification' | 'system' | 'message';
  read: boolean;
  createdAt: string;
  linkModule?: string;
}

export interface SupplierReview {
  id: string;
  supplierId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  rating: number; // 1 to 5
  comment: string;
  createdAt: string;
}
