export type PageRoute =
  | 'home'
  | 'about'
  | 'products'
  | 'product-detail'
  | 'process'
  | 'why'
  | 'contact'
  | 'manage';

export type InquiryStatus = 'new' | 'reviewed' | 'responded';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  isPlaceholder: boolean;
  specifications: ProductSpecification[];
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  isPlaceholder: boolean;
  specifications: ProductSpecification[];
}

export interface BusinessInquiry {
  id: string;
  referenceId: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  productOfInterest: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface InquiryInput {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  productOfInterest: string;
  message: string;
  website?: string;
}

export interface AdminStatus {
  needsSetup: boolean;
  envConfigured: boolean;
  authenticated: boolean;
  notificationEmailConfigured: boolean;
}
