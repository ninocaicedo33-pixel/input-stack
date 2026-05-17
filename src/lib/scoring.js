import { INPUTS, PILLARS, getInputsForDay } from './inputs.js';

export const calculateDayScore = (checked = {}, dayOfWeek) => {
  const applicable = getInputsForDay(dayOfWeek);
  if (!applicable.length) return { tier: 'PENDING', xp: 0 };

  const checkedApplicable = applicable.filter(i => checked[i.id]);
  if (!checkedApplicable.length) return { tier: 'PENDING', xp: 0 };

  const basePercent = checkedApplicable.length / applicable.length;

  const missedFloors = applicable.filter(i => i.isFloor && !checked[i.id]).length;
  const adjustedPercent = basePercent - missedFloors * 0.15;

  let tier;
  if (adjustedPercent >= 0.9)  tier = 'GOLD';
  else if (adjustedPercent >= 0.75) tier = 'SILVER';
  else if (adjustedPercent >= 0.55) tier = 'BRONZE';
  else tier = 'MISS';

  if (tier === 'MISS') return { tier, xp: -50, basePercent, adjustedPercent, missedFloors };

  const rawXP = checkedApplicable.reduce((s, i) => s + i.xp, 0);
  const mult = { GOLD: 1.0, SILVER: 0.5, BRONZE: 0.25 }[tier];
  let xp = Math.round(rawXP * mult);

  const pillarIds = Object.keys(PILLARS);
  const allPillarsHit = pillarIds.every(pid =>
    applicable.some(i => i.pillar === pid && checked[i.id])
  );
  if (allPillarsHit) xp += 15;

  return { tier, xp, basePercent, adjustedPercent, missedFloors, allPillarsBonus: allPillarsHit ? 15 : 0 };
};

export const TIER_META = {
  GOLD:    { label: 'GOLD',    bg: '#d4af37', text: '#060606', glow: '#d4af3760' },
  SILVER:  { label: 'SILVER',  bg: '#6b7280', text: '#fff',    glow: '#6b728040' },
  BRONZE:  { label: 'BRONZE',  bg: '#92400e', text: '#fff',    glow: '#92400e40' },
  MISS:    { label: 'MISS',    bg: '#991b1b', text: '#fff',    glow: '#991b1b40' },
  PENDING: { label: 'PENDING', bg: '#1f2937', text: '#9ca3af', glow: 'transparent' },
};

export const getWeekStatus = (goldCount) => {
  if (goldCount === 7) return 'LEGEND';
  if (goldCount >= 6)  return 'WIN';
  if (goldCount >= 5)  return 'STRONG';
  if (goldCount >= 3)  return 'OK';
  return 'REBUILD';
};
