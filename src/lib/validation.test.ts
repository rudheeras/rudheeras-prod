import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProducts,
  formatWhatsAppUrl,
  generateReferenceId,
  getCategories,
  isSafeImageUrl,
  slugify,
  validateInquiryInput,
  validateProductInput,
} from './validation';
import type { ProductItem } from '../types/domain';

const sampleProducts: ProductItem[] = [
  {
    id: '1',
    slug: 'industrial-slot',
    name: 'Industrial & Engineering Goods',
    category: 'Category Slot 01',
    shortDescription: 'Editable placeholder for technical hardware.',
    fullDescription: 'Full editable specification entry.',
    imageUrl: '/src/assets/images/category_industrial_1797651507341.jpg',
    isPlaceholder: true,
    specifications: [],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    slug: 'agro-slot',
    name: 'Agricultural Commodities',
    category: 'Category Slot 02',
    shortDescription: 'Editable placeholder for food and spices.',
    fullDescription: 'Full editable specification entry for commodities.',
    imageUrl: '/src/assets/images/category_agricultural_1797651509049.jpg',
    isPlaceholder: true,
    specifications: [],
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
];

test('slugify creates clean URL-safe slugs', () => {
  assert.equal(slugify('Industrial & Engineering Goods!'), 'industrial-engineering-goods');
  assert.equal(slugify('   '), 'portfolio-item');
});

test('isSafeImageUrl blocks javascript/data schemes and traversal', () => {
  assert.equal(isSafeImageUrl(''), true);
  assert.equal(isSafeImageUrl('/src/assets/images/hero.jpg'), true);
  assert.equal(isSafeImageUrl('https://example.com/photo.jpg'), true);
  assert.equal(isSafeImageUrl('javascript:alert(1)'), false);
  assert.equal(isSafeImageUrl('data:image/svg+xml,<svg></svg>'), false);
  assert.equal(isSafeImageUrl('//evil.example/x.jpg'), false);
  assert.equal(isSafeImageUrl('/../secret'), false);
});

test('validateInquiryInput rejects invalid fields and accepts valid input', () => {
  const invalid = validateInquiryInput({
    name: 'A',
    companyName: '',
    email: 'not-an-email',
    phone: 'abc',
    country: '',
    productOfInterest: '',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.companyName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.country);
  assert.ok(invalid.errors.productOfInterest);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryInput({
    name: '  Aarav Mehta  ',
    companyName: 'Mehta Global Imports',
    email: 'AARAV@MEHTA.COM',
    phone: '+91 98200 12345',
    country: 'India',
    productOfInterest: 'Industrial & Engineering Goods',
    message: 'We are looking to discuss sourcing options for upcoming shipments.',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized?.name, 'Aarav Mehta');
  assert.equal(valid.sanitized?.email, 'aarav@mehta.com');
});

test('validateProductInput validates required fields and image URL', () => {
  const bad = validateProductInput({
    name: 'X',
    category: '',
    shortDescription: 'short',
    fullDescription: 'short',
    imageUrl: 'javascript:void(0)',
    isPlaceholder: false,
    specifications: [],
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.imageUrl);

  const ok = validateProductInput({
    name: 'Cotton Textiles',
    category: 'Textiles',
    shortDescription: 'Woven cotton and linen export line.',
    fullDescription: 'Full technical details and export packaging specifications.',
    imageUrl: '/src/assets/images/category_textiles_1797651508472.jpg',
    isPlaceholder: false,
    specifications: [
      { label: 'Origin', value: 'Editable' },
      { label: '', value: 'Ignored' },
    ],
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.sanitized?.specifications.length, 1);
});

test('filterProducts and getCategories work cleanly', () => {
  assert.deepEqual(getCategories(sampleProducts), ['Category Slot 01', 'Category Slot 02']);
  assert.equal(filterProducts(sampleProducts, 'all', '').length, 2);
  assert.equal(filterProducts(sampleProducts, 'Category Slot 01', '').length, 1);
  assert.equal(filterProducts(sampleProducts, 'all', 'spices').length, 1);
  assert.equal(filterProducts(sampleProducts, 'Category Slot 01', 'spices').length, 0);
});

test('formatWhatsAppUrl and generateReferenceId behave deterministically', () => {
  assert.equal(formatWhatsAppUrl('placeholder', 'Hi'), null);
  assert.equal(
    formatWhatsAppUrl('+91 98200 12345', 'Hello Rudheeras'),
    'https://wa.me/919820012345?text=Hello%20Rudheeras'
  );
  assert.equal(generateReferenceId('RDH', Date.UTC(2026, 0, 1, 0, 0, 42)), 'RDH-2026-25642');
});
