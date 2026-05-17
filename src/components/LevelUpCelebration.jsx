import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { useApp } from '../context/AppContext.jsx';

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 0.6,
  dur: 1.4 + Math.random() * 1.0,
  size: 2 + Math.random() * 4,
  color: i % 4 === 0 ? '#ffe082' : i % 4 === 1 ? '#f4cf57' : i % 4 === 2 ? '#d4af37' : '#b8941e',
}));

export default function LevelUpCelebration() {
  const { levelUpInfo, setLevelUpInfo } = useApp();

  return createPortal(
    <AnimatePresence>
      {levelUpInfo && (
        <motion.div
          className="fixed inset-0 z-[99998] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLevelUpInfo(null)}
        >
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

          {/* Ambient center glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.12), transparent)' }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Particles */}
          {PARTICLES.map(p => (
            <motion.div
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: `${p.x}%`,
                bottom: '0%',
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              }}
              animate={{
                y: [0, -window.innerHeight * 0.95],
                opacity: [1, 1, 0],
                x: [(Math.random() - 0.5) * 60],
              }}
              transition={{ duration: p.dur, delay: p.delay, ease: 'easeOut' }}
            />
          ))}

          <motion.div
            className="relative z-10 text-center px-8"
            initial={{ scale: 0.4, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.12 }}
          >
            <motion.div
              className="text-8xl mb-5"
              animate={{ rotate: [0, -12, 12, -8, 8, 0], scale: [1, 1.25, 1] }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              ⚡
            </motion.div>
            <p
              className="text-xs font-semibold tracking-[0.3em] uppercase mb-2"
              style={{ color: 'rgba(212,175,55,0.6)' }}
            >
              Level Up
            </p>
            <h1
              className="font-serif font-bold leading-none mb-3"
              style={{
                fontSize: '8rem',
                color: '#f4cf57',
                textShadow: '0 0 40px rgba(212,175,55,0.7), 0 0 80px rgba(212,175,55,0.3)',
              }}
            >
              {levelUpInfo.level}
            </h1>
            <p
              className="font-serif italic text-2xl mb-8"
              style={{ color: 'rgba(245,236,214,0.9)' }}
            >
              {levelUpInfo.title}
            </p>
            <p className="text-xs tracking-widest" style={{ color: 'rgba(245,236,214,0.3)' }}>
              Tap to continue
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
