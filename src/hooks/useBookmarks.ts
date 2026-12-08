import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'instant-learning:bookmarks:v1';

function readInitialBookmarks(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore malformed storage
  }
  return new Set();
}

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(readInitialBookmarks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(bookmarkedIds)));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  const toggleBookmark = useCallback((siteId: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(siteId)) {
        next.delete(siteId);
      } else {
        next.add(siteId);
      }
      return next;
    });
  }, []);

  return {
    bookmarkedIds,
    bookmarkCount: bookmarkedIds.size,
    toggleBookmark,
  };
}
