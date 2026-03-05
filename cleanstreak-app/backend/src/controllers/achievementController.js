import { getAchievementsForUser } from '../services/achievementService.js';

export async function getAllAchievements(req, res) {
  const achievements = await getAchievementsForUser(req.user._id);
  return res.json({ achievements });
}

export async function getUserAchievements(req, res) {
  const achievements = await getAchievementsForUser(req.user._id);
  return res.json({ achievements: achievements.filter((item) => item.unlocked) });
}
