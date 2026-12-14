const API_BASE = '/api/v1';

// ============================================================
// DATA FALLBACK LOKAL (mode utama tanpa backend/database).
// Struktur: kursus Java -> 5 unit -> 38 lesson.
// Harus tetap sinkron dengan JavaCourseSeeder.php.
// ============================================================

const FALLBACK_TREE = {
  id: 1,
  slug: 'java-fundamental',
  title: 'Java Fundamental, OOP & Java Modern',
  description:
    'Kurikulum lengkap Java ala W3Schools: sintaks dasar, operator, percabangan & perulangan, array, method, String & Scanner, OOP penuh (class, static, modifier, encapsulation, inheritance, polymorphism, abstraction, interface, enum), collections, exception handling, hingga lambda & Stream API.',
  icon: 'java:#EA2D2E',
  units: [
    {
      id: 1,
      course_id: 1,
      title: 'Unit 1: Fundamental Java',
      order_index: 1,
      lessons: [
        { id: 1, unit_id: 1, title: 'Struktur Program & Hello World', xp_reward: 15, order_index: 1 },
        { id: 2, unit_id: 1, title: 'Sintaks & Identifier', xp_reward: 15, order_index: 2 },
        { id: 3, unit_id: 1, title: 'Variabel & Tipe Data', xp_reward: 15, order_index: 3 },
        { id: 4, unit_id: 1, title: 'Konstanta (final) & Scope Variabel', xp_reward: 15, order_index: 4 },
        { id: 5, unit_id: 1, title: 'Operator Aritmetika & Assignment', xp_reward: 20, order_index: 5 },
        { id: 6, unit_id: 1, title: 'Operator Perbandingan & Logika', xp_reward: 20, order_index: 6 },
        { id: 7, unit_id: 1, title: 'Percabangan if / else if / else', xp_reward: 20, order_index: 7 },
        { id: 8, unit_id: 1, title: 'Switch Statement', xp_reward: 20, order_index: 8 },
        { id: 9, unit_id: 1, title: 'Perulangan while & do-while', xp_reward: 20, order_index: 9 },
        { id: 10, unit_id: 1, title: 'Perulangan for & Nested Loop', xp_reward: 20, order_index: 10 },
        { id: 11, unit_id: 1, title: 'Break & Continue', xp_reward: 20, order_index: 11 },
        { id: 12, unit_id: 1, title: 'Array 1 Dimensi', xp_reward: 20, order_index: 12 },
        { id: 13, unit_id: 1, title: 'Array Multidimensi', xp_reward: 25, order_index: 13 },
        { id: 14, unit_id: 1, title: 'Method, Parameter & Return', xp_reward: 20, order_index: 14 },
        { id: 15, unit_id: 1, title: 'Method Overloading & Rekursi', xp_reward: 25, order_index: 15 },
      ],
    },
    {
      id: 2,
      course_id: 1,
      title: 'Unit 2: String, Input & Output',
      order_index: 2,
      lessons: [
        { id: 16, unit_id: 2, title: 'String & Method Pentingnya', xp_reward: 20, order_index: 1 },
        { id: 17, unit_id: 2, title: 'StringBuilder & Immutability', xp_reward: 20, order_index: 2 },
        { id: 18, unit_id: 2, title: 'Input Keyboard dengan Scanner', xp_reward: 20, order_index: 3 },
        { id: 19, unit_id: 2, title: 'Math, Casting & Wrapper Class', xp_reward: 25, order_index: 4 },
      ],
    },
    {
      id: 3,
      course_id: 1,
      title: 'Unit 3: Object-Oriented Programming (OOP)',
      order_index: 3,
      lessons: [
        { id: 20, unit_id: 3, title: 'Class, Object & Constructor', xp_reward: 25, order_index: 1 },
        { id: 21, unit_id: 3, title: 'Instance vs Static Member', xp_reward: 25, order_index: 2 },
        { id: 22, unit_id: 3, title: 'Access Modifier (public, private, protected, default)', xp_reward: 25, order_index: 3 },
        { id: 23, unit_id: 3, title: 'Encapsulation (private, Getter & Setter)', xp_reward: 25, order_index: 4 },
        { id: 24, unit_id: 3, title: 'Keyword this & Constructor Overloading', xp_reward: 25, order_index: 5 },
        { id: 25, unit_id: 3, title: 'Inheritance & Keyword super', xp_reward: 30, order_index: 6 },
        { id: 26, unit_id: 3, title: 'Polymorphism & Method Overriding', xp_reward: 30, order_index: 7 },
        { id: 27, unit_id: 3, title: 'Overloading vs Overriding', xp_reward: 25, order_index: 8 },
        { id: 28, unit_id: 3, title: 'Object Casting & instanceof', xp_reward: 25, order_index: 9 },
        { id: 29, unit_id: 3, title: 'Abstract Class', xp_reward: 30, order_index: 10 },
        { id: 30, unit_id: 3, title: 'Interface', xp_reward: 30, order_index: 11 },
        { id: 31, unit_id: 3, title: 'Enum', xp_reward: 25, order_index: 12 },
      ],
    },
    {
      id: 4,
      course_id: 1,
      title: 'Unit 4: Collections & Exception Handling',
      order_index: 4,
      lessons: [
        { id: 32, unit_id: 4, title: 'ArrayList — List Dinamis', xp_reward: 25, order_index: 1 },
        { id: 33, unit_id: 4, title: 'HashMap — Pasangan Key-Value', xp_reward: 25, order_index: 2 },
        { id: 34, unit_id: 4, title: 'HashSet & Iterator', xp_reward: 25, order_index: 3 },
        { id: 35, unit_id: 4, title: 'Exception Handling (try-catch-finally)', xp_reward: 25, order_index: 4 },
        { id: 36, unit_id: 4, title: 'throw, throws & Custom Exception', xp_reward: 30, order_index: 5 },
      ],
    },
    {
      id: 5,
      course_id: 1,
      title: 'Unit 5: Java Modern (Lambda & Stream)',
      order_index: 5,
      lessons: [
        { id: 37, unit_id: 5, title: 'Lambda & Functional Interface', xp_reward: 30, order_index: 1 },
        { id: 38, unit_id: 5, title: 'Stream API (filter, map, collect)', xp_reward: 30, order_index: 2 },
      ],
    },
  ],
};

