import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from './context/AppContext.jsx';
import Navigation from './components/Navigation.jsx';
import TodayView from './components/TodayView.jsx';
import WeekView from './components/WeekView.jsx';
import StatsView from './components/StatsView.jsx';
import LoginPage from './components/LoginPage.jsx';
import LevelUpCelebration from './components/LevelUpCelebration.jsx';
import XPFloatLayer from './components/XPFloat.jsx';

const VIEWS = { today: TodayView, week: WeekView, stats: StatsView };

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <motion.div
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[99997] px-4 py-2.5 rounded-xl text-sm font-medium shadow-xl ${
        toast.type === 'error' ? 'bg-red-900 text-red-200' : 'bg-emerald-900 text-emerald-200'
      }`}
      initial={{ opacity: 0, y: -12, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8 }}
    >
      {toast.msg}
    </motion.div>
  );
}

function MainApp() {
  const [view, setView] = useState('today');
  const { toast } = useApp();
  const View = VIEWS[view];

  return (
    <>
      <div className="noise-overlay" aria-hidden />
      <div className="gold-gradient-top" aria-hidden />

      <main className="relative z-10 max-w-lg mx-auto pb-24 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <View />
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation view={view} setView={setView} />
      <LevelUpCelebration />
      <XPFloatLayer />
      <AnimatePresence><Toast toast={toast} /></AnimatePresence>
    </>
  );
}

export default function App() {
  const { user, authLoading } = useApp();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div
        className="w-7 h-7 rounded-full animate-spin"
        style={{ border: '2px solid rgba(212,175,55,0.15)', borderTopColor: '#d4af37' }}
      />
      </div>
    );
  }

  return user ? <MainApp /> : <LoginPage />;
}
