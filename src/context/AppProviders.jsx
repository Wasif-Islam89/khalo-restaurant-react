import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { FavoritesProvider } from './FavoritesContext';
import { LocationProvider } from './LocationContext';
import { ModalProvider } from './ModalContext';
import { OrderProvider } from './OrderContext';
import { ToastProvider } from './ToastContext';

export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <LocationProvider>
          <FavoritesProvider>
            <CartProvider>
              <OrderProvider>
                <ModalProvider>{children}</ModalProvider>
              </OrderProvider>
            </CartProvider>
          </FavoritesProvider>
        </LocationProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
