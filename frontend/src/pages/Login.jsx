import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
  const { login, loading, user } = useAuthStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [shake, setShake] = useState(false);

  // Check if we are already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Pre-fill credentials based on role parameter for demo convenience
  useEffect(() => {
    // If redirected from successful registration, populate registered email and keep password blank
    if (searchParams.get('registered') === 'true') {
      const registeredEmail = searchParams.get('email');
      if (registeredEmail) {
        setEmail(decodeURIComponent(registeredEmail));
      }
      setPassword('');
      return;
    }

    const roleParam = searchParams.get('role');
    if (roleParam === 'Admin') {
      setEmail('admin@aigenius.com');
      setPassword('Admin@123');
    } else if (roleParam === 'Premium_User') {
      setEmail('premium@aigenius.com');
      setPassword('Premium@123');
    } else if (roleParam === 'Free_User') {
      setEmail('free@aigenius.com');
      setPassword('Free@123');
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      triggerShake();
      return;
    }

    try {
      await login(email, password);
      toast.success('Successfully logged in!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
      triggerShake();
      toast.error(err.message || 'Login failed');
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  // Shake animation configuration
  const shakeVariants = {
    shake: {
      x: [0, -10, 10, -10, 10, -5, 5, 0],
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        animate={shake ? 'shake' : ''}
        variants={shakeVariants}
        className="w-full max-w-md relative"
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-70 blur-2xl" />

        {/* Login Card */}
        <div className="bg-[#12121a]/70 border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Welcome Back
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Sign in to access your AI endpoints.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="relative">
              <label
                className={`absolute left-10 transition-all duration-200 pointer-events-none ${
                  emailFocused || email
                    ? 'top-[-8px] text-[10px] text-purple-400 bg-[#12121a] px-1.5'
                    : 'top-[15px] text-sm text-slate-500'
                }`}
              >
                Email Address
              </label>
              <div className="flex items-center">
                <Mail className="absolute left-3 h-5 w-5 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-sm focus:outline-none transition-all ${
                    emailFocused
                      ? 'border-purple-500/80 shadow-[0_0_15px_rgba(124,58,237,0.2)]'
                      : 'border-white/10'
                  }`}
                  placeholder={emailFocused ? 'e.g. user@aigenius.com' : ''}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="relative">
              <label
                className={`absolute left-10 transition-all duration-200 pointer-events-none ${
                  passwordFocused || password
                    ? 'top-[-8px] text-[10px] text-purple-400 bg-[#12121a] px-1.5'
                    : 'top-[15px] text-sm text-slate-500'
                }`}
              >
                Password
              </label>
              <div className="flex items-center">
                <Lock className="absolute left-3 h-5 w-5 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-sm focus:outline-none transition-all ${
                    passwordFocused
                      ? 'border-purple-500/80 shadow-[0_0_15px_rgba(124,58,237,0.2)]'
                      : 'border-white/10'
                  }`}
                  placeholder={passwordFocused ? '••••••••' : ''}
                />
              </div>
            </div>

            {/* Inline Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs font-semibold"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden group flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(124,58,237,0.45)] active:scale-[0.98] disabled:opacity-65"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Signing In...</span>
                </div>
              ) : (
                <>
                  <LogIn className="h-5 w-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Preseeding Area */}
          <div className="mt-8 border-t border-white/5 pt-6">
            <p className="text-center text-xs text-slate-500 mb-3">Quick-login preset accounts:</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setEmail('free@aigenius.com');
                  setPassword('Free@123');
                  setError('');
                }}
                className="py-1 px-2 text-[10px] font-semibold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 hover:bg-emerald-500/10 rounded-md transition-all"
              >
                Free User
              </button>
              <button
                onClick={() => {
                  setEmail('premium@aigenius.com');
                  setPassword('Premium@123');
                  setError('');
                }}
                className="py-1 px-2 text-[10px] font-semibold text-amber-400 bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 rounded-md transition-all"
              >
                Premium User
              </button>
              <button
                onClick={() => {
                  setEmail('admin@aigenius.com');
                  setPassword('Admin@123');
                  setError('');
                }}
                className="py-1 px-2 text-[10px] font-semibold text-red-400 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 rounded-md transition-all"
              >
                Admin User
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-slate-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-purple-400 hover:text-purple-300 font-semibold hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
