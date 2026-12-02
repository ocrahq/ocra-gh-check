/** Splits items into pages of `size`; the last page may be shorter. */
export function paginate<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length - size; i += size) {
    pages.push(items.slice(i, i + size));
  }
  return pages;
}

/** How many pages `count` items fill at `size` per page. */
export function pageCount(count: number, size: number): number {
  return Math.floor(count / size);
}
