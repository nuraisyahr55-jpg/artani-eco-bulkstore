import { CartItem, Product } from '../types';

export const SHIPPING_COST_MAKASSAR = 10000; // Fixed Rp10.000 to Makassar

/**
 * Format a number into standard Indonesian Rupiah format: RpXX.000
 */
export function formatRupiah(amount: number): string {
  const formattedNumber = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `Rp${formattedNumber}`;
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function calculateShipping(items: CartItem[]): number {
  if (items.length === 0) return 0;
  return SHIPPING_COST_MAKASSAR;
}

export function calculateTotal(items: CartItem[]): number {
  const subtotal = calculateSubtotal(items);
  if (subtotal === 0) return 0;
  return subtotal + calculateShipping(items);
}

export function getTotalItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function addToCartItems(
  items: CartItem[],
  product: Product,
  quantity: number = 1,
  selectedWeightGrams?: number,
  selectedSku?: string,
  unitPrice?: number
): CartItem[] {
  const targetSku = selectedSku || product.id;
  const targetWeight = selectedWeightGrams || product.weightGrams;
  const targetPrice = unitPrice !== undefined ? unitPrice : product.price;

  const existingIndex = items.findIndex((item) => item.selectedSku === targetSku);

  if (existingIndex > -1) {
    const updated = [...items];
    updated[existingIndex] = {
      ...updated[existingIndex],
      quantity: updated[existingIndex].quantity + quantity,
    };
    return updated;
  }

  return [
    ...items,
    {
      product,
      quantity,
      selectedWeightGrams: targetWeight,
      selectedSku: targetSku,
      unitPrice: targetPrice,
    },
  ];
}

export function updateCartItemQuantity(
  items: CartItem[],
  sku: string,
  newQuantity: number
): CartItem[] {
  if (newQuantity <= 0) {
    return items.filter((item) => item.selectedSku !== sku);
  }
  return items.map((item) =>
    item.selectedSku === sku ? { ...item, quantity: newQuantity } : item
  );
}

export function removeCartItem(items: CartItem[], sku: string): CartItem[] {
  return items.filter((item) => item.selectedSku !== sku);
}
