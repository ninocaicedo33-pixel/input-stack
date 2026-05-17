import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import { getCurrentWeekDays, getTodayStr } from '../lib/dateUtils.js';
import DayCard from './DayCard.jsx';
import LegendBanner from './LegendBanner.jsx';

export default function WeekView() {
  const { stats } = useApp();
  const weekDays = getCurrentWeekDays();
  const today = getTodayStr();

  return (
    <div className="px-5 pt-7">
      {stats.weekStatus === 'LEGEND' && <LegendBanner />}

      {/* Week status header */}
      <motion.div
        className="flex items-center justify-between mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div>
          <p
            className="text-[9px] tracking-[0.25em] uppercase font-medium mb-1"
            style={{ color: 'rgba(212,175,55,0.45)' }}
          >
            This Week
          </p>
          <p className="font-serif text-2xl font-semibold" style={{ color: '#f4cf57', textShadow: '0 0 16px rgba(212,175,55,0.4)' }}>
            {stats.weekStatus}
          </p>
        </div>
        <div className="text-right">
          <p
            className="text-[9px] tracking-[0.25em] uppercase font-medium mb-1"
            style={{ color: 'rgba(212,175,55,0.45)' }}
          >
            Gold Days
          </p>
          <p className="font-serif text-2xl font-semibold" style={{ color: '#f4cf57', textShadow: '0 0 16px rgba(212,175,55,0.4)' }}>
            {stats.goldCount}/7
          </p>
        </div>
      </motion.div>

      {weekDays.map(dateStr => (
        <DayCard
          key={dateStr}
          dateStr={dateStr}
          defaultOpen={dateStr === today}
        />
      ))}
    </div>
  );
}
