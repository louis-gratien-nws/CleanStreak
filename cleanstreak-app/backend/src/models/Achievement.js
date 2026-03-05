import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: 'star' },
    condition: { type: String, required: true },
    pointsReward: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Achievement', achievementSchema);
