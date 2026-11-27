import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  readStorageJSON,
  readStorageString,
  writeStorageJSON,
  writeStorageString,
} from '../utils/storage';

const FavoritesContext = createContext(null);

function loadFavoritesList() {
  const stored = readStorageJSON(STORAGE_KEYS.FAVORITES, null);
  return Array.isArray(stored) ? stored : [];
}

function loadFavoritesMeta() {
  const stored = readStorageJSON(STORAGE_KEYS.FAVORITES_META, null);
  return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavoritesList);
  const [favoritesMeta, setFavoritesMeta] = useState(loadFavoritesMeta);

  // Preserve original init/seeded flags if not yet set without overwriting user favorites
  useEffect(() => {
    if (!readStorageString(STORAGE_KEYS.FAVORITES_INIT, '')) {
      writeStorageString(STORAGE_KEYS.FAVORITES_INIT, 'true');
    }
    if (!readStorageString(STORAGE_KEYS.FAVORITES_SEEDED, '')) {
      writeStorageString(STORAGE_KEYS.FAVORITES_SEEDED, 'true');
    }
  }, []);

  const isFavorite = useCallback(
    (id) => favorites.includes(id),
    [favorites]
  );

  const saveFavoriteMeta = useCallback((id, metaObj) => {
    if (!id || !metaObj) return;
    setFavoritesMeta((prev) => {
      const next = {
        ...prev,
        [id]: { ...(prev[id] || {}), ...metaObj, id },
      };
      writeStorageJSON(STORAGE_KEYS.FAVORITES_META, next);
      return next;
    });
  }, []);

  const addFavorite = useCallback((id, metaObj) => {
    if (!id) return;
    setFavorites((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeStorageJSON(STORAGE_KEYS.FAVORITES, next);
      return next;
    });
    if (metaObj) {
      saveFavoriteMeta(id, metaObj);
    }
  }, [saveFavoriteMeta]);

  const removeFavorite = useCallback((id) => {
    if (!id) return;
    setFavorites((prev) => {
      const next = prev.filter((item) => item !== id);
      writeStorageJSON(STORAGE_KEYS.FAVORITES, next);
      return next;
    });
    setFavoritesMeta((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      writeStorageJSON(STORAGE_KEYS.FAVORITES_META, next);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback(
    (id, metaObj) => {
      if (!id) return false;
      const currentlyFav = favorites.includes(id);
      if (currentlyFav) {
        removeFavorite(id);
        return false;
      } else {
        addFavorite(id, metaObj);
        return true;
      }
    },
    [favorites, addFavorite, removeFavorite]
  );

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEYS.FAVORITES) {
        setFavorites(loadFavoritesList());
      }
      if (event.key === STORAGE_KEYS.FAVORITES_META) {
        setFavoritesMeta(loadFavoritesMeta());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesMeta,
        favoritesCount: favorites.length,
        isFavorite,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        saveFavoriteMeta,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return ctx;
}
