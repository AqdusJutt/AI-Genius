import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LogOut, LayoutDashboard, Shield, Cpu, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

const Layout = ({ children }) => {
  const { user, logout, showRefreshedBadge } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Admin':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'Premium_User':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
  };

  const getRoleName = (role) => {
    switch (role) {
      case 'Admin':
        return 'Admin';
      case 'Premium_User':
        return 'Premium';
      default:
        return 'Free';
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-slate-100 font-sans overflow-x-hidden">
      <Toaster position="top-right" toastOptions={{
        className: 'bg-[#12121a] border border-white/10 text-slate-100 backdrop-blur-xl',
        duration: 4000,
      }} />

      {/* Aurora mesh background gradients */}
      <div className="absolute inset-0 -z-50 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/10 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/10 blur-[120px] animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] rounded-full bg-violet-900/5 blur-[150px] animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      {/* Navigation bar */}
      <nav className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <Cpu className="h-6 w-6 text-purple-500 transition-transform duration-300 group-hover:rotate-12" />
                <span className="text-xl font-bold bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent group-hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all">
                  AI-Genius
                </span>
              </Link>
            </div>

            {/* Menu options */}
            <div className="flex items-center gap-4">
              {user && (
                <div className="hidden sm:flex items-center gap-2 mr-2">
                  <span className="text-sm text-slate-400">{user.fullName}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleBadgeColor(user.role)}`}>
                    {getRoleName(user.role)}
                  </span>
                </div>
              )}

              {/* Silent Refresh Banner Indicator */}
              <AnimatePresence>
                {showRefreshedBadge && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -10 }}
                    className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold mr-2 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                  >
                    <RefreshCw className="h-3 w-3 animate-spin" style={{ animationDuration: '2s' }} />
                    <span>Token refreshed ✓</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {user ? (
                <div className="flex items-center gap-3">
                  <Link
                    to="/dashboard"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      location.pathname === '/dashboard'
                        ? 'bg-white/10 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>

                  {user.role === 'Admin' && (
                    <Link
                      to="/admin"
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        location.pathname === '/admin'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'text-slate-400 hover:text-purple-400 hover:bg-purple-500/5'
                      }`}
                    >
                      <Shield className="h-4 w-4" />
                      <span>Admin</span>
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/20"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-all"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="relative group overflow-hidden px-4 py-1.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(124,58,237,0.5)]"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main body content with page transition container */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-xs text-slate-500 mt-auto">
        <p>© {new Date().getFullYear()} AI-Genius SaaS Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
