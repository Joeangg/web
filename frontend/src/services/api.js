const API_BASE = '/api/v1';

const FALLBACK_TREE = {
  id: 1,
  slug: 'html-dasar',
  title: 'HTML Dasar',
  description: 'Pelajari fondasi struktur halaman web menggunakan HTML5 dengan latihan interaktif.',
  icon: 'html5:#E34F26',
  units: [
    {
      id: 1,
      course_id: 1,
      title: 'Unit 1: Struktur Dasar HTML',
      order_index: 1,
      lessons: [
        { id: 1, unit_id: 1, title: 'Pengenalan Dokumen HTML', xp_reward: 15, order_index: 1 },
        { id: 2, unit_id: 1, title: 'Heading & Paragraf', xp_reward: 15, order_index: 2 },
        { id: 3, unit_id: 1, title: 'Link & Gambar', xp_reward: 20, order_index: 3 },
      ],
    },
  ],
};

const FALLBACK_LESSONS = {
  1: {
    id: 1,
    unit_id: 1,
    title: 'Pengenalan Dokumen HTML',
    summary_md:
      'HTML (HyperText Markup Language) adalah bahasa markup standar untuk membuat halaman web.\n\n• <!DOCTYPE html> mendefinisikan dokumen ini sebagai HTML5.\n• <html> adalah elemen akar dari halaman HTML.\n• <head> berisi informasi meta tentang halaman.\n• <body> berisi konten yang terlihat di browser.',
    code_example:
      '<!DOCTYPE html>\n<html>\n<head>\n  <title>Halaman Pertama</title>\n</head>\n<body>\n  <h1>Halo Dunia!</h1>\n  <p>Ini adalah halaman web pertamaku.</p>\n</body>\n</html>',
    xp_reward: 15,
    challenges: [
      {
        id: 1,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Tag apa yang wajib ditulis paling atas untuk menandakan dokumen HTML5?',
        code_snippet: null,
        options_json: ['<!DOCTYPE html>', '<html5>', '<meta charset="html5">', '<head>'],
        correct_answer: { value: '<!DOCTYPE html>' },
        explanation: 'Deklarasi <!DOCTYPE html> memberi tahu browser bahwa dokumen menggunakan standar HTML5.',
      },
      {
        id: 2,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi tag pembungkus konten utama yang tampil di browser:',
        code_snippet: '<html>\n  <___>\n    <h1>Selamat Datang</h1>\n  </___>\n</html>',
        options_json: ['body', 'head', 'main', 'title'],
        correct_answer: { value: 'body' },
        explanation: 'Semua konten visual halaman web ditempatkan di dalam elemen <body>.',
      },
      {
        id: 3,
        type: 'ORDER_BLOCKS',
        prompt: 'Susun blok kode berikut menjadi kerangka dokumen HTML yang valid:',
        code_snippet: null,
        options_json: ['</body>', '<!DOCTYPE html>', '<body>', '<html>', '</html>'],
        correct_answer: { sequence: ['<!DOCTYPE html>', '<html>', '<body>', '</body>', '</html>'] },
        explanation: 'Urutan standar dimulai dari <!DOCTYPE html>, diikuti <html>, lalu <body> dan tag penutupnya.',
      },
    ],
  },
  2: {
    id: 2,
    unit_id: 1,
    title: 'Heading & Paragraf',
    summary_md:
      'HTML menyediakan 6 tingkatan heading dari <h1> (terbesar/paling penting) hingga <h6> (terkecil).\n\nUntuk teks paragraf biasa, gunakan tag <p>.',
    code_example:
      '<h1>Judul Utama</h1>\n<h2>Subjudul</h2>\n<p>Ini adalah paragraf pertama saya di HTML.</p>',
    xp_reward: 15,
    challenges: [
      {
        id: 4,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Tag heading manakah yang memiliki tingkat kepentingan paling tinggi?',
        code_snippet: null,
        options_json: ['<h1>', '<h6>', '<header>', '<p>'],
        correct_answer: { value: '<h1>' },
        explanation: '<h1> adalah heading utama dan paling penting pada sebuah halaman.',
      },
      {
        id: 5,
        type: 'PREDICT_OUTPUT',
        prompt: 'Bagaimana tampilan elemen berikut di browser?',
        code_snippet: '<p>Baris satu</p>\n<p>Baris dua</p>',
        options_json: [
          'Dua paragraf terpisah dengan jarak baris otomatis',
          'Satu baris menyambung tanpa jarak',
          'Teks miring dan tebal',
          'Terjadi error sintaks HTML',
        ],
        correct_answer: { value: 'Dua paragraf terpisah dengan jarak baris otomatis' },
        explanation: 'Tag <p> adalah elemen block-level sehingga tiap <p> dimulai di baris baru dengan margin bawaan.',
      },
    ],
  },
  3: {
    id: 3,
    unit_id: 1,
    title: 'Link & Gambar',
    summary_md:
      'Hyperlink dan Gambar:\n• Tag <a> membuat tautan dengan atribut href.\n• Tag <img> menampilkan gambar dengan atribut src dan alt.',
    code_example:
      '<a href="https://example.com">Kunjungi Situs</a>\n<br />\n<p>Contoh teks di bawah tautan.</p>',
    xp_reward: 20,
    challenges: [
      {
        id: 6,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi atribut tujuan tautan pada tag <a>:',
        code_snippet: '<a ___="https://developer.mozilla.org">Belajar MDN</a>',
        options_json: ['href', 'src', 'link', 'url'],
        correct_answer: { value: 'href' },
        explanation: 'Atribut href (Hypertext Reference) menentukan URL tujuan dari tag <a>.',
      },
      {
        id: 7,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Mengapa atribut alt penting pada tag <img>?',
        code_snippet: '<img src="foto.jpg" alt="Pemandangan gunung">',
        options_json: [
          'Menampilkan teks alternatif jika gambar gagal dimuat dan membantu aksesibilitas screen reader',
          'Mengubah ukuran lebar gambar secara otomatis',
          'Membuat gambar menjadi tautan yang bisa diklik',
          'Menentukan format kompresi gambar',
        ],
        correct_answer: {
          value: 'Menampilkan teks alternatif jika gambar gagal dimuat dan membantu aksesibilitas screen reader',
        },
        explanation: 'Atribut alt krusial untuk aksesibilitas (screen reader) dan fallback saat gambar gagal dimuat.',
      },
    ],
  },
};

export async function fetchCourseTree(slug = 'html-dasar') {
  try {
    const res = await fetch(`${API_BASE}/courses/${slug}/tree`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return FALLBACK_TREE;
  }
}

export async function fetchLesson(id) {
  try {
    const res = await fetch(`${API_BASE}/lessons/${id}`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return FALLBACK_LESSONS[id] ?? FALLBACK_LESSONS[1];
  }
}

export async function fetchProgress() {
  try {
    const res = await fetch(`${API_BASE}/progress/me`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export async function submitLessonCompletion(lessonId, payload) {
  try {
    const res = await fetch(`${API_BASE}/progress/lessons/${lessonId}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}
