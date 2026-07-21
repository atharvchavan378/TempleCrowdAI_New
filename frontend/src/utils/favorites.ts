/**
 * localStorage-backed favorite temples storage.
 *
 * NOTE: The backend does not yet expose a favorites API. This module
 * isolates the storage mechanism so a future `/users/me/favorites`
 * endpoint can replace it without touching calling components.
 */

const FAVORITES_KEY = "tca_favorites";

export interface FavoriteTemple {
  id: number;
  name: string;
  city: string;
  state: string;
  addedAt: string;
}

export const favoritesStorage = {
  getAll(): FavoriteTemple[] {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },

  isFavorite(templeId: number): boolean {
    return this.getAll().some((f) => f.id === templeId);
  },

  add(favorite: Omit<FavoriteTemple, "addedAt">): void {
    const current = this.getAll();
    if (current.some((f) => f.id === favorite.id)) return;
    const updated = [...current, { ...favorite, addedAt: new Date().toISOString() }];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  },

  remove(templeId: number): void {
    const updated = this.getAll().filter((f) => f.id !== templeId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  },
};
