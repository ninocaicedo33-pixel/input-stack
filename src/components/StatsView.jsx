import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import AchievementsGrid from './AchievementsGrid.jsx';
import IdentityFooter from './IdentityFooter.jsx';
import { TIER_META } from '../lib/scoring.js';

const WEEK_STATUS_COLORS = {
  LEGEND: '#f4cf57', WIN: '#4ade80', STRONG: '#60a5fa',
  OK: '#fbbf24', REBUILD: '#6b7280',
};

export default function StatsView() {
  const { stats, signOut, exportData, importData } = useApp();
  const fileRef = useRef(null);

  const pct = Math.min(100, Math.round((stats.xpInLevel / stats.xpToNext) * 100));

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => importData(ev.target.result);
    reader.readAsText(file);
  };

  return (
    <div className="px-5 pt-7 pb-6">
      {/* Level block */}
      <motion.div
        className="rounded-2xl p-8 mb-5 text-center relative overflow-hidden"
        style={{
          background: '#0f0f0f',
          border: '1px solid rgba(212,175,55,0.4)',
          boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.1), 0 0 30px rgba(212,175,55,0.08), 0 8px 40px rgba(0,0,0,0.9)',
        }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Top ambient glow */}
        <div
          className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50px at 50% 0%, rgba(212,175,55,0.1), transparent)' }}
        />

        <p
          className="text-[10px] tracking-[0.28em] uppercase font-medium mb-2 relative z-10"
          style={{ color: 'rgba(212,175,55,0.45)' }}
        >
          Level
        </p>
        <h1
          className="font-serif font-bold leading-none mb-1 relative z-10"
          style={{
            fontSize: '7rem',
            color: '#f4cf57',
            textShadow: '0 0 40px rgba(212,175,55,0.45), 0 0 80px rgba(212,175,55,0.15)',
          }}
        >
          {stats.level}
        </h1>
        <p className="font-serif italic text-xl mb-5 relative z-10" style={{ color: 'rgba(245,236,214,0.6)' }}>
          {stats.title}
        </p>

        {/* XP bar */}
        <div className="flex items-center gap-3 mb-2 relative z-10">
          <span className="text-[11px] font-mono" style={{ color: 'rgba(212,175,55,0.5)' }}>
            {stats.xpInLevel}
          </span>
          <div
            className="flex-1 rounded-full overflow-hidden"
            style={{ height: '8px', background: 'rgba(16,16,16,0.95)' }}
          >
            <motion.div
              className="h-full rounded-full gold-bar-shimmer"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <span className="text-[11px] font-mono" style={{ color: 'rgba(212,175,55,0.5)' }}>
            {stats.xpToNext}
          </span>
        </div>
        <p className="text-[10px] relative z-10" style={{ color: 'rgba(245,236,214,0.2)' }}>
          {stats.totalXP} total XP
        </p>
      </motion.div>

      {/* Stat row */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Streak', value: stats.streak, suffix: 'd' },
          { label: 'Best', value: stats.bestStreak, suffix: 'd' },
          { label: 'Week', value: stats.weekStatus, suffix: '' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className="rounded-xl p-4 text-center"
            style={{
              background: '#0f0f0f',
              border: '1px solid rgba(212,175,55,0.15)',
              boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.06), 0 4px 20px rgba(0,0,0,0.6)',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.05 }}
          >
            <p
              className="text-[9px] tracking-[0.2em] uppercase mb-2 font-medium"
              style={{ color: 'rgba(245,236,214,0.35)' }}
            >
              {s.label}
            </p>
            <p
              className="font-serif text-2xl font-semibold"
              style={{
                color: s.label === 'Week'
                  ? (WEEK_STATUS_COLORS[s.value] || '#9ca3af')
                  : '#f4cf57',
                textShadow: s.label !== 'Week' ? '0 0 16px rgba(212,175,55,0.5)' : 'none',
              }}
            >
              {s.value}{s.suffix}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Achievements */}
      <div
        className="rounded-2xl p-5 mb-5"
        style={{
          background: '#0f0f0f',
          border: '1px solid rgba(212,175,55,0.15)',
          boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.06), 0 4px 24px rgba(0,0,0,0.6)',
        }}
      >
        <AchievementsGrid />
      </div>

      <IdentityFooter />

      {/* Actions */}
      <div className="mt-8 space-y-3">
        <button
          onClick={exportData}
          className="w-full py-4 rounded-xl transition-all"
          style={{
            background: 'rgba(15,15,15,0.95)',
            border: '1px solid rgba(212,175,55,0.15)',
            color: 'rgba(245,236,214,0.5)',
            fontSize: '16px',
            boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.05)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.35)'; e.currentTarget.style.color = '#f5ecd6'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.15)'; e.currentTarget.style.color = 'rgba(245,236,214,0.5)'; }}
        >
          Export Data (JSON)
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="w-full py-4 rounded-xl transition-all"
          style={{
            background: 'rgba(15,15,15,0.95)',
            border: '1px solid rgba(212,175,55,0.15)',
            color: 'rgba(245,236,214,0.5)',
            fontSize: '16px',
            boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.05)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.35)'; e.currentTarget.style.color = '#f5ecd6'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.15)'; e.currentTarget.style.color = 'rgba(245,236,214,0.5)'; }}
        >
          Import Data (JSON)
        </button>
        <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        <button
          onClick={signOut}
          className="w-full py-4 rounded-xl transition-colors"
          style={{ color: 'rgba(245,236,214,0.2)', fontSize: '16px' }}
          onMouseEnter={e => { e.currentTarget.style.color = 'rgba(245,236,214,0.5)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,236,214,0.2)'; }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
