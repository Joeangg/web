import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Crown, Flame, Heart, LogOut, User, Zap } from 'lucide-react';
import {
  fetchCourses,
  fetchCourseTree,
  fetchCurrentUser,
  fetchLesson,
  fetchProgress,
  logoutAccount,
  submitLessonCompletion,
} from './services/api';
import { useGameStore } from './store/useGameStore';
import { PageTransition } from './components/motion/MotionWrappers';
import { CoursePicker } from './features/course-picker/CoursePicker';
import { SkillTree } from './features/skill-tree/SkillTree';
import { LessonReader } from './features/lesson-reader/LessonReader';
import { QuizArena } from './features/quiz-arena/QuizArena';
import { AuthScreen } from './features/auth/AuthScreen';
import { Leaderboard } from './features/leaderboard/Leaderboard';
import { ProfilePanel } from './features/profile/ProfilePanel';
import { TactileButton } from './components/ui/TactileButton';

export default function App() {
  const [courses, setCourses] = useState(null);
  const [activeCourseSlug, setActiveCourseSlug] = useState('java-fundamental');
  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [authUser, setAuthUser] = useState(null);
  const [mode, setMode] = useState('COURSES'); // COURSES | TREE | READER | QUIZ | AUTH | LEADERBOARD | PROFILE

  const { totalXp, currentStreak, hearts, setProgress, regenHearts } = useGameStore();

  // Muat daftar materi + progres (server bila aktif) + identitas bila ada token.
  useEffect(() => {
    fetchCourses().then(setCourses);
    fetchProgress().then((data) => {
      if (data) setProgress(data);
    });
    fetchCurrentUser().then((user) => {
      if (user) setAuthUser(user);
    });
  }, [setProgress]);

  // Regenerasi hearts: +1 per 10 menit sampai penuh (dicek berkala).
  useEffect(() => {
    regenHearts();
    const id = setInterval(regenHearts, 30_000);
    return () => clearInterval(id);
  }, [regenHearts]);

  // Replay submit yang tertunda saat offline: begitu backend tersedia,
  // progres lokal diganti dengan ringkasan terbaru dari server sehingga
  // XP lesson offline tidak terhitung dua kali.
  useEffect(() => {
    let running = false;
    const flushPending = async () => {
      const store = useGameStore.getState();
      const queue = store.pendingCompletions ?? [];
      if (running || queue.length === 0) return;
      running = true;
      try {
        let latestServerProgress = null;
        const remaining = [];
        for (const item of queue) {
          try {
            const result = await submitLessonCompletion(item.lessonId, item.payload);
            if (result) latestServerProgress = result;
          } catch {
            remaining.push(item);
          }
        }
        const s = useGameStore.getState();
        s.setPendingCompletions(remaining);
        if (latestServerProgress) s.applyServerProgress(latestServerProgress);
      } finally {
        running = false;
      }
    };
    flushPending();
    window.addEventListener('online', flushPending);
    return () => window.removeEventListener('online', flushPending);
  }, []);

  const handleSelectCourse = async (slug) => {
    setActiveCourseSlug(slug);
    setCourse(null);
    const tree = await fetchCourseTree(slug);
    setCourse(tree);
    setMode('TREE');
  };

  const handleSelectLesson = async (lessonId) => {
    const lesson = await fetchLesson(lessonId, activeCourseSlug);
    setActiveLesson(lesson);
    setMode('READER');
  };

  const handleLogout = async () => {
    await logoutAccount();
    setAuthUser(null);
    setMode('COURSES');
  };

  const showBackToCourses = ['TREE', 'AUTH', 'LEADERBOARD', 'PROFILE'].includes(mode);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Aurora background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="animate-blob absolute -top-44 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="animate-blob-delay absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="animate-blob absolute left-[-10rem] top-1/3 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 shadow-lg shadow-slate-950/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 py-3">
          <button
            type="button"
            onClick={() => setMode('COURSES')}
            className="btn-tactile shrink-0 cursor-pointer select-none rounded-xl px-2 py-1 text-xl font-black tracking-tight text-white hover:text-emerald-300"
          >
            GO<span className="text-gradient">in</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Papan peringkat"
              onClick={() => setMode('LEADERBOARD')}
              className="btn-tactile shrink-0 cursor-pointer rounded-xl border border-amber-500/20 bg-amber-500/10 px-2 py-1.5 text-amber-300 hover:border-amber-500/50"
            >
              <Crown className="h-4 w-4" />
            </button>

            <div className="hidden items-center gap-1.5 rounded-xl border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-sm font-bold text-amber-300 sm:flex">
              <Flame className="h-4 w-4 fill-amber-400" />
              <span>{currentStreak}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-sky-500/20 bg-sky-500/10 px-2.5 py-1 text-sm font-bold text-sky-300">
              <Zap className="h-4 w-4 fill-sky-400" />
              <span>{totalXp} XP</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-2.5 py-1 text-sm font-bold text-rose-300">
              <Heart className="h-4 w-4 fill-rose-500" />
              <span>{hearts}</span>
            </div>

            {authUser ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMode('PROFILE')}
                  className="btn-tactile flex max-w-[9rem] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-bold text-emerald-300 hover:border-emerald-500/50"
                >
                  <User className="h-4 w-4 shrink-0" />
                  <span className="truncate">{authUser.name}</span>
                </button>
                <button
                  type="button"
                  aria-label="Keluar akun"
                  onClick={handleLogout}
                  className="btn-tactile shrink-0 cursor-pointer rounded-xl border border-slate-700 bg-slate-800/70 p-1.5 text-slate-400 hover:text-rose-300"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setMode('AUTH')}
                className="btn-tactile shrink-0 cursor-pointer rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-bold text-emerald-300 hover:border-emerald-500/50"
              >
                <User className="mr-1 inline h-4 w-4" /> Masuk
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative mx-auto max-w-4xl px-4 pt-8">
        <AnimatePresence mode="wait">
          {mode === 'COURSES' && (
            <PageTransition key="courses">
              <CoursePicker courses={courses} onSelectCourse={handleSelectCourse} />
            </PageTransition>
          )}

          {mode === 'TREE' && (
            <PageTransition key="tree" className="space-y-5">
              <div className="flex justify-start">
                <TactileButton variant="ghost" onClick={() => setMode('COURSES')} className="px-4 py-2 text-sm">
                  ← Semua Materi
                </TactileButton>
              </div>
              <SkillTree course={course} onSelectLesson={handleSelectLesson} />
            </PageTransition>
          )}

          {mode === 'READER' && (
            <PageTransition key="reader">
              <LessonReader
                lesson={activeLesson}
                onBack={() => setMode('TREE')}
                onStartQuiz={() => setMode('QUIZ')}
              />
            </PageTransition>
          )}

          {mode === 'QUIZ' && (
            <PageTransition key="quiz">
              <QuizArena
                lesson={activeLesson}
                onExit={() => setMode('TREE')}
                onFinished={() => setMode('TREE')}
              />
            </PageTransition>
          )}

          {mode === 'AUTH' && (
            <PageTransition key="auth" className="space-y-5">
              <div className="flex justify-start">
                <TactileButton variant="ghost" onClick={() => setMode('COURSES')} className="px-4 py-2 text-sm">
                  ← Kembali
                </TactileButton>
              </div>
              <AuthScreen
                onAuthenticated={(user) => {
                  setAuthUser(user);
                  fetchProgress().then((data) => {
                    if (data) setProgress(data);
                  });
                  setMode('COURSES');
                }}
                onGuest={() => setMode('COURSES')}
              />
            </PageTransition>
          )}

          {mode === 'LEADERBOARD' && (
            <PageTransition key="board" className="space-y-5">
              <div className="flex justify-start">
                <TactileButton variant="ghost" onClick={() => setMode('COURSES')} className="px-4 py-2 text-sm">
                  ← Semua Materi
                </TactileButton>
              </div>
              <Leaderboard />
            </PageTransition>
          )}

          {mode === 'PROFILE' && (
            <PageTransition key="profile" className="space-y-5">
              <div className="flex justify-start">
                <TactileButton variant="ghost" onClick={() => setMode('COURSES')} className="px-4 py-2 text-sm">
                  ← Semua Materi
                </TactileButton>
              </div>
              <ProfilePanel courses={courses} user={authUser} />
            </PageTransition>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative mx-auto max-w-4xl px-4 pb-8 pt-4">
        <p className="text-center text-xs font-medium text-slate-500">
          GOin · Belajar interaktif ala game · Progres tersimpan otomatis di perangkat ini
        </p>
      </footer>
    </div>
  );
}
