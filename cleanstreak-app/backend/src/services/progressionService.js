import { LEVEL_THRESHOLDS } from '../utils/constants.js';

export function calculateLevel(points) {
  let level = 1;
  for (const threshold of LEVEL_THRESHOLDS) {
    if (points >= threshold.minPoints) {
      level = threshold.level;
    }
  }
  return level;
}

export function nextLevelThreshold(level) {
  const next = LEVEL_THRESHOLDS.find((entry) => entry.level === level + 1);
  return next ? next.minPoints : null;
}
