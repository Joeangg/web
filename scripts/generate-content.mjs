/**
 * Generator konten GOin — SATU SUMBER KEBENARAN.
 *
 *   node scripts/generate-content.mjs           -> ekstrak materi dari fallback api.js
 *                                                  lama, tulis/tulis-ulang:
 *                                                    content/courses.json            (master)
 *                                                    frontend/src/content/courses.json (salinan frontend)
 *                                                    services/content-service/database/
 *                                                      seeders/content/courses.json     (salinan backend)
 *   node scripts/generate-content.mjs --check   -> verifikasi ketiga file identik &
 *                                                  masih cocok dengan sumber (exit 1 bila drift)
 *
 * Setelah migrasi awal, sumber master adalah content/courses.json;
 * skrip ini tetap dipakai untuk memvalidasi salinan frontend/backend tidak
 * menyimpang dari master (mode --check) di CI.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const API_PATH = join(root, 'frontend/src/services/api.js');
const MASTER_PATH = join(root, 'content/courses.json');
const FRONTEND_COPY = join(root, 'frontend/src/content/courses.json');
const BACKEND_COPY = join(
  root,
  'services/content-service/database/seeders/content/courses.json'
);

function sliceConst(source, name) {
  for (const opener of [`const ${name} = {`, `const ${name} = [`]) {
    const start = source.indexOf(opener);
    if (start === -1) continue;
    const closer = opener.endsWith('{') ? '\n};' : '\n];';
    const end = source.indexOf(closer, start);
    if (end === -1) throw new Error(`Tidak menemukan penutup konstanta ${name}`);
    return source.slice(start, end + closer.length);
  }
  throw new Error(`Konstanta ${name} tidak ditemukan di ${API_PATH}`);
}

/** Ambil objek literal dari api.js (aman: hanya data literal, tanpa efek samping). */
function loadFallbacks() {
  const names = [
    'FALLBACK_TREE',
    'FALLBACK_LESSONS',
    'DSA_FALLBACK_TREE',
    'DSA_FALLBACK_LESSONS',
    'FALLBACK_COURSES',
  ];
  const source = readFileSync(API_PATH, 'utf8');
  const chunks = names.map((n) => {
    try {
      return sliceConst(source, n);
    } catch {
      return null; // api.js versi ringkas: sumber sudah pindah ke master JSON.
    }
  });
  if (chunks.some((c) => c === null)) return null;
  const body = chunks.join('\n\n');
  const factory = new Function(`${body}\nreturn { ${names.join(', ')} };`);
  return factory();
}

/** Normalisasi konten menjadi struktur murni (tanpa id runtime). */
function normalizeContent({ fallbacks }) {
  const { FALLBACK_TREE, FALLBACK_LESSONS, DSA_FALLBACK_TREE, DSA_FALLBACK_LESSONS, FALLBACK_COURSES } =
    fallbacks;

  const courseMeta = [
    { tree: FALLBACK_TREE, lessons: FALLBACK_LESSONS },
    { tree: DSA_FALLBACK_TREE, lessons: DSA_FALLBACK_LESSONS },
  ];

  const courses = FALLBACK_COURSES.map((meta, index) => {
    const { tree, lessons } = courseMeta[index];
    const units = [...(tree.units ?? [])]
      .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
      .map((unit, unitIdx) => ({
        title: unit.title,
        order_index: unit.order_index ?? unitIdx + 1,
        lessons: [...(unit.lessons ?? [])]
          .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
          .map((stub, lessonIdx) => {
            const detail = lessons[stub.id] ?? {};
            return {
              title: stub.title,
              summary_md: detail.summary_md ?? '',
              code_example: detail.code_example ?? null,
              xp_reward: stub.xp_reward ?? detail.xp_reward ?? 15,
              order_index: stub.order_index ?? lessonIdx + 1,
              challenges: (detail.challenges ?? []).map((c, chIdx) => ({
                type: c.type,
                prompt: c.prompt,
                code_snippet: c.code_snippet ?? null,
                options_json: c.options_json,
                correct_answer: c.correct_answer,
                explanation: c.explanation ?? null,
                order_index: c.order_index ?? chIdx + 1,
              })),
            };
          }),
      }));

    return {
      slug: meta.slug,
      title: meta.title,
      description: meta.description,
      icon: meta.icon,
      order_index: meta.order_index ?? index + 1,
      units,
    };
  });

  return { courses };
}

function serialize(content) {
  return JSON.stringify(content, null, 2) + '\n';
}

/** Pastikan order_index selalu ada (fallback posisi) pada semua level. */
function ensureIndexes(content) {
  content.courses.forEach((course, courseIdx) => {
    course.order_index = course.order_index ?? courseIdx + 1;
    course.units.forEach((unit, unitIdx) => {
      unit.order_index = unit.order_index ?? unitIdx + 1;
      unit.lessons.forEach((lesson, lessonIdx) => {
        lesson.order_index = lesson.order_index ?? lessonIdx + 1;
        lesson.challenges.forEach((challenge, chIdx) => {
          challenge.order_index = challenge.order_index ?? chIdx + 1;
        });
      });
    });
  });
  return content;
}

function reportCounts(content) {
  return content.courses
    .map((c) => {
      const lessons = c.units.reduce((s, u) => s + u.lessons.length, 0);
      const challenges = c.units.reduce(
        (s, u) => s + u.lessons.reduce((a, l) => a + l.challenges.length, 0),
        0
      );
      return `${c.slug}: unit=${c.units.length} lesson=${lessons} challenge=${challenges}`;
    })
    .join(' | ');
}

function writeAll(text) {
  for (const path of [MASTER_PATH, FRONTEND_COPY, BACKEND_COPY]) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text, 'utf8');
  }
}

const checkMode = process.argv.includes('--check');

if (!existsSync(API_PATH)) {
  console.error('api.js tidak ditemukan — jalankan skrip dari root repo.');
  process.exit(1);
}

// Sumber bisa berupa literal api.js lama (migrasi) atau master JSON.
const fallbacks = loadFallbacks();
let content;
if (fallbacks !== null) {
  content = normalizeContent({ fallbacks });
} else if (existsSync(MASTER_PATH)) {
  content = JSON.parse(readFileSync(MASTER_PATH, 'utf8'));
} else {
  console.error('Tidak ada sumber konten: api.js tanpa literal maupun master JSON.');
  process.exit(1);
}
ensureIndexes(content);

const expected = serialize(content);
const targets = [
  ['master', MASTER_PATH],
  ['frontend', FRONTEND_COPY],
  ['backend', BACKEND_COPY],
];

if (checkMode) {
  const drift = [];
  for (const [label, path] of targets) {
    const actual = existsSync(path) ? readFileSync(path, 'utf8') : null;
    if (actual !== expected) drift.push(label);
  }
  if (drift.length) {
    console.error(`Salinan konten menyimpang dari sumber: ${drift.join(', ')}`);
    console.error('Jalankan `npm run content:build` lalu commit ulang.');
    process.exit(1);
  }
  console.log(`PASS | salinan konten sinkron | ${reportCounts(content)}`);
  process.exit(0);
}

writeAll(expected);
console.log('Master & salinan konten ditulis:', reportCounts(content));
