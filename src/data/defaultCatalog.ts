import type { ProductItem } from '../types/domain';

/**
 * Default editable placeholder portfolio slots.
 * These are intentionally labeled as editable placeholders until RUDHEERAS confirms
 * its official export product categories and specifications.
 * Never import binary assets (.jpg) here because server.ts imports this module.
 */
export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'slot-01',
    slug: 'portfolio-slot-01-industrial-engineering',
    name: 'Industrial & Engineering Line',
    category: 'Placeholder Category 01',
    shortDescription:
      'Editable portfolio slot reserved for future confirmed industrial, hardware, or precision-manufactured export lines.',
    fullDescription:
      'This is an editable placeholder category structured to demonstrate how RUDHEERAS presents technical export lines to international buyers. Once your confirmed product portfolio is finalized, you can update the title, imagery, specifications, and commercial overview directly from the Portfolio Manager or configuration file.',
    imageUrl: '/src/assets/images/category_industrial_1797651507341.jpg',
    isPlaceholder: true,
    specifications: [
      { label: 'Portfolio Status', value: 'Editable Placeholder Slot' },
      { label: 'Packaging Format', value: 'To be confirmed per buyer inquiry' },
      { label: 'Minimum Order', value: 'Defined upon specification review' },
      { label: 'Documentation', value: 'Prepared per destination requirements' },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'slot-02',
    slug: 'portfolio-slot-02-agricultural-commodities',
    name: 'Agricultural & Natural Commodities',
    category: 'Placeholder Category 02',
    shortDescription:
      'Editable portfolio slot ready for verified food products, spices, grains, or botanical export commodities.',
    fullDescription:
      'This is an editable placeholder entry designed for natural commodities and agricultural exports. Replace this template with your confirmed product grades, origin details, shelf-life standards, and packaging formats as sourcing partnerships are established.',
    imageUrl: '/src/assets/images/category_agricultural_1797651509049.jpg',
    isPlaceholder: true,
    specifications: [
      { label: 'Portfolio Status', value: 'Editable Placeholder Slot' },
      { label: 'Grade & Sorting', value: 'Confirmed prior to quotation' },
      { label: 'Bulk Packaging', value: 'Tailored to shipping method' },
      { label: 'Inspection', value: 'Coordinated before dispatch' },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'slot-03',
    slug: 'portfolio-slot-03-textiles-fabrics',
    name: 'Textiles, Apparel & Woven Goods',
    category: 'Placeholder Category 03',
    shortDescription:
      'Editable portfolio slot prepared for natural textiles, woven fabrics, home furnishings, or apparel lines.',
    fullDescription:
      'Use this editable category slot to showcase confirmed fabric weaves, fiber compositions, GSM ranges, and custom private-label options. International buyers can request specifications or start a tailored sourcing conversation directly from this page.',
    imageUrl: '/src/assets/images/category_textiles_1797651508472.jpg',
    isPlaceholder: true,
    specifications: [
      { label: 'Portfolio Status', value: 'Editable Placeholder Slot' },
      { label: 'Material Options', value: 'To be updated with confirmed lines' },
      { label: 'Sampling', value: 'Available upon trade inquiry' },
      { label: 'Dispatch Terms', value: 'Discussed per shipment scope' },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'slot-04',
    slug: 'portfolio-slot-04-custom-sourcing',
    name: 'Custom Sourcing & Future Lines',
    category: 'Placeholder Category 04',
    shortDescription:
      'Reserved template for additional product categories, buyer-specific sourcing mandates, or new export verticals.',
    fullDescription:
      'RUDHEERAS is built to expand alongside partner requirements. This editable slot illustrates how buyer-specified sourcing requests and future product categories can be organized cleanly inside the digital catalog without redesigning the site.',
    imageUrl: '',
    isPlaceholder: true,
    specifications: [
      { label: 'Portfolio Status', value: 'Editable Placeholder Slot' },
      { label: 'Engagement Model', value: 'Requirement-led sourcing' },
      { label: 'Category Expansion', value: 'Add unlimited items via Manager' },
      { label: 'Inquiry Response', value: 'Direct trade team follow-up' },
    ],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
];