const FALLBACK_LESSONS = {
  1: {
    id: 1,
    unit_id: 1,
    title: 'Struktur Program & Hello World',
    summary_md:
      '### Anatomi Program Java\nSetiap kode Java harus berada di dalam sebuah class. Titik masuk eksekusi program dimulai dari method main.\n\n• public class Main mendefinisikan kelas utama (nama file harus sama dengan nama class).\n• public static void main(String[] args) adalah entry point yang dipanggil JVM.\n• System.out.println(...) mencetak teks ke konsol disertai baris baru.\n• Setiap statement diakhiri titik koma ; dan blok kode dibungkus kurung kurawal { }.',
    code_example:
      'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Halo, Java!");\n    }\n}',
    xp_reward: 15,
    challenges: [
      {
        id: 1,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Method manakah yang menjadi titik awal eksekusi program Java oleh JVM?',
        code_snippet: null,
        options_json: [
          'public static void main(String[] args)',
          'public void start()',
          'static int init()',
          'public class Main()',
        ],
        correct_answer: { value: 'public static void main(String[] args)' },
        explanation: 'JVM selalu mencari method public static void main(String[] args) untuk memulai eksekusi.',
      },
      {
        id: 2,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi perintah untuk mencetak teks ke layar dengan baris baru:',
        code_snippet: 'System.out.___("Belajar Java");',
        options_json: ['println', 'printline', 'echo', 'console'],
        correct_answer: { value: 'println' },
        explanation: 'System.out.println() mencetak teks lalu menambahkan newline.',
      },
      {
        id: 3,
        type: 'ORDER_BLOCKS',
        prompt: 'Susun blok kode berikut menjadi program Java Hello World yang valid:',
        code_snippet: null,
        options_json: [
          '}',
          'public class Main {',
          'System.out.println("Hi");',
          'public static void main(String[] args) {',
        ],
        correct_answer: {
          sequence: [
            'public class Main {',
            'public static void main(String[] args) {',
            'System.out.println("Hi");',
            '}',
          ],
        },
        explanation: 'Program Java dibuka dengan deklarasi class, diikuti method main, lalu statement di dalamnya.',
      },
    ],
  },
  2: {
    id: 2,
    unit_id: 1,
    title: 'Sintaks & Identifier',
    summary_md:
      '### Sintaks Dasar\n• Java case-sensitive: Nama dan nama adalah dua hal berbeda.\n• Statement diakhiri ; dan blok dibungkus { }.\n\n### Identifier (aturan penamaan)\n• Boleh huruf, angka, underscore _, dan tanda $.\n• Tidak boleh diawali angka dan tidak boleh memakai keyword (class, int, dll).\n• Konvensi umum: variabel dan method memakai camelCase, class memakai PascalCase.',
    code_example:
      'public class Main {\n    public static void main(String[] args) {\n        int nilaiUjian = 90;\n        String namaDepan = "Budi";\n        double rataRata = 87.5;\n        System.out.println(nilaiUjian);\n        System.out.println(namaDepan);\n        System.out.println(rataRata);\n    }\n}',
    xp_reward: 15,
    challenges: [
      {
        id: 4,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Manakah nama variabel yang TIDAK valid di Java?',
        code_snippet: null,
        options_json: ['1umur', 'umur1', '_total', 'nilaiX'],
        correct_answer: { value: '1umur' },
        explanation: 'Identifier tidak boleh diawali angka; keyword juga dilarang.',
      },
      {
        id: 5,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Java bersifat case-sensitive. Apa artinya bagi variabel nilaiUjian dan nilaiujian?',
        code_snippet: null,
        options_json: [
          'Keduanya adalah dua variabel yang berbeda',
          'Keduanya variabel yang sama',
          'Salah satunya otomatis error',
          'Java menyeragamkan keduanya',
        ],
        correct_answer: { value: 'Keduanya adalah dua variabel yang berbeda' },
        explanation: 'Huruf besar dan kecil dibedakan, sehingga penamaan harus konsisten.',
      },
    ],
  },
  3: {
    id: 3,
    unit_id: 1,
    title: 'Variabel & Tipe Data',
    summary_md:
      '### Tipe Data di Java\nJava adalah bahasa statically-typed — setiap variabel harus dideklarasikan tipe datanya:\n\n• int: bilangan bulat (42)\n• double: bilangan desimal (3.14)\n• boolean: nilai logika (true / false)\n• char: satu karakter dengan petik tunggal (A)\n• String: teks dengan petik ganda ("Java")\n• long untuk bilangan sangat besar, float untuk desimal presisi tunggal.',
    code_example:
      'int umur = 20;\ndouble ipk = 3.85;\nboolean aktif = true;\nchar grade = \'A\';\nString nama = "Budi";\nSystem.out.println(nama + " - " + umur);',
    xp_reward: 15,
    challenges: [
      {
        id: 6,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Tipe data manakah yang tepat untuk menyimpan nilai desimal seperti 3.14?',
        code_snippet: null,
        options_json: ['double', 'int', 'boolean', 'char'],
        correct_answer: { value: 'double' },
        explanation: 'double digunakan untuk bilangan pecahan/floating-point presisi ganda.',
      },
      {
        id: 7,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi deklarasi variabel teks berikut:',
        code_snippet: '___ bahasa = "Java";',
        options_json: ['String', 'string', 'char', 'Text'],
        correct_answer: { value: 'String' },
        explanation: 'Di Java, tipe data teks adalah String (diawali huruf kapital S).',
      },
      {
        id: 8,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari potongan kode Java berikut?',
        code_snippet: 'int a = 5;\nint b = 2;\nSystem.out.println(a / b);',
        options_json: ['2', '2.5', '3', 'Error kompilasi'],
        correct_answer: { value: '2' },
        explanation: 'Pembagian antara dua int di Java melakukan integer division (bagian desimal dibuang).',
      },
    ],
  },
  4: {
    id: 4,
    unit_id: 1,
    title: 'Konstanta (final) & Scope Variabel',
    summary_md:
      '### Konstanta\nTambahkan keyword final untuk membuat nilai yang tidak bisa diubah: final double PI = 3.14;\n\n### Scope (Jangkauan)\n• Variabel hanya hidup di dalam blok tempat ia dideklarasikan.\n• Variabel di dalam if/loop tidak terlihat dari luar bloknya.',
    code_example:
      'final int BATAS = 10;\n\nint skor = 75;\nif (skor > 50) {\n    String status = "Lulus";\n    System.out.println(status);\n}',
    xp_reward: 15,
    challenges: [
      {
        id: 9,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword agar variabel menjadi konstanta:',
        code_snippet: '___ double PI = 3.14;',
        options_json: ['final', 'const', 'static', 'fixed'],
        correct_answer: { value: 'final' },
        explanation: 'Java memakai final untuk variabel yang tidak boleh diinisialisasi ulang.',
      },
      {
        id: 10,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa yang terjadi bila baris komentar terakhir pada contoh diaktifkan?',
        code_snippet: 'if (skor > 50) {\n    String status = "Lulus";\n}\nSystem.out.println(status);',
        options_json: [
          'Error kompilasi karena status di luar scope blok if',
          'Mencetak Lulus',
          'Mencetak null',
          'Program berhenti diam',
        ],
        correct_answer: { value: 'Error kompilasi karena status di luar scope blok if' },
        explanation: 'Variabel lokal hanya hidup di dalam blok kurung kurawal tempat ia dideklarasikan.',
      },
    ],
  },
  5: {
    id: 5,
    unit_id: 1,
    title: 'Operator Aritmetika & Assignment',
    summary_md:
      '### Operator Aritmetika\n+ - * / % (mod / sisa bagi).\n\n### Assignment Gabungan & Increment\n• +=, -=, *=, /= untuk memperbarui nilai.\n• ++ dan -- menambah / mengurangi 1.\n• a++ (post) mengembalikan nilai lama dulu; ++a (pre) menaikkan dulu.',
    code_example:
      'int a = 7, b = 2;\nSystem.out.println(a % b);\nSystem.out.println(a / b);\n\nint skor = 10;\nskor += 5;\nskor *= 2;\nSystem.out.println(skor);\n\nint x = 5;\nint y = x++;\nSystem.out.println(x + " " + y);',
    xp_reward: 20,
    challenges: [
      {
        id: 11,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa hasil sisa bagi berikut?',
        code_snippet: 'int a = 7, b = 2;\nSystem.out.println(a % b);',
        options_json: ['1', '3', '3.5', '0'],
        correct_answer: { value: '1' },
        explanation: '7 dibagi 2 sisakan sisa 1; operator % mengembalikan sisa tersebut.',
      },
      {
        id: 12,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output kode berikut?',
        code_snippet: 'int x = 5;\nint y = x++;\nSystem.out.println(x + " " + y);',
        options_json: ['6 5', '5 5', '6 6', '5 6'],
        correct_answer: { value: '6 5' },
        explanation: 'Post-increment memberi nilai lama ke y dulu, setelah itu x naik menjadi 6.',
      },
    ],
  },
  6: {
    id: 6,
    unit_id: 1,
    title: 'Operator Perbandingan & Logika',
    summary_md:
      '### Operator Perbandingan\n== != > < >= <= — hasilnya selalu boolean.\n\n### Operator Logika\n• && (AND): true bila keduanya true (berhenti di false pertama / short-circuit).\n• || (OR): true bila salah satu true.\n• ! (NOT): membalik nilai boolean.',
    code_example:
      'int umur = 20;\nboolean punyaKTP = true;\n\nboolean bolehVote = (umur >= 17) && punyaKTP;\nboolean diskon = (umur < 12) || (umur > 60);\nboolean tidakVote = !bolehVote;\n\nSystem.out.println(bolehVote);\nSystem.out.println(diskon);\nSystem.out.println(tidakVote);',
    xp_reward: 20,
    challenges: [
      {
        id: 13,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi operator logika OR agar kondisi terpenuhi jika salah satu benar:',
        code_snippet: 'if (isAdmin ___ isModerator) { allowAccess(); }',
        options_json: ['||', '&&', '!=', '=='],
        correct_answer: { value: '||' },
        explanation: 'Operator || (OR) menghasilkan true jika minimal satu operand bernilai true.',
      },
      {
        id: 14,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet: 'boolean a = !(true && false);\nSystem.out.println(a);',
        options_json: ['true', 'false', 'Error', 'null'],
        correct_answer: { value: 'true' },
        explanation: 'true && false bernilai false, lalu NOT membaliknya menjadi true.',
      },
    ],
  },
  7: {
    id: 7,
    unit_id: 1,
    title: 'Percabangan if / else if / else',
    summary_md:
      '### Percabangan\nGunakan if, else if, dan else untuk mengambil keputusan berdasarkan kondisi boolean.\n\n• Blok if berjalan bila kondisinya true.\n• else if menyediakan kondisi berikutnya.\n• else adalah pilihan terakhir.',
    code_example:
      'int nilai = 85;\nif (nilai >= 80) {\n    System.out.println("Lulus Memuaskan");\n} else if (nilai >= 60) {\n    System.out.println("Lulus");\n} else {\n    System.out.println("Mengulang");\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 15,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'int x = 10;\nif (x > 5 && x < 8) {\n    System.out.println("A");\n} else {\n    System.out.println("B");\n}',
        options_json: ['B', 'A', 'AB', 'Tidak mencetak apa-apa'],
        correct_answer: { value: 'B' },
        explanation: 'x < 8 bernilai false untuk x = 10, sehingga kondisi && bernilai false dan masuk ke blok else.',
      },
      {
        id: 16,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi operator perbandingan agar lulus saat nilai minimal 60:',
        code_snippet: 'if (nilai ___ 60) { System.out.println("Lulus"); }',
        options_json: ['>=', '=>', '><', '='],
        correct_answer: { value: '>=' },
        explanation: 'Tanda lebih-besar-sama-dengan di Java adalah >= (bukan =>).',
      },
    ],
  },
  8: {
    id: 8,
    unit_id: 1,
    title: 'Switch Statement',
    summary_md:
      '### Switch\nswitch memilih satu dari banyak cabang berdasarkan nilai sebuah variabel.\n\n• Tiap case diakhiri break; TANPA break eksekusi jatuh ke case berikutnya (fall-through).\n• default dijalankan bila tidak ada case yang cocok.\n• Java modern juga mendukung switch ekspresi dengan tanda panah ->.',
    code_example:
      'int hari = 3;\nswitch (hari) {\n    case 1:\n        System.out.println("Senin");\n        break;\n    case 2:\n        System.out.println("Selasa");\n        break;\n    case 3:\n        System.out.println("Rabu");\n        break;\n    default:\n        System.out.println("Hari lain");\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 17,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari switch berikut (perhatikan letak break)?',
        code_snippet:
          'int x = 2;\nswitch (x) {\n    case 1:\n        System.out.println("Satu");\n    case 2:\n        System.out.println("Dua");\n    case 3:\n        System.out.println("Tiga");\n        break;\n    default:\n        System.out.println("Nol");\n}',
        options_json: ['Dua lalu Tiga (dua baris)', 'Dua saja', 'Tiga saja', 'Error kompilasi'],
        correct_answer: { value: 'Dua lalu Tiga (dua baris)' },
        explanation: 'Tanpa break setelah case 2, terjadi fall-through sehingga case 3 juga ikut mencetak Tiga.',
      },
      {
        id: 18,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi blok switch yang dijalankan ketika tidak ada case yang cocok:',
        code_snippet: 'switch (kode) {\n    case 1: System.out.println("A"); break;\n    ___:\n        System.out.println("Tidak dikenal");\n        break;\n}',
        options_json: ['default', 'else', 'catch', 'other'],
        correct_answer: { value: 'default' },
        explanation: 'Blok default pada switch berperan seperti else pada if-else.',
      },
    ],
  },
  9: {
    id: 9,
    unit_id: 1,
    title: 'Perulangan while & do-while',
    summary_md:
      '### while & do-while\n• while (kondisi) mengecek kondisi DULU, lalu menjalankan blok selama true.\n• do { } while (kondisi); menjalankan blok MINIMAL SEKALI, baru mengecek kondisi (perhatikan titik koma setelah while).\n• Pastikan ada kondisi penghenti agar tidak infinite loop.',
    code_example:
      'int i = 3;\nwhile (i > 0) {\n    System.out.println(i);\n    i--;\n}\n\nint pilihan;\ndo {\n    pilihan = bacaMenu();\n} while (pilihan != 0);',
    xp_reward: 20,
    challenges: [
      {
        id: 19,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa perbedaan utama do-while dibanding while biasa?',
        code_snippet: null,
        options_json: [
          'do-while menjalankan blok minimal satu kali sebelum mengecek kondisi',
          'do-while tidak bisa berhenti',
          'while tidak memakai kurung kurawal',
          'do-while hanya untuk angka',
        ],
        correct_answer: { value: 'do-while menjalankan blok minimal satu kali sebelum mengecek kondisi' },
        explanation: 'Karena pengecekan kondisi do-while berada di akhir blok, isi blok pasti tereksekusi sekali.',
      },
      {
        id: 20,
        type: 'PREDICT_OUTPUT',
        prompt: 'Berapa kali body loop berikut mencetak teks?',
        code_snippet: 'int i = 0;\nwhile (i < 3) {\n    System.out.println("loop");\n    i++;\n}',
        options_json: ['3 kali', '2 kali', '4 kali', 'Tak berhenti'],
        correct_answer: { value: '3 kali' },
        explanation: 'i bernilai 0, 1, 2 — tiga iterasi sebelum kondisi menjadi false.',
      },
    ],
  },
  10: {
    id: 10,
    unit_id: 1,
    title: 'Perulangan for & Nested Loop',
    summary_md:
      '### for\nfor (init; kondisi; update) — cocok saat jumlah iterasi diketahui.\n\n### Nested Loop\nLoop di dalam loop; loop terdalam menyelesaikan satu putaran penuh untuk setiap iterasi loop luar (mis. pola bintang atau tabel).',
    code_example:
      'for (int i = 1; i <= 3; i++) {\n    System.out.println("Iterasi ke-" + i);\n}\n\nfor (int baris = 1; baris <= 3; baris++) {\n    for (int kolom = 1; kolom <= baris; kolom++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 21,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari loop berikut?',
        code_snippet: 'for (int i = 0; i < 3; i++) {\n    System.out.print(i);\n}',
        options_json: ['012', '123', '0 1 2 dengan spasi', '0123'],
        correct_answer: { value: '012' },
        explanation: 'Loop berjalan untuk i = 0, 1, 2 dan print tanpa newline menuliskannya berurutan.',
      },
      {
        id: 22,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi operator perbandingan agar loop berjalan tepat 3 kali:',
        code_snippet: 'for (int i = 0; i ___ 3; i++) { }',
        options_json: ['<', '<=', '>', '=='],
        correct_answer: { value: '<' },
        explanation: 'i mulai 0; dengan i < 3 blok berjalan saat i = 0, 1, 2.',
      },
    ],
  },
  11: {
    id: 11,
    unit_id: 1,
    title: 'Break & Continue',
    summary_md:
      '### Break & Continue\n• break menghentikan loop (atau switch) sepenuhnya.\n• continue melewati sisa iterasi saat ini dan langsung lanjut ke iterasi berikutnya.',
    code_example:
      'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    System.out.println(i);\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 23,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    System.out.println(i);\n}',
        options_json: ['1 lalu 2', '1, 2, dan 4', '1 sampai 4', '1 sampai 5'],
        correct_answer: { value: '1 lalu 2' },
        explanation: 'Angka 3 dilewati continue; ketika i == 5 break menghentikan loop sebelum mencetak.',
      },
      {
        id: 24,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Keyword manakah yang melewati sisa iterasi saat ini lalu lanjut ke iterasi berikutnya?',
        code_snippet: null,
        options_json: ['continue', 'break', 'return', 'skip'],
        correct_answer: { value: 'continue' },
        explanation: 'continue melompati sisa body loop untuk iterasi tersebut, sedangkan break menghentikan loop.',
      },
    ],
  },
  12: {
    id: 12,
    unit_id: 1,
    title: 'Array 1 Dimensi',
    summary_md:
      '### Array\nArray menyimpan kumpulan data bertipe sama dengan indeks mulai dari 0.\n\n• Deklarasi: int[] angka = new int[3]; atau langsung int[] angka = {10, 20, 30};\n• angka.length adalah field panjang array.\n• Mengakses indeks di luar batas melempar ArrayIndexOutOfBoundsException.',
    code_example:
      'int[] angka = {10, 20, 30};\nSystem.out.println(angka.length);\nSystem.out.println(angka[0]);\nangka[1] = 99;\nfor (int i = 0; i < angka.length; i++) {\n    System.out.println(angka[i]);\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 25,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa nilai yang dicetak oleh kode berikut?',
        code_snippet: 'int[] arr = {4, 7, 9};\nSystem.out.println(arr[1]);',
        options_json: ['7', '4', '9', 'ArrayIndexOutOfBoundsException'],
        correct_answer: { value: '7' },
        explanation: 'Indeks array di Java dimulai dari 0, jadi arr[1] adalah elemen kedua yaitu 7.',
      },
      {
        id: 26,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Properti apa yang digunakan untuk mengetahui panjang sebuah array di Java?',
        code_snippet: null,
        options_json: ['arr.length', 'arr.length()', 'arr.size()', 'arr.count'],
        correct_answer: { value: 'arr.length' },
        explanation: 'Pada array Java, length adalah field (tanpa tanda kurung), berbeda dengan String.length().',
      },
    ],
  },
  13: {
    id: 13,
    unit_id: 1,
    title: 'Array Multidimensi',
    summary_md:
      '### Array 2D\nArray multidimensi adalah array dari array:\n\n• int[][] matriks = new int[2][3]; — 2 baris 3 kolom.\n• Inisialisasi langsung: int[][] m = {{1,2},{3,4}};\n• Akses m[baris][kolom]; panjang baris m.length, panjang kolom m[0].length.',
    code_example:
      'int[][] m = {{1, 2}, {3, 4}};\nSystem.out.println(m[1][0]);\nSystem.out.println(m.length);\nSystem.out.println(m[0].length);\n\nfor (int b = 0; b < m.length; b++) {\n    for (int k = 0; k < m[b].length; k++) {\n        System.out.print(m[b][k] + " ");\n    }\n    System.out.println();\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 27,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet: 'int[][] m = {{1, 2}, {3, 4}};\nSystem.out.println(m[1][0]);',
        options_json: ['3', '4', '2', '1'],
        correct_answer: { value: '3' },
        explanation: 'm[1][0] adalah elemen baris kedua (indeks 1) kolom pertama (indeks 0) yaitu 3.',
      },
      {
        id: 28,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Untuk array int[][] grid = new int[4][6];, berapa nilai grid.length?',
        code_snippet: null,
        options_json: ['4', '6', '24', '0'],
        correct_answer: { value: '4' },
        explanation: 'Pada array 2D, length di level pertama menghitung jumlah baris (array luar).',
      },
    ],
  },
  14: {
    id: 14,
    unit_id: 1,
    title: 'Method, Parameter & Return',
    summary_md:
      '### Method\nMethod adalah blok kode yang dapat dipanggil ulang.\n\n• Gunakan void jika method tidak mengembalikan nilai.\n• Tentukan tipe return (int, String, dll.) dan gunakan keyword return jika mengembalikan hasil.\n• Parameter adalah input method; argumen adalah nilai yang dikirim saat memanggilnya.',
    code_example:
      'public static int tambah(int a, int b) {\n    return a + b;\n}\n\npublic static void sapa(String nama) {\n    System.out.println("Halo, " + nama);\n}\n\npublic static void main(String[] args) {\n    int hasil = tambah(3, 4);\n    System.out.println(hasil);\n    sapa("Budi");\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 29,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Keyword apa yang dipakai pada deklarasi method jika method tersebut TIDAK mengembalikan nilai?',
        code_snippet: null,
        options_json: ['void', 'null', 'empty', 'return'],
        correct_answer: { value: 'void' },
        explanation: 'void menandakan method tidak memiliki return value.',
      },
      {
        id: 30,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk mengembalikan hasil perhitungan dari method:',
        code_snippet: 'int kali(int a, int b) {\n    ___ a * b;\n}',
        options_json: ['return', 'yield', 'output', 'send'],
        correct_answer: { value: 'return' },
        explanation: 'Keyword return menghentikan method dan mengirimkan nilai kembali ke pemanggil.',
      },
    ],
  },
  15: {
    id: 15,
    unit_id: 1,
    title: 'Method Overloading & Rekursi',
    summary_md:
      '### Overloading\nBeberapa method boleh bernama sama selama daftar parameternya berbeda (jumlah atau tipe).\n\n### Rekursi\nMethod yang memanggil dirinya sendiri. Wajib punya base case agar berhenti; tanpa itu terjadi StackOverflowError.',
    code_example:
      'static int jumlah(int a, int b) { return a + b; }\nstatic double jumlah(double a, double b) { return a + b; }\nstatic int jumlah(int a, int b, int c) { return a + b + c; }\n\nstatic int faktorial(int n) {\n    if (n <= 1) return 1;\n    return n * faktorial(n - 1);\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 31,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Syarat apa yang membuat method overloading sah di Java?',
        code_snippet: null,
        options_json: [
          'Nama sama tetapi jumlah atau tipe parameternya berbeda',
          'Nama sama dan parameter sama, hanya return type berbeda',
          'Nama method harus berbeda',
          'Harus ditandai keyword overload',
        ],
        correct_answer: { value: 'Nama sama tetapi jumlah atau tipe parameternya berbeda' },
        explanation: 'Perbedaan return type saja tidak cukup untuk overloading.',
      },
      {
        id: 32,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa hasil dari faktorial(4) pada method rekursif berikut?',
        code_snippet: 'static int faktorial(int n) {\n    if (n <= 1) return 1;\n    return n * faktorial(n - 1);\n}',
        options_json: ['24', '10', '4', 'Error'],
        correct_answer: { value: '24' },
        explanation: '4 x 3 x 2 x 1 = 24; base case mengembalikan 1 saat n <= 1.',
      },
    ],
  },
  16: {
    id: 16,
    unit_id: 2,
    title: 'String & Method Pentingnya',
    summary_md:
      '### String di Java\nString adalah object yang merepresentasikan kumpulan karakter.\n\n• equals() untuk membandingkan ISI string, bukan operator == yang membandingkan referensi memori.\n• length() jumlah karakter, charAt(i) karakter indeks ke-i, indexOf(x) posisi pertama x.\n• substring(a, b) memotong dari indeks a sampai sebelum b.\n• toUpperCase()/toLowerCase(), trim(), replace(a, b), split(" ").',
    code_example:
      'String nama = "Java";\nSystem.out.println(nama.length());\nSystem.out.println(nama.charAt(0));\nSystem.out.println(nama.substring(1, 3));\nSystem.out.println(nama.toUpperCase());\n\nString a = new String("Java");\nSystem.out.println(a.equals(nama));',
    xp_reward: 20,
    challenges: [
      {
        id: 33,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Cara manakah yang BENAR untuk membandingkan isi dua String di Java?',
        code_snippet: null,
        options_json: ['s1.equals(s2)', 's1 == s2', 's1.compare(s2)', 's1 = s2'],
        correct_answer: { value: 's1.equals(s2)' },
        explanation: 'Operator == membandingkan referensi object, sedangkan equals() membandingkan isi karakternya.',
      },
      {
        id: 34,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet: 'String s = "Belajar";\nSystem.out.println(s.substring(0, 3));',
        options_json: ['Bel', 'Bela', 'ela', 'Error'],
        correct_answer: { value: 'Bel' },
        explanation: 'substring(0, 3) mengambil karakter indeks 0, 1, dan 2 (indeks akhir bersifat exclusive).',
      },
      {
        id: 35,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi method untuk mengambil jumlah karakter pada sebuah String:',
        code_snippet: 'String s = "OOP";\nSystem.out.println(s.___());',
        options_json: ['length()', 'length', 'size', 'count'],
        correct_answer: { value: 'length()' },
        explanation: 'Pada String, panjang diambil dengan method length() — berbeda dengan array yang memakai field length.',
      },
    ],
  },
  17: {
    id: 17,
    unit_id: 2,
    title: 'StringBuilder & Immutability',
    summary_md:
      '### String itu Immutable\nObject String di Java TIDAK bisa diubah (immutable). Setiap operasi penyambungan membuat object String baru sehingga boros memori di dalam loop.\n\nStringBuilder adalah solusinya:\n• append(...) menambah konten tanpa membuat object baru terus-menerus.\n• reverse() membalik isi.\n• toString() mengonversi hasil akhir menjadi String.',
    code_example:
      'StringBuilder sb = new StringBuilder();\nsb.append("Go");\nsb.append("Java");\nsb.append("!");\nSystem.out.println(sb.toString());\nSystem.out.println(sb.reverse().toString());',
    xp_reward: 20,
    challenges: [
      {
        id: 36,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Mengapa lebih baik memakai StringBuilder daripada operator + saat menyambung string di dalam loop?',
        code_snippet: null,
        options_json: [
          'String immutable, penggabungan berulang membuat banyak object baru sehingga boros memori',
          'StringBuilder otomatis membuat string menjadi uppercase',
          'Operator + tidak bisa dipakai untuk String',
          'StringBuilder membuat hasil penggabungan terenkripsi',
        ],
        correct_answer: {
          value: 'String immutable, penggabungan berulang membuat banyak object baru sehingga boros memori',
        },
        explanation:
          'Karena String immutable, operasi + di loop menghasilkan object baru tiap iterasi; StringBuilder memodifikasi buffer yang sama.',
      },
      {
        id: 37,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'StringBuilder sb = new StringBuilder("AB");\nsb.append("CD");\nSystem.out.println(sb.toString());',
        options_json: ['ABCD', 'AB', 'CD', 'Error kompilasi'],
        correct_answer: { value: 'ABCD' },
        explanation: 'append menambahkan CD setelah AB di buffer yang sama, lalu toString mengembalikan ABCD.',
      },
    ],
  },
  18: {
    id: 18,
    unit_id: 2,
    title: 'Input Keyboard dengan Scanner',
    summary_md:
      '### Kelas Scanner\njava.util.Scanner dipakai untuk membaca input dari pengguna lewat konsol.\n\n• new Scanner(System.in) membaca dari keyboard.\n• nextLine() membaca satu baris teks.\n• nextInt() / nextDouble() membaca angka.\n• Panggil close() saat selesai agar resource terbebas.',
    code_example:
      'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Nama: ");\n        String nama = sc.nextLine();\n        System.out.print("Umur: ");\n        int umur = sc.nextInt();\n        System.out.println("Halo " + nama + ", umur " + umur);\n        sc.close();\n    }\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 38,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi sumber input agar Scanner membaca dari keyboard:',
        code_snippet: 'Scanner sc = new Scanner(___);',
        options_json: ['System.in', 'System.out', 'keyboard', 'Console.in'],
        correct_answer: { value: 'System.in' },
        explanation: 'System.in adalah stream input standar (keyboard), sedangkan System.out adalah stream output.',
      },
      {
        id: 39,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Method Scanner manakah yang tepat untuk membaca satu baris teks penuh dari pengguna?',
        code_snippet: null,
        options_json: ['nextLine()', 'nextInt()', 'readLine()', 'getText()'],
        correct_answer: { value: 'nextLine()' },
        explanation: 'nextLine() membaca seluruh baris hingga tombol Enter ditekan.',
      },
    ],
  },
  19: {
    id: 19,
    unit_id: 2,
    title: 'Math, Casting & Wrapper Class',
    summary_md:
      '### Kelas Math\n• Math.max(a, b) / Math.min(a, b) — nilai terbesar/terkecil.\n• Math.sqrt(x) — akar kuadrat, Math.pow(a, b) — pangkat.\n• Math.abs(x) — nilai absolut.\n• Math.random() — angka acak antara 0.0 (inklusif) dan 1.0 (eksklusif).\n\n### Casting\n• Implisit: int otomatis naik ke double.\n• Eksplisit: (int) 9.99 memotong desimal menjadi 9 (tidak dibulatkan).\n\n### Wrapper Class\nInteger.parseInt("42") dan Double.parseDouble("3.14") mengonversi teks menjadi angka.',
    code_example:
      'System.out.println(Math.max(7, 3));\nSystem.out.println(Math.sqrt(25));\nSystem.out.println(Math.abs(-8));\nSystem.out.println((int) (Math.random() * 6) + 1);\n\ndouble harga = 9.99;\nint bulat = (int) harga;\nSystem.out.println(bulat);\n\nint umur = Integer.parseInt("42");\nSystem.out.println(umur + 1);',
    xp_reward: 25,
    challenges: [
      {
        id: 40,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa hasil casting berikut?',
        code_snippet: 'double harga = 9.99;\nint bulat = (int) harga;\nSystem.out.println(bulat);',
        options_json: ['9', '10', '9.99', 'Error kompilasi'],
        correct_answer: { value: '9' },
        explanation: 'Casting double ke int memotong bagian desimal (truncation), bukan membulatkan ke 10.',
      },
      {
        id: 41,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi method wrapper untuk mengubah teks "25" menjadi int:',
        code_snippet: 'int umur = Integer.___("25");',
        options_json: ['parseInt', 'parse', 'valueOf', 'toInt'],
        correct_answer: { value: 'parseInt' },
        explanation: 'Integer.parseInt(String) mengonversi teks numerik menjadi primitif int.',
      },
      {
        id: 42,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Rentang nilai apa yang dikembalikan Math.random()?',
        code_snippet: null,
        options_json: [
          'Acak antara 0.0 (inklusif) dan 1.0 (eksklusif)',
          'Acak antara 0 dan 100',
          'Selalu bilangan bulat',
          'Acak antara -1.0 dan 1.0',
        ],
        correct_answer: { value: 'Acak antara 0.0 (inklusif) dan 1.0 (eksklusif)' },
        explanation: 'Math.random() mengembalikan double >= 0.0 dan < 1.0.',
      },
    ],
  },
  20: {
    id: 20,
    unit_id: 3,
    title: 'Class, Object & Constructor',
    summary_md:
      '### Class & Object\n• Class adalah cetak biru (blueprint) yang mendefinisikan atribut (field) dan perilaku (method).\n• Object adalah instansiasi nyata dari class menggunakan keyword new.\n• Constructor memiliki nama yang sama dengan class, tanpa tipe return, dan otomatis dipanggil saat object dibuat.',
    code_example:
      'class Mobil {\n    String merk;\n\n    Mobil(String merk) {\n        this.merk = merk;\n    }\n\n    void info() {\n        System.out.println("Mobil " + merk);\n    }\n}\n\nMobil m = new Mobil("Toyota");\nm.info();',
    xp_reward: 25,
    challenges: [
      {
        id: 43,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk membuat object baru dari class Mahasiswa:',
        code_snippet: 'Mahasiswa mhs = ___ Mahasiswa("Sinta");',
        options_json: ['new', 'create', 'alloc', 'this'],
        correct_answer: { value: 'new' },
        explanation: 'Keyword new mengalokasikan memori dan memanggil constructor untuk membuat object baru.',
      },
      {
        id: 44,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa fungsi keyword this di dalam constructor Java?',
        code_snippet: 'this.merk = merk;',
        options_json: [
          'Merujuk ke atribut/instance milik object saat ini',
          'Memanggil class parent',
          'Menghapus object dari memori',
          'Membuat variabel menjadi static',
        ],
        correct_answer: { value: 'Merujuk ke atribut/instance milik object saat ini' },
        explanation: 'this membedakan field milik object dengan parameter lokal yang namanya sama.',
      },
      {
        id: 45,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Pernyataan manakah yang BENAR tentang constructor?',
        code_snippet: null,
        options_json: [
          'Namanya wajib sama dengan nama class dan tidak memiliki tipe return',
          'Wajib mengembalikan nilai',
          'Hanya boleh ada satu per class',
          'Dipanggil manual setelah object dibuat',
        ],
        correct_answer: { value: 'Namanya wajib sama dengan nama class dan tidak memiliki tipe return' },
        explanation: 'Constructor otomatis dipanggil oleh new dan tidak mendeklarasikan tipe return.',
      },
    ],
  },
  21: {
    id: 21,
    unit_id: 3,
    title: 'Instance vs Static Member',
    summary_md:
      '### static\nMember static dimiliki OLEH CLASS, bukan per object:\n\n• Field static nilainya berbagi untuk semua instance (counter global).\n• Method static dipanggil lewat nama class, mis. Math.sqrt(...), dan tidak bisa mengakses field instance.\n• Method main sendiri static agar bisa dipanggil JVM tanpa membuat object.',
    code_example:
      'class Mahasiswa {\n    static int jumlah = 0;\n    String nama;\n\n    Mahasiswa(String nama) {\n        this.nama = nama;\n        jumlah++;\n    }\n}\n\nMahasiswa a = new Mahasiswa("Budi");\nMahasiswa b = new Mahasiswa("Ani");\nSystem.out.println(Mahasiswa.jumlah);',
    xp_reward: 25,
    challenges: [
      {
        id: 46,
        type: 'PREDICT_OUTPUT',
        prompt: 'Berapa output program berikut setelah dua object Mahasiswa dibuat?',
        code_snippet:
          'static int jumlah = 0;\nMahasiswa(String nama) { jumlah++; }\n\nMahasiswa a = new Mahasiswa("Budi");\nMahasiswa b = new Mahasiswa("Ani");\nSystem.out.println(Mahasiswa.jumlah);',
        options_json: ['2', '1', '0', 'Error'],
        correct_answer: { value: '2' },
        explanation: 'Field static berbagi satu lokasi memori, jadi constructor yang berjalan dua kali menaikkan nilai menjadi 2.',
      },
      {
        id: 47,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Mengapa method main harus static?',
        code_snippet: null,
        options_json: [
          'Agar JVM bisa memanggilnya tanpa membuat object terlebih dahulu',
          'Agar bisa mengembalikan nilai',
          'Agar bisa diwarisi class lain',
          'Agar tidak boleh memiliki parameter',
        ],
        correct_answer: { value: 'Agar JVM bisa memanggilnya tanpa membuat object terlebih dahulu' },
        explanation: 'Eksekusi program dimulai sebelum ada object apa pun, sehingga entry point harus berada di level class.',
      },
    ],
  },
  22: {
    id: 22,
    unit_id: 3,
    title: 'Access Modifier (public, private, protected, default)',
    summary_md:
      '### Access Modifier\nTingkat jangkauan member dari paling terbuka ke paling tertutup:\n\n• public — dapat diakses dari mana saja.\n• protected — class itu sendiri, package yang sama, dan subclass.\n• tanpa modifier (package-private) — hanya class dalam package yang sama.\n• private — hanya di dalam class itu sendiri.\n\nKombinasi dengan encapsulation menjaga integritas data.',
    code_example:
      'public class Rekening {\n    public String pemilik;\n    protected String cabang;\n    String catatanInternal;\n    private double saldo;\n\n    private void validasi() { }\n\n    public double getSaldo() {\n        return saldo;\n    }\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 48,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Access modifier manakah yang membatasi atribut agar hanya bisa diakses di dalam class itu sendiri?',
        code_snippet: null,
        options_json: ['private', 'public', 'protected', 'default'],
        correct_answer: { value: 'private' },
        explanation: 'private mencegah akses langsung dari luar class sehingga integritas data terjaga.',
      },
      {
        id: 49,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Modifier protected dapat diakses oleh siapa saja?',
        code_snippet: null,
        options_json: [
          'Class itu sendiri, class se-package, dan subclass',
          'Semua class di mana saja',
          'Hanya subclass di package berbeda',
          'Hanya class utama',
        ],
        correct_answer: { value: 'Class itu sendiri, class se-package, dan subclass' },
        explanation: 'protected menambahkan akses subclass di atas jangkauan package-private.',
      },
    ],
  },
  23: {
    id: 23,
    unit_id: 3,
    title: 'Encapsulation (private, Getter & Setter)',
    summary_md:
      '### Encapsulation\nEncapsulation membungkus data agar tidak dimodifikasi sembarangan dari luar class.\n\n• Tandai atribut sensitif sebagai private.\n• Sediakan method public Getter (get...) dan Setter (set...) untuk kontrol akses dan validasi.',
    code_example:
      'class Akun {\n    private double saldo;\n\n    public double getSaldo() {\n        return saldo;\n    }\n\n    public void setSaldo(double saldo) {\n        if (saldo >= 0) this.saldo = saldo;\n    }\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 50,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa yang terjadi jika kita mencoba mengakses akun.saldo secara langsung dari class lain?',
        code_snippet: 'Akun akun = new Akun();\nSystem.out.println(akun.saldo);',
        options_json: [
          'Error kompilasi karena saldo bersifat private',
          'Mencetak 0.0',
          'Mencetak null',
          'Berjalan normal tanpa error',
        ],
        correct_answer: { value: 'Error kompilasi karena saldo bersifat private' },
        explanation: 'Field private hanya dapat diakses melalui method public seperti getSaldo().',
      },
      {
        id: 51,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa manfaat utama menyediakan setter dibanding field public?',
        code_snippet: null,
        options_json: [
          'Bisa menambahkan validasi sebelum nilai disimpan',
          'Field menjadi lebih cepat diakses',
          'Data otomatis tersimpan ke database',
          'Class tidak butuh constructor',
        ],
        correct_answer: { value: 'Bisa menambahkan validasi sebelum nilai disimpan' },
        explanation: 'Setter adalah gerbang tunggal untuk memodifikasi state sehingga aturan bisnis bisa ditegakkan.',
      },
    ],
  },
  24: {
    id: 24,
    unit_id: 3,
    title: 'Keyword this & Constructor Overloading',
    summary_md:
      '### this\n• this.field merujuk atribut object saat ini.\n• this(...) memanggil constructor lain dalam class yang sama (harus di baris pertama).\n\n### Constructor Overloading\nClass boleh punya beberapa constructor dengan parameter berbeda; satu versi biasanya mendelegasikan ke versi lengkap.',
    code_example:
      'class Buku {\n    private String judul;\n    private int halaman;\n\n    Buku(String judul) {\n        this(judul, 100);\n    }\n\n    Buku(String judul, int halaman) {\n        this.judul = judul;\n        this.halaman = halaman;\n    }\n}\n\nBuku b = new Buku("Java Dasar");',
    xp_reward: 25,
    challenges: [
      {
        id: 52,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa fungsi pemanggilan this(judul, 100) di dalam constructor?',
        code_snippet: 'Buku(String judul) {\n    this(judul, 100);\n}',
        options_json: [
          'Memanggil constructor lain milik class yang sama',
          'Membuat object baru',
          'Memanggil constructor superclass',
          'Menghapus parameter',
        ],
        correct_answer: { value: 'Memanggil constructor lain milik class yang sama' },
        explanation: 'this(...) adalah delegasi antar constructor dalam satu class; panggilan super(...) memanggil constructor parent.',
      },
      {
        id: 53,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi referensi ke field judul milik object saat ini:',
        code_snippet: 'Buku(String judul) {\n    ___.judul = judul;\n}',
        options_json: ['this', 'self', 'super', 'it'],
        correct_answer: { value: 'this' },
        explanation: 'this membedakan field instance dari parameter yang bernama sama.',
      },
    ],
  },
  25: {
    id: 25,
    unit_id: 3,
    title: 'Inheritance & Keyword super',
    summary_md:
      '### Inheritance\nInheritance (extends) memungkinkan subclass mewarisi atribut dan method dari superclass. Java hanya mendukung single inheritance untuk class.\n\n• super(...) memanggil constructor superclass (harus di baris pertama constructor subclass).\n• super.method() memanggil versi method milik superclass.',
    code_example:
      'class Pegawai {\n    String nama;\n    Pegawai(String nama) { this.nama = nama; }\n    void gajiPokok() { System.out.println("Gaji dasar"); }\n}\n\nclass Manager extends Pegawai {\n    Manager(String nama) {\n        super(nama);\n    }\n    void gajiPokok() {\n        super.gajiPokok();\n        System.out.println("Plus tunjangan");\n    }\n}',
    xp_reward: 30,
    challenges: [
      {
        id: 54,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk mewarisi sifat dari class Pegawai:',
        code_snippet: 'class Manager ___ Pegawai { }',
        options_json: ['extends', 'implements', 'inherits', 'super'],
        correct_answer: { value: 'extends' },
        explanation: 'Java menggunakan keyword extends untuk pewarisan antar class.',
      },
      {
        id: 55,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'class A {\n    void hi() { System.out.println("A"); }\n}\nclass B extends A {\n    void hi() {\n        super.hi();\n        System.out.println("B");\n    }\n}\nnew B().hi();',
        options_json: ['A lalu B (dua baris)', 'B saja', 'A saja', 'Error kompilasi'],
        correct_answer: { value: 'A lalu B (dua baris)' },
        explanation: 'super.hi() menjalankan implementasi superclass lebih dulu, lalu method subclass mencetak B.',
      },
    ],
  },
  26: {
    id: 26,
    unit_id: 3,
    title: 'Polymorphism & Method Overriding',
    summary_md:
      '### Polymorphism\n• Overriding: subclass menyediakan versi baru method warisan dengan signature sama.\n• Tandai @Override agar compiler memeriksa kebenaran signature.\n• Dynamic dispatch: tipe reference menentukan compile-time, tipe object menentukan method yang dijalankan saat runtime.',
    code_example:
      'class Hewan {\n    void suara() { System.out.println("..."); }\n}\n\nclass Kucing extends Hewan {\n    @Override\n    void suara() { System.out.println("Meong!"); }\n}\n\nHewan h = new Kucing();\nh.suara();',
    xp_reward: 30,
    challenges: [
      {
        id: 56,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari pemanggilan polymorphic berikut?',
        code_snippet: 'Hewan h = new Kucing();\nh.suara();',
        options_json: ['Meong!', '...', 'Error kompilasi', 'null'],
        correct_answer: { value: 'Meong!' },
        explanation: 'Runtime polymorphism (dynamic dispatch) memanggil implementasi suara() milik object Kucing.',
      },
      {
        id: 57,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa manfaat anotasi @Override pada method subclass?',
        code_snippet: null,
        options_json: [
          'Compiler memastikan method benar-benar menimpa method superclass',
          'Membuat method berjalan lebih cepat',
          'Mengizinkan perubahan nama method',
          'Mengubah method menjadi static',
        ],
        correct_answer: { value: 'Compiler memastikan method benar-benar menimpa method superclass' },
        explanation: 'Jika signature tidak cocok, @Override memicu error kompilasi alih-alih membuat method baru tak sengaja.',
      },
    ],
  },
  27: {
    id: 27,
    unit_id: 3,
    title: 'Overloading vs Overriding',
    summary_md:
      '### Dua Jenis Polimorfisme\n• Overloading (compile-time): nama method sama, parameter berbeda dalam satu class.\n• Overriding (runtime): method warisan ditulis ulang dengan signature sama di subclass.\n\nOverload diselesaikan saat kompilasi; override diselesaikan saat program berjalan.',
    code_example:
      'class Kalkulator {\n    int hitung(int a, int b) { return a + b; }\n    int hitung(int a, int b, int c) { return a + b + c; }\n}\n\nclass Hewan {\n    void suara() { System.out.println("..."); }\n}\nclass Anjing extends Hewan {\n    @Override\n    void suara() { System.out.println("Guk!"); }\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 58,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Mana pasangan yang tepat antara istilah dan waktunya terikat?',
        code_snippet: null,
        options_json: [
          'Overloading terikat saat kompilasi, overriding saat runtime',
          'Overloading terikat saat runtime, overriding saat kompilasi',
          'Keduanya terikat saat kompilasi',
          'Keduanya terikat saat runtime',
        ],
        correct_answer: { value: 'Overloading terikat saat kompilasi, overriding saat runtime' },
        explanation: 'Signature overload dipilih compiler; method override dipilih berdasarkan tipe object saat berjalan.',
      },
      {
        id: 59,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Manakah yang BUKAN syarat overriding yang sah?',
        code_snippet: null,
        options_json: [
          'Mengubah nama method menjadi berbeda',
          'Signature parameter tetap sama',
          'Tipe return sama (atau covariant)',
          'Akses tidak boleh lebih sempit dari superclass',
        ],
        correct_answer: { value: 'Mengubah nama method menjadi berbeda' },
        explanation: 'Mengubah nama atau parameter berarti membuat method baru (bisa menjadi overload), bukan override.',
      },
    ],
  },
  28: {
    id: 28,
    unit_id: 3,
    title: 'Object Casting & instanceof',
    summary_md:
      '### Casting Object\n• Upcasting otomatis: Hewan h = new Kucing();\n• Downcasting manual: Kucing k = (Kucing) h; — gagal runtime bila object bukan Kucing (ClassCastException).\n\n### instanceof\nh instanceof Kucing mengembalikan true bila object memang bertipe tersebut (atau subtype-nya), aman dipakai sebelum downcast.',
    code_example:
      'Hewan h = new Kucing();\n\nif (h instanceof Kucing) {\n    Kucing k = (Kucing) h;\n    k.meong();\n}\n\nSystem.out.println(h instanceof Hewan);\nSystem.out.println(h instanceof Anjing);',
    xp_reward: 25,
    challenges: [
      {
        id: 60,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dua baris terakhir berikut jika h adalah object Kucing?',
        code_snippet:
          'Hewan h = new Kucing();\nSystem.out.println(h instanceof Hewan);\nSystem.out.println(h instanceof Anjing);',
        options_json: ['true lalu false', 'true lalu true', 'false lalu false', 'Error kompilasi'],
        correct_answer: { value: 'true lalu false' },
        explanation: 'Kucing adalah subclass Hewan, tetapi object Kucing bukan Anjing.',
      },
      {
        id: 61,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Kapan downcasting (Kucing) h berisiko melempar ClassCastException?',
        code_snippet: null,
        options_json: [
          'Saat object yang dirujuk h sebenarnya bukan Kucing atau subtype-nya',
          'Saat h dideklarasikan bertipe Kucing',
          'Setiap kali memakai instanceof',
          'Tidak pernah berisiko',
        ],
        correct_answer: { value: 'Saat object yang dirujuk h sebenarnya bukan Kucing atau subtype-nya' },
        explanation: 'Tipe reference boleh diturunkan hanya jika object runtime-nya kompatibel; itulah gunanya cek instanceof.',
      },
    ],
  },
  29: {
    id: 29,
    unit_id: 3,
    title: 'Abstract Class',
    summary_md:
      '### Abstract Class\nabstract class adalah cetak biru setengah jadi:\n\n• Tidak bisa diinstansiasi langsung dengan new.\n• Boleh berisi method abstrak (tanpa body) dan method konkret.\n• Tetap boleh memiliki constructor dan field untuk diwarisi subclass.',
    code_example:
      'abstract class BangunDatar {\n    abstract double luas();\n\n    void info() {\n        System.out.println("Bangun dengan luas " + luas());\n    }\n}\n\nclass Persegi extends BangunDatar {\n    double sisi;\n    Persegi(double sisi) { this.sisi = sisi; }\n\n    @Override\n    double luas() { return sisi * sisi; }\n}',
    xp_reward: 30,
    challenges: [
      {
        id: 62,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Manakah pernyataan yang BENAR tentang abstract class di Java?',
        code_snippet: null,
        options_json: [
          'Tidak dapat dibuat object-nya langsung dengan keyword new',
          'Tidak boleh memiliki constructor sama sekali',
          'Semua method di dalamnya wajib static',
          'Satu class bisa extends banyak abstract class sekaligus',
        ],
        correct_answer: { value: 'Tidak dapat dibuat object-nya langsung dengan keyword new' },
        explanation: 'Abstract class hanya berfungsi sebagai cetak biru dasar bagi subclass-nya dan tidak bisa diinstansiasi langsung.',
      },
      {
        id: 63,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword agar class tidak bisa diinstansiasi dan boleh punya method tanpa body:',
        code_snippet: '___ class BangunDatar {\n    abstract double luas();\n}',
        options_json: ['abstract', 'static', 'final', 'sealed'],
        correct_answer: { value: 'abstract' },
        explanation: 'Keyword abstract pada class mengaktifkan perilaku khusus tersebut.',
      },
    ],
  },
  30: {
    id: 30,
    unit_id: 3,
    title: 'Interface',
    summary_md:
      '### Interface\nInterface adalah kontrak perilaku murni:\n\n• Method-nya secara implisit public abstract (Java 8+ juga boleh default dan static).\n• Class menerapkannya dengan implements dan wajib menyediakan semua method kontrak.\n• Satu class boleh mengimplementasikan BANYAK interface sekaligus — jalan keluar dari single inheritance.',
    code_example:
      'interface BisaTerbang {\n    void terbang();\n}\n\ninterface BisaBernapas {\n    void bernapas();\n}\n\nclass Burung implements BisaTerbang, BisaBernapas {\n    public void terbang() {\n        System.out.println("Burung terbang tinggi!");\n    }\n    public void bernapas() {\n        System.out.println("Tarik napas");\n    }\n}',
    xp_reward: 30,
    challenges: [
      {
        id: 64,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword agar class PembayaranQris menerapkan kontrak interface Pembayaran:',
        code_snippet: 'class PembayaranQris ___ Pembayaran { }',
        options_json: ['implements', 'extends', 'abstract', 'uses'],
        correct_answer: { value: 'implements' },
        explanation: 'Class menggunakan implements untuk menerapkan sebuah interface.',
      },
      {
        id: 65,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Manakah keunggulan interface dibanding pewarisan class biasa di Java?',
        code_snippet: null,
        options_json: [
          'Satu class bisa mengimplementasikan banyak interface sekaligus',
          'Interface bisa memiliki constructor',
          'Interface menyimpan state field instance',
          'Interface otomatis mewarisi semua method superclass',
        ],
        correct_answer: { value: 'Satu class bisa mengimplementasikan banyak interface sekaligus' },
        explanation: 'Class Java hanya bisa extends satu class, tetapi implements banyak interface.',
      },
    ],
  },
  31: {
    id: 31,
    unit_id: 3,
    title: 'Enum',
    summary_md:
      '### Enum\nenum mendefinisikan sekumpulan konstanta bernama:\n\n• Anggota enum bersifat public static final otomatis.\n• Cocok untuk status/kategori (mis. level, hari, warna).\n• Bisa dipakai dalam switch dan memiliki method values() serta name().',
    code_example:
      'enum Level { RENDAH, SEDANG, TINGGI }\n\nLevel lv = Level.SEDANG;\n\nswitch (lv) {\n    case RENDAH -> System.out.println("Santai");\n    case SEDANG -> System.out.println("Fokus");\n    case TINGGI -> System.out.println("Sprint");\n}\n\nSystem.out.println(Level.values().length);\nSystem.out.println(lv.name());',
    xp_reward: 25,
    challenges: [
      {
        id: 66,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk mendefinisikan tipe konstanta Level:',
        code_snippet: '___ Level { RENDAH, SEDANG, TINGGI }',
        options_json: ['enum', 'const', 'struct', 'set'],
        correct_answer: { value: 'enum' },
        explanation: 'Java mendefinisikan kumpulan konstanta bernama dengan enum.',
      },
      {
        id: 67,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet: 'enum Level { RENDAH, SEDANG, TINGGI }\nLevel lv = Level.SEDANG;\nSystem.out.println(lv.name());',
        options_json: ['SEDANG', 'Level', '2', 'null'],
        correct_answer: { value: 'SEDANG' },
        explanation: 'name() mengembalikan nama anggota enum sebagai teks.',
      },
    ],
  },
  32: {
    id: 32,
    unit_id: 4,
    title: 'ArrayList — List Dinamis',
    summary_md:
      '### ArrayList\nArray biasa berukuran tetap; ArrayList berukuran DINAMIS dan hanya menyimpan reference type (mis. Integer, String).\n\n• add(x) menambah elemen, get(i) mengambil elemen, remove(i) menghapus.\n• size() mengembalikan jumlah elemen.\n• Bisa diiterasi dengan for-each.',
    code_example:
      'import java.util.ArrayList;\n\nArrayList<String> list = new ArrayList<>();\nlist.add("HTML");\nlist.add("CSS");\nlist.add("Java");\nSystem.out.println(list.size());\nSystem.out.println(list.get(1));\nlist.remove("CSS");\nfor (String item : list) {\n    System.out.println(item);\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 68,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'ArrayList<String> list = new ArrayList<>();\nlist.add("Satu");\nlist.add("Dua");\nlist.add("Tiga");\nSystem.out.println(list.get(2));',
        options_json: ['Tiga', 'Dua', 'Satu', 'IndexOutOfBoundsException'],
        correct_answer: { value: 'Tiga' },
        explanation: 'Indeks ArrayList juga mulai dari 0, sehingga get(2) mengembalikan elemen ketiga yaitu Tiga.',
      },
      {
        id: 69,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi method untuk mengetahui jumlah elemen pada sebuah ArrayList:',
        code_snippet: 'System.out.println(list.___());',
        options_json: ['size', 'length', 'count', 'total'],
        correct_answer: { value: 'size' },
        explanation: 'Collection memakai method size(), bukan field length seperti array.',
      },
    ],
  },
  33: {
    id: 33,
    unit_id: 4,
    title: 'HashMap — Pasangan Key-Value',
    summary_md:
      '### HashMap\nHashMap<K, V> menyimpan data sebagai pasangan key → value dengan pencarian sangat cepat.\n\n• put(k, v) menambah atau MENIMPA nilai lama jika key sudah ada.\n• get(k) mengambil nilai berdasarkan key (mengembalikan null jika tidak ada).\n• containsKey(k) memeriksa keberadaan key.\n• Iterasi entry dengan entrySet() dan getKey()/getValue().',
    code_example:
      'import java.util.HashMap;\n\nHashMap<String, Integer> stok = new HashMap<>();\nstok.put("Kopi", 10);\nstok.put("Teh", 5);\nstok.put("Kopi", 7);\nSystem.out.println(stok.get("Kopi"));\nSystem.out.println(stok.containsKey("Teh"));',
    xp_reward: 25,
    challenges: [
      {
        id: 70,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'HashMap<String, Integer> m = new HashMap<>();\nm.put("x", 1);\nm.put("x", 99);\nSystem.out.println(m.get("x"));',
        options_json: ['99', '1', '100', 'Error saat runtime'],
        correct_answer: { value: '99' },
        explanation: 'Key pada HashMap bersifat unik — put dengan key yang sama akan mengganti value lama.',
      },
      {
        id: 71,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa yang dikembalikan map.get("tidakAda") jika key tersebut tidak ada di dalam HashMap?',
        code_snippet: null,
        options_json: ['null', '0', 'false', 'Melempar exception'],
        correct_answer: { value: 'null' },
        explanation: 'get() mengembalikan null ketika key tidak ditemukan, bukan melempar error.',
      },
    ],
  },
  34: {
    id: 34,
    unit_id: 4,
    title: 'HashSet & Iterator',
    summary_md:
      '### HashSet\nHashSet adalah implementasi Set yang menyimpan nilai UNIK.\n\n• add(x) mengembalikan false bila elemen sudah ada (duplikat diabaikan).\n• contains(x) memeriksa keberadaan elemen; size() menghitung anggota unik.\n\nPerbedaan dengan ArrayList: Set tidak menyimpan duplikat dan tidak menjamin urutan; List berurutan dan boleh duplikat. Iterator atau for-each dipakai untuk menelusuri Set.',
    code_example:
      'import java.util.HashSet;\nimport java.util.Iterator;\n\nHashSet<String> tag = new HashSet<>();\ntag.add("java");\ntag.add("oop");\ntag.add("java");\n\nSystem.out.println(tag.size());\n\nIterator<String> it = tag.iterator();\nwhile (it.hasNext()) {\n    System.out.println(it.next());\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 72,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa nilai yang dicetak oleh kode berikut?',
        code_snippet:
          'HashSet<String> set = new HashSet<>();\nset.add("a");\nset.add("b");\nset.add("a");\nset.add("c");\nSystem.out.println(set.size());',
        options_json: ['3', '4', '2', 'Error saat runtime'],
        correct_answer: { value: '3' },
        explanation: 'Elemen "a" yang kedua adalah duplikat sehingga diabaikan; jumlah anggota unik adalah 3.',
      },
      {
        id: 73,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa perbedaan utama HashSet dibanding ArrayList?',
        code_snippet: null,
        options_json: [
          'HashSet tidak menyimpan duplikat dan tidak menjamin urutan',
          'HashSet selalu lebih lambat daripada ArrayList',
          'HashSet hanya bisa menyimpan angka',
          'ArrayList juga otomatis menghapus duplikat',
        ],
        correct_answer: { value: 'HashSet tidak menyimpan duplikat dan tidak menjamin urutan' },
        explanation: 'Set menuntut keunikan elemen tanpa janji urutan; List menjaga urutan penyisipan dan mengizinkan duplikat.',
      },
    ],
  },
  35: {
    id: 35,
    unit_id: 4,
    title: 'Exception Handling (try-catch-finally)',
    summary_md:
      '### Exception\nException adalah error yang terjadi SAAT RUNTIME. Java menyediakan mekanisme penanganannya:\n\n• try { } membungkus kode yang berisiko error.\n• catch (Exception e) { } menangkap dan menangani error.\n• finally { } SELALU dijalankan, baik error maupun tidak (cocok untuk cleanup).\n• Error umum: ArithmeticException (bagi nol), NullPointerException, ArrayIndexOutOfBoundsException.',
    code_example:
      'public class Main {\n    public static void main(String[] args) {\n        try {\n            int hasil = 10 / 0;\n            System.out.println(hasil);\n        } catch (ArithmeticException e) {\n            System.out.println("Terjadi error: " + e.getMessage());\n        } finally {\n            System.out.println("Program tetap berjalan.");\n        }\n    }\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 74,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'try {\n    System.out.println("A");\n    int x = 5 / 0;\n    System.out.println("B");\n} catch (ArithmeticException e) {\n    System.out.println("C");\n} finally {\n    System.out.println("D");\n}',
        options_json: ['A C D', 'A B D', 'A B C D', 'C D'],
        correct_answer: { value: 'A C D' },
        explanation:
          'A tercetak, lalu 5/0 melempar ArithmeticException sehingga B dilewati, C dijalankan di catch, dan D selalu dijalankan oleh finally.',
      },
      {
        id: 75,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi blok untuk menangkap exception dari kode yang berisiko error:',
        code_snippet: '___ {\n    int x = 10 / 0;\n} catch (Exception e) {\n    System.out.println("Aman");\n}',
        options_json: ['try', 'catch', 'throw', 'finally'],
        correct_answer: { value: 'try' },
        explanation: 'Kode berisiko diletakkan dalam blok try; error ditangkap oleh catch.',
      },
    ],
  },
  36: {
    id: 36,
    unit_id: 4,
    title: 'throw, throws & Custom Exception',
    summary_md:
      '### Melempar Exception\n• throw new IllegalStateException("...") melempar exception secara manual.\n• throws pada signature method menyatakan exception yang mungkin lolos ke pemanggil.\n\n### Custom Exception\nBuat class turunan Exception (checked) atau RuntimeException (unchecked) lalu lempar dengan throw.',
    code_example:
      'class SaldoKurangException extends Exception {\n    SaldoKurangException(String pesan) {\n        super(pesan);\n    }\n}\n\nclass Bank {\n    void tarik(double jumlah) throws SaldoKurangException {\n        if (jumlah > 1000) {\n            throw new SaldoKurangException("Saldo tidak cukup");\n        }\n    }\n}',
    xp_reward: 30,
    challenges: [
      {
        id: 76,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk melempar exception secara manual:',
        code_snippet: '___ new IllegalArgumentException("Nilai negatif");',
        options_json: ['throw', 'throws', 'catch', 'raise'],
        correct_answer: { value: 'throw' },
        explanation: 'throw mengeksekusi pelemparan object exception; throws hanya mendeklarasikannya di signature.',
      },
      {
        id: 77,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa fungsi kata kunci throws pada signature method?',
        code_snippet: 'void tarik(double jumlah) throws SaldoKurangException { }',
        options_json: [
          'Menyatakan bahwa method bisa meneruskan exception tersebut ke pemanggil',
          'Menangkap exception di dalam method',
          'Membuat exception baru otomatis',
          'Mengabaikan exception',
        ],
        correct_answer: { value: 'Menyatakan bahwa method bisa meneruskan exception tersebut ke pemanggil' },
        explanation: 'throws adalah peringatan kontrak bagi pemanggil untuk menangani atau meneruskan lagi (checked exception).',
      },
    ],
  },
  37: {
    id: 37,
    unit_id: 5,
    title: 'Lambda & Functional Interface',
    summary_md:
      '### Ekspresi Lambda (Java 8+)\nLambda adalah cara ringkas menulis anonymous function: (parameter) -> ekspresi.\n\n• Cocok untuk implementasi functional interface (interface dengan tepat satu method abstrak) seperti Runnable atau Comparator.\n• Method reference Kelas::method adalah bentuk lebih ringkas dari lambda.',
    code_example:
      'import java.util.Arrays;\nimport java.util.List;\n\nList<String> nama = Arrays.asList("Budi", "Ani", "Citra");\nnama.sort((a, b) -> a.compareTo(b));\nnama.forEach(n -> System.out.println(n));',
    xp_reward: 30,
    challenges: [
      {
        id: 78,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi operator pembentuk ekspresi lambda:',
        code_snippet: 'Runnable r = () ___ System.out.println("Berjalan");',
        options_json: ['->', '=>', '>>', '::'],
        correct_answer: { value: '->' },
        explanation: 'Java memakai tanda -> untuk memisahkan parameter lambda dengan body-nya.',
      },
      {
        id: 79,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Lambda hanya bisa mengimplementasikan interface dengan syarat tertentu. Apa syaratnya?',
        code_snippet: null,
        options_json: [
          'Memiliki tepat satu method abstrak (functional interface)',
          'Memiliki minimal tiga method',
          'Merupakan interface extends class lain',
          'Semua methodnya sudah static',
        ],
        correct_answer: { value: 'Memiliki tepat satu method abstrak (functional interface)' },
        explanation: 'Lambda memetakan ke satu method abstrak, sehingga hanya functional interface yang bisa diimplementasikan langsung.',
      },
    ],
  },
  38: {
    id: 38,
    unit_id: 5,
    title: 'Stream API (filter, map, collect)',
    summary_md:
      '### Stream API (Java 8+)\nStream memproses data secara deklaratif dan berantai (chaining).\n\n• .stream() mengubah collection menjadi stream.\n• .filter(x -> kondisi) menyaring elemen.\n• .map(x -> transformasi) mengubah tiap elemen.\n• .collect(Collectors.toList()) atau .toList() mengumpulkan hasil.\n• Operasi terminal lain: forEach, count, sum.',
    code_example:
      'import java.util.List;\nimport java.util.stream.Collectors;\n\nList<Integer> angka = List.of(1, 2, 3, 4, 5, 6);\n\nList<Integer> genapKaliDua = angka.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * 2)\n    .collect(Collectors.toList());\n\nSystem.out.println(genapKaliDua);',
    xp_reward: 30,
    challenges: [
      {
        id: 80,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa isi list hasil dari kode berikut?',
        code_snippet:
          'List<Integer> data = List.of(1, 2, 3, 4);\nList<Integer> hasil = data.stream()\n    .filter(n -> n > 2)\n    .map(n -> n * 10)\n    .collect(Collectors.toList());\nSystem.out.println(hasil);',
        options_json: ['[30, 40]', '[10, 20, 30, 40]', '[3, 4]', '[1, 2]'],
        correct_answer: { value: '[30, 40]' },
        explanation: 'filter menyisakan 3 dan 4, lalu map mengalikannya dengan 10 menjadi 30 dan 40.',
      },
      {
        id: 81,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi operasi stream untuk menyaring hanya elemen yang memenuhi kondisi:',
        code_snippet:
          'List<Integer> hasil = angka.stream()\n    .___(n -> n % 2 == 0)\n    .collect(Collectors.toList());',
        options_json: ['filter', 'map', 'forEach', 'sorted'],
        correct_answer: { value: 'filter' },
        explanation: 'filter menerima Predicate untuk memilih elemen yang lolos ke tahap berikutnya.',
      },
    ],
  },
};

