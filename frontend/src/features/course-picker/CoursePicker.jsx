import { motion } from 'framer-motion';
import { BookOpen, Code2, Lock } from 'lucide-react';
import { Pressable } from '../../components/ui/Pressable';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// Materi yang direncanakan tapi belum tersedia (placeholder UI).
const UPCOMING_COURSES = [
  {
    slug: 'algoritma-struktur-data',
    title: 'Algoritma & Struktur Data',
    description: 'Big-O, sorting, searching, stack, queue, linked list, tree, hingga graph — segera hadir.',
    badge: 'Segera hadir',
  },
];

function parseIcon(icon) {
  // Format ikon kursus: "nama:#HEX" (mis. java:#EA2D2E)
  const [name, color] = (icon ?? '').split(':');
  return { name: name ?? 'course', color: color ?? '#38bdf8' };
}

export function CoursePicker({ courses, onSelectCourse }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto max-w-2xl space-y-6 pb-16"
    >
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 p-6 shadow-xl shadow-slate-950/50">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
          <BookOpen className="h-4 w-4" /> Daftar Materi
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-white">Pilih Jalur Belajar</h1>
        <p className="mt-1 text-sm text-slate-400">
          Satu materi dikerjakan sampai tuntas untuk membuka pelajaran berikutnya. Materi baru akan
          ditambahkan ke daftar ini seiring berkembangnya kurikulum.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {(courses ?? []).map((course) => {
          const icon = parseIcon(course.icon);
          return (
            <Pressable
              key={course.slug}
              variants={cardVariants}
              onClick={() => onSelectCourse(course.slug)}
              className="flex h-full cursor-pointer flex-col gap-4 rounded-3xl border-b-4 border-sky-700 bg-sky-500/15 p-5 text-left ring-2 ring-sky-400/30 hover:bg-sky-500/25"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 border-slate-950 text-sm font-black uppercase text-slate-950"
                  style={{ backgroundColor: icon.color }}
                >
                  {icon.name.slice(0, 2)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-white">{course.title}</p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    Tersedia
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">{course.description}</p>
            </Pressable>
          );
        })}

        {UPCOMING_COURSES.map((course) => (
          <div
            key={course.slug}
            variants={cardVariants}
            className="flex h-full cursor-not-allowed flex-col gap-4 rounded-3xl border border-slate-800 border-b-4 border-slate-800 bg-slate-900/60 p-5 opacity-70"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 border-slate-800 bg-slate-800 text-slate-500">
                <Lock className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-slate-300">{course.title}</p>
                <p className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <Code2 className="h-3.5 w-3.5" /> {course.badge}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-500">{course.description}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
