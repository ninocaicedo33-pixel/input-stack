import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CheckItem from './CheckItem.jsx';

export default function PillarSection({ pillar, inputs, dateStr, checked }) {
  const [open, setOpen] = useState(true);
  const doneCount = inputs.filter(i => checked[i.id]).length;

  const rgb = hexToRgb(pillar.color);

  return (
    <div className="py-1.5">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 py-3 text-left rounded-lg transition-all"
        style={{
          paddingLeft: '12px',
          borderLeft: `3px solid ${pillar.color}`,
          boxShadow: `-3px 0 10px rgba(${rgb}, 0.35)`,
          background: `linear-gradient(90deg, rgba(${rgb}, 0.08) 0%, transparent 100%)`,
        }}
      >
        <span
          className="text-[11px] font-semibold tracking-[0.22em] uppercase flex-1"
          style={{ color: pillar.color, textShadow: `0 0 8px rgba(${rgb}, 0.4)` }}
        >
          {pillar.name}
        </span>

        {/* Pill counter */}
        <span
          className="text-[10px] font-mono px-2.5 py-0.5 rounded-full"
          style={{
            background: `rgba(${rgb}, 0.1)`,
            border: `1px solid rgba(${rgb}, 0.3)`,
            color: doneCount === inputs.length ? pillar.color : `rgba(${rgb}, 0.55)`,
            boxShadow: doneCount === inputs.length ? `0 0 8px rgba(${rgb}, 0.3)` : 'none',
          }}
        >
          {doneCount}/{inputs.length}
        </span>

        <span className="text-xs" style={{ color: 'rgba(245,236,214,0.2)' }}>
          {open ? '▾' : '▸'}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-1 pb-3">
              {inputs.map(input => (
                <CheckItem
                  key={input.id}
                  input={input}
                  dateStr={dateStr}
                  checked={!!checked[input.id]}
                  pillarColor={pillar.color}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gold divider */}
      <div className="gold-divider mt-1" />
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '212, 175, 55';
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}