// ============================================================
// DAFTAR MATERI (COURSE PICKER).
// Tambahkan course baru di sini + kunci data pada
// FALLBACK_COURSE_DATA agar langsung muncul sebagai pilihan.
// ============================================================
const FALLBACK_COURSES = [
  {
    id: 1,
    slug: 'java-fundamental',
    title: FALLBACK_TREE.title,
    description: FALLBACK_TREE.description,
    icon: FALLBACK_TREE.icon,
    order_index: 1,
  },
];

// Registri data materi per slug. Ketika materi "Algoritma & Struktur Data"
// (atau materi lain) dibuat, cukup tambahkan entry { tree, lessons } baru.
const FALLBACK_COURSE_DATA = {
  'java-fundamental': {
    tree: FALLBACK_TREE,
    lessons: FALLBACK_LESSONS,
  },
};

/**
 * MODE UTAMA: LOKAL DULU.
 * Semua fetch di bawah sengaja "best effort": kalau backend Laravel belum
 * dinyalakan (atau endpoint belum tersambung), data fallback di atas +
 * Zustand (localStorage) tetap membuat alur belajar berjalan penuh.
 * Endpoint backend tinggal disambungkan satu per satu tanpa mengubah UI.
 */

// Token Sanctum opsional (disimpan saat login/register nanti).
const AUTH_TOKEN_KEY = 'goin-auth-token';

function authHeaders() {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem(AUTH_TOKEN_KEY) : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchCourses() {
  try {
    const res = await fetch(`${API_BASE}/courses`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return FALLBACK_COURSES;
  }
}

export async function fetchCourseTree(slug = 'java-fundamental') {
  try {
    const res = await fetch(`${API_BASE}/courses/${slug}/tree`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    return FALLBACK_COURSE_DATA[slug]?.tree ?? FALLBACK_TREE;
  }
}

export async function fetchLesson(id, slug = 'java-fundamental') {
  try {
    const res = await fetch(`${API_BASE}/lessons/${id}`);
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    return json.data;
  } catch {
    const local = FALLBACK_COURSE_DATA[slug]?.lessons ?? FALLBACK_LESSONS;
    return local[id] ?? local[1] ?? Object.values(local)[0];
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
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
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

/**
 * Endpoint leaderboard Laravel (opsional). Mengembalikan null saat offline
 * agar pemanggil bisa menampilkan data lokal atau menyembunyikan panel.
 */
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
