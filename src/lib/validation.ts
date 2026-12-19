import type { InquiryInput, ProductInput, ProductItem, ProductSpecification } from '../types/domain';

export interface ValidationResult<T> {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: T;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\-()\s]{6,24}$/;

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function cleanMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

export function slugify(text: string): string {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return base || 'portfolio-item';
}

export function isSafeImageUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/')) {
    return !url.startsWith('//') && !url.includes('..');
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeExternalHref(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    );
  } catch {
    return false;
  }
}

export function formatWhatsAppUrl(phoneNumber: string, defaultMessage: string): string | null {
  const digits = phoneNumber.replace(/[^0-9]/g, '');
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(defaultMessage)}`;
}

export function validateInquiryInput(raw: Partial<InquiryInput>): ValidationResult<InquiryInput> {
  const errors: Record<string, string> = {};

  const name = cleanText(raw.name, 120);
  const companyName = cleanText(raw.companyName, 140);
  const email = cleanText(raw.email, 160).toLowerCase();
  const phone = cleanText(raw.phone, 32);
  const country = cleanText(raw.country, 100);
  const productOfInterest = cleanText(raw.productOfInterest, 140);
  const message = cleanMultiline(raw.message, 3000);
  const website = cleanText(raw.website, 200);

  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (companyName.length < 2) {
    errors.companyName = 'Please enter your company or organization name.';
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid business email address.';
  }
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number with country code if needed.';
  }
  if (country.length < 2) {
    errors.country = 'Please specify your country or destination market.';
  }
  if (productOfInterest.length < 2) {
    errors.productOfInterest = 'Please select or enter a product or category of interest.';
  }
  if (message.length < 15) {
    errors.message = 'Please share at least a brief summary of your requirements (15+ characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      companyName,
      email,
      phone,
      country,
      productOfInterest,
      message,
      website,
    },
  };
}

export function validateProductInput(raw: Partial<ProductInput>): ValidationResult<ProductInput> {
  const errors: Record<string, string> = {};

  const name = cleanText(raw.name, 120);
  const category = cleanText(raw.category, 80);
  const shortDescription = cleanText(raw.shortDescription, 280);
  const fullDescription = cleanMultiline(raw.fullDescription, 4000);
  const imageUrl = cleanText(raw.imageUrl, 600);
  const isPlaceholder = Boolean(raw.isPlaceholder);

  const rawSpecs = Array.isArray(raw.specifications) ? raw.specifications : [];
  const specifications: ProductSpecification[] = rawSpecs
    .map((spec) => ({
      label: cleanText(spec?.label, 60),
      value: cleanText(spec?.value, 160),
    }))
    .filter((spec) => spec.label.length > 0 && spec.value.length > 0)
    .slice(0, 12);

  if (name.length < 2) {
    errors.name = 'Product name must be at least 2 characters.';
  }
  if (category.length < 2) {
    errors.category = 'Category name must be at least 2 characters.';
  }
  if (shortDescription.length < 10) {
    errors.shortDescription = 'Short description must be at least 10 characters.';
  }
  if (fullDescription.length < 15) {
    errors.fullDescription = 'Full description must be at least 15 characters.';
  }
  if (imageUrl && !isSafeImageUrl(imageUrl)) {
    errors.imageUrl = 'Image URL must be a valid http(s) URL or local / path.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      category,
      shortDescription,
      fullDescription,
      imageUrl,
      isPlaceholder,
      specifications,
    },
  };
}

export function getCategories(products: ProductItem[]): string[] {
  const unique = new Set<string>();
  for (const item of products) {
    if (item.category.trim()) {
      unique.add(item.category.trim());
    }
  }
  return Array.from(unique);
}

export function filterProducts(
  products: ProductItem[],
  category: string,
  query: string
): ProductItem[] {
  const normalizedCategory = category.trim().toLowerCase();
  const normalizedQuery = query.trim().toLowerCase();

  return products.filter((item) => {
    const matchesCategory =
      !normalizedCategory ||
      normalizedCategory === 'all' ||
      item.category.trim().toLowerCase() === normalizedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.shortDescription.toLowerCase().includes(normalizedQuery) ||
      item.fullDescription.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function generateReferenceId(prefix = 'RDH', timestamp = Date.now()): string {
  const year = new Date(timestamp).getUTCFullYear();
  const code = (Math.floor(timestamp / 1000) % 100000).toString().padStart(5, '0');
  return `${prefix}-${year}-${code}`;
}
