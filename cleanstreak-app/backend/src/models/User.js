import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true, minlength: 3, maxlength: 30 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    streak: { type: Number, default: 0 },
    bestStreak: { type: Number, default: 0 },
    points: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    completedTasks: { type: Number, default: 0 },
    lastStreakUpdateAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
