/**
 * Unified product visibility for public surfaces.
 * Flip a flag to restore a product without deleting code or assets.
 */
export const productVisibility = {
  tsumu: true,
  kodo: true,
  moss: false,
  travelJournal: true,
} as const;

export type ProductId = keyof typeof productVisibility;

/** Public product order when visible */
export const publicProductOrder: ProductId[] = [
  "tsumu",
  "kodo",
  "travelJournal",
  "moss",
];

export function isProductVisible(id: ProductId) {
  return productVisibility[id];
}

export function visibleProductIds(order: readonly ProductId[] = publicProductOrder) {
  return order.filter(isProductVisible);
}
