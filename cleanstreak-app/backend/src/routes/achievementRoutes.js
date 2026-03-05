import express from 'express';
import {
  getAllAchievements,
  getUserAchievements,
} from '../controllers/achievementController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/achievements', getAllAchievements);
router.get('/user/achievements', getUserAchievements);

export default router;
