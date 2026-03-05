import bcrypt from 'bcrypt';
import { z } from 'zod';
import User from '../models/User.js';
import { generateToken } from '../utils/token.js';

const registerSchema = z.object({
  username: z.string().min(3).max(30),
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function sanitizeUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    streak: user.streak,
    bestStreak: user.bestStreak,
    points: user.points,
    level: user.level,
    createdAt: user.createdAt,
  };
}

export async function register(req, res) {
  try {
    const payload = registerSchema.parse(req.body);

    const existing = await User.findOne({ email: payload.email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: 'Email already used' });
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const user = await User.create({
      username: payload.username,
      email: payload.email.toLowerCase(),
      password: hashedPassword,
    });

    return res.status(201).json({
      user: sanitizeUser(user),
      token: generateToken(user._id),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    return res.status(500).json({ message: 'Registration failed' });
  }
}

export async function login(req, res) {
  try {
    const payload = loginSchema.parse(req.body);
    const user = await User.findOne({ email: payload.email.toLowerCase() });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(payload.password, user.password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    return res.json({
      user: sanitizeUser(user),
      token: generateToken(user._id),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation failed', errors: error.errors });
    }
    return res.status(500).json({ message: 'Login failed' });
  }
}

export async function me(req, res) {
  return res.json({
    user: {
      id: req.user._id,
      username: req.user.username,
      email: req.user.email,
      streak: req.user.streak,
      bestStreak: req.user.bestStreak,
      points: req.user.points,
      level: req.user.level,
      createdAt: req.user.createdAt,
    },
  });
}
