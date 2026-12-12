import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useGameStore = create(
  persist(
    (set) => ({
      totalXp: 0,
      currentStreak: 1,
      hearts: 5,
      completedLessonIds: [],

      setProgress: (progress) =>
        set({
          totalXp: progress.total_xp ?? 0,
          currentStreak: progress.current_streak ?? 1,
          hearts: progress.hearts ?? 5,
          completedLessonIds: progress.completed_lesson_ids ?? [],
        }),

      loseHeart: () =>
        set((state) => ({
          hearts: Math.max(0, state.hearts - 1),
        })),

      resetHearts: () => set({ hearts: 5 }),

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
