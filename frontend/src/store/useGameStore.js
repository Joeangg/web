import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useGameStore = create(
  persist(
    (set, get) => ({
      totalXp: 0,
      currentStreak: 1,
      hearts: 5,
      completedLessonIds: [],
      heartsUpdatedAt: 0,
      // Submit penyelesaian lesson yang gagal terkirim saat offline,
      // akan di-replay otomatis ketika backend kembali tersedia.
      pendingCompletions: [],

      setProgress: (progress) =>
        set({
          totalXp: progress.total_xp ?? 0,
          currentStreak: progress.current_streak ?? 1,
          hearts: progress.hearts ?? 5,
          completedLessonIds: progress.completed_lesson_ids ?? [],
        }),

      /**
       * Terapkan ringkasan progres terbaru dari server (sumber kebenaran
       * saat backend aktif): XP/streak/hearts/lesson selesai diganti
       * sepenuhnya agar tidak terhitung ganda dengan XP lokal.
       */
      applyServerProgress: (data) =>
        set({
          totalXp: data.total_xp ?? get().totalXp,
          currentStreak: data.current_streak ?? get().currentStreak,
          hearts: data.hearts ?? get().hearts,
          completedLessonIds: data.completed_lesson_ids ?? get().completedLessonIds,
        }),

      queueCompletion: (lessonId, payload) =>
        set((state) => ({
          pendingCompletions: state.pendingCompletions.some((p) => p.lessonId === lessonId)
            ? state.pendingCompletions
            : [...state.pendingCompletions, { lessonId, payload }],
        })),

      setPendingCompletions: (items) => set({ pendingCompletions: items }),

      loseHeart: () =>
        set((state) => ({
          hearts: Math.max(0, state.hearts - 1),
          // Tandai waktu terakhir hearts berkurang agar regenerasi terhitung.
          heartsUpdatedAt: Date.now(),
        })),

      resetHearts: () => set({ hearts: 5, heartsUpdatedAt: 0 }),

      /**
       * Regenerasi hearts: +1 setiap 10 menit sampai penuh (5).
       * Dipanggil berkala dari App; aman dipanggil berulang.
       */
      regenHearts: () =>
        set((state) => {
          if (state.hearts >= 5) return { heartsUpdatedAt: 0 };
          if (!state.heartsUpdatedAt) return { heartsUpdatedAt: Date.now() };
          const TEN_MIN = 10 * 60 * 1000;
          const elapsed = Date.now() - state.heartsUpdatedAt;
          const gained = Math.floor(elapsed / TEN_MIN);
          if (gained <= 0) return {};
          const hearts = Math.min(5, state.hearts + gained);
          return {
            hearts,
            heartsUpdatedAt: hearts >= 5 ? 0 : state.heartsUpdatedAt + gained * TEN_MIN,
          };
        }),

      completeLessonLocal: (lessonId, xpEarned) =>
        set((state) => ({
          totalXp: state.totalXp + xpEarned,
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId],
        })),
    }),
    {
      name: 'goin-game-progress',
    }
  )
);
