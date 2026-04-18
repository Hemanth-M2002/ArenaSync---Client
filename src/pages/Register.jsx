import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Lock, 
  ArrowRight, 
  ChevronLeft,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration data:', formData);
    // Simulate navigation to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-body text-on-surface overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary-fixed/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Header / Back Navigation */}
      <header className="px-6 h-20 flex items-center justify-between max-w-7xl mx-auto w-full z-10">
        <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </Link>
        <div className="text-xl font-bold tracking-tighter text-slate-50 font-headline">
          ArenaSync <span className="text-primary">AI</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-10 rounded-3xl border-outline-variant/20 shadow-2xl relative overflow-hidden">
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                <h1 className="text-4xl font-headline font-bold mb-3 tracking-tight">Create your account</h1>
                <p className="text-on-surface-variant mb-10">Join thousands of fans enjoying a frictionless stadium experience.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold font-headline uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="w-5 h-5 text-slate-500 group-focus-within:text-primary transition-colors" />
                      </div>
                      <input
                        type="text"
                        required
                        className="w-full bg-surface-container-lowest border border-outline-variant/30 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-hidden focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-slate-600"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold font-headline uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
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

                  {/* Password Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold font-headline uppercase tracking-widest text-slate-400 ml-1">Password</label>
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
                    className="w-full bg-primary text-on-primary font-headline font-bold py-4.5 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-primary/10 hover:bg-primary/90 transition-all mt-8"
                  >
                    Start Your Experience
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </form>

                <div className="mt-8 text-center">
                  <p className="text-on-surface-variant">
                    Already have an account?{' '}
                    <Link to="/signin" className="text-primary hover:underline font-bold">Sign In</Link>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual / Benefits */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="hidden lg:block relative"
          >
            <div className="absolute -inset-10 bg-primary/10 blur-[100px] rounded-full" />
            
            <div className="relative rounded-3xl overflow-hidden border border-outline-variant/20 shadow-2xl">
              <img 
                src="/signup-hero.png" 
                alt="ArenaSync AI Visualization" 
                className="w-full h-auto"
              />
              {/* Overlay with features */}
              <div className="absolute bottom-0 inset-x-0 p-8 bg-linear-to-t from-slate-950 via-slate-950/80 to-transparent">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <ShieldCheck className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Secure Access</p>
                  </div>
                  <div className="text-center border-x border-white/10">
                    <Zap className="w-6 h-6 text-secondary-fixed mx-auto mb-2" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Instant Sync</p>
                  </div>
                  <div className="text-center">
                    <Globe className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Global Venues</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Status Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card px-6 py-4 rounded-2xl border-primary/30"
            >
              <div className="flex items-center gap-2">
                <span className="w-2h-2 rounded-full bg-secondary-fixed animate-pulse w-2 h-2" />
                <span className="text-xs font-bold text-slate-400">ENROLLING NOW</span>
              </div>
              <div className="text-xl font-bold font-headline mt-1">Free for Fans</div>
            </motion.div>
          </motion.div>

        </div>
      </main>

      <footer className="py-8 text-center text-sm text-slate-500">
        <p>© 2026 ArenaSync AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Register;
