import { motion } from 'framer-motion';
import { ACHIEVEMENT_META } from '../lib/achievements.js';
import { useApp } from '../context/AppContext.jsx';

export default function AchievementsGrid() {
  const { achievements } = useApp();
  const unlocked = new Set(achievements);

  return (
    <div>
      <h3 className="font-serif text-xl mb-5" style={{ color: 'rgba(245,236,214,0.85)' }}>
        Achievements
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(ACHIEVEMENT_META).map(([id, meta], i) => {
          const done = unlocked.has(id);
          return (
            <motion.div
              key={id}
              className="rounded-xl p-4 text-center"
              style={
                done
                  ? {
                      background: 'linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.06))',
                      border: '1px solid rgba(212,175,55,0.3)',
                      boxShadow: '0 0 16px rgba(212,175,55,0.1), inset 0 1px 0 rgba(212,175,55,0.1)',
                    }
                  : {
                      background: 'rgba(10,10,10,0.9)',
                      border: '1px solid rgba(255,255,255,0.04)',
                      opacity: 0.35,
                    }
              }
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: done ? 1 : 0.35, scale: 1 }}
              transition={{ delay: i * 0.025 }}
            >
              <div className="text-2xl mb-2">{meta.emoji}</div>
              <p
                className="text-[10px] font-medium leading-tight"
                style={{ color: done ? 'rgba(245,236,214,0.8)' : 'rgba(245,236,214,0.3)' }}
              >
                {meta.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
