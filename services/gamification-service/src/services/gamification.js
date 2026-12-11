/**
 * Calculate earned XP including combo/accuracy bonus.
 */
export function calculateEarnedXp(baseXp = 15, score = 100, comboBonus = 0) {
  const accuracyBonus = score === 100 ? 5 : 0;
  return Math.max(0, baseXp + accuracyBonus + comboBonus);
}

/**
 * Compute updated streak values based on last activity date (YYYY-MM-DD).
 */
export function computeNextStreak(currentStreak, longestStreak, lastActivityDate, todayDate) {
  if (!lastActivityDate) {
    return {
      current_streak: 1,
      longest_streak: Math.max(longestStreak || 0, 1),
    };
  }

  if (lastActivityDate === todayDate) {
    return {
      current_streak: currentStreak || 1,
      longest_streak: Math.max(longestStreak || 0, currentStreak || 1),
    };
  }

  const last = new Date(`${lastActivityDate}T00:00:00Z`);
  const today = new Date(`${todayDate}T00:00:00Z`);
  const diffDays = Math.round((today - last) / (1000 * 60 * 60 * 24));

  const nextCurrent = diffDays === 1 ? (currentStreak || 0) + 1 : 1;
  return {
    current_streak: nextCurrent,
    longest_streak: Math.max(longestStreak || 0, nextCurrent),
  };
}
