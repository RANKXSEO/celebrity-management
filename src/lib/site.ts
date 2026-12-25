export const PHONE = "(646) 222-4346";
export const TEL = "tel:+16462224346";
export const EMAIL = "contact@celebrity-reputation-management.com";

/** Neighbours of a page in its list, going round in a circle, so every page of a hub gets the same number of links. */
export function neighbours<T extends { slug: string }>(list: T[], slug: string, count = 3): T[] {
  const i = list.findIndex((x) => x.slug === slug);
  return Array.from({ length: Math.min(count, list.length - 1) }, (_, k) => list[(i + 1 + k) % list.length]);
}
