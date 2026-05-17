export const ACHIEVEMENT_META = {
  first_gold:         { label: 'First Gold Day',                    emoji: '🏆', desc: 'Earn your first GOLD day'               },
  streak_3:           { label: '3-Day Streak',                      emoji: '🔥', desc: '3 consecutive SILVER+ days'              },
  streak_7:           { label: '7-Day Streak',                      emoji: '⚡', desc: '7 consecutive SILVER+ days'              },
  streak_30:          { label: '30-Day Streak',                     emoji: '👑', desc: '30 consecutive SILVER+ days'             },
  level_5:            { label: 'Reach Level 5',                     emoji: '⭐', desc: 'Climb to Level 5'                       },
  level_10:           { label: 'Reach Level 10',                    emoji: '💎', desc: 'Climb to Level 10'                      },
  level_25:           { label: 'Reach Level 25',                    emoji: '🗝️',  desc: 'Climb to Level 25'                      },
  win_week:           { label: 'First WIN Week',                    emoji: '🥇', desc: '6 Gold days in a week'                  },
  legend_week:        { label: 'First LEGEND Week',                 emoji: '🌟', desc: '7 Gold days — perfect week'             },
  three_win_weeks:    { label: '3 WIN Weeks',                       emoji: '🎖️',  desc: '3 weeks with 6+ Gold days'              },
  all_pillars:        { label: 'All 4 Pillars in One Day',          emoji: '✨', desc: 'Check all pillars in a single day'      },
  music_warrior:      { label: 'Music Warrior',                     emoji: '🎵', desc: '7 days of music practice'               },
  agency_builder:     { label: 'Agency Builder',                    emoji: '💼', desc: '7 days of agency deep work'             },
  no_scroll_14:       { label: '14 Days No Scrolling',              emoji: '🛡️',  desc: '14 days no unconscious scrolling'       },
  no_scroll_30:       { label: '30 Days No Scrolling',              emoji: '⚔️',  desc: '30 days no unconscious scrolling'       },
  same_night_5:       { label: '5 Same-Night Trackings',            emoji: '🌙', desc: 'Track 5 nights on the same day'         },
  same_night_21:      { label: '21 Same-Night Trackings',           emoji: '🌑', desc: 'Track 21 nights on the same day'        },
  idea_factory:       { label: 'Idea Factory',                      emoji: '💡', desc: '12 beat exploration sessions'           },
  sun_seeker:         { label: 'Sun Seeker',                        emoji: '☀️',  desc: '14 days of morning sunlight'            },
  phone_free_14:      { label: 'Phone-Free 14',                     emoji: '🔇', desc: '14 phone-free music sessions'           },
  plan_14:            { label: 'Planner',                           emoji: '📅', desc: '14 days planned tomorrow'               },
  fuel_4:             { label: 'Fueled',                            emoji: '📖', desc: '4 Sundays with Fuel document read'      },
  finance_4:          { label: 'Money Mind',                        emoji: '💰', desc: '4 Sundays with finance review'          },
  sexual_energy_14:   { label: 'Sovereign Energy',                  emoji: '🔱', desc: '14 days of intentional energy'         },
};

export const checkAchievements = (days, stats, currentAchievements) => {
  const unlocked = new Set(currentAchievements);
  const newOnes = [];

  const check = (id, condition) => {
    if (!unlocked.has(id) && condition) {
      unlocked.add(id);
      newOnes.push(id);
    }
  };

  const allDays = Object.values(days);
  const count = (inputId) => allDays.filter(d => d.checked?.[inputId]).length;
  const goldDays = allDays.filter(d => d.tier === 'GOLD').length;

  // Streak-based
  check('first_gold', goldDays >= 1);
  check('streak_3',   stats.streak >= 3);
  check('streak_7',   stats.streak >= 7);
  check('streak_30',  stats.streak >= 30);

  // Level-based
  check('level_5',  stats.level >= 5);
  check('level_10', stats.level >= 10);
  check('level_25', stats.level >= 25);

  // Week-based: scan through weeks
  const weekMap = {};
  for (const [dateStr, day] of Object.entries(days)) {
    const ws = getWeekStartFromDate(dateStr);
    if (!weekMap[ws]) weekMap[ws] = { gold: 0 };
    if (day.tier === 'GOLD') weekMap[ws].gold++;
  }
  const weekValues = Object.values(weekMap);
  const winWeeks = weekValues.filter(w => w.gold >= 6).length;
  const legendWeeks = weekValues.filter(w => w.gold === 7).length;
  check('win_week',        winWeeks >= 1);
  check('legend_week',     legendWeeks >= 1);
  check('three_win_weeks', winWeeks >= 3);

  // All pillars
  check('all_pillars', allDays.some(d =>
    d.checked?.m1 && (d.checked?.a1 || d.checked?.a6) && d.checked?.b1 && d.checked?.mi1
  ));

  // Input counts
  check('music_warrior',    count('m1')   >= 7);
  check('agency_builder',   allDays.filter(d => d.checked?.a1 || d.checked?.a6).length >= 7);
  check('no_scroll_14',     count('mi1')  >= 14);
  check('no_scroll_30',     count('mi1')  >= 30);
  check('same_night_5',     count('mi5')  >= 5);
  check('same_night_21',    count('mi5')  >= 21);
  check('idea_factory',     count('m4')   >= 12);
  check('sun_seeker',       count('b8')   >= 14);
  check('phone_free_14',    count('m9')   >= 14);
  check('plan_14',          count('mi9')  >= 14);
  check('fuel_4',           count('mi7')  >= 4);
  check('finance_4',        count('a8')   >= 4);
  check('sexual_energy_14', count('mi10') >= 14);

  return newOnes;
};

const getWeekStartFromDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() - date.getDay());
  const yy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
};
