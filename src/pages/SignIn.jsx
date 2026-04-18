import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  ChevronLeft,
  KeyRound
} from 'lucide-react';

const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('SignIn data:', formData);
    // Simulate navigation to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-body text-on-surface overflow-hidden relative">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <header className="px-6 h-20 flex items-center justify-between max-w-7xl mx-auto w-full z-10">
        <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back</span>
        </Link>
        <div className="text-xl font-bold tracking-tighter text-slate-50 font-headline">
          ArenaSync <span className="text-primary">AI</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full"
        >
          <div className="glass-card p-10 rounded-3xl border-outline-variant/20 shadow-2xl">
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <KeyRound className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-3xl font-headline font-bold mb-2">Welcome Back</h1>
              <p className="text-on-surface-variant">Enter your credentials to access your arena intelligence.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold font-headline uppercase tracking-widest text-slate-400 ml-1">Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-slate-500 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type="email"
                    required
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-hidden focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-slate-600"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-bold font-headline uppercase tracking-widest text-slate-400">Password</label>
                  <a href="#" className="text-xs text-primary font-bold hover:underline">Forgot?</a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-slate-500 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type="password"
                    required
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-hidden focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-slate-600"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01, boxShadow: '0 0 20px rgba(60,215,255,0.2)' }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-primary text-on-primary font-headline font-bold py-4.5 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-primary/10 hover:bg-primary/90 transition-all mt-4"
              >
                Sign In
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-on-surface-variant">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary hover:underline font-bold">Register Now</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="py-8 text-center text-sm text-slate-500">
        <p>© 2026 ArenaSync AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default SignIn;
