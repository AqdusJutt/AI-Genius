import React, { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '../store/authStore';
import axiosClient from '../api/axiosClient';
import { Play, ShieldAlert, Cpu, Timer, Lock, RefreshCw, Trash2 } from 'lucide-react';
import GlowCard from '../components/GlowCard';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, expiresAt } = useAuthStore();
  
  const [freeResult, setFreeResult] = useState(null);
  const [premiumResult, setPremiumResult] = useState(null);
  const [purgeResult, setPurgeResult] = useState(null);
  
  const [freeLoading, setFreeLoading] = useState(false);
  const [premiumLoading, setPremiumLoading] = useState(false);
  const [purgeLoading, setPurgeLoading] = useState(false);

  // Time remaining state in seconds
  const [timeRemaining, setTimeRemaining] = useState(0);
  const hasWarnedRef = useRef(false);

  // Expiry countdown effect
  useEffect(() => {
    if (!expiresAt) return;

    const calculateTime = () => {
      const diff = expiresAt - Date.now();
      const seconds = Math.max(0, Math.floor(diff / 1000));
      setTimeRemaining(seconds);

      // Warning toast when 60 seconds or less are remaining
      if (seconds <= 60 && seconds > 0 && !hasWarnedRef.current) {
        hasWarnedRef.current = true;
        toast('Access token expiring in less than 1 minute. Silent refresh will run on your next action.', {
          icon: '⚠️',
          id: 'token-expiry-warning',
          duration: 5000,
        });
      }

      // Reset warning flag if token is refreshed and expiresAt increases
      if (seconds > 60) {
        hasWarnedRef.current = false;
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [expiresAt]);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'Admin':
        return (
          <span className="px-3 py-1 text-sm font-semibold rounded-full bg-red-500/10 text-red-400 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]">
            Admin Access
          </span>
        );
      case 'Premium_User':
        return (
          <span className="px-3 py-1 text-sm font-semibold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
            Premium Access
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 text-sm font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            Free Access
          </span>
        );
    }
  };

  const runFreeModel = async () => {
    setFreeLoading(true);
    try {
      const response = await axiosClient.get('/ai/free-model');
      setFreeResult(response.data);
      toast.success('Free model response received!');
    } catch (error) {
      const msg = error.response?.data?.message || 'Error executing free model';
      setFreeResult({ error: msg, statusCode: error.response?.status || 500 });
      toast.error(`Execution failed: ${msg}`);
    } finally {
      setFreeLoading(false);
    }
  };

  const runPremiumModel = async () => {
    setPremiumLoading(true);
    try {
      const response = await axiosClient.post('/ai/premium-model');
      setPremiumResult(response.data);
      toast.success('Premium response generated!');
    } catch (error) {
      const msg = error.response?.data?.message || 'Error executing premium model';
      setPremiumResult({ error: msg, statusCode: error.response?.status || 500 });
      toast.error(`Execution failed: ${msg}`);
    } finally {
      setPremiumLoading(false);
    }
  };

  const runPurgeCache = async () => {
    setPurgeLoading(true);
    try {
      const response = await axiosClient.delete('/ai/purge-cache');
      setPurgeResult(response.data);
      toast.success('Model cache purged!');
    } catch (error) {
      const msg = error.response?.data?.message || 'Error purging cache';
      setPurgeResult({ error: msg, statusCode: error.response?.status || 500 });
      toast.error(`Purge failed: ${msg}`);
    } finally {
      setPurgeLoading(false);
    }
  };

  // Helper to render Response Panel
  const ResponsePanel = ({ data, placeholder = 'Ready to execute. Click action button.' }) => {
    return (
      <div className="mt-4 p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-[11px] text-purple-300/90 overflow-x-auto min-h-[100px] max-h-[200px]">
        {data ? (
          <pre>{JSON.stringify(data, null, 2)}</pre>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 italic mt-6">
            {placeholder}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-10 py-6">
      {/* Dashboard Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-white/5 pb-6">
        <div>
          <h1
            className="text-3xl font-extrabold tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Developer Sandbox Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Logged in as <span className="text-purple-400 font-semibold">{user?.fullName}</span> ({user?.email})
          </p>
        </div>
        <div className="flex items-center gap-3">
          {user && getRoleBadge(user.role)}
          
          {/* JWT Countdown */}
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-xl text-slate-300 font-mono text-sm shadow-inner">
            <Timer className="h-4 w-4 text-purple-400 animate-pulse" />
            <span className="text-slate-400 text-xs">JWT Exp:</span>
            <span className={timeRemaining <= 60 ? 'text-red-400 font-bold' : 'text-purple-300 font-semibold'}>
              {formatTime(timeRemaining)}
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Action Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Free Model Card */}
        <GlowCard glowColor="from-emerald-500/10 to-teal-500/10" className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-emerald-400" />
                <h3 className="font-bold text-lg text-white">Free Model</h3>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                All Roles
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Accessible to all authenticated accounts. Triggers a `GET /api/ai/free-model` fetch request.
            </p>
          </div>

          <div>
            <button
              onClick={runFreeModel}
              disabled={freeLoading}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-300 rounded-xl text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {freeLoading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              <span>Run Free Model</span>
            </button>
            <ResponsePanel data={freeResult} />
          </div>
        </GlowCard>

        {/* Premium Model Card */}
        {(() => {
          const isLocked = user?.role === 'Free_User';
          return (
            <GlowCard
              glowColor={isLocked ? 'from-slate-500/5 to-slate-500/5' : 'from-amber-500/10 to-yellow-500/10'}
              className={`flex flex-col justify-between ${isLocked ? 'opacity-65 border-white/5 bg-[#12121a]/30' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    {isLocked ? (
                      <Lock className="h-5 w-5 text-slate-500" />
                    ) : (
                      <Cpu className="h-5 w-5 text-amber-400" />
                    )}
                    <h3 className="font-bold text-lg text-white">Premium Model</h3>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Premium & Admin
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Requires Premium or Admin credentials. Triggers a secure `POST /api/ai/premium-model` resource request.
                </p>
              </div>

              <div>
                <button
                  onClick={runPremiumModel}
                  disabled={premiumLoading || isLocked}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-50 ${
                    isLocked
                      ? 'bg-white/2 border-white/5 text-slate-500 cursor-not-allowed'
                      : 'bg-amber-500/10 border-amber-500/20 hover:bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {premiumLoading ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : isLocked ? (
                    <Lock className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span>{isLocked ? 'Locked for Free Users' : 'Run Premium Model'}</span>
                </button>
                <ResponsePanel
                  data={premiumResult}
                  placeholder={isLocked ? '🚫 Unlock Premium Tier to execute this endpoint.' : 'Ready to execute. Click action button.'}
                />
              </div>
            </GlowCard>
          );
        })()}

        {/* Admin Cache Purge Card */}
        {(() => {
          const isAdmin = user?.role === 'Admin';
          return (
            <GlowCard
              glowColor={!isAdmin ? 'from-slate-500/5 to-slate-500/5' : 'from-red-500/10 to-rose-500/10'}
              className={`flex flex-col justify-between ${!isAdmin ? 'opacity-65 border-white/5 bg-[#12121a]/30' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    {!isAdmin ? (
                      <Lock className="h-5 w-5 text-slate-500" />
                    ) : (
                      <Trash2 className="h-5 w-5 text-red-400" />
                    )}
                    <h3 className="font-bold text-lg text-white">Purge Server Cache</h3>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 border border-red-500/20">
                    Admin Only
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  Requires Admin role. Triggers a destructive `DELETE /api/ai/purge-cache` system maintenance request.
                </p>
              </div>

              <div>
                <button
                  onClick={runPurgeCache}
                  disabled={purgeLoading || !isAdmin}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-50 ${
                    !isAdmin
                      ? 'bg-white/2 border-white/5 text-slate-500 cursor-not-allowed'
                      : 'bg-red-500/10 border-red-500/20 hover:bg-red-500/20 text-red-300'
                  }`}
                >
                  {purgeLoading ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : !isAdmin ? (
                    <Lock className="h-4 w-4" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                  <span>{!isAdmin ? 'Admin Clearance Required' : 'Purge Cache'}</span>
                </button>
                <ResponsePanel
                  data={purgeResult}
                  placeholder={!isAdmin ? '🚫 Access Restricted. Admin clearance required.' : 'Ready to execute. Click action button.'}
                />
              </div>
            </GlowCard>
          );
        })()}

      </div>

      {/* Info Card explaining mechanics */}
      <div className="bg-purple-950/10 border border-purple-500/20 rounded-2xl p-6 flex flex-col md:flex-row gap-4 items-start">
        <div className="p-3 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-xl">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-sm text-slate-200">How to test silent refreshing & RBAC:</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            1. <strong>Token Expiry warning:</strong> Wait for the countdown timer to reach less than 1:00. A toast alert will slide in from the top-right warning that the token is near expiration.
          </p>
          <p className="text-xs text-slate-400 leading-relaxed mt-1">
            2. <strong>Axios Interceptor refresh:</strong> Let the countdown reach 00:00 (expired). Now, click "Run Free Model". The app will intercept the failed 401 request, make a silent `POST /auth/refresh` request, receive a new token, display a "Token refreshed ✓" badge on the top right, and complete your model execution without logging you out!
          </p>
          <p className="text-xs text-slate-400 leading-relaxed mt-1">
            3. <strong>RBAC checks:</strong> Attempting to access endpoints above your access level returns a standard HTTP 403 response, outputting the error JSON directly inside the viewer panels.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
