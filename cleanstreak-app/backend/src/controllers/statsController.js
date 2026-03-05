import User from '../models/User.js';
import { resetStreakIfMissedDay } from '../services/streakService.js';
import { getUserStats } from '../services/statsService.js';

export async function getStats(req, res) {
  const user = await User.findById(req.user._id);

  const streakReset = resetStreakIfMissedDay(user);
  if (streakReset) {
    await user.save();
  }

  const stats = await getUserStats(user);
  return res.json({ stats });
}
