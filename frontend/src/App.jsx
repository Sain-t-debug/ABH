import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import { useAuth } from './context/AuthContext';

// Pages
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CollectionsPage from './pages/CollectionsPage';

// Seller Pages
import SellerLayout from './components/seller/SellerLayout';
import SellerDashboard from './pages/seller/SellerDashboard';
import SellerProducts from './pages/seller/SellerProducts';
import SellerFeaturedCatalog from './pages/seller/SellerFeaturedCatalog';
import SellerOrders from './pages/seller/SellerOrders';
import SellerReviews from './pages/seller/SellerReviews';
import SellerSettings from './pages/seller/SellerSettings';

// Policy Pages
import PolicyPage from './pages/PolicyPage';

// Loading spinner
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#F7EBDD]">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-[#C5A477] border-t-[#E98B50] rounded-full animate-spin mx-auto mb-4" />
      <p className="text-[#5A3517] font-serif text-sm tracking-wider">Loading…</p>
    </div>
  </div>
);

// Protected route wrapper
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

// Layout with Navbar + Footer
function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full max-w-full overflow-x-hidden">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ScrollToTop />
      <Routes>
        {/* ── Public routes ── */}
        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        <Route path="/shop" element={<MainLayout><ShopPage /></MainLayout>} />
        <Route path="/collections" element={<MainLayout><CollectionsPage /></MainLayout>} />
        <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
        <Route path="/product/:id" element={<MainLayout><ProductDetailPage /></MainLayout>} />
        <Route path="/cart" element={<MainLayout><CartPage /></MainLayout>} />
        <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
        <Route path="/register" element={<MainLayout><RegisterPage /></MainLayout>} />

        {/* Policy pages */}
        <Route path="/shipping-policy" element={<MainLayout><PolicyPage page="shipping" /></MainLayout>} />
        <Route path="/returns-policy" element={<MainLayout><PolicyPage page="returns" /></MainLayout>} />
        <Route path="/care-guide" element={<MainLayout><PolicyPage page="care" /></MainLayout>} />
        <Route path="/privacy-policy" element={<MainLayout><PolicyPage page="privacy" /></MainLayout>} />
        <Route path="/payment-guide" element={<MainLayout><PolicyPage page="payment" /></MainLayout>} />

        {/* ── Protected customer routes ── */}
        <Route path="/wishlist" element={<ProtectedRoute><MainLayout><WishlistPage /></MainLayout></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><MainLayout><CheckoutPage /></MainLayout></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><MainLayout><ProfilePage /></MainLayout></ProtectedRoute>} />

        {/* ── Seller routes (SellerLayout handles its own auth guard) ── */}
        <Route path="/seller" element={<SellerLayout><SellerDashboard /></SellerLayout>} />
        <Route path="/seller/products" element={<SellerLayout><SellerProducts /></SellerLayout>} />
        <Route path="/seller/featured" element={<SellerLayout><SellerFeaturedCatalog /></SellerLayout>} />
        <Route path="/seller/orders" element={<SellerLayout><SellerOrders /></SellerLayout>} />
        <Route path="/seller/reviews" element={<SellerLayout><SellerReviews /></SellerLayout>} />
        <Route path="/seller/settings" element={<SellerLayout><SellerSettings /></SellerLayout>} />

        {/* ── 404 ── */}
        <Route path="*" element={
          <MainLayout>
            <div className="min-h-screen bg-[#F7EBDD] flex flex-col items-center justify-center text-center px-6">
              <h1 className="font-serif text-7xl text-[#C5A477] mb-4">404</h1>
              <p className="text-[#5A3517] text-xl mb-2 font-serif">Page not found</p>
              <p className="text-[#5A3517]/70 mb-8">The page you're looking for doesn't exist.</p>
              <a href="/" className="px-8 py-3 bg-[#E98B50] text-white rounded-full hover:bg-[#d4773f] transition-colors font-medium tracking-wide">
                Back to Home
              </a>
            </div>
          </MainLayout>
        } />
      </Routes>
    </Suspense>
  );
}

