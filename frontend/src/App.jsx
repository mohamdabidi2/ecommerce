import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AdminLayout from './layouts/AdminLayout';
import UserLayout from './layouts/UserLayout';
import MainLayout from './layouts/MainLayout';
import useAuthStore from './store/useAuthStore';
import useConfigStore from './store/useConfigStore';

// Lazy load pages
const Home = React.lazy(() => import('./pages/Home'));
const Login = React.lazy(() => import('./pages/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const Shop = React.lazy(() => import('./pages/Shop'));
const ProductDetails = React.lazy(() => import('./pages/ProductDetails'));
const Cart = React.lazy(() => import('./pages/Cart'));
const Checkout = React.lazy(() => import('./pages/Checkout'));
const OrderSuccess = React.lazy(() => import('./pages/OrderSuccess'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Profile = React.lazy(() => import('./pages/Profile'));
const FAQ = React.lazy(() => import('./pages/FAQ'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const Help = React.lazy(() => import('./pages/Help'));
const Legal = React.lazy(() => import('./pages/Legal'));
const Terms = React.lazy(() => import('./pages/Terms'));
const Cookies = React.lazy(() => import('./pages/Cookies'));

// Admin Pages
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));
const AdminCategories = React.lazy(() => import('./pages/admin/AdminCategories'));
const AdminProducts = React.lazy(() => import('./pages/admin/AdminProducts'));
const AdminOrders = React.lazy(() => import('./pages/admin/AdminOrders'));
const AdminUsers = React.lazy(() => import('./pages/admin/AdminUsers'));
const AdminMessages = React.lazy(() => import('./pages/admin/AdminMessages'));
const AdminSettings = React.lazy(() => import('./pages/admin/AdminSettings'));
const AdminCMS = React.lazy(() => import('./pages/admin/AdminCMS'));

// Extra User Pages
const UserOrders = React.lazy(() => import('./pages/UserOrders'));
const UserSettings = React.lazy(() => import('./pages/UserSettings'));
const UserWishlist = React.lazy(() => import('./pages/UserWishlist'));
const UserNotifications = React.lazy(() => import('./pages/UserNotifications'));
const UserInvoiceView = React.lazy(() => import('./pages/UserInvoiceView'));
const UserAddresses = React.lazy(() => import('./pages/UserAddresses'));

const ProtectedRoute = ({ children, isAdmin }) => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/" replace />; // Fallback to home/modal
  if (isAdmin && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

function App() {
  const { fetchConfig } = useConfigStore();

  React.useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  return (
    <Router>
      <Toaster />
      <React.Suspense fallback={
        <div className="h-screen flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-bold animate-pulse uppercase tracking-[0.4em] text-[10px]">Initializing Atelier...</p>
        </div>
      }>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/shop" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<MainLayout><Shop /></MainLayout>} />
          <Route path="/product/:id" element={<MainLayout><ProductDetails /></MainLayout>} />
          <Route path="/cart" element={<MainLayout><Cart /></MainLayout>} />
          <Route path="/about" element={<MainLayout><About /></MainLayout>} />
          <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
          <Route path="/faq" element={<MainLayout><FAQ /></MainLayout>} />
          <Route path="/privacy" element={<MainLayout><Privacy /></MainLayout>} />
          <Route path="/help" element={<MainLayout><Help /></MainLayout>} />
          <Route path="/legal" element={<MainLayout><Legal /></MainLayout>} />
          <Route path="/terms" element={<MainLayout><Terms /></MainLayout>} />
          <Route path="/cookies" element={<MainLayout><Cookies /></MainLayout>} />

          {/* User Dashboard Routes */}
          <Route path="/profile" element={<ProtectedRoute><UserLayout><Profile /></UserLayout></ProtectedRoute>} />
          <Route path="/profile/orders" element={<ProtectedRoute><UserLayout><UserOrders /></UserLayout></ProtectedRoute>} />
          <Route path="/profile/wishlist" element={<ProtectedRoute><UserLayout><UserWishlist /></UserLayout></ProtectedRoute>} />
          <Route path="/profile/notifications" element={<ProtectedRoute><UserLayout><UserNotifications /></UserLayout></ProtectedRoute>} />
          <Route path="/profile/settings" element={<ProtectedRoute><UserLayout><UserSettings /></UserLayout></ProtectedRoute>} />
          <Route path="/profile/addresses" element={<ProtectedRoute><UserLayout><UserAddresses /></UserLayout></ProtectedRoute>} />
          <Route path="/profile/orders/:id/invoice" element={<ProtectedRoute><UserInvoiceView /></ProtectedRoute>} />
          <Route path="/profile/*" element={<ProtectedRoute><UserLayout><Profile /></UserLayout></ProtectedRoute>} />

          {/* User Shop Flow */}
          <Route path="/checkout" element={<ProtectedRoute><MainLayout><Checkout /></MainLayout></ProtectedRoute>} />
          <Route path="/order-success/:id" element={<ProtectedRoute><MainLayout><OrderSuccess /></MainLayout></ProtectedRoute>} />

          {/* Admin Command Center */}
          <Route path="/admin" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
          <Route path="/admin/categories" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminCategories /></AdminLayout></ProtectedRoute>} />
          <Route path="/admin/products" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminProducts /></AdminLayout></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminOrders /></AdminLayout></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminUsers /></AdminLayout></ProtectedRoute>} />
          <Route path="/admin/messages" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminMessages /></AdminLayout></ProtectedRoute>} />
          <Route path="/admin/cms" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminCMS /></AdminLayout></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute isAdmin={true}><AdminLayout><AdminSettings /></AdminLayout></ProtectedRoute>} />
        </Routes>
      </React.Suspense>
    </Router>
  );
}

export default App;
