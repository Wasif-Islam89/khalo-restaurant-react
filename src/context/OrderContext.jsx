import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  readStorageJSON,
  removeStorageKey,
  writeStorageJSON,
} from '../utils/storage';

const OrderContext = createContext(null);

function normalizeOrderItems(ordersList) {
  if (!Array.isArray(ordersList)) return [];
  return ordersList.map((order) => {
    if (order && Array.isArray(order.items)) {
      const normalizedItems = order.items.map((it) => {
        const dishTitle =
          it.title && it.title !== 'Dish' && it.title !== 'Delicious Dish'
            ? it.title
            : it.name && it.name !== 'Dish' && it.name !== 'Delicious Dish'
              ? it.name
              : it.item || it.title || it.name || 'Special KhaLo Feast';
        return {
          ...it,
          title: dishTitle,
          name: dishTitle,
          quantity: parseInt(it.quantity ?? it.qty, 10) || 1,
        };
      });
      return { ...order, items: normalizedItems };
    }
    return order;
  });
}

function loadActiveOrdersFromStorage() {
  const list = readStorageJSON(STORAGE_KEYS.ACTIVE_ORDERS, null);
  if (Array.isArray(list)) {
    return normalizeOrderItems(list);
  }
  const single = readStorageJSON(STORAGE_KEYS.ACTIVE_ORDER, null);
  if (single && typeof single === 'object') {
    return normalizeOrderItems([single]);
  }
  return [];
}

function persistOrders(orders) {
  const normalized = normalizeOrderItems(orders);
  writeStorageJSON(STORAGE_KEYS.ACTIVE_ORDERS, normalized);
  if (normalized.length > 0) {
    writeStorageJSON(STORAGE_KEYS.ACTIVE_ORDER, normalized[0]);
  } else {
    removeStorageKey(STORAGE_KEYS.ACTIVE_ORDER);
  }
  return normalized;
}

export function OrderProvider({ children }) {
  const [activeOrders, setActiveOrders] = useState(loadActiveOrdersFromStorage);

  const createOrder = useCallback((orderData) => {
    const [normalizedOrder] = normalizeOrderItems([
      {
        placedAt: Date.now(),
        durationSec: 30 * 60,
        step: 1,
        ...orderData,
      },
    ]);

    setActiveOrders((prev) => {
      const next = [normalizedOrder, ...prev];
      return persistOrders(next);
    });

    return normalizedOrder;
  }, []);

  const updateOrder = useCallback((orderId, updates) => {
    setActiveOrders((prev) => {
      const next = prev.map((order) =>
        order.id === orderId ? { ...order, ...updates } : order
      );
      return persistOrders(next);
    });
  }, []);

  const saveAllOrders = useCallback((orders) => {
    setActiveOrders(persistOrders(orders));
  }, []);

  const removeOrder = useCallback((orderId) => {
    setActiveOrders((prev) => {
      const next = prev.filter((o) => o.id !== orderId);
      return persistOrders(next);
    });
  }, []);

  const getOrderById = useCallback(
    (orderId) =>
      activeOrders.find((o) => o.id === orderId) || activeOrders[0] || null,
    [activeOrders]
  );

  useEffect(() => {
    function handleStorage(event) {
      if (
        event.key === STORAGE_KEYS.ACTIVE_ORDERS ||
        event.key === STORAGE_KEYS.ACTIVE_ORDER
      ) {
        setActiveOrders(loadActiveOrdersFromStorage());
      }
    }
    function handleSessionReset() {
      setActiveOrders([]);
    }
    window.addEventListener('storage', handleStorage);
    window.addEventListener('khalo:session-reset', handleSessionReset);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('khalo:session-reset', handleSessionReset);
    };
  }, []);

  return (
    <OrderContext.Provider
      value={{
        activeOrders,
        activeOrder: activeOrders[0] || null,
        createOrder,
        updateOrder,
        saveAllOrders,
        removeOrder,
        getOrderById,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return ctx;
}
