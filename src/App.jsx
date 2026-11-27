import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import SplashPage from './pages/SplashPage';
import SignupPage from './pages/auth/SignupPage';
import LoginPage from './pages/auth/LoginPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import DealsPage from './pages/DealsPage';
import SpecialsPage from './pages/SpecialsPage';
import FavoritesPage from './pages/FavoritesPage';
import FindMyMealPage from './pages/FindMyMealPage';
import CartPage from './pages/CartPage';
import PaymentPage from './pages/PaymentPage';
import ProfilePage from './pages/ProfilePage';
import SupportPage from './pages/SupportPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot" element={<ForgotPasswordPage />} />
      <Route path="/payment" element={<PaymentPage />} />

      <Route element={<MainLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/find-my-meal" element={<FindMyMealPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/specials" element={<SpecialsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      </Route>
    </Routes>
  );
}
