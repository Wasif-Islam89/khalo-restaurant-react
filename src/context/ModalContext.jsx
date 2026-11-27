import { createContext, useCallback, useContext, useState } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [selectedPortionIndex, setSelectedPortionIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const openModal = useCallback((dish, initialPortionIndex = 0) => {
    if (!dish) return;
    setSelectedDish(dish);
    setSelectedPortionIndex(initialPortionIndex);
    setQuantity(1);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const incrementQty = useCallback(() => {
    setQuantity((prev) => prev + 1);
  }, []);

  const decrementQty = useCallback(() => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  }, []);

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        selectedDish,
        selectedPortionIndex,
        quantity,
        openModal,
        closeModal,
        setSelectedPortionIndex,
        setQuantity,
        incrementQty,
        decrementQty,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return ctx;
}
