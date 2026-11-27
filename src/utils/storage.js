/**
 * Shared LocalStorage utilities for KhaLo.
 * Preserves exact original key names and safely parses/serializes data
 * without silently overwriting valid existing user data.
 */

export const STORAGE_KEYS = {
  USERS: 'users',
  CURRENT_USER: 'currentUser',
  CART: 'khalo_cart',
  APPLIED_PROMO: 'khalo_applied_promo',
  FAVORITES: 'khalo_favorites',
  FAVORITES_META: 'khalo_favorites_meta',
  FAVORITES_INIT: 'khalo_favorites_init',
  FAVORITES_SEEDED: 'khalo_favorites_seeded',
  LOCATION: 'khalo_location',
  MANUAL_ADDRESS: 'khalo_manual_address',
  SAVED_ADDRESSES: 'khalo_saved_addresses',
  ACTIVE_ORDER: 'khalo_active_order',
  ACTIVE_ORDERS: 'khalo_active_orders',
};

export function readStorageJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === undefined || raw === '') {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function writeStorageJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function readStorageString(key, fallback = '') {
  try {
    const raw = localStorage.getItem(key);
    return raw === null || raw === undefined ? fallback : raw;
  } catch {
    return fallback;
  }
}

export function writeStorageString(key, value) {
  try {
    localStorage.setItem(key, String(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorageKey(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
