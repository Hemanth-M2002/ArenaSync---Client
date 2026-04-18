import React from 'react';
import { motion } from 'framer-motion';
import { Users, AlertCircle, Info, Maximize2 } from 'lucide-react';

const HeatmapCard = () => {
  const zones = [
    { id: 'N1', name: 'North Stand', level: 'low', density: '12%', color: 'bg-emerald-500' },
    { id: 'N2', name: 'North Terrace', level: 'mod', density: '45%', color: 'bg-amber-500' },
    { id: 'E1', name: 'East Premium', level: 'high', density: '88%', color: 'bg-red-500' },
    { id: 'E2', name: 'East Wing', level: 'mod', density: '52%', color: 'bg-amber-500' },
    { id: 'S1', name: 'South Bowl', level: 'mod', density: '38%', color: 'bg-amber-500' },
    { id: 'S2', name: 'South Gate', level: 'low', density: '15%', color: 'bg-emerald-500' },
    { id: 'W1', name: 'West Deck', level: 'high', density: '92%', color: 'bg-red-500' },
    { id: 'W2', name: 'West Club', level: 'mod', density: '41%', color: 'bg-amber-500' },
  ];

  const getStatusText = (level) => {
    if (level === 'low') return 'Optimal';
    if (level === 'mod') return 'Steady';
    return 'Congested';
  };

  return (
    <div className="glass-card rounded-3xl p-6 border-outline-variant/10 shadow-xl overflow-hidden relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-headline font-bold mb-1">Live Crowd Heatmap</h3>
          <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Venue Intelligence Layer</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-xl bg-surface-container-highest border border-outline-variant/30 text-on-surface-variant hover:text-primary transition-colors">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stadium Visualization Grid */}
      <div className="relative aspect-video mb-8 flex items-center justify-center p-4">
        <div className="w-full h-full border-4 border-outline-variant/20 rounded-[100px] relative flex items-center justify-center bg-surface-container-lowest overflow-hidden">
           {/* Inner Pitch */}
           <div className="w-1/2 h-1/2 border-2 border-outline-variant/10 rounded-full flex items-center justify-center opacity-30">
              <div className="w-px h-full bg-outline-variant/20" />
              <div className="w-full h-px bg-outline-variant/20 absolute" />
           </div>

           {/* Zones */}
           <div className="absolute inset-0 grid grid-cols-4 grid-rows-2 gap-2 p-4">
              {zones.map((zone) => (
                <motion.div
                  key={zone.id}
                  whileHover={{ scale: 1.02 }}
                  className={`relative rounded-2xl flex flex-col items-center justify-center border border-white/5 cursor-help transition-all group overflow-hidden`}
                >
                   {/* Background Heat */}
                   <div className={`absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity ${zone.color}`} />
                   
                   {/* Pulsing indicator */}
                   <div className={`w-2 h-2 rounded-full absolute top-2 right-2 ${zone.color} ${zone.level === 'high' ? 'animate-pulse' : ''}`} />
                   
                   <span className="text-lg font-bold font-headline mb-0.5">{zone.id}</span>
                   <span className="text-[10px] font-bold opacity-60 uppercase tracking-tighter">{zone.density}</span>

                   {/* Hover Tooltip */}
                   <div className="absolute inset-0 bg-surface-container-highest backdrop-blur-md flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{zone.name}</span>
                      <span className="text-sm font-bold mt-0.5">{getStatusText(zone.level)}</span>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </div>

      {/* Legend & Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline-variant/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-none">Total Crowd</p>
            <p className="text-lg font-bold">42,850</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-none">Congestion</p>
            <p className="text-lg font-bold">Low</p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-end">
           <div className="flex gap-1.5 items-center">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <div className="w-2 h-2 rounded-full bg-red-500" />
           </div>
           <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">Live Levels</span>
        </div>
      </div>
    </div>
  );
};

export default HeatmapCard;
