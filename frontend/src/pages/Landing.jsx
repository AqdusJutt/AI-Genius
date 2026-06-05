import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Zap, ArrowRight, CheckCircle2, User, Award, Key } from 'lucide-react';
import GlowCard from '../components/GlowCard';

const Landing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for snappy feel
      },
    },
  };

  const featureTiers = [
    {
      title: 'Free Tier',
      price: '$0',
      description: 'Get started with our standard AI services at no cost.',
      icon: User,
      iconColor: 'text-emerald-400',
      borderColor: 'hover:border-emerald-500/30',
      glowColor: 'from-emerald-500/10 to-teal-500/10',
      badge: 'Free_User',
      features: ['Access to Free AI Model (free-gpt-mini)', '100 requests per day', 'Community support', 'Standard response time'],
      cta: 'Start for Free',
      link: '/register?role=Free_User',
    },
    {
      title: 'Premium Tier',
      price: '$29/mo',
      description: 'Unlock our state-of-the-art pro AI models and resources.',
      icon: Award,
      iconColor: 'text-amber-400',
      borderColor: 'hover:border-amber-500/30',
      glowColor: 'from-amber-500/15 to-yellow-500/10',
      badge: 'Premium_User',
      features: ['Access to Premium AI Model (ai-genius-pro)', 'Access to Free AI Model', 'Unlimited daily requests', 'Priority support', 'Ultra-fast inference speed'],
      cta: 'Upgrade to Premium',
      link: '/register?role=Premium_User',
      popular: true,
    },
    {
      title: 'Admin Console',
      price: 'Enterprise',
      description: 'Full infrastructure observability and server cache controls.',
      icon: Key,
      iconColor: 'text-red-400',
      borderColor: 'hover:border-red-500/30',
      glowColor: 'from-red-500/15 to-rose-500/10',
      badge: 'Admin',
      features: ['Access to Free & Premium Models', 'Full Admin Panel metrics', 'System cache purging capability', 'Mock user registry management', 'Dedicated SLA guarantees'],
      cta: 'Sign in as Admin',
      link: '/login?role=Admin',
    },
  ];

  return (
    <div className="py-12 sm:py-20 flex flex-col items-center">
      {/* Background Floating Elements */}
      <div className="absolute inset-0 -z-30 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 left-[15%] w-10 h-10 border border-purple-500/20 bg-purple-500/5 rounded-lg blur-[2px]"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -12, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-40 right-[15%] w-12 h-12 border border-blue-500/20 bg-blue-500/5 rounded-full blur-[2px]"
        />
      </div>

      {/* Hero Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-3xl space-y-6 px-4"
      >
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-2"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Next Generation JWT & RBAC Demo</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Empower Your Workflow With{' '}
          <span className="relative inline-block mt-1">
            <span className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg blur-md opacity-35" />
            <span className="relative bg-gradient-to-r from-purple-400 via-violet-300 to-blue-400 bg-clip-text text-transparent">
              AI-Genius
            </span>
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
        >
          A production-grade SaaS demo showcasing secure JWT cookie storage, role-based resource access control, and silent token refresh mechanics.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            to="/register"
            className="w-full sm:w-auto relative group overflow-hidden px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] flex items-center justify-center gap-2"
          >
            <span>Get Started Free</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-200"
          >
            Sign In
          </Link>
        </motion.div>
      </motion.div>

      {/* Feature / Tier Selection Section */}
      <div className="mt-24 w-full max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Explore SaaS Access Tiers
          </h2>
          <p className="text-slate-400 text-sm">
            Select a role to test the platform's authentication and authorization limits.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {featureTiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <GlowCard
                key={idx}
                glowColor={tier.glowColor}
                delay={idx * 0.1}
                className={`relative flex flex-col ${tier.popular ? 'border-purple-500/40 ring-1 ring-purple-500/20' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                    Most Popular
                  </div>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl bg-white/5 border border-white/5 ${tier.iconColor}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{tier.title}</h3>
                    <span className="text-xs text-slate-500">Badge: {tier.badge}</span>
                  </div>
                </div>

                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">{tier.price}</span>
                  {tier.price !== 'Enterprise' && <span className="text-sm text-slate-500">/ month</span>}
                </div>

                <p className="text-xs text-slate-400 mb-6 min-h-[32px]">{tier.description}</p>

                <div className="border-t border-white/5 my-4" />

                <ul className="space-y-3 mb-8 flex-grow">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={tier.link}
                  className={`w-full py-2.5 px-4 rounded-xl text-center text-xs font-bold transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.35)] hover:shadow-[0_0_20px_rgba(124,58,237,0.55)] hover:scale-[1.02]'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 hover:text-white'
                  }`}
                >
                  {tier.cta}
                </Link>
              </GlowCard>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;
