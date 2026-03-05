import Task from '../models/Task.js';
import { isSameDay, wasYesterday } from '../utils/date.js';

export async function updateStreakAfterCompletion(user) {
  const today = new Date();

  const dailyTasks = await Task.find({ userId: user._id, isDaily: true }).lean();
  if (dailyTasks.length === 0) {
    return { streakChanged: false, allCompletedToday: false };
  }

  const allCompletedToday = dailyTasks.every(
    (task) => task.lastCompletedAt && isSameDay(task.lastCompletedAt, today)
  );

  if (!allCompletedToday) {
    return { streakChanged: false, allCompletedToday: false };
  }

  if (user.lastStreakUpdateAt && isSameDay(user.lastStreakUpdateAt, today)) {
    return { streakChanged: false, allCompletedToday: true };
  }

  if (user.lastStreakUpdateAt && wasYesterday(user.lastStreakUpdateAt, today)) {
    user.streak += 1;
  } else {
    user.streak = 1;
  }

  user.bestStreak = Math.max(user.bestStreak, user.streak);
  user.lastStreakUpdateAt = today;
  await user.save();

  return { streakChanged: true, allCompletedToday: true };
}

export function resetStreakIfMissedDay(user) {
  if (!user.lastStreakUpdateAt) return false;

  const today = new Date();
  const last = new Date(user.lastStreakUpdateAt);
  const diffDays = Math.floor((today - last) / (1000 * 60 * 60 * 24));

  if (diffDays > 1 && user.streak !== 0) {
    user.streak = 0;
    return true;
  }

  return false;
}
