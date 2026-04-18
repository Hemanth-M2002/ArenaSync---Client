import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  Clock3, 
  MessageSquareCode, 
  Settings,
  LogOut,
  Sun,
  Moon,
  ChevronLeft,
  Menu,
  X,
  Zap
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Sidebar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: Map, label: 'Live Map', path: '/map' },
    { icon: Clock3, label: 'Queue Intel', path: '/queues' },
    { icon: MessageSquareCode, label: 'AI Assistant', path: '/assistant' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const sidebarVariants = {
    expanded: { width: '280px' },
    collapsed: { width: '88px' }
  };

  const NavItem = ({ icon: Icon, label, path, active }) => (
    <Link to={path}>
      <motion.div
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.98 }}
        className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all mb-1 cursor-pointer group ${
          active 
            ? 'bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/5' 
            : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors'
        }`}
      >
        <div className={`p-1 flex items-center justify-center shrink-0 ${active ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-headline font-bold text-sm whitespace-nowrap overflow-hidden"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
        {active && !collapsed && (
          <motion.div 
            layoutId="active-pill"
            className="ml-auto w-1.5 h-6 bg-primary rounded-full"
          />
        )}
      </motion.div>
    </Link>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full h-16 px-6 flex items-center justify-between bg-surface-container border-b border-outline-variant z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-headline font-bold">ArenaSync</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-on-surface">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={collapsed ? 'collapsed' : 'expanded'}
        variants={sidebarVariants}
        className="hidden lg:flex flex-col h-screen sticky top-0 bg-surface-container border-r border-outline-variant overflow-hidden p-4 z-50 transition-colors"
      >
        {/* Logo */}
        <div className="flex items-center gap-4 h-14 px-2 mb-8 relative">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary to-secondary-fixed flex items-center justify-center shadow-lg shadow-primary/20 shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col"
            >
              <span className="text-base font-headline font-bold leading-none tracking-tight">ArenaSync AI</span>
              <span className="text-[10px] font-bold text-primary tracking-[0.2em] mt-1">SMART VENUE</span>
            </motion.div>
          )}
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="absolute -right-1 w-6 h-6 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer shadow-sm text-on-surface-variant"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 space-y-1 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => (
            <NavItem 
              key={item.path} 
              {...item} 
              active={location.pathname === item.path}
            />
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="mt-auto space-y-4 px-2 pt-4 border-t border-outline-variant">
          {/* Theme Toggle - Creatively placed in Profile Section */}
          <div 
            onClick={toggleTheme}
            className={`flex items-center gap-4 p-2.5 rounded-2xl cursor-pointer transition-all ${
              collapsed ? 'bg-transparent' : 'bg-surface-container-highest/50 backdrop-blur-sm'
            } border border-outline-variant/10 hover:border-primary/30 group relative`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shadow-sm shrink-0 ${
              isDarkMode ? 'bg-slate-800 text-amber-400' : 'bg-amber-100 text-amber-600'
            }`}>
              {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-bold font-headline whitespace-nowrap">
                  {isDarkMode ? 'Lunar Mode' : 'Solar Mode'}
                </span>
                <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Tap to Toggle</span>
              </div>
            )}
            {/* Tooltip for collapsed mode */}
            {collapsed && (
               <div className="absolute left-16 bg-on-surface text-background px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity font-bold uppercase tracking-widest">
                 Toggle Theme
               </div>
            )}
          </div>

          {/* User Profile / Logout */}
          <div className="flex items-center gap-4 py-2 group cursor-pointer overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-slate-500 to-slate-400 shrink-0 border-2 border-outline-variant group-hover:border-primary transition-all">
               <img src="/user1.png" alt="Profile" className="w-full h-full object-cover rounded-lg" />
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-bold font-headline truncate">Marcus R.</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Platinum Fan</span>
              </div>
            )}
            {!collapsed && (
              <LogOut className="w-4 h-4 ml-auto text-on-surface-variant group-hover:text-red-400 transition-colors" />
            )}
          </div>
        </div>
      </motion.aside>

      {/* Mobile Drawer Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer Content */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-y-0 left-0 w-3/4 max-w-sm bg-surface-container z-50 p-6 flex flex-col"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-headline font-bold">ArenaSync AI</span>
            </div>

            <div className="flex-1 space-y-2">
              {menuItems.map((item) => (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-xl ${
                    location.pathname === item.path ? 'bg-primary/10 text-primary font-bold' : 'text-on-surface-variant'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-headline">{item.label}</span>
                </Link>
              ))}
            </div>

            <div className="mt-auto space-y-6">
              <div 
                onClick={() => { toggleTheme(); setMobileOpen(false); }}
                className="flex items-center justify-between p-4 bg-surface-container-highest rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  {isDarkMode ? <Moon className="text-amber-400 w-5 h-5" /> : <Sun className="text-amber-600 w-5 h-5" />}
                  <span className="font-headline font-bold">Theme</span>
                </div>
                <div className={`w-12 h-6 rounded-full p-1 transition-colors ${isDarkMode ? 'bg-primary' : 'bg-slate-300'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
                </div>
              </div>
              
              <div className="flex items-center gap-4 px-2">
                <div className="w-12 h-12 rounded-xl bg-slate-400 overflow-hidden">
                   <img src="/user1.png" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold font-headline">Marcus R.</p>
                  <p className="text-xs text-primary font-bold uppercase tracking-widest">Platinum Fan</p>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
