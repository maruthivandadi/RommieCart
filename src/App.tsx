/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { MobileContainer } from './components/MobileContainer';
import { BottomNav } from './components/BottomNav';
import Login from './pages/Login';
import Home from './pages/Home';
import Category from './pages/Category';
import Rooms from './pages/Rooms';
import Meals from './pages/Meals';
import Profile from './pages/Profile';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex-1 flex items-center justify-center h-full">Loading...</div>;
  if (!user) return <Navigate to="/" />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <MobileContainer>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
            <Route path="/category/:id" element={<PrivateRoute><Category /></PrivateRoute>} />
            <Route path="/rooms" element={<PrivateRoute><Rooms /></PrivateRoute>} />
            <Route path="/meals" element={<PrivateRoute><Meals /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          </Routes>
          <BottomNav />
        </MobileContainer>
      </BrowserRouter>
    </AuthProvider>
  );
}

