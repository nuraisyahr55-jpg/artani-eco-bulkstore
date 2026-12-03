import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatRupiah,
  calculateSubtotal,
  calculateShipping,
  calculateTotal,
  getTotalItemCount,
  addToCartItems,
  updateCartItemQuantity,
  removeCartItem,
  SHIPPING_COST_MAKASSAR,
} from './cart';
import { Product, CartItem } from '../types';

const mockProductA: Product = {
  id: 'TSN-ROS-015',
  name: 'Pink Rosebud',
  category: 'tisane',
  categoryLabel: 'Tisane',
  weightGrams: 15,
  weightLabel: '15 g',
  price: 22000,
  formattedPrice: 'Rp22.000',
  image: '/src/assets/images/category_tisane_flowers_1794039354124.jpg',
  description: 'Organic whole dried rosebuds.',
  tastingNotes: ['Delicate floral', 'Sweet aroma'],
  ingredients: ['100% Dried Pink Rosebud'],
  inStock: true,
  rating: 4.9,
  reviewCount: 32,
};

const mockProductB: Product = {
  id: 'TSN-ROS-030',
  name: 'Pink Rosebud',
  category: 'tisane',
  categoryLabel: 'Tisane',
  weightGrams: 30,
  weightLabel: '30 g',
  price: 40000,
  formattedPrice: 'Rp40.000',
  image: '/src/assets/images/category_tisane_flowers_1794039354124.jpg',
  description: 'Organic whole dried rosebuds.',
  tastingNotes: ['Delicate floral', 'Sweet aroma'],
  ingredients: ['100% Dried Pink Rosebud'],
  inStock: true,
  rating: 4.9,
  reviewCount: 32,
};

test('formatRupiah formats Indonesian currency with periods correctly', () => {
  assert.equal(formatRupiah(22000), 'Rp22.000');
  assert.equal(formatRupiah(10000), 'Rp10.000');
  assert.equal(formatRupiah(18000), 'Rp18.000');
  assert.equal(formatRupiah(0), 'Rp0');
});

test('calculateSubtotal and calculateTotal calculate with fixed Makassar shipping', () => {
  const items: CartItem[] = [
    {
      product: mockProductA,
      quantity: 2,
      selectedWeightGrams: 15,
      selectedSku: 'TSN-ROS-015',
      unitPrice: 22000,
    },
    {
      product: mockProductB,
      quantity: 1,
      selectedWeightGrams: 30,
      selectedSku: 'TSN-ROS-030',
      unitPrice: 40000,
    },
  ];

  // 2 * 22.000 + 1 * 40.000 = 84.000
  const subtotal = calculateSubtotal(items);
  assert.equal(subtotal, 84000);

  const shipping = calculateShipping(items);
  assert.equal(shipping, SHIPPING_COST_MAKASSAR);
  assert.equal(shipping, 10000);

  const total = calculateTotal(items);
  assert.equal(total, 94000);

  const itemCount = getTotalItemCount(items);
  assert.equal(itemCount, 3);
});

test('empty cart has 0 subtotal, 0 shipping, and 0 total', () => {
  const empty: CartItem[] = [];
  assert.equal(calculateSubtotal(empty), 0);
  assert.equal(calculateShipping(empty), 0);
  assert.equal(calculateTotal(empty), 0);
  assert.equal(getTotalItemCount(empty), 0);
});

test('addToCartItems adds new item or increments existing variant', () => {
  let items: CartItem[] = [];
  items = addToCartItems(items, mockProductA, 1);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 1);
  assert.equal(items[0].selectedSku, 'TSN-ROS-015');

  // Increment same SKU
  items = addToCartItems(items, mockProductA, 2);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 3);

  // Add different SKU variant
  items = addToCartItems(items, mockProductB, 1, 30, 'TSN-ROS-030', 40000);
  assert.equal(items.length, 2);
  assert.equal(items[1].selectedSku, 'TSN-ROS-030');
  assert.equal(items[1].quantity, 1);
});

test('updateCartItemQuantity updates quantity and removes if <= 0', () => {
  let items: CartItem[] = [
    {
      product: mockProductA,
      quantity: 2,
      selectedWeightGrams: 15,
      selectedSku: 'TSN-ROS-015',
      unitPrice: 22000,
    },
  ];

  items = updateCartItemQuantity(items, 'TSN-ROS-015', 5);
  assert.equal(items[0].quantity, 5);

  items = updateCartItemQuantity(items, 'TSN-ROS-015', 0);
  assert.equal(items.length, 0);
});

test('removeCartItem removes item by SKU', () => {
  let items: CartItem[] = [
    {
      product: mockProductA,
      quantity: 1,
      selectedWeightGrams: 15,
      selectedSku: 'TSN-ROS-015',
      unitPrice: 22000,
    },
  ];

  items = removeCartItem(items, 'TSN-ROS-015');
  assert.equal(items.length, 0);
});

import {
  PRODUCTS_DATA,
  PINK_ROSEBUDS_IMAGE,
  LEMONGRASS_STALKS_IMAGE,
  LAVENDER_BUDS_IMAGE,
  QRIS_BARCODE_IMAGE,
} from '../data/products';

test('PRODUCTS_DATA has 14 SKUs with strict botanical image accuracy and signature ingredient thumbnails', () => {
  assert.equal(PRODUCTS_DATA.length, 14);

  const rose15 = PRODUCTS_DATA.find((p) => p.id === 'TSN-ROS-015');
  const rose30 = PRODUCTS_DATA.find((p) => p.id === 'TSN-ROS-030');
  const lemongrass = PRODUCTS_DATA.find((p) => p.id === 'TSN-LMG-025');
  const lavender = PRODUCTS_DATA.find((p) => p.id === 'TSN-LAV-015');
  const calmingNight = PRODUCTS_DATA.find((p) => p.id === 'TEA-CLM-030');
  const citrusGlow = PRODUCTS_DATA.find((p) => p.id === 'TEA-GLW-030');

  assert.equal(rose15?.image, PINK_ROSEBUDS_IMAGE);
  assert.equal(rose30?.image, PINK_ROSEBUDS_IMAGE);
  assert.equal(lemongrass?.image, LEMONGRASS_STALKS_IMAGE);
  assert.equal(lavender?.image, LAVENDER_BUDS_IMAGE);
  assert.ok(QRIS_BARCODE_IMAGE.includes('qris_payment_barcode'));

  assert.equal(calmingNight?.ingredientThumbnails?.length, 3);
  assert.equal(citrusGlow?.ingredientThumbnails?.length, 3);
});

