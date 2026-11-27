import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import '../../styles/global.css';
import '../../styles/components/location-dropdown.css';
import FloatingCartBar from '../common/FloatingCartBar';
import FloatingChat from '../common/FloatingChat';
import QuickViewModal from '../common/QuickViewModal';
import Toast from '../common/Toast';
import Footer from './Footer';
import Navbar from './Navbar';

const FLOATING_CART_ROUTES = new Set([
  '/home',
  '/menu',
  '/deals',
  '/specials',
  '/find-my-meal',
  '/favorites',
]);

const FLOATING_CHAT_ROUTES = new Set(['/home', '/profile', '/support']);

export default function MainLayout() {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const showFloatingCart = FLOATING_CART_ROUTES.has(normalizedPath);
  const showFloatingChat = FLOATING_CHAT_ROUTES.has(normalizedPath);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 900) {
        setIsMobileMenuOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <Navbar
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
      />

      <Outlet />

      <Footer />

      <Toast />

      {showFloatingCart && <FloatingCartBar />}

      <QuickViewModal />

      {showFloatingChat && <FloatingChat />}
    </>
  );
}
