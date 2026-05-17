import { motion } from 'framer-motion';

export default function LegendBanner() {
  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl mb-5 px-5 py-4 text-center"
      style={{
        background: 'linear-gradient(135deg, #0f0a00, #1a1200, #241800, #1a1200, #0f0a00)',
        border: '1px solid rgba(212,175,55,0.35)',
        boxShadow: '0 0 40px rgba(212,175,55,0.12), 0 0 80px rgba(212,175,55,0.05), inset 0 1px 0 rgba(212,175,55,0.1)',
      }}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Shimmer sweep */}
      <motion.div
        className="absolute inset-0 opacity-25"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.4) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['-200% center', '300% center'] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
      />
      {/* Top edge glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.8), transparent)' }}
      />
      <div className="relative z-10">
        <span className="font-serif text-2xl font-semibold gold-shimmer tracking-wider">
          ★ LEGEND WEEK ★
        </span>
        <p
          className="text-xs mt-1 tracking-[0.25em] font-medium"
          style={{ color: 'rgba(212,175,55,0.55)' }}
        >
          7 Gold days — perfect week
        </p>
      </div>
    </motion.div>
  );
}
