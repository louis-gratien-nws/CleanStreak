import Achievement from '../models/Achievement.js';
import Task from '../models/Task.js';
import UserAchievement from '../models/UserAchievement.js';
import { DEFAULT_ACHIEVEMENTS } from '../utils/constants.js';
import { isSameDay } from '../utils/date.js';
import { calculateLevel } from './progressionService.js';

export async function ensureDefaultAchievements() {
  for (const achievement of DEFAULT_ACHIEVEMENTS) {
    await Achievement.updateOne({ key: achievement.key }, { $setOnInsert: achievement }, { upsert: true });
  }
}

async function hasUnlocked(userId, achievementId) {
  const existing = await UserAchievement.findOne({ userId, achievementId }).lean();
  return !!existing;
}

async function unlockAchievement({ user, achievement, unlocked }) {
  if (unlocked) return null;

  user.points += achievement.pointsReward;
  user.level = calculateLevel(user.points);
  await user.save();

  await UserAchievement.create({
    userId: user._id,
    achievementId: achievement._id,
    unlockedAt: new Date(),
  });

  return {
    key: achievement.key,
    title: achievement.title,
    description: achievement.description,
    icon: achievement.icon,
    pointsReward: achievement.pointsReward,
  };
}

export async function evaluateAchievements(user, { allTasksCompletedToday = false } = {}) {
  const achievements = await Achievement.find().lean();
  const unlockedEvents = [];

  for (const achievement of achievements) {
    const unlocked = await hasUnlocked(user._id, achievement._id);

    let meetsCondition = false;

    switch (achievement.condition) {
      case 'complete_1_task':
        meetsCondition = user.completedTasks >= 1;
        break;
      case 'complete_all_daily_today':
        meetsCondition = allTasksCompletedToday;
        break;
      case 'streak_5':
        meetsCondition = user.streak >= 5;
        break;
      case 'streak_10':
        meetsCondition = user.streak >= 10;
        break;
      case 'complete_100_tasks':
        meetsCondition = user.completedTasks >= 100;
        break;
      case 'reach_level_5':
        meetsCondition = user.level >= 5;
        break;
      default:
        meetsCondition = false;
    }

    if (meetsCondition) {
      const event = await unlockAchievement({ user, achievement, unlocked });
      if (event) unlockedEvents.push(event);
    }
  }

  return unlockedEvents;
}

export async function getAchievementsForUser(userId) {
  const [achievements, unlocked] = await Promise.all([
    Achievement.find().lean(),
    UserAchievement.find({ userId }).populate('achievementId').lean(),
  ]);

  const unlockedIds = new Set(unlocked.map((entry) => String(entry.achievementId?._id)));

  return achievements.map((achievement) => ({
    ...achievement,
    unlocked: unlockedIds.has(String(achievement._id)),
    unlockedAt:
      unlocked.find((entry) => String(entry.achievementId?._id) === String(achievement._id))?.unlockedAt ?? null,
  }));
}

export async function didCompleteAllDailyTasksToday(userId) {
  const dailyTasks = await Task.find({ userId, isDaily: true }).lean();
  if (dailyTasks.length === 0) return false;

  return dailyTasks.every((task) => task.lastCompletedAt && isSameDay(task.lastCompletedAt, new Date()));
}
