<?php

namespace App\Services;

use App\Models\Lesson;
use App\Models\LessonCompletion;
use App\Models\User;
use App\Models\UserStat;
use Illuminate\Support\Facades\DB;

/**
 * Logika XP, streak, hearts, dan leaderboard.
 * Sebelumnya berada di service Node.js terpisah (db_progress + Redis),
 * kini digabung ke Laravel dengan satu database utama (db_content).
 */
class GamificationService
{
    public function calculateEarnedXp(int $baseXp = 15, int $score = 100, int $comboBonus = 0): int
    {
        $accuracyBonus = $score === 100 ? 5 : 0;

        return max(0, $baseXp + $accuracyBonus + $comboBonus);
    }

    /**
     * @return array{current_streak: int, longest_streak: int}
     */
    public function computeNextStreak(?int $currentStreak, ?int $longestStreak, ?string $lastActivityDate, string $today): array
    {
        $currentStreak = $currentStreak ?? 0;
        $longestStreak = $longestStreak ?? 0;

        if ($lastActivityDate === null) {
            return [
                'current_streak' => 1,
                'longest_streak' => max($longestStreak, 1),
            ];
        }

        if ($lastActivityDate === $today) {
            return [
                'current_streak' => max($currentStreak, 1),
                'longest_streak' => max($longestStreak, max($currentStreak, 1)),
            ];
        }

        $diffDays = (int) round((strtotime($today) - strtotime($lastActivityDate)) / 86400);
        $nextCurrent = $diffDays === 1 ? $currentStreak + 1 : 1;

        return [
            'current_streak' => $nextCurrent,
            'longest_streak' => max($longestStreak, $nextCurrent),
        ];
    }

    /**
     * Ringkasan progres seorang user untuk GET /progress/me.
     */
    public function progressFor(User $user): array
    {
        $stats = $user->stats()->first();

        return [
            'user_id' => $user->id,
            'name' => $user->name,
            'avatar_url' => $user->avatar_url,
            'total_xp' => (int) ($stats->total_xp ?? 0),
            'current_streak' => (int) ($stats->current_streak ?? 0),
            'longest_streak' => (int) ($stats->longest_streak ?? 0),
            'hearts' => (int) ($stats->hearts ?? 5),
            'completed_lesson_ids' => $user->completions()->pluck('lesson_id')->all(),
        ];
    }

    /**
     * Catat penyelesaian lesson: tambah XP, mutakhirkan streak,
     * simpan best score, lalu kembalikan ringkasan progres terbaru.
     *
     * Keamanan: XP dasar SELALU diambil dari lesson->xp_reward di database
     * (input base_xp dari klien diabaikan) dan combo_bonus diklem 0..5.
     * Lesson yang sudah pernah diselesaikan tidak menambah total_xp lagi
     * agar XP tidak bisa berlipat dengan submit berulang.
     */
    public function completeLesson(User $user, Lesson $lesson, array $payload): array
    {
        $score = max(0, min(100, (int) ($payload['score'] ?? 100)));
        $comboBonus = min(5, max(0, (int) ($payload['combo_bonus'] ?? 0)));
        $correctCount = (int) ($payload['correct_count'] ?? 0);
        $hearts = min(5, max(0, (int) ($payload['hearts'] ?? 5)));

        $earnedXp = $this->calculateEarnedXp($lesson->xp_reward, $score, $comboBonus);
        $today = now()->toDateString();

        return DB::transaction(function () use ($user, $lesson, $score, $correctCount, $earnedXp, $hearts, $today) {
            $stats = $user->stats()->firstOrCreate([]);
            $lastDate = $stats->last_activity_date?->toDateString();

            $existing = $user->completions()->where('lesson_id', $lesson->id)->first();
            $awardedXp = $existing === null ? $earnedXp : 0;

            if ($existing === null) {
                $nextStreak = $this->computeNextStreak(
                    $stats->current_streak,
                    $stats->longest_streak,
                    $lastDate,
                    $today
                );
                $stats->current_streak = $nextStreak['current_streak'];
                $stats->longest_streak = $nextStreak['longest_streak'];
                $stats->last_activity_date = $today;
            }

            $stats->total_xp += $awardedXp;
            $stats->hearts = $hearts;
            $stats->save();

            $user->completions()->updateOrCreate(
                ['lesson_id' => $lesson->id],
                [
                    'best_score' => max($score, (int) ($existing->best_score ?? 0)),
                    'correct_count' => max($correctCount, (int) ($existing->correct_count ?? 0)),
                    'earned_xp' => max($earnedXp, (int) ($existing->earned_xp ?? 0)),
                    'completed_at' => $existing->completed_at ?? now(),
                ]
            );

            $result = [
                'user_id' => $user->id,
                'lesson_id' => $lesson->id,
                'earned_xp' => $earnedXp,
                'awarded_xp' => $awardedXp,
            ];

            return array_merge($result, $this->progressFor($user));
        });
    }

    /**
     * Leaderboard berbasis total XP (tanpa Redis).
     *
     * @return array<int, array<string, int|string|null>>
     */
    public function leaderboard(int $limit = 10): array
    {
        return UserStat::query()
            ->join('users', 'users.id', '=', 'user_stats.user_id')
            ->orderByDesc('user_stats.total_xp')
            ->orderBy('user_stats.user_id')
            ->limit($limit)
            ->get([
                'user_stats.user_id',
                'users.name',
                'users.avatar_url',
                'user_stats.total_xp',
                'user_stats.current_streak',
            ])
            ->values()
            ->map(function ($row, $index) {
                return [
                    'rank' => $index + 1,
                    'user_id' => (int) $row->user_id,
                    'name' => $row->name,
                    'avatar_url' => $row->avatar_url,
                    'total_xp' => (int) $row->total_xp,
                    'current_streak' => (int) $row->current_streak,
                ];
            })
            ->all();
    }
}
