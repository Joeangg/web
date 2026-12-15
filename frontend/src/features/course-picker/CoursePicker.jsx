import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Code2, Lock, Sparkles } from 'lucide-react';
import { Pressable } from '../../components/ui/Pressable';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

// Aksen warna bergantian untuk kartu materi.
const ACCENTS = [
  { ring: 'ring-emerald-400/40', bar: 'from-emerald-400 via-teal-400 to-sky-500', chip: 'bg-emerald-500/15 text-emerald-300', tile: 'from-emerald-400 to-teal-600' },
  { ring: 'ring-violet-400/40', bar: 'from-violet-400 via-fuchsia-400 to-sky-500', chip: 'bg-violet-500/15 text-violet-300', tile: 'from-violet-400 to-fuchsia-600' },
];

const UPCOMING_COURSES = [
  {
    slug: 'materi-berikutnya',
    title: 'Materi Berikutnya',
    description: 'Kurikulum tambahan akan otomatis muncul sebagai kartu baru di daftar ini.',
    badge: 'Segera hadir',
  },
];

function parseIcon(icon) {
  const [name, color] = (icon ?? '').split(':');
  return { name: name ?? 'course', color: color ?? '#38bdf8' };
}

export function CoursePicker({ courses, onSelectCourse }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mx-auto max-w-2xl space-y-6 pb-10"
    >
      {/* Hero */}
      <div className="glass-card relative overflow-hidden rounded-3xl p-7">
        <div
          aria-hidden="true"
          className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <BookOpen className="h-4 w-4" /> Daftar Materi
          </div>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-white">
            Pilih <span className="text-gradient">Jalur Belajar</span>
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">
            Selesaikan pelajaran satu per satu untuk membuka materi berikutnya dan kumpulkan XP.
            Progresmu tersimpan otomatis di perangkat ini.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" /> Mode lokal aktif — bisa dipakai tanpa server
          </div>
        </div>
      </div>

      {/* Kartu materi */}
      <div className="grid gap-4 sm:grid-cols-2">
        {(courses ?? []).map((course, idx) => {
          const icon = parseIcon(course.icon);
          const accent = ACCENTS[idx % ACCENTS.length];
          return (
            <Pressable
              key={course.slug}
              variants={cardVariants}
              onClick={() => onSelectCourse(course.slug)}
              className={`group relative flex h-full cursor-pointer flex-col gap-4 overflow-hidden rounded-3xl bg-slate-900/70 p-5 pt-6 text-left ring-2 ${accent.ring} backdrop-blur-md transition-colors hover:bg-slate-800/70`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accent.bar}`}
              />
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-sm font-black uppercase text-slate-950 shadow-lg ${accent.tile}`}
                  >
                    {icon.name.slice(0, 2)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-base font-bold text-white">{course.title}</p>
                    <span
                      className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${accent.chip}`}
                    >
                      Tersedia
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-slate-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" />
              </div>
              <p className="text-xs leading-relaxed text-slate-300">{course.description}</p>
            </Pressable>
          );
        })}

        {UPCOMING_COURSES.map((course) => (
          <motion.div
            key={course.slug}
            variants={cardVariants}
            className="relative flex h-full cursor-not-allowed flex-col gap-4 overflow-hidden rounded-3xl border border-white/5 border-b-4 border-slate-800 bg-slate-900/40 p-5 pt-6 opacity-70"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 border-slate-800 bg-slate-800 text-slate-500">
                  <Lock className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-slate-300">{course.title}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    <Code2 className="h-3.5 w-3.5" /> {course.badge}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-500">{course.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
