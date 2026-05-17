export const PILLARS = {
  music:  { id: 'music',  name: 'Music',      color: '#c084fc' },
  agency: { id: 'agency', name: 'Agency',     color: '#fbbf24' },
  body:   { id: 'body',   name: 'Body',       color: '#60a5fa' },
  mind:   { id: 'mind',   name: 'Mind & Soul', color: '#f472b6' },
};

const ALL = [0, 1, 2, 3, 4, 5, 6];

export const INPUTS = [
  // MUSIC  0=Sun 1=Mon 2=Tue 3=Wed 4=Thu 5=Fri 6=Sat
  { id: 'm1',   pillar: 'music',  label: 'Songwriting & singing practice (60–90 min)',                                     isFloor: true,  days: ALL,          xp: 20 },
  { id: 'm9',   pillar: 'music',  label: 'Phone in another room during music block',                                       isFloor: false, days: ALL,          xp: 8  },
  { id: 'm7',   pillar: 'music',  label: 'Spotify ads health check (5 min weekly review)',                                 isFloor: false, days: [1],          xp: 12 },
  { id: 'm4',   pillar: 'music',  label: 'Beat exploration & new idea creation (20–30 min)',                               isFloor: false, days: [1, 3, 6],    xp: 12 },
  { id: 'm8',   pillar: 'music',  label: 'Artist content recording session',                                               isFloor: false, days: [2, 4],       xp: 15 },
  { id: 'm5',   pillar: 'music',  label: 'Artist content — Friday story posted',                                           isFloor: false, days: [5],          xp: 12 },
  { id: 'm6',   pillar: 'music',  label: 'Artist content — Sunday post (reel or picture)',                                 isFloor: false, days: [0],          xp: 12 },

  // AGENCY
  { id: 'a1',   pillar: 'agency', label: 'Agency deep work — 3 timed hours, phone away',                                  isFloor: true,  days: [1,2,3,4,5,6],xp: 20 },
  { id: 'a6',   pillar: 'agency', label: 'Sunday agency block (60–90 min, lighter)',                                       isFloor: true,  days: [0],          xp: 15 },
  { id: 'a2',   pillar: 'agency', label: 'Lead pipeline — new DMs, follow-ups, unanswered messages',                      isFloor: false, days: ALL,          xp: 15 },
  { id: 'a4',   pillar: 'agency', label: 'Envy Me daily post (from recorded batch)',                                       isFloor: false, days: ALL,          xp: 8  },
  { id: 'a5',   pillar: 'agency', label: 'Envy Me recording day — minimum 7 videos across week',                          isFloor: false, days: [1, 3, 5],    xp: 15 },
  { id: 'a7',   pillar: 'agency', label: 'Inner Circle community message (WhatsApp)',                                      isFloor: false, days: [1, 4],       xp: 10 },
  { id: 'a8',   pillar: 'agency', label: 'Finances check — income, war chest, ad spend, ROAS',                            isFloor: false, days: [0],          xp: 12 },

  // BODY
  { id: 'b1',   pillar: 'body',   label: 'Sleep 7+ hours',                                                                isFloor: true,  days: ALL,          xp: 12 },
  { id: 'b8',   pillar: 'body',   label: 'Morning sunlight (10 min within 1 hr of waking, no phone)',                     isFloor: false, days: ALL,          xp: 10 },
  { id: 'b2',   pillar: 'body',   label: 'Train',                                                                          isFloor: false, days: [1,2,3,5,6],  xp: 10 },
  { id: 'b3',   pillar: 'body',   label: 'Protein shake consumed',                                                         isFloor: false, days: ALL,          xp: 8  },
  { id: 'b4',   pillar: 'body',   label: 'Water 1.5 Stanleys (40oz each, ~3L total)',                                     isFloor: false, days: ALL,          xp: 5  },
  { id: 'b5',   pillar: 'body',   label: 'Neck strengthening exercises (10 min)',                                          isFloor: false, days: ALL,          xp: 8  },
  { id: 'b6',   pillar: 'body',   label: 'Oura ring check (1 min — review last night score)',                             isFloor: false, days: ALL,          xp: 5  },
  { id: 'b7',   pillar: 'body',   label: 'Charge Oura ring',                                                               isFloor: false, days: [1, 4, 6],    xp: 5  },

  // MIND & SOUL
  { id: 'mi1',  pillar: 'mind',   label: 'No unconscious scrolling — held awareness',                                     isFloor: true,  days: ALL,          xp: 18 },
  { id: 'mi3',  pillar: 'mind',   label: 'Morning meditation / breathwork (15 min)',                                       isFloor: false, days: ALL,          xp: 10 },
  { id: 'mi4',  pillar: 'mind',   label: 'Self Transcendence Workbook entry (25 min)',                                    isFloor: false, days: ALL,          xp: 10 },
  { id: 'mi10', pillar: 'mind',   label: 'Sexual energy — intentional not reactive (no porn, conscious choice)',          isFloor: false, days: ALL,          xp: 10 },
  { id: 'mi9',  pillar: 'mind',   label: 'Tomorrow planned — calendar / next day intention written',                      isFloor: true,  days: ALL,          xp: 12 },
  { id: 'mi5',  pillar: 'mind',   label: 'Tracker filled SAME NIGHT — not next day',                                     isFloor: true,  days: ALL,          xp: 15, sameNightOnly: true },
  { id: 'mi6',  pillar: 'mind',   label: 'Weekly Review completed',                                                       isFloor: true,  days: [0],          xp: 18 },
  { id: 'mi7',  pillar: 'mind',   label: 'Fuel document read',                                                            isFloor: true,  days: [0],          xp: 15 },
  { id: 'mi8',  pillar: 'mind',   label: 'Real rest block — intentional decompression',                                   isFloor: false, days: [0],          xp: 12 },
];

export const getInputsForDay = (dow) => INPUTS.filter(i => i.days.includes(dow));

export const getInputsByPillar = (dow) => {
  const inputs = getInputsForDay(dow);
  return Object.values(PILLARS).map(p => ({
    pillar: p,
    inputs: inputs.filter(i => i.pillar === p.id),
  })).filter(g => g.inputs.length > 0);
};
