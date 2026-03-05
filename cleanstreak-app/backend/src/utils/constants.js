export const DIFFICULTY_POINTS = {
  easy: 10,
  medium: 20,
  hard: 40,
};

export const LEVEL_THRESHOLDS = [
  { level: 1, minPoints: 0 },
  { level: 2, minPoints: 200 },
  { level: 3, minPoints: 500 },
  { level: 4, minPoints: 1000 },
  { level: 5, minPoints: 2000 },
];

export const DEFAULT_ACHIEVEMENTS = [
  {
    key: 'first_clean',
    title: 'First Clean',
    description: 'Complete your first task',
    icon: 'sparkles',
    condition: 'complete_1_task',
    pointsReward: 30,
  },
  {
    key: 'daily_hero',
    title: 'Daily Hero',
    description: 'Complete all daily tasks in a day',
    icon: 'sun',
    condition: 'complete_all_daily_today',
    pointsReward: 50,
  },
  {
    key: 'streak_5',
    title: '5 Day Streak',
    description: 'Maintain a 5 day streak',
    icon: 'flame',
    condition: 'streak_5',
    pointsReward: 80,
  },
  {
    key: 'streak_10',
    title: '10 Day Streak',
    description: 'Maintain a 10 day streak',
    icon: 'bolt',
    condition: 'streak_10',
    pointsReward: 150,
  },
  {
    key: 'clean_master',
    title: 'Clean Master',
    description: 'Complete 100 tasks',
    icon: 'crown',
    condition: 'complete_100_tasks',
    pointsReward: 250,
  },
  {
    key: 'level_up_5',
    title: 'Level Up',
    description: 'Reach level 5',
    icon: 'trophy',
    condition: 'reach_level_5',
    pointsReward: 200,
  },
];
