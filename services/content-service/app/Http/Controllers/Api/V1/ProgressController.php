<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Lesson;
use App\Models\User;
use App\Services\GamificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgressController
{
    public function __construct(private readonly GamificationService $gamification)
    {
    }

    /**
     * GET /api/v1/progress/me
     * Total XP, streak, hearts, dan daftar lesson yang sudah selesai.
     */
    public function me(Request $request): JsonResponse
    {
        $user = $this->resolveUser($request);

        return response()->json([
            'data' => $this->gamification->progressFor($user),
        ]);
    }

    /**
     * POST /api/v1/progress/lessons/{lessonId}/complete
     * Body: { score, base_xp, combo_bonus, correct_count, hearts }
     */
    public function completeLesson(Request $request, int $lessonId): JsonResponse
    {
        $user = $this->resolveUser($request);
        $lesson = Lesson::query()->findOrFail($lessonId);

        $validated = $request->validate([
            'score' => ['nullable', 'integer', 'min:0', 'max:100'],
            'combo_bonus' => ['nullable', 'integer', 'min:0', 'max:5'],
            'correct_count' => ['nullable', 'integer', 'min:0'],
            'hearts' => ['nullable', 'integer', 'min:0', 'max:5'],
        ]);

        // Catatan keamanan: base_xp dari klien sengaja tidak dipakai;
        // XP dasar dibaca dari lesson->xp_reward di database.
        $result = $this->gamification->completeLesson($user, $lesson, [
            'score' => $validated['score'] ?? 100,
            'combo_bonus' => $validated['combo_bonus'] ?? 0,
            'correct_count' => $validated['correct_count'] ?? 0,
            'hearts' => $validated['hearts'] ?? 5,
        ]);

        return response()->json([
            'data' => $result,
        ]);
    }

    /**
     * GET /api/v1/leaderboard
     */
    public function leaderboard(): JsonResponse
    {
        return response()->json([
            'data' => $this->gamification->leaderboard(),
        ]);
    }

    /**
     * Endpoint progres bekerja dengan atau tanpa login:
     * - memakai user Sanctum bila membawa Bearer token,
     * - jatuh ke user pertama / user tamu agar mode lokal tetap tersambung nanti.
     */
    private function resolveUser(Request $request): User
    {
        return $request->user('sanctum')
            ?? User::query()->orderBy('id')->first()
            ?? User::create([
                'name' => 'Tamu GOin',
                'email' => 'guest@goin.local',
                'password' => 'goin-guest-local-progress',
            ]);
    }
}
