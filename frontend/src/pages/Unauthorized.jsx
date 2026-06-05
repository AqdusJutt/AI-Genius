import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="relative w-full max-w-lg">
        {/* Glow */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-red-500/15 to-purple-500/10 opacity-70 blur-3xl" />

        <div className="bg-[#12121a]/70 border border-white/10 backdrop-blur-xl rounded-2xl p-8 sm:p-10 shadow-2xl text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="inline-flex p-4 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-6"
          >
            <ShieldAlert className="h-12 w-12" />
          </motion.div>

          <h1
            className="text-6xl font-extrabold tracking-tight text-white mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            403
          </h1>
          <h2 className="text-xl font-bold text-slate-200 mb-4">Access Denied</h2>
          
          <p className="text-sm text-slate-400 max-w-xs mx-auto leading-relaxed mb-8">
            You don't have the permissions required to view this resource. Lower tier accounts are restricted from accessing this area.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_20px_rgba(124,58,237,0.45)] hover:scale-102 transition-all flex items-center justify-center gap-1.5"
            >
              <Home className="h-4 w-4" />
              <span>Dashboard Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
