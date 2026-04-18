import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Navigation, MapPin, TrendingDown, TrendingUp } from 'lucide-react';

const QueueCard = ({ type, name, time, status, trend }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'optimal': return 'text-emerald-500 bg-emerald-500/10';
      case 'steady': return 'text-amber-500 bg-amber-500/10';
      case 'busy': return 'text-red-500 bg-red-500/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-5 border-outline-variant/10 flex flex-col justify-between"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center border border-outline-variant/20">
            {type === 'gate' ? <Navigation className="w-5 h-5 text-primary" /> : <MapPin className="w-5 h-5 text-primary" />}
          </div>
          <div>
            <h4 className="font-headline font-bold text-sm block">{name}</h4>
            <div className={`inline-flex items-center text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-md mt-1 ${getStatusColor(status)}`}>
              {status}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1.5 justify-end">
            <Clock className="w-4 h-4 text-on-surface-variant" />
            <span className="text-xl font-headline font-bold">{time}</span>
          </div>
          <div className="flex items-center gap-1 justify-end mt-0.5">
            {trend === 'down' ? (
              <TrendingDown className="w-3 h-3 text-emerald-500" />
            ) : (
              <TrendingUp className="w-3 h-3 text-red-400" />
            )}
            <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tight">
              {trend === 'down' ? 'Clearing' : 'Increasing'}
            </span>
          </div>
        </div>
      </div>

      <button className="w-full py-2.5 rounded-xl bg-surface-container-highest/50 border border-outline-variant/20 text-xs font-bold font-headline uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
        Navigate Now
      </button>
    </motion.div>
  );
};

export default QueueCard;
