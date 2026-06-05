import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, UserPlus, AlertCircle, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
  const { register, loading, user } = useAuthStore();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('Free_User');
  const [error, setError] = useState('');
  
  // Focus states
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passFocused, setPassFocused] = useState(false);
  const [confirmFocused, setConfirmFocused] = useState(false);
  const [shake, setShake] = useState(false);

  // Password strength
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: 'Empty', color: 'bg-white/10' });

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Compute password strength whenever password changes
  useEffect(() => {
    if (!password) {
      setPasswordStrength({ score: 0, label: 'Empty', color: 'bg-white/10' });
      return;
    }

    let score = 0;
    if (password.length >= 6) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    let label = 'Very Weak';
    let color = 'bg-rose-500';

    if (score === 2) {
      label = 'Weak';
      color = 'bg-orange-500';
    } else if (score === 3) {
      label = 'Fair';
      color = 'bg-yellow-500';
    } else if (score === 4) {
      label = 'Good';
      color = 'bg-blue-500';
    } else if (score === 5) {
      label = 'Strong';
      color = 'bg-emerald-500';
    }

    setPasswordStrength({ score, label, color });
  }, [password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      triggerShake();
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      triggerShake();
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      triggerShake();
      return;
    }

    try {
      await register(fullName, email, password, role);
      toast.success('Registration successful! Please login.');
      navigate(`/login?registered=true&email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError(err.message || 'Registration failed');
      triggerShake();
      toast.error(err.message || 'Registration failed');
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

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
        className="w-full max-w-md relative animate-fade-in"
      >
        {/* Glow */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-70 blur-2xl" />

        {/* Card */}
        <div className="bg-[#12121a]/70 border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Create Account
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Sign up to explore the AI-Genius sandbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="relative">
              <label
                className={`absolute left-10 transition-all duration-200 pointer-events-none ${
                  nameFocused || fullName
                    ? 'top-[-8px] text-[10px] text-purple-400 bg-[#12121a] px-1.5'
                    : 'top-[15px] text-sm text-slate-500'
                }`}
              >
                Full Name
              </label>
              <div className="flex items-center">
                <User className="absolute left-3 h-5 w-5 text-slate-500" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onFocus={() => setNameFocused(true)}
                  onBlur={() => setNameFocused(false)}
                  className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-sm focus:outline-none transition-all ${
                    nameFocused
                      ? 'border-purple-500/80 shadow-[0_0_15px_rgba(124,58,237,0.2)]'
                      : 'border-white/10'
                  }`}
                  placeholder={nameFocused ? 'John Doe' : ''}
                />
              </div>
            </div>

            {/* Email */}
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

            {/* Password */}
            <div className="relative">
              <label
                className={`absolute left-10 transition-all duration-200 pointer-events-none ${
                  passFocused || password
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
                  onFocus={() => setPassFocused(true)}
                  onBlur={() => setPassFocused(false)}
                  className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-sm focus:outline-none transition-all ${
                    passFocused
                      ? 'border-purple-500/80 shadow-[0_0_15px_rgba(124,58,237,0.2)]'
                      : 'border-white/10'
                  }`}
                  placeholder={passFocused ? '••••••••' : ''}
                />
              </div>
              
              {/* Password Strength Indicator Bar */}
              {password && (
                <div className="mt-2 px-1">
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-slate-400">Password Strength:</span>
                    <span className="font-semibold" style={{ color: passwordStrength.color.replace('bg-', 'text-') }}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${passwordStrength.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label
                className={`absolute left-10 transition-all duration-200 pointer-events-none ${
                  confirmFocused || confirmPassword
                    ? 'top-[-8px] text-[10px] text-purple-400 bg-[#12121a] px-1.5'
                    : 'top-[15px] text-sm text-slate-500'
                }`}
              >
                Confirm Password
              </label>
              <div className="flex items-center">
                <Lock className="absolute left-3 h-5 w-5 text-slate-500" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onFocus={() => setConfirmFocused(true)}
                  onBlur={() => setConfirmFocused(false)}
                  className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-sm focus:outline-none transition-all ${
                    confirmFocused
                      ? 'border-purple-500/80 shadow-[0_0_15px_rgba(124,58,237,0.2)]'
                      : 'border-white/10'
                  }`}
                  placeholder={confirmFocused ? '••••••••' : ''}
                />
              </div>
            </div>

            {/* Role Selector */}
            <div className="space-y-1.5">
              <span className="text-xs text-slate-400 px-1">Select Access Role:</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('Free_User')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    role === 'Free_User'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <User className="h-4 w-4" />
                  <span>Free User</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('Premium_User')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    role === 'Premium_User'
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.1)]'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Award className="h-4 w-4" />
                  <span>Premium User</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-500 px-1 mt-1 leading-normal flex items-start gap-1">
                <ShieldAlert className="h-3 w-3 text-slate-500 shrink-0 mt-0.5" />
                <span>Note: Admin accounts can only be created by seeding or directly in database for security.</span>
              </p>
            </div>

            {/* Inline Error */}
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

            {/* Submit */}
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
                  <span>Creating Account...</span>
                </div>
              ) : (
                <>
                  <UserPlus className="h-5 w-5" />
                  <span>Register</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
