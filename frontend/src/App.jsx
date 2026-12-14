import { useEffect, useState } from 'react';
import { Flame, Heart, Zap } from 'lucide-react';
import { fetchCourses, fetchCourseTree, fetchLesson, fetchProgress } from './services/api';
import { useGameStore } from './store/useGameStore';
import { CoursePicker } from './features/course-picker/CoursePicker';
import { SkillTree } from './features/skill-tree/SkillTree';
import { LessonReader } from './features/lesson-reader/LessonReader';
import { QuizArena } from './features/quiz-arena/QuizArena';
import { TactileButton } from './components/ui/TactileButton';

export default function App() {
  const [courses, setCourses] = useState(null);
  const [activeCourseSlug, setActiveCourseSlug] = useState('java-fundamental');
  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [mode, setMode] = useState('COURSES'); // COURSES | TREE | READER | QUIZ

  const { totalXp, currentStreak, hearts, setProgress } = useGameStore();

  useEffect(() => {
    fetchCourses().then(setCourses);
    fetchProgress().then((data) => {
      if (data) setProgress(data);
    });
  }, [setProgress]);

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

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Ambient background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-44 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
      </div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 shadow-lg shadow-slate-950/50 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => setMode('COURSES')}
            className="btn-tactile cursor-pointer select-none rounded-xl px-2 py-1 text-xl font-black tracking-tight text-white hover:text-emerald-300"
          >
            GO<span className="text-emerald-400">in</span>
          </button>

          <div className="flex items-center gap-2 text-sm font-bold">
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-amber-400 transition-colors hover:border-amber-500/40">
              <Flame className="h-4 w-4 fill-amber-400" />
              <span>{currentStreak}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-sky-400 transition-colors hover:border-sky-500/40">
              <Zap className="h-4 w-4 fill-sky-400" />
              <span>{totalXp} XP</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-rose-400 transition-colors hover:border-rose-500/40">
              <Heart className="h-4 w-4 fill-rose-500" />
              <span>{hearts}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 pt-8">
        {mode === 'COURSES' && (
          <CoursePicker courses={courses} onSelectCourse={handleSelectCourse} />
        )}

        {mode === 'TREE' && (
          <div className="space-y-5">
            <div className="flex justify-start">
              <TactileButton variant="ghost" onClick={() => setMode('COURSES')} className="px-4 py-2 text-sm">
                ← Semua Materi
              </TactileButton>
            </div>
            <SkillTree course={course} onSelectLesson={handleSelectLesson} />
          </div>
        )}

        {mode === 'READER' && (
          <LessonReader
            lesson={activeLesson}
            onBack={() => setMode('TREE')}
            onStartQuiz={() => setMode('QUIZ')}
          />
        )}

        {mode === 'QUIZ' && (
          <QuizArena
            lesson={activeLesson}
            onExit={() => setMode('TREE')}
            onFinished={() => setMode('TREE')}
          />
        )}
      </main>
    </div>
  );
}
