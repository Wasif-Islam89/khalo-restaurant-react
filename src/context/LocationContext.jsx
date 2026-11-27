import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_ADDRESSES, KARACHI_AREAS } from '../data/locations';
import {
  STORAGE_KEYS,
  readStorageJSON,
  readStorageString,
  removeStorageKey,
  writeStorageJSON,
  writeStorageString,
} from '../utils/storage';

const LocationContext = createContext(null);

function cleanLocationName(raw) {
  if (!raw) return '';
  return String(raw).replace(/^Karachi\s*—\s*/i, '').trim();
}

function loadSavedAddresses() {
  const stored = readStorageJSON(STORAGE_KEYS.SAVED_ADDRESSES, null);
  if (Array.isArray(stored)) {
    return stored;
  }
  writeStorageJSON(STORAGE_KEYS.SAVED_ADDRESSES, DEFAULT_ADDRESSES);
  return DEFAULT_ADDRESSES;
}

export function LocationProvider({ children }) {
  const [location, setLocationState] = useState(() =>
    cleanLocationName(readStorageString(STORAGE_KEYS.LOCATION, ''))
  );
  const [manualAddress, setManualAddressState] = useState(() =>
    readStorageString(STORAGE_KEYS.MANUAL_ADDRESS, '')
  );
  const [savedAddresses, setSavedAddresses] = useState(loadSavedAddresses);

  const selectLocation = useCallback((areaName) => {
    const clean = cleanLocationName(areaName);
    if (!clean) return;
    writeStorageString(STORAGE_KEYS.LOCATION, clean);
    setLocationState(clean);
  }, []);

  const clearLocation = useCallback(() => {
    removeStorageKey(STORAGE_KEYS.LOCATION);
    setLocationState('');
  }, []);

  const setManualAddress = useCallback((addressText) => {
    const val = String(addressText || '');
    writeStorageString(STORAGE_KEYS.MANUAL_ADDRESS, val);
    setManualAddressState(val);
  }, []);

  const addAddress = useCallback(({ label, recipient, area, street }) => {
    const newAddr = {
      id: `addr-${Date.now()}`,
      label: label || 'Home',
      recipient: String(recipient || '').trim(),
      street: area ? `${String(street || '').trim()}, ${area}, Karachi` : String(street || '').trim(),
      hub: area ? `KhaLo ${area.split(' ')[0]} Hub (20 min)` : 'Karachi Express Hub (20 min)',
      isDefault: false,
    };

    setSavedAddresses((prev) => {
      const next = [...prev, newAddr];
      writeStorageJSON(STORAGE_KEYS.SAVED_ADDRESSES, next);
      return next;
    });
    return newAddr;
  }, []);

  const editAddress = useCallback((id, updates) => {
    setSavedAddresses((prev) => {
      const next = prev.map((addr) => (addr.id === id ? { ...addr, ...updates } : addr));
      writeStorageJSON(STORAGE_KEYS.SAVED_ADDRESSES, next);
      return next;
    });
  }, []);

  const deleteAddress = useCallback((id) => {
    setSavedAddresses((prev) => {
      const next = prev.filter((addr) => addr.id !== id);
      writeStorageJSON(STORAGE_KEYS.SAVED_ADDRESSES, next);
      return next;
    });
  }, []);

  const setDefaultAddress = useCallback((id) => {
    let chosen = null;
    setSavedAddresses((prev) => {
      const next = prev.map((addr) => {
        const isDef = addr.id === id;
        if (isDef) chosen = { ...addr, isDefault: true };
        return { ...addr, isDefault: isDef };
      });
      writeStorageJSON(STORAGE_KEYS.SAVED_ADDRESSES, next);
      return next;
    });
    return chosen;
  }, []);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEYS.LOCATION) {
        setLocationState(cleanLocationName(readStorageString(STORAGE_KEYS.LOCATION, '')));
      }
      if (event.key === STORAGE_KEYS.MANUAL_ADDRESS) {
        setManualAddressState(readStorageString(STORAGE_KEYS.MANUAL_ADDRESS, ''));
      }
      if (event.key === STORAGE_KEYS.SAVED_ADDRESSES) {
        const stored = readStorageJSON(STORAGE_KEYS.SAVED_ADDRESSES, null);
        if (Array.isArray(stored)) setSavedAddresses(stored);
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <LocationContext.Provider
      value={{
        areas: KARACHI_AREAS,
        location,
        manualAddress,
        savedAddresses,
        selectLocation,
        clearLocation,
        setManualAddress,
        addAddress,
        editAddress,
        deleteAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error('useLocationContext must be used within a LocationProvider');
  }
  return ctx;
}
