import { createContext, useContext, useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { supabase, isConfigured } from '../lib/supabase.js';
import { INPUTS, getInputsForDay } from '../lib/inputs.js';
import { calculateDayScore, getWeekStatus } from '../lib/scoring.js';
import { getLevelFromXP, getLevelThreshold, getXPProgressInLevel, getXPToNextLevel, getTitle } from '../lib/levels.js';
import { checkAchievements } from '../lib/achievements.js';
import { exportData } from '../lib/exportImport.js';
import {
  getTodayStr, getDayOfWeek, getPrevDateStr, getCurrentWeekDays,
  getWeekStart,
} from '../lib/dateUtils.js';

const AppContext = createContext(null);

function computeStats(days) {
  const entries = Object.entries(days).sort(([a], [b]) => a.localeCompare(b));

  let totalXP = entries.reduce((s, [, d]) => s + (d.xp_earned || 0), 0);

  // Level is purely XP-based — no decay penalty
  const level = getLevelFromXP(Math.max(0, totalXP));

  const title = getTitle(level);
  const threshold = getLevelThreshold(level);
  const nextThreshold = getLevelThreshold(level + 1);
  const xpInLevel = getXPProgressInLevel(Math.max(0, totalXP), level);
  const xpToNext = getXPToNextLevel(level);

  // Current streak — Snapchat style: resets only if a full calendar day passes with zero check-ins.
  // A partially-completed day (any check-in at all) keeps the streak alive.
  // If today has no check-ins yet, start counting from yesterday so an incomplete
  // day-in-progress never resets the streak.
  const today = getTodayStr();
  let streak = 0;
  let cur = today;
  const todayEntry = days[today];
  const todayHasCheckins = todayEntry && Object.values(todayEntry.checked || {}).some(Boolean);
  if (!todayHasCheckins) {
    cur = getPrevDateStr(today);
  }
  for (let i = 0; i < 365; i++) {
    const d = days[cur];
    const hasCheckins = d && Object.values(d.checked || {}).some(Boolean);
    if (!hasCheckins) break;
    streak++;
    cur = getPrevDateStr(cur);
  }

  // Best streak (scan all chronologically — any check-in counts, consistent with current streak)
  let bestStreak = streak;
  let runStreak = 0;
  for (const [, d] of entries) {
    const hasCheckins = Object.values(d.checked || {}).some(Boolean);
    if (hasCheckins) {
      runStreak++;
      if (runStreak > bestStreak) bestStreak = runStreak;
    } else {
      runStreak = 0;
    }
  }

  // Weekly status
  const weekDays = getCurrentWeekDays();
  const goldCount = weekDays.filter(ds => days[ds]?.tier === 'GOLD').length;
  const weekStatus = getWeekStatus(goldCount);

  return { totalXP, level, title, threshold, nextThreshold, xpInLevel, xpToNext, streak, bestStreak, weekStatus, goldCount };
}

export function AppProvider({ children }) {
  const [user, setUser]           = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [days, setDays]           = useState({});
  const [reviews, setReviews]     = useState({});
  const [achievements, setAchievements] = useState([]);
  const [xpFloats, setXPFloats]   = useState([]);
  const [levelUpInfo, setLevelUpInfo] = useState(null);
  const [toast, setToast]         = useState(null);
  const saveTimers = useRef({});
  const prevLevel  = useRef(null);

  const stats = useMemo(() => computeStats(days), [days]);

  // Level up detection
  useEffect(() => {
    if (prevLevel.current !== null && stats.level > prevLevel.current && Object.keys(days).length > 0) {
      setLevelUpInfo({ level: stats.level, title: stats.title });
    }
    prevLevel.current = stats.level;
  }, [stats.level]);

  // Auth listener
  useEffect(() => {
    if (!isConfigured) { setAuthLoading(false); return; }
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Load data when user available
  useEffect(() => {
    if (user) loadAllData();
    else { setDays({}); setReviews({}); setAchievements([]); }
  }, [user?.id]);

  const loadAllData = async () => {
    if (!supabase || !user) return;
    setDataLoading(true);
    try {
      const [{ data: daysData }, { data: reviewsData }, { data: achData }] = await Promise.all([
        supabase.from('days').select('*').eq('user_id', user.id),
        supabase.from('reviews').select('*').eq('user_id', user.id),
        supabase.from('achievements').select('*').eq('user_id', user.id),
      ]);

      const daysMap = {};
      for (const row of daysData || []) {
        daysMap[row.date] = {
          checked: row.checked || {},
          notes: row.notes || '',
          tomorrow_plan: row.tomorrow_plan || '',
          tier: row.tier || 'PENDING',
          xp_earned: row.xp_earned || 0,
        };
      }

      const reviewsMap = {};
      for (const row of reviewsData || []) {
        reviewsMap[row.week_start] = { q1: row.q1 || '', q2: row.q2 || '', q3: row.q3 || '' };
      }

      setDays(daysMap);
      setReviews(reviewsMap);
      setAchievements(achData?.map(a => a.achievement_id) || []);
    } finally {
      setDataLoading(false);
    }
  };

  const persistDay = useCallback(async (dateStr, dayData) => {
    if (!supabase || !user) return;
    await supabase.from('days').upsert(
      { date: dateStr, user_id: user.id, ...dayData },
      { onConflict: 'date,user_id' }
    );
  }, [user]);

  const debounce = (key, fn, ms = 800) => {
    clearTimeout(saveTimers.current[key]);
    saveTimers.current[key] = setTimeout(fn, ms);
  };

  const showFloat = (xp, clientX, clientY) => {
    const id = Date.now() + Math.random();
    setXPFloats(prev => [...prev, { id, xp, x: clientX, y: clientY }]);
    setTimeout(() => setXPFloats(prev => prev.filter(f => f.id !== id)), 1200);
  };

  const showToast = (msg, type = 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const toggleInput = useCallback((dateStr, inputId, pos) => {
    const input = INPUTS.find(i => i.id === inputId);
    if (!input) return;

    const day = days[dateStr] || { checked: {}, notes: '', tomorrow_plan: '' };
    const wasChecked = !!day.checked[inputId];

    if (input.sameNightOnly && !wasChecked && dateStr !== getTodayStr()) {
      showToast('This input can only be checked on the same night.', 'error');
      return;
    }

    const newChecked = { ...day.checked, [inputId]: !wasChecked };
    const dow = getDayOfWeek(dateStr);
    const score = calculateDayScore(newChecked, dow);

    const updatedDay = {
      checked: newChecked,
      notes: day.notes,
      tomorrow_plan: day.tomorrow_plan,
      tier: score.tier,
      xp_earned: score.xp,
    };

    setDays(prev => ({ ...prev, [dateStr]: updatedDay }));
    debounce(dateStr, () => persistDay(dateStr, updatedDay));

    if (!wasChecked && score.tier !== 'MISS' && pos) {
      showFloat(input.xp, pos.x, pos.y);
    }
  }, [days, persistDay]);

  const updateDayField = useCallback((dateStr, field, value) => {
    const day = days[dateStr] || { checked: {}, notes: '', tomorrow_plan: '' };
    let newChecked = { ...day.checked };

    // Auto-check mi9 when plan has 10+ chars
    if (field === 'tomorrow_plan' && value.length >= 10 && !newChecked.mi9) {
      const dow = getDayOfWeek(dateStr);
      if (getInputsForDay(dow).some(i => i.id === 'mi9')) {
        newChecked.mi9 = true;
      }
    }

    const dow = getDayOfWeek(dateStr);
    const score = calculateDayScore(newChecked, dow);
    const updatedDay = {
      checked: newChecked,
      notes: field === 'notes' ? value : day.notes,
      tomorrow_plan: field === 'tomorrow_plan' ? value : day.tomorrow_plan,
      tier: score.tier,
      xp_earned: score.xp,
    };

    setDays(prev => ({ ...prev, [dateStr]: updatedDay }));
    debounce(`${dateStr}_${field}`, () => persistDay(dateStr, updatedDay));
  }, [days, persistDay]);

  const updateReview = useCallback((weekStart, field, value) => {
    const review = reviews[weekStart] || { q1: '', q2: '', q3: '' };
    const updatedReview = { ...review, [field]: value };
    setReviews(prev => ({ ...prev, [weekStart]: updatedReview }));
    if (supabase && user) {
      debounce(`review_${weekStart}`, () =>
        supabase.from('reviews').upsert(
          { week_start: weekStart, user_id: user.id, ...updatedReview },
          { onConflict: 'week_start,user_id' }
        )
      );
    }
  }, [reviews, user]);

  // Achievement checking
  useEffect(() => {
    if (!user || Object.keys(days).length === 0) return;
    const newOnes = checkAchievements(days, stats, achievements);
    if (newOnes.length > 0) {
      setAchievements(prev => [...prev, ...newOnes]);
      if (supabase) {
        newOnes.forEach(id =>
          supabase.from('achievements').upsert(
            { user_id: user.id, achievement_id: id },
            { onConflict: 'user_id,achievement_id' }
          )
        );
      }
    }
  }, [days, stats.level, stats.streak]);

  const handleImport = async (json) => {
    try {
      const data = JSON.parse(json);
      if (!data.days) throw new Error('Invalid');
      setDays(data.days || {});
      setReviews(data.reviews || {});
      setAchievements(data.achievements || []);
      if (supabase && user) {
        for (const [dateStr, d] of Object.entries(data.days || {})) {
          await supabase.from('days').upsert({ date: dateStr, user_id: user.id, ...d }, { onConflict: 'date,user_id' });
        }
      }
      showToast('Import successful!', 'success');
    } catch {
      showToast('Import failed — invalid file.', 'error');
    }
  };

  const value = {
    user, authLoading, dataLoading,
    days, reviews, achievements,
    stats, xpFloats, levelUpInfo, setLevelUpInfo,
    toast,
    toggleInput, updateDayField, updateReview,
    signIn: (email) => isConfigured
      ? supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin } })
      : Promise.reject(new Error('Not configured')),
    signOut: () => supabase?.auth.signOut(),
    exportData: () => exportData(days, reviews, achievements),
    importData: handleImport,
    isConfigured,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be within AppProvider');
  return ctx;
};
