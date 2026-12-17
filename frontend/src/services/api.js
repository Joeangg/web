/**
 * Klien API GOin + fallback lokal.
 *
 * Konten materi bersumber tunggal dari content/courses.json (master repo),
 * yang disalin ke frontend/src/content/courses.json oleh
 * scripts/generate-content.mjs. Jangan mengedit salinan secara manual;
 * ubah master lalu jalankan `npm run content:build`.
 */
import content from '../content/courses.json';

const API_BASE = '/api/v1';

// Basis id runtime agar localStorage lama (lesson selesai) tetap valid.
const COURSE_IDS = { 'java-fundamental': 1, 'algoritma-struktur-data': 2 };
const UNIT_ID_BASE = { 'java-fundamental': 1, 'algoritma-struktur-data': 11 };
const LESSON_ID_BASE = { 'java-fundamental': 1, 'algoritma-struktur-data': 101 };
const CHALLENGE_ID_BASE = { 'java-fundamental': 1, 'algoritma-struktur-data': 201 };

// Susun registry fallback dari JSON: daftar kursus, tree per slug, lesson per slug.
const COURSES_LIST = [];
const FALLBACK_TREES = {};
const FALLBACK_LESSONS_BY_SLUG = {};

for (const course of [...content.courses].sort((a, b) => a.order_index - b.order_index)) {
  const slug = course.slug;
  const courseId = COURSE_IDS[slug] ?? COURSES_LIST.length + 1;

  COURSES_LIST.push({
    id: courseId,
    slug,
    title: course.title,
    description: course.description,
    icon: course.icon,
    order_index: course.order_index,
  });

  let unitId = UNIT_ID_BASE[slug] ?? courseId * 10 + 1;
  let lessonId = LESSON_ID_BASE[slug] ?? courseId * 100 + 1;
  let challengeId = CHALLENGE_ID_BASE[slug] ?? courseId * 200 + 1;

  const lessonRegistry = {};
  const units = course.units.map((unit) => ({
    id: unitId++,
    course_id: courseId,
    title: unit.title,
    order_index: unit.order_index,
    lessons: unit.lessons.map((lesson) => {
      const id = lessonId++;
      lessonRegistry[id] = {
        id,
        unit_id: unitId - 1,
        title: lesson.title,
        summary_md: lesson.summary_md,
        code_example: lesson.code_example,
        xp_reward: lesson.xp_reward,
        challenges: lesson.challenges.map((challenge) => ({
          ...challenge,
          id: challengeId++,
        })),
      };
      return {
        id,
        unit_id: unitId - 1,
        title: lesson.title,
        xp_reward: lesson.xp_reward,
        order_index: lesson.order_index,
      };
    }),
  }));

  FALLBACK_TREES[slug] = {
    id: courseId,
    slug,
    title: course.title,
    description: course.description,
    icon: course.icon,
    units,
  };
  FALLBACK_LESSONS_BY_SLUG[slug] = lessonRegistry;
}

const ANY_SLUG = Object.keys(FALLBACK_TREES)[0];

/**
 * MODE UTAMA: LOKAL DULU.
 * Semua fetch bersifat best-effort: kalau backend belum aktif, data fallback
 * di atas + Zustand (localStorage) tetap membuat alur belajar berjalan penuh.
 */

// Token Sanctum opsional (disimpan saat login/register).
const AUTH_TOKEN_KEY = 'goin-auth-token';

function authHeaders() {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem(AUTH_TOKEN_KEY) : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function clearAuthToken() {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(AUTH_TOKEN_KEY);
}

export async function registerAccount(name, email, password) {
  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, password, password_confirmation: password }),
    });
    if (!res.ok) throw new Error('register gagal');
    const json = await res.json();
    if (json.token) localStorage.setItem(AUTH_TOKEN_KEY, json.token);
    return json.user ?? null;
  } catch {
    return null;
  }
}

export async function loginAccount(email, password) {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('login gagal');
    const json = await res.json();
    if (json.token) localStorage.setItem(AUTH_TOKEN_KEY, json.token);
    return json.user ?? null;
  } catch {
    return null;
  }
}

export async function logoutAccount() {
  try {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: { Accept: 'application/json', ...authHeaders() },
    });
  } catch {
    // Backend mungkin offline; token lokal tetap dibersihkan.
  }
  clearAuthToken();
}

export async function fetchCurrentUser() {
  try {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: { Accept: 'application/json', ...authHeaders() },
    });
    if (!res.ok) throw new Error('unauthorized');
    const json = await res.json();
    return json.user ?? null;
  } catch {
    return null;
  }
}

export async function fetchCourses() {
  try {
    const res = await fetch(`${API_BASE}/courses`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return COURSES_LIST;
  }
}

export async function fetchCourseTree(slug = ANY_SLUG) {
  try {
    const res = await fetch(`${API_BASE}/courses/${slug}/tree`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return FALLBACK_TREES[slug] ?? FALLBACK_TREES[ANY_SLUG];
  }
}

export async function fetchLesson(id, slug = ANY_SLUG) {
  try {
    const res = await fetch(`${API_BASE}/lessons/${id}`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    const registry = FALLBACK_LESSONS_BY_SLUG[slug] ?? FALLBACK_LESSONS_BY_SLUG[ANY_SLUG];
    return registry[id] ?? Object.values(registry)[0];
  }
}

export async function fetchProgress() {
  try {
    const res = await fetch(`${API_BASE}/progress/me`, { headers: authHeaders() });
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    // Mode lokal: progres diambil dari Zustand (persist localStorage).
    return null;
  }
}

export async function submitLessonCompletion(lessonId, payload) {
  try {
    const res = await fetch(`${API_BASE}/progress/lessons/${lessonId}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...authHeaders() },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    // Mode lokal: XP/streak/hearts sudah dimutakhirkan lewat store.
    return null;
  }
}

/** Leaderboard server (opsional); null saat offline agar UI menampilkan state lokal. */
export async function fetchLeaderboard(limit = 10) {
  try {
    const res = await fetch(`${API_BASE}/leaderboard?limit=${limit}`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}
