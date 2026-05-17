import { motion } from 'framer-motion';

const TABS = [
  { id: 'today', label: 'Today',  icon: '◎' },
  { id: 'week',  label: 'Week',   icon: '▦' },
  { id: 'stats', label: 'Stats',  icon: '◈' },
];

export default function Navigation({ view, setView }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div
        style={{
          background: 'rgba(6, 6, 6, 0.96)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(212, 175, 55, 0.1)',
          boxShadow: '0 -1px 0 rgba(212, 175, 55, 0.04), 0 -12px 40px rgba(0,0,0,0.6)',
        }}
      >
        <div className="flex max-w-lg mx-auto">
          {TABS.map(tab => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setView(tab.id)}
                className="flex-1 flex flex-col items-center py-4 gap-1.5 transition-colors relative"
              >
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-12 rounded-full"
                    style={{
                      height: '2px',
                      background: 'linear-gradient(90deg, #b8941e, #f4cf57, #b8941e)',
                      boxShadow: '0 0 12px rgba(212,175,55,1), 0 0 24px rgba(212,175,55,0.5), 0 0 48px rgba(212,175,55,0.2)',
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className="text-xl leading-none transition-colors"
                  style={{
                    color: active ? '#f4cf57' : 'rgba(245,236,214,0.2)',
                    textShadow: active ? '0 0 12px rgba(212,175,55,0.6)' : 'none',
                  }}
                >
                  {tab.icon}
                </span>
                <span
                  className="text-[10px] font-medium tracking-[0.18em] uppercase transition-colors"
                  style={{ color: active ? '#d4af37' : 'rgba(245,236,214,0.18)' }}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
