import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import { getTodayStr } from '../lib/dateUtils.js';
import DayCard from './DayCard.jsx';

export default function TodayView() {
  const { stats } = useApp();
  const today = getTodayStr();
  const pct = Math.min(100, (stats.xpInLevel / stats.xpToNext) * 100);

  return (
    <div className="px-5 pt-7">
      <motion.div
        className="flex items-center gap-4 mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex-1">
          <div className="flex items-baseline gap-2.5 mb-3">
            <span className="font-serif text-2xl font-semibold" style={{ color: '#f4cf57' }}>
              Lv {stats.level}
            </span>
            <span className="font-serif italic text-sm" style={{ color: 'rgba(212,175,55,0.5)' }}>
              {stats.title}
            </span>
          </div>
          {/* 8px gold shimmer progress bar */}
          <div
            className="rounded-full overflow-hidden"
            style={{ height: '8px', background: 'rgba(20,20,20,0.95)' }}
          >
            <motion.div
              className="h-full rounded-full gold-bar-shimmer"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-[11px] font-mono" style={{ color: 'rgba(212,175,55,0.4)' }}>
              {stats.xpInLevel} XP
            </span>
            <span className="text-[11px] font-mono" style={{ color: 'rgba(212,175,55,0.4)' }}>
              {stats.xpToNext} XP
            </span>
          </div>
        </div>

        {/* Streak */}
        <div
          className="text-center px-5 py-3 rounded-xl"
          style={{
            background: 'rgba(212,175,55,0.07)',
            border: '1px solid rgba(212,175,55,0.2)',
            boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.08), 0 0 16px rgba(212,175,55,0.05)',
          }}
        >
          <div className="text-[9px] tracking-[0.22em] uppercase font-medium mb-1" style={{ color: 'rgba(212,175,55,0.5)' }}>
            Streak
          </div>
          <div className="font-serif text-2xl font-semibold leading-none" style={{ color: '#f4cf57', textShadow: '0 0 16px rgba(212,175,55,0.5)' }}>
            {stats.streak}
          </div>
        </div>
      </motion.div>

      <DayCard dateStr={today} defaultOpen={true} />
    </div>
  );
}
