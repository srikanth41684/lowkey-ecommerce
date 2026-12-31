export const freeShippingThreshold = 2000;
export const standardShippingFee = 99;

export function calculateShipping(subtotal: number) {
  return subtotal >= freeShippingThreshold ? 0 : standardShippingFee;
}
