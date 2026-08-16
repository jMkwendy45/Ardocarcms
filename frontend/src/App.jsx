import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CompareProvider } from './context/CompareContext';
import { FavouriteProvider } from './context/FavouriteContext';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CompareDrawer } from './components/vehicle/CompareDrawer';

import { Home } from './pages/Home';
import { LocalCars } from './pages/LocalCars';
import { ImportCars } from './pages/ImportCars';
import { CarDetails } from './pages/CarDetails';
import { Compare } from './pages/Compare';
import { Auth } from './pages/Auth';
import { BusinessDashboard } from './pages/BusinessDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { CustomerDashboard } from './pages/CustomerDashboard';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

export const App = () => {
  return (
    <AuthProvider>
      <CompareProvider>
        <FavouriteProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans',sans-serif]">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/local-cars" element={<LocalCars />} />
                  <Route path="/import-cars" element={<ImportCars />} />
                  <Route path="/vehicles/:id" element={<CarDetails />} />
                  <Route path="/compare" element={<Compare />} />
                  <Route path="/login" element={<Auth initialMode="login" />} />
                  <Route path="/register" element={<Auth initialMode="dealer-register" />} />
                  
                  <Route
                    path="/business/dashboard"
                    element={
                      <ProtectedRoute roles={['BUSINESS', 'ADMIN']}>
                        <BusinessDashboard />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/admin/dashboard"
                    element={
                      <ProtectedRoute roles={['ADMIN']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/customer/dashboard"
                    element={
                      <ProtectedRoute roles={['CUSTOMER', 'BUSINESS', 'ADMIN']}>
                        <CustomerDashboard />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
              <CompareDrawer />
              <Footer />
            </div>
          </BrowserRouter>
        </FavouriteProvider>
      </CompareProvider>
    </AuthProvider>
  );
};

export default App;
