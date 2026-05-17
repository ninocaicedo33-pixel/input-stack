import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import { getDayOfWeek, getDayLabel, formatDisplayDate, isToday } from '../lib/dateUtils.js';
import { getInputsByPillar } from '../lib/inputs.js';
import { calculateDayScore, TIER_META } from '../lib/scoring.js';
import PillarSection from './PillarSection.jsx';
import TomorrowPlan from './TomorrowPlan.jsx';
import WeeklyReview from './WeeklyReview.jsx';
import IdentityFooter from './IdentityFooter.jsx';

const TIER_STYLES = {
  GOLD:    { bg: 'linear-gradient(135deg, #b8941e 0%, #d4af37 40%, #f4cf57 60%, #d4af37 80%, #b8941e 100%)', border: 'rgba(212,175,55,0.7)', color: '#050505', shadow: '0 0 16px rgba(212,175,55,0.4), 0 0 32px rgba(212,175,55,0.15)' },
  SILVER:  { bg: 'linear-gradient(135deg, #6b7280 0%, #9ca3af 40%, #d1d5db 60%, #9ca3af 80%, #6b7280 100%)', border: 'rgba(156,163,175,0.6)', color: '#050505', shadow: '0 0 10px rgba(156,163,175,0.3)' },
  BRONZE:  { bg: 'linear-gradient(135deg, #78350f 0%, #b45309 40%, #d97706 60%, #b45309 80%, #78350f 100%)', border: 'rgba(180,83,9,0.7)', color: '#050505', shadow: '0 0 12px rgba(180,83,9,0.35)' },
  MISS:    { bg: 'linear-gradient(135deg, rgba(185,28,28,0.9), rgba(220,38,38,0.8), rgba(185,28,28,0.9))', border: 'rgba(220,38,38,0.65)', color: '#fca5a5', shadow: '0 0 12px rgba(220,38,38,0.35)' },
  PENDING: { bg: 'linear-gradient(135deg, rgba(30,30,30,0.95), rgba(40,40,40,0.9))', border: 'rgba(212,175,55,0.25)', color: 'rgba(212,175,55,0.6)', shadow: 'none' },
};

export default function DayCard({ dateStr, defaultOpen = false }) {
  const { days, updateDayField } = useApp();
  const [open, setOpen] = useState(defaultOpen);

  const day = days[dateStr] || { checked: {}, notes: '', tomorrow_plan: '' };
  const dow = getDayOfWeek(dateStr);
  const score = calculateDayScore(day.checked, dow);
  const tier = score.tier;
  const meta = TIER_META[tier];
  const tierStyle = TIER_STYLES[tier] || TIER_STYLES.PENDING;
  const pillarGroups = getInputsByPillar(dow);
  const today = isToday(dateStr);
  const isSunday = dow === 0;

  const total = pillarGroups.reduce((s, g) => s + g.inputs.length, 0);
  const done  = pillarGroups.reduce((s, g) => s + g.inputs.filter(i => day.checked[i.id]).length, 0);
  const pct   = total ? Math.round((done / total) * 100) : 0;

  return (
    <div
      className={`rounded-2xl mb-4 overflow-hidden relative ${today ? 'today-glow' : 'premium-card'}`}
    >
      {/* Inner top glow for today */}
      {today && (
        <div
          className="absolute top-0 left-0 right-0 h-28 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 60px at 50% 0%, rgba(212,175,55,0.09), transparent)',
            zIndex: 0,
          }}
        />
      )}

      {/* Header */}
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 px-6 pt-6 pb-5 text-left relative z-10"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 mb-1">
            {today && (
              <span
                className="text-[9px] font-semibold tracking-[0.24em] uppercase"
                style={{ color: 'rgba(212,175,55,0.75)' }}
              >
                Today
              </span>
            )}
            <h2
              className="font-serif text-2xl"
              style={{ color: today ? '#f5ecd6' : 'rgba(245,236,214,0.55)' }}
            >
              {getDayLabel(dateStr)}
            </h2>
          </div>
          <p className="text-xs" style={{ color: 'rgba(245,236,214,0.3)' }}>
            {formatDisplayDate(dateStr)}
          </p>
        </div>

        {/* Metallic tier badge */}
        <motion.div
          className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider"
          style={{
            background: tierStyle.bg,
            border: `1px solid ${tierStyle.border}`,
            color: tierStyle.color,
            boxShadow: `${tierStyle.shadow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
          }}
          key={tier}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          {meta.label}
        </motion.div>

        <span className="text-sm ml-1" style={{ color: 'rgba(245,236,214,0.25)' }}>
          {open ? '▾' : '▸'}
        </span>
      </button>

      {open && (
        <div className="relative z-10">
          {/* Progress bar */}
          <div className="px-6 pb-4">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="flex-1 rounded-full overflow-hidden"
                style={{ height: '8px', background: 'rgba(16,16,16,0.95)' }}
              >
                <motion.div
                  className="h-full rounded-full gold-bar-shimmer"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                />
              </div>
              <span className="text-[11px] font-mono w-9 text-right" style={{ color: 'rgba(245,236,214,0.35)' }}>
                {pct}%
              </span>
            </div>
            {tier !== 'PENDING' && (
              <p className="text-xs flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full font-semibold text-[11px]"
                  style={{
                    background: 'linear-gradient(135deg, #b8941e, #d4af37, #f4cf57)',
                    color: '#050505',
                    boxShadow: '0 0 8px rgba(212,175,55,0.3)',
                  }}
                >
                  {score.xp > 0 ? '+' : ''}{score.xp} XP
                </span>
                {score.allPillarsBonus > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                    style={{
                      background: 'rgba(212,175,55,0.1)',
                      border: '1px solid rgba(212,175,55,0.25)',
                      color: 'rgba(212,175,55,0.7)',
                    }}
                  >
                    +15 all pillars
                  </span>
                )}
              </p>
            )}
          </div>

          <div className="px-6 pb-6">
            {/* Pillar sections */}
            <div className="mt-1 space-y-0">
              {pillarGroups.map(({ pillar, inputs }) => (
                <PillarSection
                  key={pillar.id}
                  pillar={pillar}
                  inputs={inputs}
                  dateStr={dateStr}
                  checked={day.checked}
                />
              ))}
            </div>

            {/* Weekly review (Sunday only) */}
            {isSunday && <WeeklyReview dateStr={dateStr} />}

            {/* Notes */}
            <div className="mt-6">
              <p
                className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5"
                style={{ color: 'rgba(245,236,214,0.35)' }}
              >
                Notes
              </p>
              <textarea
                value={day.notes}
                onChange={e => updateDayField(dateStr, 'notes', e.target.value)}
                rows={3}
                placeholder="Any observations, reflections…"
                className="gold-textarea w-full rounded-xl px-4 py-3.5 resize-none"
                style={{ color: '#f5ecd6', fontSize: '16px' }}
              />
            </div>

            {/* Tomorrow plan */}
            <TomorrowPlan
              dateStr={dateStr}
              value={day.tomorrow_plan}
              mi9Checked={!!day.checked?.mi9}
            />

            <IdentityFooter />
          </div>
        </div>
      )}
    </div>
  );
}
