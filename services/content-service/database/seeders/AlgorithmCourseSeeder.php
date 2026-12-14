<?php

namespace Database\Seeders;

use App\Models\Challenge;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\Unit;
use Illuminate\Database\Seeder;

class AlgorithmCourseSeeder extends Seeder
{
    public function run(): void
    {
        $course = Course::updateOrCreate(
            ['slug' => 'algoritma-struktur-data'],
            [
                'title' => 'Algoritma & Struktur Data',
                'description' => 'Kuasai analisis kompleksitas (Big-O), searching & sorting, struktur data linear (array, stack, queue, linked list, deque), hashing, tree (BST, heap), hingga graph, rekursi divide & conquer, dan pengantar greedy vs dynamic programming.',
                'icon' => 'dsa:#8B5CF6',
                'order_index' => 2,
            ]
        );

        // Struktur unit/lesson di-seed ulang dari nol agar urutan selalu konsisten.
        Unit::where('course_id', $course->id)->delete();

        // ==========================================
        // UNIT 1: KOMPLEKSITAS & ANALISIS ALGORITMA
        // ==========================================
        $u1 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 1],
            ['title' => 'Unit 1: Kompleksitas & Analisis Algoritma']
        );

        $l1 = Lesson::updateOrCreate(
            ['unit_id' => $u1->id, 'order_index' => 1],
            [
                'title' => 'Apa itu Algoritma?',
                'summary_md' => "### Algoritma\nAlgoritma adalah urutan langkah yang **jelas dan berhingga** untuk menyelesaikan suatu masalah, dari input menuju output yang diharapkan.\n\nCiri algoritma yang baik:\n- Input dan output terdefinisi dengan baik.\n- Setiap langkah tidak ambigu dan berurutan.\n- Berhingga setelah sejumlah langkah terbatas.\n- Efektif dan dapat dijalankan dengan sumber daya yang wajar.",
                'code_example' => "static int cariMax(int[] data) {\n    int max = data[0];\n    for (int i = 1; i < data.length; i++) {\n        if (data[i] > max) {\n            max = data[i];\n        }\n    }\n    return max;\n}",
                'xp_reward' => 15,
            ]
        );
        $this->seedChallenges($l1, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Manakah yang BUKAN ciri algoritma yang baik?',
                'code_snippet' => null,
                'options_json' => [
                    'Jumlah langkahnya tidak terbatas',
                    'Memiliki input dan output yang terdefinisi',
                    'Setiap langkahnya jelas dan berurutan',
                    'Berhingga setelah sejumlah langkah terbatas',
                ],
                'correct_answer' => ['value' => 'Jumlah langkahnya tidak terbatas'],
                'explanation' => 'Algoritma wajib berhingga; langkah tak berbatas berarti proses tidak pernah menghasilkan output.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa nilai yang dikembalikan cariMax berikut?',
                'code_snippet' => "static int cariMax(int[] data) {\n    int max = data[0];\n    for (int i = 1; i < data.length; i++) {\n        if (data[i] > max) max = data[i];\n    }\n    return max;\n}\ncariMax(new int[]{3, 9, 4});",
                'options_json' => ['9', '3', '4', 'Error'],
                'correct_answer' => ['value' => '9'],
                'explanation' => 'Loop membandingkan tiap elemen dengan max sementara; nilai terbesar 9 bertahan sampai akhir.',
                'order_index' => 2,
            ],
        ]);

        $l2 = Lesson::updateOrCreate(
            ['unit_id' => $u1->id, 'order_index' => 2],
            [
                'title' => 'Big-O Notation',
                'summary_md' => "### Big-O\nBig-O mengukur **pertumbuhan** waktu/memory ketika ukuran input `n` membesar, bukan waktu absolut dalam detik.\n\nAturan penyederhanaan:\n- Abaikan konstanta: `O(2n)` cukup ditulis `O(n)`.\n- Ambil suku paling dominan: `O(n² + n)` menjadi `O(n²)`.\n\nUrutan umum dari tercepat: `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`, `O(2^n)`.",
                'code_example' => "static int pertama(int[] data) {\n    return data[0];\n}\n\nstatic int total(int[] data) {\n    int t = 0;\n    for (int x : data) {\n        t += x;\n    }\n    return t;\n}\n\nstatic int semuaPasangan(int[] data) {\n    int c = 0;\n    for (int i = 0; i < data.length; i++) {\n        for (int j = 0; j < data.length; j++) {\n            c++;\n        }\n    }\n    return c;\n}",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l2, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa kompleksitas waktu akses langsung elemen array lewat indeks, misal data[7]?',
                'code_snippet' => null,
                'options_json' => ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
                'correct_answer' => ['value' => 'O(1)'],
                'explanation' => 'Alamat elemen dihitung langsung dari indeks sehingga waktunya konstan.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Loop bersarang yang setiap level berjalan penuh dari 0 sampai n-1 memiliki kompleksitas?',
                'code_snippet' => null,
                'options_json' => ['O(n^2)', 'O(n)', 'O(n log n)', 'O(1)'],
                'correct_answer' => ['value' => 'O(n^2)'],
                'explanation' => 'Inner loop dieksekusi n kali untuk tiap iterasi outer loop: n x n.',
                'order_index' => 2,
            ],
        ]);

        $l3 = Lesson::updateOrCreate(
            ['unit_id' => $u1->id, 'order_index' => 3],
            [
                'title' => 'Best, Average & Worst Case + Space Complexity',
                'summary_md' => "### Kasus Waktu\n- **Best case**: kondisi paling menguntungkan (linear search menemukan target di elemen pertama → `O(1)`).\n- **Worst case**: kondisi terburuk (target di akhir atau tidak ada → `O(n)`).\n- Big-O umumnya menyatakan **worst case**.\n\n### Space Complexity\nMemori tambahan yang dipakai algoritma selain input. Contoh: memoisasi menukar ruang (`O(n)`) demi waktu yang lebih cepat.",
                'code_example' => "static int cariIndex(int[] data, int target) {\n    for (int i = 0; i < data.length; i++) {\n        if (data[i] == target) {\n            return i;\n        }\n    }\n    return -1;\n}",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l3, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Berapa worst case linear search di array berukuran n?',
                'code_snippet' => null,
                'options_json' => ['O(n)', 'O(1)', 'O(log n)', 'O(n^2)'],
                'correct_answer' => ['value' => 'O(n)'],
                'explanation' => 'Target bisa berada di elemen terakhir atau tidak ada sehingga seluruh elemen diperiksa.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa yang dimaksud space complexity sebuah algoritma?',
                'code_snippet' => null,
                'options_json' => [
                    'Besarnya memori tambahan yang dipakai selain input',
                    'Lamanya waktu eksekusi dalam milidetik',
                    'Jumlah baris kode program',
                    'Banyaknya input yang diproses',
                ],
                'correct_answer' => ['value' => 'Besarnya memori tambahan yang dipakai selain input'],
                'explanation' => 'Space complexity mengukur kebutuhan memori ekstra (variabel bantu, struktur baru, call stack).',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 2: SEARCHING & SORTING
        // ==========================================
        $u2 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 2],
            ['title' => 'Unit 2: Searching & Sorting']
        );

        $l4 = Lesson::updateOrCreate(
            ['unit_id' => $u2->id, 'order_index' => 1],
            [
                'title' => 'Linear Search & Binary Search',
                'summary_md' => "### Searching\n- **Linear search**: periksa elemen satu per satu; bekerja pada data apa pun, kompleksitas `O(n)`.\n- **Binary search**: data **wajib terurut**; bandingkan target dengan elemen tengah, buang separuh ruang cari tiap langkah → `O(log n)`.\n- Rumus indeks tengah: `mid = low + (high - low) / 2`.",
                'code_example' => "static int binarySearch(int[] a, int target) {\n    int low = 0;\n    int high = a.length - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (a[mid] == target) {\n            return mid;\n        }\n        if (a[mid] < target) {\n            low = mid + 1;\n        } else {\n            high = mid - 1;\n        }\n    }\n    return -1;\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l4, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Syarat utama agar binary search bisa dipakai adalah?',
                'code_snippet' => null,
                'options_json' => [
                    'Data sudah terurut',
                    'Data berukuran genap',
                    'Semua elemennya unik',
                    'Data disimpan dalam linked list',
                ],
                'correct_answer' => ['value' => 'Data sudah terurut'],
                'explanation' => 'Keputusan buang kiri/kanan hanya valid jika urutan menaik atau menurun sudah terjaga.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi batas atas loop binary search:',
                'code_snippet' => 'while (low <= ___) { }',
                'options_json' => ['high', 'mid', 'target', 'a.length'],
                'correct_answer' => ['value' => 'high'],
                'explanation' => 'Pencarian berlanjut selama rentang low..high masih valid.',
                'order_index' => 2,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Dengan binary search, kira-kira berapa langkah maksimum untuk data 1000 elemen?',
                'code_snippet' => null,
                'options_json' => ['Sekitar 10 langkah', 'Sekitar 500 langkah', 'Tepat 1000 langkah', 'Sekitar 100 langkah'],
                'correct_answer' => ['value' => 'Sekitar 10 langkah'],
                'explanation' => 'log2(1000) sekitar 10 karena ruang cari menyusut separuh tiap langkah.',
                'order_index' => 3,
            ],
        ]);

        $l5 = Lesson::updateOrCreate(
            ['unit_id' => $u2->id, 'order_index' => 2],
            [
                'title' => 'Bubble Sort',
                'summary_md' => "### Bubble Sort\nBandingkan dua elemen bertetangga dan tukar bila urutannya salah; setiap satu putaran menempatkan nilai terbesar pada posisi akhirnya.\n\n- Kompleksitas `O(n²)`; best case `O(n)` bila sudah terurut dan dipakai versi optimasi flag.\n- Stabil (elemen setara menjaga urutan relatif). Cocok untuk belajar, bukan data besar.",
                'code_example' => "static void bubbleSort(int[] a) {\n    for (int i = 0; i < a.length - 1; i++) {\n        for (int j = 0; j < a.length - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int t = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = t;\n            }\n        }\n    }\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l5, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Array {5, 1, 4, 2, 8} setelah SATU putaran bubble sort menjadi?',
                'code_snippet' => null,
                'options_json' => ['{1, 4, 2, 5, 8}', '{1, 2, 4, 5, 8}', '{5, 1, 4, 2, 8}', '{1, 4, 5, 2, 8}'],
                'correct_answer' => ['value' => '{1, 4, 2, 5, 8}'],
                'explanation' => 'Nilai terbesar 8 terbawa ke ujung; pasangan lain hanya bergeser satu posisi memperbaiki urutan lokal.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Berapa kompleksitas waktu bubble sort pada kasus umum?',
                'code_snippet' => null,
                'options_json' => ['O(n^2)', 'O(n log n)', 'O(n)', 'O(log n)'],
                'correct_answer' => ['value' => 'O(n^2)'],
                'explanation' => 'Dua loop bersarang yang masing-masing bergantung pada n.',
                'order_index' => 2,
            ],
        ]);

        $l6 = Lesson::updateOrCreate(
            ['unit_id' => $u2->id, 'order_index' => 3],
            [
                'title' => 'Selection Sort',
                'summary_md' => "### Selection Sort\nCari elemen terkecil pada sisa data, lalu tukar dengan elemen di posisi depan yang belum terurut.\n\n- Selalu `O(n²)` perbandingan berapa pun kondisi data.\n- Jumlah pertukaran maksimal hanya `n-1`, lebih hemat tulis memori dibanding bubble sort.",
                'code_example' => "static void selectionSort(int[] a) {\n    for (int i = 0; i < a.length - 1; i++) {\n        int min = i;\n        for (int j = i + 1; j < a.length; j++) {\n            if (a[j] < a[min]) {\n                min = j;\n            }\n        }\n        int t = a[i];\n        a[i] = a[min];\n        a[min] = t;\n    }\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l6, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Array {64, 25, 12, 22, 11} setelah SATU iterasi terluar selection sort menjadi?',
                'code_snippet' => null,
                'options_json' => ['{11, 25, 12, 22, 64}', '{11, 12, 22, 25, 64}', '{25, 64, 12, 22, 11}', '{11, 64, 25, 12, 22}'],
                'correct_answer' => ['value' => '{11, 25, 12, 22, 64}'],
                'explanation' => 'Nilai terkecil 11 ditukar ke posisi pertama; elemen lain tidak berpindah.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Berapa jumlah maksimal pertukaran (swap) yang dilakukan selection sort pada array berukuran n?',
                'code_snippet' => null,
                'options_json' => ['n - 1', 'n^2', 'n log n', 'n'],
                'correct_answer' => ['value' => 'n - 1'],
                'explanation' => 'Tiap iterasi terluar melakukan paling banyak satu swap langsung ke posisi akhirnya.',
                'order_index' => 2,
            ],
        ]);

        $l7 = Lesson::updateOrCreate(
            ['unit_id' => $u2->id, 'order_index' => 4],
            [
                'title' => 'Insertion Sort',
                'summary_md' => "### Insertion Sort\nPerlakukan sisi kiri array sebagai bagian terurut; ambil elemen berikutnya dan **sisipkan** pada tempat yang tepat.\n\n- Best case `O(n)` saat data sudah hampir terurut.\n- Worst/average `O(n²)`.\n- Sangat cocok untuk data kecil atau hampir terurut (dipakai juga sebagai bagian dari Timsort).",
                'code_example' => "static void insertionSort(int[] a) {\n    for (int i = 1; i < a.length; i++) {\n        int key = a[i];\n        int j = i - 1;\n        while (j >= 0 && a[j] > key) {\n            a[j + 1] = a[j];\n            j--;\n        }\n        a[j + 1] = key;\n    }\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l7, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Bagaimana insertion sort menyusun urutan?',
                'code_snippet' => null,
                'options_json' => [
                    'Menyisipkan elemen berikutnya ke bagian kiri yang sudah terurut',
                    'Menukar dua elemen bertetangga berulang kali',
                    'Mencari nilai minimum lalu menukarnya ke depan',
                    'Membagi array dua lalu menggabungkannya',
                ],
                'correct_answer' => ['value' => 'Menyisipkan elemen berikutnya ke bagian kiri yang sudah terurut'],
                'explanation' => 'Seperti menyusun kartu di tangan: kartu baru diselipkan pada posisi tepat di antara kartu terurut.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Kapan insertion sort mencapai best case O(n)?',
                'code_snippet' => null,
                'options_json' => [
                    'Saat data sudah hampir terurut',
                    'Saat data terurut terbalik penuh',
                    'Saat data berisi banyak duplikat',
                    'Saat ukuran data adalah pangkat dua',
                ],
                'correct_answer' => ['value' => 'Saat data sudah hampir terurut'],
                'explanation' => 'Elemen hanya bergeser sedikit sehari loop while jarang berjalan.',
                'order_index' => 2,
            ],
        ]);

        $l8 = Lesson::updateOrCreate(
            ['unit_id' => $u2->id, 'order_index' => 5],
            [
                'title' => 'Merge Sort & Quick Sort (Divide & Conquer)',
                'summary_md' => "### Divide & Conquer\nPecah masalah jadi submasalah, selesaikan rekursif, lalu gabungkan hasilnya.\n\n**Merge sort**: bagi array dua bagian, urutkan masing-masing, gabung dengan prosedur merge. `O(n log n)` di semua kasus, stabil, tetapi butuh array tambahan `O(n)`.\n\n**Quick sort**: pilih pivot, partisi elemen kecil/besar di sekelilingnya, urutkan kedua sisi. Rata-rata `O(n log n)` dan in-place; worst case `O(n²)` bila pivot selalu buruk.",
                'code_example' => "static void merge(int[] a, int[] kiri, int[] kanan) {\n    int i = 0, j = 0, k = 0;\n    while (i < kiri.length && j < kanan.length) {\n        if (kiri[i] <= kanan[j]) {\n            a[k++] = kiri[i++];\n        } else {\n            a[k++] = kanan[j++];\n        }\n    }\n    while (i < kiri.length) a[k++] = kiri[i++];\n    while (j < kanan.length) a[k++] = kanan[j++];\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l8, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Algoritma sorting mana yang stabil dan selalu O(n log n) tetapi memerlukan memori tambahan O(n)?',
                'code_snippet' => null,
                'options_json' => ['Merge sort', 'Quick sort', 'Selection sort', 'Bubble sort'],
                'correct_answer' => ['value' => 'Merge sort'],
                'explanation' => 'Proses merge memakai array bantu sehingga kompleksitas waktu stabil dengan biaya ruang tambahan.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Kapan quick sort mencapai worst case O(n^2)?',
                'code_snippet' => null,
                'options_json' => [
                    'Saat pivot yang dipilih selalu elemen terkecil atau terbesar',
                    'Saat data sudah terurut naik sempurna',
                    'Saat data berisi bilangan negatif',
                    'Saat array berukuran ganjil',
                ],
                'correct_answer' => ['value' => 'Saat pivot yang dipilih selalu elemen terkecil atau terbesar'],
                'explanation' => 'Partisi menjadi sangat timpang sehingga rekursinya sedalam n.',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 3: STRUKTUR DATA LINEAR
        // ==========================================
        $u3 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 3],
            ['title' => 'Unit 3: Struktur Data Linear']
        );

        $l9 = Lesson::updateOrCreate(
            ['unit_id' => $u3->id, 'order_index' => 1],
            [
                'title' => 'Array Dinamis & Operasinya',
                'summary_md' => "### Array sebagai Struktur Data\n- Akses indeks: `O(1)` — kekuatan utama array.\n- Sisip/hapus di tengah: `O(n)` karena elemen bergeser.\n- Array dinamis (ArrayList) menumbuhkan kapasitas (umumnya 1.5–2x) sehingga tambah di akhir rata-rata `O(1)`.",
                'code_example' => "import java.util.ArrayList;\n\nArrayList<Integer> data = new ArrayList<>();\ndata.add(10);\ndata.add(20);\ndata.add(30);\ndata.set(1, 99);\nSystem.out.println(data.get(1));\nSystem.out.println(data.size());\ndata.remove(0);\nSystem.out.println(data);",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l9, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Mengapa array sangat cepat untuk akses berbasis indeks?',
                'code_snippet' => null,
                'options_json' => [
                    'Alamat elemen dihitung langsung dari indeks sehingga waktunya konstan',
                    'Array selalu diurutkan otomatis',
                    'Setiap elemen menyimpan indeks tetangganya',
                    'Array memakai hash function internal',
                ],
                'correct_answer' => ['value' => 'Alamat elemen dihitung langsung dari indeks sehingga waktunya konstan'],
                'explanation' => 'Rumus alamat basis + (indeks x ukuran tipe) membuat akses menjadi O(1).',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Berapa kompleksitas menyisipkan elemen di POSISI DEPAN array berukuran n?',
                'code_snippet' => null,
                'options_json' => ['O(n)', 'O(1)', 'O(log n)', 'O(n log n)'],
                'correct_answer' => ['value' => 'O(n)'],
                'explanation' => 'Seluruh elemen lama harus bergeser satu posisi ke belakang.',
                'order_index' => 2,
            ],
        ]);

        $l10 = Lesson::updateOrCreate(
            ['unit_id' => $u3->id, 'order_index' => 2],
            [
                'title' => 'Stack (LIFO)',
                'summary_md' => "### Stack\nStruktur **Last-In First-Out**: elemen terakhir yang masuk keluar lebih dulu.\n\n- Operasi: `push` (masuk), `pop` (keluar), `peek` (lihat puncak), `isEmpty`.\n- Akses hanya lewat satu ujung (top).\n- Aplikasi: undo/redo, pemanggilan method (call stack), pengecekan kurung seimbang, evaluasi ekspresi.",
                'code_example' => "import java.util.Stack;\n\nStack<Integer> st = new Stack<>();\nst.push(1);\nst.push(2);\nst.push(3);\nSystem.out.println(st.peek());\nSystem.out.println(st.pop());\nSystem.out.println(st.pop());\nSystem.out.println(st.size());",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l10, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi operasi untuk memasukkan elemen ke puncak stack:',
                'code_snippet' => 'st.___(10);',
                'options_json' => ['push', 'add', 'insert', 'offer'],
                'correct_answer' => ['value' => 'push'],
                'explanation' => 'push menempatkan elemen di puncak; pop mengambilnya kembali.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'push 1, lalu push 2, lalu push 3; kemudian pop dua kali berturut-turut. Nilai yang keluar (urutan pop) adalah?',
                'code_snippet' => null,
                'options_json' => ['3 lalu 2', '1 lalu 2', '3 lalu 1', '2 lalu 3'],
                'correct_answer' => ['value' => '3 lalu 2'],
                'explanation' => 'Stack bersifat LIFO sehingga elemen terakhir yang didorong keluar lebih dulu.',
                'order_index' => 2,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Struktur data mana yang paling tepat untuk fitur undo pada editor?',
                'code_snippet' => null,
                'options_json' => ['Stack', 'Queue', 'Heap', 'Graph'],
                'correct_answer' => ['value' => 'Stack'],
                'explanation' => 'Aksi terakhir yang harus dibatalkan berada di puncak stack.',
                'order_index' => 3,
            ],
        ]);

        $l11 = Lesson::updateOrCreate(
            ['unit_id' => $u3->id, 'order_index' => 3],
            [
                'title' => 'Queue (FIFO)',
                'summary_md' => "### Queue\nStruktur **First-In First-Out**: yang masuk duluan keluar duluan.\n\n- Operasi: `offer/add` (masuk di belakang), `poll/remove` (keluar dari depan), `peek`.\n- Aplikasi: antrian tugas, penjadwalan CPU, BFS pada graph.\n- Implementasi circular queue memanfaatkan kembali slot kosong tanpa menggeser elemen.",
                'code_example' => "import java.util.LinkedList;\nimport java.util.Queue;\n\nQueue<String> q = new LinkedList<>();\nq.offer(\"A\");\nq.offer(\"B\");\nq.offer(\"C\");\nSystem.out.println(q.peek());\nSystem.out.println(q.poll());\nSystem.out.println(q.poll())",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l11, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi operasi untuk mengeluarkan elemen terdepan dari queue:',
                'code_snippet' => 'String pertama = q.___();',
                'options_json' => ['poll', 'pop', 'push', 'peek'],
                'correct_answer' => ['value' => 'poll'],
                'explanation' => 'poll mengambil sekaligus menghapus kepala antrian; peek hanya melihat.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'offer A, offer B, offer C; kemudian poll dua kali. Nilai yang keluar berurutan adalah?',
                'code_snippet' => null,
                'options_json' => ['A lalu B', 'C lalu B', 'A lalu C', 'B lalu A'],
                'correct_answer' => ['value' => 'A lalu B'],
                'explanation' => 'Queue bersifat FIFO sehingga elemen paling awal dilayani lebih dulu.',
                'order_index' => 2,
            ],
        ]);

        $l12 = Lesson::updateOrCreate(
            ['unit_id' => $u3->id, 'order_index' => 4],
            [
                'title' => 'Linked List',
                'summary_md' => "### Linked List\nRangkaian **node** berisi data dan referensi ke node berikutnya (`next`).\n\n- Sisip/hapus di kepala: `O(1)` tanpa menggeser elemen.\n- Akses indeks ke-k: `O(n)` karena harus berjalan dari kepala.\n- Bandingkan array: akses cepat tapi sisip mahal; linked list sebaliknya.",
                'code_example' => "class Node {\n    int data;\n    Node next;\n\n    Node(int data) {\n        this.data = data;\n    }\n}\n\nNode head = new Node(1);\nhead.next = new Node(2);\nhead.next.next = new Node(3);\n\nNode cur = head;\nwhile (cur != null) {\n    System.out.println(cur.data);\n    cur = cur.next;\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l12, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Berapa kompleksitas mengakses elemen ke-k pada singly linked list?',
                'code_snippet' => null,
                'options_json' => ['O(n)', 'O(1)', 'O(log n)', 'O(k log n)'],
                'correct_answer' => ['value' => 'O(n)'],
                'explanation' => 'Tidak ada akses acak; penelusuran harus mulai dari kepala node demi node.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa keunggulan utama linked list dibanding array?',
                'code_snippet' => null,
                'options_json' => [
                    'Penyisipan/penghapusan di kepala berlangsung O(1) tanpa menggeser elemen',
                    'Akses indeks lebih cepat dari array',
                    'Memori yang dipakai selalu lebih kecil',
                    'Data otomatis terurut',
                ],
                'correct_answer' => ['value' => 'Penyisipan/penghapusan di kepala berlangsung O(1) tanpa menggeser elemen'],
                'explanation' => 'Cukup ubah beberapa referensi next; elemen lain tidak bergeser tempat.',
                'order_index' => 2,
            ],
        ]);

        $l13 = Lesson::updateOrCreate(
            ['unit_id' => $u3->id, 'order_index' => 5],
            [
                'title' => 'Doubly Linked List & Deque',
                'summary_md' => "### Doubly Linked List\nSetiap node menyimpan `prev` dan `next` sehingga penelusuran dua arah mungkin; menghapus node yang referensinya sudah dipegang berlangsung `O(1)`.\n\n### Deque\nAntrian dua ujung (double-ended queue): boleh masuk/keluar di kedua sisi — `offerFirst`, `offerLast`, `pollFirst`, `pollLast`.",
                'code_example' => "import java.util.ArrayDeque;\nimport java.util.Deque;\n\nDeque<String> dq = new ArrayDeque<>();\ndq.offerFirst(\"A\");\ndq.offerLast(\"B\");\ndq.offerLast(\"C\");\nSystem.out.println(dq.peekFirst());\nSystem.out.println(dq.peekLast());\nSystem.out.println(dq.pollFirst());\nSystem.out.println(dq.pollLast());",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l13, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Keunggulan doubly linked list dibanding singly linked list adalah?',
                'code_snippet' => null,
                'options_json' => [
                    'Bisa menelusuri dua arah dan menghapus node tertentu dalam O(1) bila referensinya dipegang',
                    'Akses indeks menjadi O(1)',
                    'Memori yang dipakai lebih hemat',
                    'Node-nya otomatis terurut',
                ],
                'correct_answer' => ['value' => 'Bisa menelusuri dua arah dan menghapus node tertentu dalam O(1) bila referensinya dipegang'],
                'explanation' => 'Pointer prev memungkinkan penghubungan ulang tetangga tanpa penelusuran dari kepala.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Deque adalah struktur yang memungkinkan operasi apa?',
                'code_snippet' => null,
                'options_json' => [
                    'Masuk dan keluar di kedua ujung',
                    'Masuk di tengah dan keluar di akar',
                    'Hanya keluar dari puncak',
                    'Akses elemen secara acak O(1)',
                ],
                'correct_answer' => ['value' => 'Masuk dan keluar di kedua ujung'],
                'explanation' => 'Deque memadukan sifat stack dan queue pada satu struktur.',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 4: HASHING, TREE & HEAP
        // ==========================================
        $u4 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 4],
            ['title' => 'Unit 4: Hashing, Tree & Heap']
        );

        $l14 = Lesson::updateOrCreate(
            ['unit_id' => $u4->id, 'order_index' => 1],
            [
                'title' => 'Hash Table & Collision',
                'summary_md' => "### Hash Table\nPeta key ke indeks melalui **hash function**, mis. `index = hash(key) % size`, sehingga pencarian rata-rata `O(1)`.\n\n**Collision** terjadi bila dua key berbeda jatuh ke indeks sama. Solusi umum:\n- **Chaining**: tiap slot menyimpan linked list.\n- **Open addressing**: cari slot lain (linear/quadratic probing).\n\n**Load factor** = jumlah data / kapasitas; makin tinggi, makin sering collision.",
                'code_example' => "import java.util.HashMap;\n\nHashMap<String, Integer> umur = new HashMap<>();\numur.put(\"ani\", 21);\numur.put(\"budi\", 23);\nSystem.out.println(umur.get(\"ani\"));\nSystem.out.println(umur.containsKey(\"citra\"));\n\nint index = Math.abs(\"budi\".hashCode()) % 10;\nSystem.out.println(index);",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l14, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa yang dimaksud collision pada hash table?',
                'code_snippet' => null,
                'options_json' => [
                    'Dua key berbeda menghasilkan indeks slot yang sama',
                    'Hash function mengembalikan null',
                    'Tabel penuh sehingga tidak bisa menambah data',
                    'Key yang sama tersimpan dua kali',
                ],
                'correct_answer' => ['value' => 'Dua key berbeda menghasilkan indeks slot yang sama'],
                'explanation' => 'Ruang indeks lebih kecil dari kemungkinan key sehingga tabrakan slot wajar terjadi.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Solusi collision yang menyimpan banyak data dalam satu slot sebagai linked list disebut?',
                'code_snippet' => null,
                'options_json' => ['Chaining', 'Open addressing', 'Rehashing total', 'Probing linear'],
                'correct_answer' => ['value' => 'Chaining'],
                'explanation' => 'Tiap bucket menampung rantai node sehingga data bertabrakan tetap tersimpan.',
                'order_index' => 2,
            ],
        ]);

        $l15 = Lesson::updateOrCreate(
            ['unit_id' => $u4->id, 'order_index' => 2],
            [
                'title' => 'Binary Tree & Traversal',
                'summary_md' => "### Binary Tree\nSetiap node punya paling banyak dua anak: `left` dan `right`, dimulai dari `root`.\n\n**Tiga traversal utama (rekursif):**\n- **Inorder** = Kiri → Akar → Kanan\n- **Preorder** = Akar → Kiri → Kanan\n- **Postorder** = Kiri → Kanan → Akar",
                'code_example' => "class Node {\n    int data;\n    Node left, right;\n\n    Node(int data) {\n        this.data = data;\n    }\n}\n\nstatic void inorder(Node n) {\n    if (n == null) return;\n    inorder(n.left);\n    System.out.println(n.data);\n    inorder(n.right);\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l15, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Tree dengan root 2, anak kiri 1, anak kanan 3. Apa hasil inorder traversal?',
                'code_snippet' => null,
                'options_json' => ['1 2 3', '2 1 3', '1 3 2', '3 2 1'],
                'correct_answer' => ['value' => '1 2 3'],
                'explanation' => 'Inorder mengunjungi kiri dulu (1), lalu akar (2), lalu kanan (3).',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Traversal mana yang mengunjungi akar lebih dulu sebelum kedua anak?',
                'code_snippet' => null,
                'options_json' => ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
                'correct_answer' => ['value' => 'Preorder'],
                'explanation' => 'Preorder = Akar → Kiri → Kanan, berguna untuk menyalin struktur tree.',
                'order_index' => 2,
            ],
        ]);

        $l16 = Lesson::updateOrCreate(
            ['unit_id' => $u4->id, 'order_index' => 3],
            [
                'title' => 'Binary Search Tree (BST)',
                'summary_md' => "### BST\nBinary tree dengan aturan: semua nilai di **kiri < akar** dan semua nilai di **kanan > akar** (berlaku rekursif pada tiap subtree).\n\n- Search/insert rata-rata `O(log n)` bila tree seimbang.\n- Worst `O(n)` bila tree menjadi seperti linked list (skewed).\n- **Inorder traversal BST selalu menghasilkan data terurut naik**.",
                'code_example' => "static Node insert(Node root, int x) {\n    if (root == null) {\n        return new Node(x);\n    }\n    if (x < root.data) {\n        root.left = insert(root.left, x);\n    } else {\n        root.right = insert(root.right, x);\n    }\n    return root;\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l16, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi sisi tujuan saat nilai baru lebih kecil dari node saat ini:',
                'code_snippet' => 'if (x < root.data) {\n    root.___ = insert(root.___, x);\n}',
                'options_json' => ['left', 'right', 'prev', 'parent'],
                'correct_answer' => ['value' => 'left'],
                'explanation' => 'Aturan BST menempatkan nilai lebih kecil di subtree kiri.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa hasil inorder traversal pada BST yang valid?',
                'code_snippet' => null,
                'options_json' => [
                    'Data tersusun terurut menaik',
                    'Data tersusun terurut menurun',
                    'Data dalam urutan penyisipan',
                    'Data acak tergantung input',
                ],
                'correct_answer' => ['value' => 'Data tersusun terurut menaik'],
                'explanation' => 'Kiri-kecil kanan-besar membuat urutan inorder selalu naik.',
                'order_index' => 2,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Kapan operasi BST menjadi O(n)?',
                'code_snippet' => null,
                'options_json' => [
                    'Saat tree sangat tidak seimbang (skewed seperti linked list)',
                    'Saat tree berisi bilangan genap saja',
                    'Saat penyisipan dilakukan dua kali',
                    'Saat inorder dipakai dua kali',
                ],
                'correct_answer' => ['value' => 'Saat tree sangat tidak seimbang (skewed seperti linked list)'],
                'explanation' => 'Tinggi tree mendekati n sehingga pencarian menelusuri node satu per satu.',
                'order_index' => 3,
            ],
        ]);

        $l17 = Lesson::updateOrCreate(
            ['unit_id' => $u4->id, 'order_index' => 4],
            [
                'title' => 'Heap & Priority Queue',
                'summary_md' => "### Heap\nBinary tree lengkap dengan aturan **min-heap**: nilai setiap parent <= anak-anaknya (akar = terkecil). Max-heap berlaku sebaliknya.\n\n- `peek` akar: `O(1)`.\n- Insert / extract: `O(log n)` lewat proses sift-up/sift-down.\n- Di Java, `PriorityQueue` merepresentasikan min-heap.",
                'code_example' => "import java.util.PriorityQueue;\n\nPriorityQueue<Integer> pq = new PriorityQueue<>();\npq.offer(5);\npq.offer(1);\npq.offer(3);\nSystem.out.println(pq.peek());\nSystem.out.println(pq.poll());\nSystem.out.println(pq.poll());",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l17, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'offer 5, offer 1, offer 3; kemudian poll dua kali. Nilai yang keluar berurutan adalah?',
                'code_snippet' => null,
                'options_json' => ['1 lalu 3', '5 lalu 3', '1 lalu 5', '3 lalu 5'],
                'correct_answer' => ['value' => '1 lalu 3'],
                'explanation' => 'Min-heap selalu mengeluarkan nilai terkecil tersisa terlebih dahulu.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Pada min-heap, operasi peek elemen terkecil berlangsung dengan kompleksitas?',
                'code_snippet' => null,
                'options_json' => ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                'correct_answer' => ['value' => 'O(1)'],
                'explanation' => 'Elemen terkecil selalu berada di akar sehingga cukup dibaca langsung.',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 5: GRAPH, REKURSI & STRATEGI DESAIN
        // ==========================================
        $u5 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 5],
            ['title' => 'Unit 5: Graph, Rekursi & Strategi Desain']
        );

        $l18 = Lesson::updateOrCreate(
            ['unit_id' => $u5->id, 'order_index' => 1],
            [
                'title' => 'Graph: Representasi & BFS',
                'summary_md' => "### Graph\nKumpulan **vertex** (node) dan **edge** (hubungan).\n\nRepresentasi:\n- **Adjacency list**: tiap vertex menyimpan daftar tetangga; hemat memori `O(V + E)`.\n- **Adjacency matrix**: grid `V x V`; cek keberadaan edge `O(1)` tetapi memori `O(V²)`.\n\n**BFS** menjelajah per lapisan memakai **queue**; menghasilkan jalur terpendek pada graph berbobot seragam.",
                'code_example' => "import java.util.*;\n\nMap<Integer, List<Integer>> adj = new HashMap<>();\nadj.put(1, new ArrayList<>(List.of(2, 3)));\nadj.put(2, new ArrayList<>(List.of(4)));\n\nQueue<Integer> queue = new LinkedList<>();\nSet<Integer> visited = new HashSet<>();\nqueue.offer(1);\nvisited.add(1);\nwhile (!queue.isEmpty()) {\n    int v = queue.poll();\n    System.out.println(v);\n    for (int tetangga : adj.getOrDefault(v, List.of())) {\n        if (!visited.contains(tetangga)) {\n            visited.add(tetangga);\n            queue.offer(tetangga);\n        }\n    }\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l18, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Struktur bantu apa yang dipakai BFS untuk menjelajah graph?',
                'code_snippet' => null,
                'options_json' => ['Queue', 'Stack', 'Heap', 'BST'],
                'correct_answer' => ['value' => 'Queue'],
                'explanation' => 'BFS memproses vertex sesuai urutan penemuan (FIFO) sehingga menjelajah per lapisan.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Berapa kebutuhan memori adjacency list pada graph ber-V vertex dan E edge?',
                'code_snippet' => null,
                'options_json' => ['O(V + E)', 'O(V^2)', 'O(E^2)', 'O(V log E)'],
                'correct_answer' => ['value' => 'O(V + E)'],
                'explanation' => 'Setiap vertex punya satu list dan setiap edge tercatat satu (atau dua) kali.',
                'order_index' => 2,
            ],
        ]);

        $l19 = Lesson::updateOrCreate(
            ['unit_id' => $u5->id, 'order_index' => 2],
            [
                'title' => 'DFS & Pencarian Jalur',
                'summary_md' => "### DFS\n**Depth First Search** menjelajah sedalam mungkin dari satu cabang sebelum mundur (*backtracking*) dan memakai **stack** (atau rekursi).\n\nPerbandingan:\n- BFS → jalur **terpendek** pada bobot seragam.\n- DFS → cocok untuk deteksi siklus, topological sort, dan eksplorasi seluruh kemungkinan (mis. maze).",
                'code_example' => "static void dfs(Map<Integer, List<Integer>> adj, Set<Integer> visited, int v) {\n    if (visited.contains(v)) {\n        return;\n    }\n    visited.add(v);\n    System.out.println(v);\n    for (int tetangga : adj.getOrDefault(v, List.of())) {\n        dfs(adj, visited, tetangga);\n    }\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l19, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Struktur bawaan apa yang dipakai DFS (termasuk versi rekursifnya)?',
                'code_snippet' => null,
                'options_json' => ['Stack', 'Queue', 'Priority queue', 'Hash table'],
                'correct_answer' => ['value' => 'Stack'],
                'explanation' => 'Rekursi memanfaatkan call stack; versi iteratif memakai Stack secara eksplisit.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Untuk mencari jalur terpendek pada graph berbobot seragam, traversal yang tepat adalah?',
                'code_snippet' => null,
                'options_json' => ['BFS', 'DFS', 'Preorder tree', 'Postorder tree'],
                'correct_answer' => ['value' => 'BFS'],
                'explanation' => 'BFS menjangkau vertex lapis demi lapis sehingga jarak minimum tercapai lebih dulu.',
                'order_index' => 2,
            ],
        ]);

        $l20 = Lesson::updateOrCreate(
            ['unit_id' => $u5->id, 'order_index' => 3],
            [
                'title' => 'Rekursi & Divide and Conquer',
                'summary_md' => "### Rekursi\nMethod memanggil dirinya dengan submasalah yang **lebih kecil** sampai mencapai **base case**; tanpa base case terjadi `StackOverflowError`.\n\n### Divide & Conquer\nTiga langkah: bagi masalah, selesaikan tiap bagian rekursif, gabungkan hasil (pola merge sort).",
                'code_example' => "static int jumlah(int[] a, int i) {\n    if (i == a.length) {\n        return 0;\n    }\n    return a[i] + jumlah(a, i + 1);\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l20, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Berapa hasil jumlah(new int[]{1, 2, 3}, 0)?',
                'code_snippet' => 'static int jumlah(int[] a, int i) {\n    if (i == a.length) return 0;\n    return a[i] + jumlah(a, i + 1);\n}',
                'options_json' => ['6', '3', '0', 'Error'],
                'correct_answer' => ['value' => '6'],
                'explanation' => 'Pemanggilan menjumlah 1 + 2 + 3 + 0 (base case) = 6.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa yang terjadi bila rekursi tidak memiliki base case?',
                'code_snippet' => null,
                'options_json' => [
                    'Terjadi StackOverflowError karena pemanggilan tak berhenti',
                    'Program mengembalikan null',
                    'Kompilasi gagal',
                    'Rekursi otomatis berhenti setelah 1000 kali',
                ],
                'correct_answer' => ['value' => 'Terjadi StackOverflowError karena pemanggilan tak berhenti'],
                'explanation' => 'Setiap pemanggilan menumpuk frame di call stack hingga memorinya habis.',
                'order_index' => 2,
            ],
        ]);

        $l21 = Lesson::updateOrCreate(
            ['unit_id' => $u5->id, 'order_index' => 4],
            [
                'title' => 'Greedy vs Dynamic Programming',
                'summary_md' => "### Greedy\nAmbil keputusan terbaik **secara lokal** di tiap langkah dan tidak menariknya kembali. Contoh: pemilihan aktivitas, koin dengan nominal bersahabat.\n\n### Dynamic Programming\nUntuk submasalah yang **tumpang tindih**: simpan hasil submasalah (memoisasi top-down atau tabel bottom-up).\n\nContoh klasik fibonacci: rekursif murni `O(2^n)`; dengan memoisasi menjadi `O(n)`.",
                'code_example' => "static int fibMemo(int n, int[] memo) {\n    if (n <= 1) {\n        return n;\n    }\n    if (memo[n] != 0) {\n        return memo[n];\n    }\n    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);\n    return memo[n];\n}\n\nstatic int fibBottomUp(int n) {\n    if (n <= 1) {\n        return n;\n    }\n    int a = 0, b = 1;\n    for (int i = 2; i <= n; i++) {\n        int t = a + b;\n        a = b;\n        b = t;\n    }\n    return b;\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l21, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Teknik menyimpan hasil submasalah agar tidak dihitung ulang disebut?',
                'code_snippet' => null,
                'options_json' => ['Memoisasi (dynamic programming)', 'Greedy', 'Backtracking', 'Divide and conquer murni'],
                'correct_answer' => ['value' => 'Memoisasi (dynamic programming)'],
                'explanation' => 'Memo menyimpan jawaban submasalah yang tumpang tindih sehingga total kerja turun drastis.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa kompleksitas fibonacci rekursif TANPA memoisasi, dan bagaimana memoisasi mengubahnya?',
                'code_snippet' => null,
                'options_json' => [
                    'O(2^n) menjadi O(n) setelah memoisasi',
                    'O(n) menjadi O(1) setelah memoisasi',
                    'O(n log n) menjadi O(log n)',
                    'Tidak berubah karena fibonacci bersifat linear',
                ],
                'correct_answer' => ['value' => 'O(2^n) menjadi O(n) setelah memoisasi'],
                'explanation' => 'Pohon pemanggilan eksponensial menyusut karena tiap n cukup dihitung sekali.',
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
