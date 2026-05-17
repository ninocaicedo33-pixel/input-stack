// threshold(n) = (n-1) * (50 + 25*n)
// Level 1=0, Level 2=100, Level 3=250, Level 4=450, Level 5=700 ...
export const getLevelThreshold = (level) => {
  if (level <= 1) return 0;
  return (level - 1) * (50 + 25 * level);
};

export const getLevelFromXP = (totalXP) => {
  if (totalXP <= 0) return 1;
  let level = 1;
  while (getLevelThreshold(level + 1) <= totalXP) level++;
  return level;
};

export const getXPToNextLevel = (level) => 50 * (level + 1);

export const getXPProgressInLevel = (totalXP, level) =>
  Math.max(0, totalXP - getLevelThreshold(level));

export const getTitle = (level) => {
  if (level <= 3)  return 'The Apprentice';
  if (level <= 7)  return 'The Operator';
  if (level <= 12) return 'The Builder';
  if (level <= 18) return 'The Architect';
  if (level <= 25) return 'The Sovereign';
  if (level <= 35) return 'The King';
  return 'Tropical Noir';
};
