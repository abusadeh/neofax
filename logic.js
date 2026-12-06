// Pure logic of the viewer (no DOM), so it can be tested with `npm test`.
// The Android app has the same rules in DrugSpans.kt and DrugShortcuts.kt.

/** Cover and contents pages that come before book page 1: PDF page 8 has "1" printed on it. */
export const FRONT_MATTER_PAGES = 7;
export const CONTENTS_TITLE = 'Contents';
export const MAX_RECENTS = 8;

/** Number printed on the page (the cover and contents show as 1). */
export function printedPage(pageIndex) {
  return Math.max(1, pageIndex + 1 - FRONT_MATTER_PAGES);
}

/**
 * Works out which drug a page belongs to: a drug runs from its first page up to the next drug's first page.
 * `drug` is null for the cover and contents pages before the first drug.
 */
export function createSpans(drugs, totalPages) {
  const byPage = [...drugs].sort((a, b) => a.page_index - b.page_index);
  return {
    at(pageIndex) {
      const page = Math.min(Math.max(pageIndex, 0), totalPages - 1);
      let owner = null;
      let next = null;
      for (const d of byPage) {
        if (d.page_index <= page) owner = d;
        else { next = d; break; }
      }
      const firstIndex = owner ? owner.page_index : 0;
      const lastIndex = (next ? next.page_index : totalPages) - 1;
      return {
        drug: owner,
        firstIndex,
        lastIndex,
        pageCount: lastIndex - firstIndex + 1,
        positionOf: (index) => index - firstIndex + 1,
      };
    },
  };
}

/** The texts shown for a page: header title and subtitle, and the label on the bottom pill. */
export function describePage(span, pageIndex) {
  const book = `Book P. ${printedPage(pageIndex)}`;
  if (!span.drug) {
    return { title: CONTENTS_TITLE, subtitle: book, pill: CONTENTS_TITLE };
  }
  const within = `Page ${span.positionOf(pageIndex)} of ${span.pageCount}`;
  return { title: span.drug.name, subtitle: `${book} · ${within}`, pill: within };
}

// --- Starred and recently opened drugs, kept by name ---

export const emptyShortcuts = () => ({ favorites: [], recents: [] });

export const isFavorite = (s, name) => s.favorites.includes(name);

export function toggleFavorite(s, name) {
  const favorites = isFavorite(s, name) ? s.favorites.filter((n) => n !== name) : [name, ...s.favorites];
  return { ...s, favorites };
}

export function opened(s, name, max = MAX_RECENTS) {
  return { ...s, recents: [name, ...s.recents.filter((n) => n !== name)].slice(0, max) };
}

export const serializeShortcuts = (s) => JSON.stringify(s);

/** Saved data that is missing or damaged gives empty shortcuts rather than an error. */
export function parseShortcuts(json) {
  try {
    const saved = JSON.parse(json);
    const names = (list) => (Array.isArray(list) ? list.filter((n) => typeof n === 'string') : []);
    return { favorites: names(saved.favorites), recents: names(saved.recents) };
  } catch {
    return emptyShortcuts();
  }
}
