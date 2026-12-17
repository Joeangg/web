/**
 * Pemeriksa konsistensi materi antara seeder Laravel (PHP) dan
 * data fallback frontend (api.js). Dijalankan dengan Node:
 *
 *   node scripts/check_content_sync.mjs   (atau: npm run check:content)
 *
 * Membandingkan jumlah & urutan judul unit dan lesson tiap kursus.
 * Exit code 1 bila ada perbedaan, sehingga bisa dipakai sebagai gerbang CI.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const SEEDERS = [
  {
    slug: 'java-fundamental',
    php: join(root, 'services/content-service/database/seeders/JavaCourseSeeder.php'),
    treeConst: 'FALLBACK_TREE',
    lessonsConst: 'const FALLBACK_LESSONS = {',
  },
  {
    slug: 'algoritma-struktur-data',
    php: join(root, 'services/content-service/database/seeders/AlgorithmCourseSeeder.php'),
    treeConst: 'DSA_FALLBACK_TREE',
    lessonsConst: 'const DSA_FALLBACK_LESSONS = {',
  },
];

/** Ambil judul pertama dari setiap blok setelah penanda tertentu pada file PHP. */
function phpTitlesAfter(source, marker) {
  return source
    .split(marker)
    .slice(1)
    .map((block) => {
      const match = block.match(/'title'\s*=>\s*'([^']+)'/);
      return match ? match[1] : null;
    })
    .filter(Boolean);
}

function parsePhpSeeder(path) {
  const source = readFileSync(path, 'utf8');
  return {
    unitTitles: phpTitlesAfter(source, 'Unit::updateOrCreate('),
    lessonTitles: phpTitlesAfter(source, 'Lesson::updateOrCreate('),
    challengeCount: (source.match(/'type'\s*=>\s*'/g) ?? []).length,
  };
}

function sliceConst(apiSource, constDecl) {
  const start = apiSource.indexOf(constDecl);
  if (start === -1) return '';
  const end = apiSource.indexOf('\n};', start);
  return apiSource.slice(start, end === -1 ? undefined : end);
}

function parseJsTreeUnits(apiSource, treeConst) {
  const chunk = sliceConst(apiSource, `const ${treeConst} = {`);
  return [...chunk.matchAll(/title: '(Unit [^']+)'/g)].map((m) => m[1]);
}

function parseJsLessonTitles(apiSource, lessonsConstDecl) {
  const chunk = sliceConst(apiSource, lessonsConstDecl);
  return [...chunk.matchAll(/^\s+title: '([^']+)',$/gm)].map((m) => m[1]);
}

const apiSource = readFileSync(join(root, 'frontend/src/services/api.js'), 'utf8');
const failures = [];

for (const seeder of SEEDERS) {
  const php = parsePhpSeeder(seeder.php);
  const jsUnits = parseJsTreeUnits(apiSource, seeder.treeConst);
  const jsLessons = parseJsLessonTitles(apiSource, seeder.lessonsConst);

  const sameUnits =
    php.unitTitles.length === jsUnits.length &&
    php.unitTitles.every((t, i) => t === jsUnits[i]);
  const sameLessons =
    php.lessonTitles.length === jsLessons.length &&
    php.lessonTitles.every((t, i) => t === jsLessons[i]);
  const ok = sameUnits && sameLessons && php.challengeCount > 0;

  console.log(
    `${ok ? 'PASS' : 'FAIL'} | ${seeder.slug} | unit php=${php.unitTitles.length} js=${jsUnits.length} | lesson php=${php.lessonTitles.length} js=${jsLessons.length} | challenge php=${php.challengeCount} js=${jsLessons.length > 0 ? 'ok' : 'kosong'}`
  );

  if (!sameUnits) failures.push(`${seeder.slug}: daftar unit tidak sinkron`);
  if (!sameLessons) failures.push(`${seeder.slug}: daftar/urutan lesson tidak sinkron`);
  if (php.challengeCount === 0) failures.push(`${seeder.slug}: challenge seeder kosong`);
}

if (failures.length) {
  console.error('\nSinkronisasi konten gagal:\n- ' + failures.join('\n- '));
  process.exit(1);
}
console.log('\nSemua materi seeder PHP dan fallback frontend sinkron.');
