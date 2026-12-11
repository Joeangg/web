import { Router } from 'express';
import { getPool } from '../config/db.js';
import { getRedis } from '../config/redis.js';
import { calculateEarnedXp, computeNextStreak } from '../services/gamification.js';

const router = Router();
const LEADERBOARD_KEY = 'leaderboard:weekly';

function getUserId(req) {
  return Number(req.header('x-user-id') || req.query.user_id || 1);
}

router.get('/progress/me', async (req, res) => {
  const userId = getUserId(req);
  try {
    const pool = getPool();
    const [statsRows] = await pool.query(
      'SELECT user_id, total_xp, current_streak, longest_streak, hearts, last_activity_date FROM user_stats WHERE user_id = ?',
      [userId]
    );
    const [lessonRows] = await pool.query(
      "SELECT lesson_id FROM user_lesson_progress WHERE user_id = ? AND status = 'COMPLETED'",
      [userId]
    );

    const stats = statsRows[0] || {
      user_id: userId,
      total_xp: 0,
      current_streak: 0,
      longest_streak: 0,
      hearts: 5,
      last_activity_date: null,
    };

    res.json({
      data: {
        ...stats,
        completed_lesson_ids: lessonRows.map((r) => r.lesson_id),
      },
    });
  } catch (err) {
    res.status(503).json({ error: 'Database unavailable', details: err.message });
  }
});

router.post('/progress/lessons/:lessonId/complete', async (req, res) => {
  const userId = getUserId(req);
  const lessonId = Number(req.params.lessonId);
  const { score = 100, base_xp = 15, combo_bonus = 0, next_lesson_id = null } = req.body || {};

  const earnedXp = calculateEarnedXp(base_xp, score, combo_bonus);
  const today = new Date().toISOString().slice(0, 10);

  try {
    const pool = getPool();
    const [existingRows] = await pool.query(
      'SELECT total_xp, current_streak, longest_streak, hearts, DATE_FORMAT(last_activity_date, "%Y-%m-%d") AS last_date FROM user_stats WHERE user_id = ?',
      [userId]
    );

    const existing = existingRows[0];
    const nextStreak = computeNextStreak(
      existing?.current_streak || 0,
      existing?.longest_streak || 0,
      existing?.last_date || null,
      today
    );
    const nextTotalXp = (existing?.total_xp || 0) + earnedXp;

    await pool.query(
      `INSERT INTO user_stats (user_id, total_xp, current_streak, longest_streak, hearts, last_activity_date)
       VALUES (?, ?, ?, ?, 5, ?)
       ON DUPLICATE KEY UPDATE
         total_xp = VALUES(total_xp),
         current_streak = VALUES(current_streak),
         longest_streak = VALUES(longest_streak),
         last_activity_date = VALUES(last_activity_date)`,
      [userId, nextTotalXp, nextStreak.current_streak, nextStreak.longest_streak, today]
    );

    await pool.query(
      `INSERT INTO user_lesson_progress (user_id, lesson_id, status, best_score, completed_at)
       VALUES (?, ?, 'COMPLETED', ?, NOW())
       ON DUPLICATE KEY UPDATE
         status = 'COMPLETED',
         best_score = GREATEST(best_score, VALUES(best_score)),
         completed_at = COALESCE(completed_at, NOW())`,
      [userId, lessonId, score]
    );

    if (next_lesson_id) {
      await pool.query(
        `INSERT INTO user_lesson_progress (user_id, lesson_id, status, best_score)
         VALUES (?, ?, 'UNLOCKED', 0)
         ON DUPLICATE KEY UPDATE
           status = IF(status = 'LOCKED', 'UNLOCKED', status)`,
        [userId, Number(next_lesson_id)]
      );
    }

    try {
      const redis = getRedis();
      await redis.zincrby(LEADERBOARD_KEY, earnedXp, `user:${userId}`);
    } catch {
      // Redis cache update is best-effort
    }

    res.json({
      data: {
        user_id: userId,
        lesson_id: lessonId,
        earned_xp: earnedXp,
        total_xp: nextTotalXp,
        current_streak: nextStreak.current_streak,
        longest_streak: nextStreak.longest_streak,
      },
    });
  } catch (err) {
    res.status(503).json({ error: 'Database unavailable', details: err.message });
  }
});

router.get('/leaderboard', async (_req, res) => {
  try {
    const redis = getRedis();
    const raw = await redis.zrevrange(LEADERBOARD_KEY, 0, 9, 'WITHSCORES');
    const entries = [];
    for (let i = 0; i < raw.length; i += 2) {
      entries.push({
        rank: entries.length + 1,
        member: raw[i],
        weekly_xp: Number(raw[i + 1]),
      });
    }
    return res.json({ source: 'redis', data: entries });
  } catch {
    try {
      const pool = getPool();
      const [rows] = await pool.query(
        'SELECT user_id, total_xp AS weekly_xp FROM user_stats ORDER BY total_xp DESC LIMIT 10'
      );
      return res.json({
        source: 'mysql',
        data: rows.map((r, idx) => ({
          rank: idx + 1,
          member: `user:${r.user_id}`,
          weekly_xp: r.weekly_xp,
        })),
      });
    } catch (err) {
      return res.status(503).json({ error: 'Leaderboard unavailable', details: err.message });
    }
  }
});

export default router;
