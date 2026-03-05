import { z } from 'zod';
import Task from '../models/Task.js';
import User from '../models/User.js';
import { DIFFICULTY_POINTS } from '../utils/constants.js';
import { isSameDay } from '../utils/date.js';
import { calculateLevel } from '../services/progressionService.js';
import { evaluateAchievements } from '../services/achievementService.js';
import { updateStreakAfterCompletion } from '../services/streakService.js';

const taskSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(300).optional().default(''),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('easy'),
  isDaily: z.boolean().default(true),
});

const updateTaskSchema = taskSchema.partial();

export async function getTasks(req, res) {
  const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });
  return res.json({ tasks });
}

export async function createTask(req, res) {
  try {
    const payload = taskSchema.parse(req.body);

    const task = await Task.create({
      ...payload,
      points: DIFFICULTY_POINTS[payload.difficulty],
      userId: req.user._id,
    });

    return res.status(201).json({ task });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    return res.status(500).json({ message: 'Task creation failed' });
  }
}

export async function updateTask(req, res) {
  try {
    const payload = updateTaskSchema.parse(req.body);
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (payload.title !== undefined) task.title = payload.title;
    if (payload.description !== undefined) task.description = payload.description;
    if (payload.difficulty !== undefined) {
      task.difficulty = payload.difficulty;
      task.points = DIFFICULTY_POINTS[payload.difficulty];
    }
    if (payload.isDaily !== undefined) task.isDaily = payload.isDaily;

    await task.save();
    return res.json({ task });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    return res.status(500).json({ message: 'Task update failed' });
  }
}

export async function deleteTask(req, res) {
  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  return res.json({ message: 'Task deleted' });
}

export async function completeTask(req, res) {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const now = new Date();
  if (task.lastCompletedAt && isSameDay(task.lastCompletedAt, now)) {
    return res.status(400).json({ message: 'Task already completed today' });
  }

  task.lastCompletedAt = now;
  await task.save();

  const user = await User.findById(req.user._id);
  user.points += task.points;
  user.completedTasks += 1;
  user.level = calculateLevel(user.points);
  await user.save();

  const streakResult = await updateStreakAfterCompletion(user);
  const unlockedAchievements = await evaluateAchievements(user, {
    allTasksCompletedToday: streakResult.allCompletedToday,
  });

  return res.json({
    task,
    user: {
      streak: user.streak,
      bestStreak: user.bestStreak,
      points: user.points,
      level: user.level,
      completedTasks: user.completedTasks,
    },
    unlockedAchievements,
  });
}
