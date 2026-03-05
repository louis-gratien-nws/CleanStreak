import Task from '../models/Task.js';
import UserAchievement from '../models/UserAchievement.js';
import { nextLevelThreshold } from './progressionService.js';

export async function getUserStats(user) {
  const [tasksCount, dailyTasksCount, completedDailyToday, achievementsCount] = await Promise.all([
    Task.countDocuments({ userId: user._id }),
    Task.countDocuments({ userId: user._id, isDaily: true }),
    Task.countDocuments({
      userId: user._id,
      isDaily: true,
      lastCompletedAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
    }),
    UserAchievement.countDocuments({ userId: user._id }),
  ]);

  const nextThreshold = nextLevelThreshold(user.level);

  return {
    totalTasks: tasksCount,
    completedTasks: user.completedTasks,
    streak: user.streak,
    bestStreak: user.bestStreak,
    points: user.points,
    level: user.level,
    achievementsUnlocked: achievementsCount,
    dailyProgress: {
      completed: completedDailyToday,
      total: dailyTasksCount,
      percent: dailyTasksCount === 0 ? 0 : Math.round((completedDailyToday / dailyTasksCount) * 100),
    },
    nextLevel: nextThreshold
      ? {
          targetPoints: nextThreshold,
          remainingPoints: Math.max(0, nextThreshold - user.points),
        }
      : null,
  };
}
