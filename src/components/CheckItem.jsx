import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import { getTodayStr } from '../lib/dateUtils.js';

export default function CheckItem({ input, dateStr, checked, pillarColor }) {
  const { toggleInput } = useApp();
  const ref = useRef(null);

  const handleClick = () => {
    const rect = ref.current?.getBoundingClientRect();
    toggleInput(dateStr, input.id, rect ? { x: rect.left + rect.width / 2, y: rect.top } : null);
  };

  const isLocked = input.sameNightOnly && !checked && dateStr !== getTodayStr();

  return (
    <div className="group">
      <motion.button
        ref={ref}
        onClick={handleClick}
        disabled={isLocked}
        className="w-full flex items-center gap-4 py-3.5 px-1 text-left transition-opacity"
        style={{ opacity: isLocked ? 0.3 : 1 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Checkbox — 28px gold-bordered circle */}
        <div className="relative flex-shrink-0">
          <motion.div
            className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{
              border: checked ? 'none' : '2px solid rgba(212,175,55,0.55)',
              background: checked
                ? 'linear-gradient(135deg, #b8941e, #d4af37, #f4cf57)'
                : 'rgba(8,8,8,0.9)',
              boxShadow: checked
                ? '0 0 16px rgba(212,175,55,0.65), 0 0 6px rgba(244,207,87,0.4), inset 0 1px 0 rgba(255,255,255,0.2)'
                : '0 0 6px rgba(212,175,55,0.15), inset 0 1px 0 rgba(255,255,255,0.04)',
            }}
            animate={checked ? { scale: [1, 1.22, 1] } : { scale: 1 }}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <AnimatePresence>
              {checked && (
                <motion.svg
                  key="check"
                  className="w-3 h-3"
                  viewBox="0 0 10 8"
                  initial={{ opacity: 0, pathLength: 0 }}
                  animate={{ opacity: 1, pathLength: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="#050505"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Ripple pulse on check */}
          <AnimatePresence>
            {checked && (
              <motion.div
                key={`ripple-${input.id}-${checked}`}
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{ border: '2px solid rgba(212,175,55,0.8)' }}
                initial={{ scale: 1, opacity: 0.55 }}
                animate={{ scale: 3.2, opacity: 0 }}
                exit={{}}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Label */}
        <div className="flex-1 min-w-0">
          <span
            className="leading-snug transition-colors"
            style={{
              fontSize: '16px',
              color: checked ? 'rgba(245,236,214,0.28)' : '#f5ecd6',
              textDecoration: checked ? 'line-through' : 'none',
            }}
          >
            {input.label}
          </span>
          {input.isFloor && (
            <span
              className="ml-2 text-[8px] font-bold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full align-middle"
              style={{
                background: 'linear-gradient(135deg, #b8941e, #d4af37)',
                color: '#050505',
                boxShadow: '0 0 6px rgba(212,175,55,0.3)',
              }}
            >
              floor
            </span>
          )}
        </div>

        {/* XP pill badge */}
        <span
          className="flex-shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full transition-all"
          style={
            checked
              ? { color: 'rgba(212,175,55,0.2)', background: 'transparent' }
              : {
                  background: 'linear-gradient(135deg, #b8941e, #d4af37, #f4cf57)',
                  color: '#050505',
                  boxShadow: '0 0 8px rgba(212,175,55,0.35)',
                }
          }
        >
          +{input.xp}
        </span>
      </motion.button>

      {isLocked && (
        <p className="text-red-400/70 text-[11px] pl-10 pb-1 -mt-1">
          Can only be checked on the same night
        </p>
      )}
    </div>
  );
}

