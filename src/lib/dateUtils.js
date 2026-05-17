export const fmt = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const getTodayStr = () => fmt(new Date());

export const parseDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const getDayOfWeek = (dateStr) => parseDate(dateStr).getDay();

export const getPrevDateStr = (dateStr) => {
  const d = parseDate(dateStr);
  d.setDate(d.getDate() - 1);
  return fmt(d);
};

export const getDateStrDaysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return fmt(d);
};

export const getCurrentWeekDays = () => {
  const today = new Date();
  const dow = today.getDay();
  const sunday = new Date(today);
  sunday.setDate(today.getDate() - dow);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(sunday);
    d.setDate(sunday.getDate() + i);
    return fmt(d);
  });
};

export const getWeekStart = (dateStr) => {
  const d = parseDate(dateStr);
  d.setDate(d.getDate() - d.getDay());
  return fmt(d);
};

export const getDayLabel = (dateStr) => {
  const d = parseDate(dateStr);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[d.getDay()];
};

export const getShortDayLabel = (dateStr) => getDayLabel(dateStr).slice(0, 3);

export const formatDisplayDate = (dateStr) =>
  parseDate(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

export const isToday = (dateStr) => dateStr === getTodayStr();
