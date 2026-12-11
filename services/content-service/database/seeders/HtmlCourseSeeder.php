<?php

namespace Database\Seeders;

use App\Models\Challenge;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\Unit;
use Illuminate\Database\Seeder;

class HtmlCourseSeeder extends Seeder
{
    public function run(): void
    {
        $course = Course::updateOrCreate(
            ['slug' => 'html-dasar'],
            [
                'title' => 'HTML Dasar',
                'description' => 'Pelajari fondasi struktur halaman web menggunakan HTML5 dengan latihan interaktif.',
                'icon' => 'html5:#E34F26',
                'order_index' => 1,
            ]
        );

        $unit = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 1],
            ['title' => 'Unit 1: Struktur Dasar HTML']
        );

        // Lesson 1
        $lesson1 = Lesson::updateOrCreate(
            ['unit_id' => $unit->id, 'order_index' => 1],
            [
                'title' => 'Pengenalan Dokumen HTML',
                'summary_md' => "### Apa itu HTML?\n**HTML** (*HyperText Markup Language*) adalah bahasa markup standar untuk membuat halaman web.\n\n- `<!DOCTYPE html>` mendefinisikan dokumen ini sebagai HTML5.\n- `<html>` adalah elemen akar dari halaman HTML.\n- `<head>` berisi informasi meta tentang halaman.\n- `<body>` berisi konten yang terlihat di browser.",
                'code_example' => "<!DOCTYPE html>\n<html>\n<head>\n  <title>Halaman Pertama</title>\n</head>\n<body>\n  <h1>Halo Dunia!</h1>\n</body>\n</html>",
                'xp_reward' => 15,
            ]
        );

        $this->seedChallenges($lesson1, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Tag apa yang wajib ditulis paling atas untuk menandakan dokumen HTML5?',
                'code_snippet' => null,
                'options_json' => ['<!DOCTYPE html>', '<html5>', '<meta charset="html5">', '<head>'],
                'correct_answer' => ['value' => '<!DOCTYPE html>'],
                'explanation' => 'Deklarasi <!DOCTYPE html> memberi tahu browser bahwa dokumen menggunakan standar HTML5.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi tag pembungkus konten utama yang tampil di browser:',
                'code_snippet' => "<html>\n  <___>\n    <h1>Selamat Datang</h1>\n  </___>\n</html>",
                'options_json' => ['body', 'head', 'main', 'title'],
                'correct_answer' => ['value' => 'body'],
                'explanation' => 'Semua konten visual halaman web ditempatkan di dalam elemen <body>.',
                'order_index' => 2,
            ],
            [
                'type' => 'ORDER_BLOCKS',
                'prompt' => 'Susun blok kode berikut menjadi kerangka dokumen HTML yang valid:',
                'code_snippet' => null,
                'options_json' => ['</body>', '<!DOCTYPE html>', '<body>', '<html>', '</html>'],
                'correct_answer' => ['sequence' => ['<!DOCTYPE html>', '<html>', '<body>', '</body>', '</html>']],
                'explanation' => 'Urutan standar dimulai dari <!DOCTYPE html>, diikuti <html>, lalu <body> dan tag penutupnya.',
                'order_index' => 3,
            ],
        ]);

        // Lesson 2
        $lesson2 = Lesson::updateOrCreate(
            ['unit_id' => $unit->id, 'order_index' => 2],
            [
                'title' => 'Heading & Paragraf',
                'summary_md' => "### Heading dan Paragraf\nHTML menyediakan 6 tingkatan heading dari `<h1>` (terbesar/paling penting) hingga `<h6>` (terkecil).\n\nUntuk teks paragraf biasa, gunakan tag `<p>`.",
                'code_example' => "<h1>Judul Utama</h1>\n<h2>Subjudul</h2>\n<p>Ini adalah paragraf pertama saya di HTML.</p>",
                'xp_reward' => 15,
            ]
        );

        $this->seedChallenges($lesson2, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Tag heading manakah yang memiliki tingkat kepentingan paling tinggi?',
                'code_snippet' => null,
                'options_json' => ['<h1>', '<h6>', '<header>', '<p>'],
                'correct_answer' => ['value' => '<h1>'],
                'explanation' => '<h1> adalah heading utama dan paling penting pada sebuah halaman.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Bagaimana tampilan elemen berikut di browser?',
                'code_snippet' => "<p>Baris satu</p>\n<p>Baris dua</p>",
                'options_json' => [
                    'Dua paragraf terpisah dengan jarak baris otomatis',
                    'Satu baris menyambung tanpa jarak',
                    'Teks miring dan tebal',
                    'Terjadi error sintaks HTML',
                ],
                'correct_answer' => ['value' => 'Dua paragraf terpisah dengan jarak baris otomatis'],
                'explanation' => 'Tag <p> adalah elemen block-level sehingga tiap <p> dimulai di baris baru dengan margin bawaan.',
                'order_index' => 2,
            ],
        ]);

        // Lesson 3
        $lesson3 = Lesson::updateOrCreate(
            ['unit_id' => $unit->id, 'order_index' => 3],
            [
                'title' => 'Link & Gambar',
                'summary_md' => "### Hyperlink dan Gambar\n- Tag `<a>` membuat tautan dengan atribut `href`.\n- Tag `<img>` menampilkan gambar dengan atribut `src` dan `alt`.",
                'code_example' => "<a href=\"https://example.com\">Kunjungi Situs</a>\n<img src=\"logo.png\" alt=\"Logo Situs\" />",
                'xp_reward' => 20,
            ]
        );

        $this->seedChallenges($lesson3, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi atribut tujuan tautan pada tag <a>:',
                'code_snippet' => '<a ___="https://developer.mozilla.org">Belajar MDN</a>',
                'options_json' => ['href', 'src', 'link', 'url'],
                'correct_answer' => ['value' => 'href'],
                'explanation' => 'Atribut href (Hypertext Reference) menentukan URL tujuan dari tag <a>.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Mengapa atribut alt penting pada tag <img>?',
                'code_snippet' => '<img src="foto.jpg" alt="Pemandangan gunung">',
                'options_json' => [
                    'Menampilkan teks alternatif jika gambar gagal dimuat dan membantu aksesibilitas screen reader',
                    'Mengubah ukuran lebar gambar secara otomatis',
                    'Membuat gambar menjadi tautan yang bisa diklik',
                    'Menentukan format kompresi gambar',
                ],
                'correct_answer' => ['value' => 'Menampilkan teks alternatif jika gambar gagal dimuat dan membantu aksesibilitas screen reader'],
                'explanation' => 'Atribut alt krusial untuk aksesibilitas (screen reader) dan fallback saat gambar gagal dimuat.',
                'order_index' => 2,
            ],
        ]);
    }

    private function seedChallenges(Lesson $lesson, array $items): void
    {
        foreach ($items as $item) {
            Challenge::updateOrCreate(
                [
                    'lesson_id' => $lesson->id,
                    'order_index' => $item['order_index'],
                ],
                $item
            );
        }
    }
}
