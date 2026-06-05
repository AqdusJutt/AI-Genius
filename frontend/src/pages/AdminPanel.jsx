import React, { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import { Shield, Users, Award, EyeOff, Loader2 } from 'lucide-react';
import GlowCard from '../components/GlowCard';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ total: 0, free: 0, premium: 0, admin: 0 });
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const response = await axiosClient.get('/auth/users');
      setUsers(response.data.users);
      setStats(response.data.stats);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch admin dashboard metrics';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const getRoleBadge = (role) => {
    switch (role) {
      case 'Admin':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
            Admin
          </span>
        );
      case 'Premium_User':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Premium
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Free User
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-10 w-10 text-purple-500 animate-spin" />
        <p className="text-slate-400 text-sm animate-pulse">Analyzing security registry...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-6">
      {/* Page Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/5 text-red-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <Shield className="h-3.5 w-3.5" />
          <span>Security Observability Console</span>
        </div>
        <h1
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Administrator Control Panel
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Monitor access credentials and system accounts in real-time.
        </p>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlowCard glowColor="from-blue-500/10 to-indigo-500/10" className="flex flex-row items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Users</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.total}</h3>
          </div>
        </GlowCard>

        <GlowCard glowColor="from-amber-500/10 to-yellow-500/10" className="flex flex-row items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Premium Users</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.premium}</h3>
          </div>
        </GlowCard>

        <GlowCard glowColor="from-emerald-500/10 to-teal-500/10" className="flex flex-row items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Free Users</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.free}</h3>
          </div>
        </GlowCard>

        <GlowCard glowColor="from-red-500/10 to-rose-500/10" className="flex flex-row items-center gap-4">
          <div className="p-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Administrators</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.admin}</h3>
          </div>
        </GlowCard>
      </div>

      {/* User Database Table */}
      <div className="relative">
        <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-70 blur-2xl" />
        <div className="bg-[#12121a]/60 border border-white/10 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-white/5">
            <h3 className="font-bold text-lg text-white">Registered Users Directory</h3>
            <p className="text-slate-400 text-xs mt-1">Stored identities containing RBAC properties.</p>
          </div>

          {users.length === 0 ? (
            <div className="p-12 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
              <EyeOff className="h-8 w-8 text-slate-600" />
              <span>No user records found in the database.</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Full Name</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Role Access</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Registered At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-white/2 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-slate-200">{u.fullName}</td>
                      <td className="px-6 py-4 text-sm text-slate-400 font-mono">{u.email}</td>
                      <td className="px-6 py-4 text-sm">{getRoleBadge(u.role)}</td>
                      <td className="px-6 py-4 text-sm text-slate-400">
                        {new Date(u.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
