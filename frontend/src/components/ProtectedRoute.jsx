import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isInitialized, checkAuth } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    if (!isInitialized) {
      checkAuth();
    }
  }, [isInitialized, checkAuth]);

  // Show a premium glassmorphic skeleton loader while initializing auth
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
        <div className="w-full max-w-4xl space-y-6">
          {/* Skeleton Header */}
          <div className="h-16 bg-[#12121a] rounded-2xl animate-pulse border border-white/5 flex items-center px-6">
            <div className="h-6 w-32 bg-white/10 rounded-md"></div>
            <div className="ml-auto flex space-x-4">
              <div className="h-6 w-20 bg-white/10 rounded-md"></div>
              <div className="h-6 w-16 bg-white/10 rounded-md"></div>
            </div>
          </div>
          {/* Skeleton Body Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-48 bg-[#12121a] rounded-2xl animate-pulse border border-white/5 p-6 space-y-4">
              <div className="h-6 w-1/2 bg-white/10 rounded-md"></div>
              <div className="h-4 w-5/6 bg-white/10 rounded-md"></div>
              <div className="h-10 w-full bg-white/10 rounded-lg mt-4"></div>
            </div>
            <div className="h-48 bg-[#12121a] rounded-2xl animate-pulse border border-white/5 p-6 space-y-4">
              <div className="h-6 w-1/2 bg-white/10 rounded-md"></div>
              <div className="h-4 w-5/6 bg-white/10 rounded-md"></div>
              <div className="h-10 w-full bg-white/10 rounded-lg mt-4"></div>
            </div>
            <div className="h-48 bg-[#12121a] rounded-2xl animate-pulse border border-white/5 p-6 space-y-4">
              <div className="h-6 w-1/2 bg-white/10 rounded-md"></div>
              <div className="h-4 w-5/6 bg-white/10 rounded-md"></div>
              <div className="h-10 w-full bg-white/10 rounded-lg mt-4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If not logged in, redirect to login page
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If role is not allowed, redirect to unauthorized
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
