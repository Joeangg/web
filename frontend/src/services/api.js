const API_BASE = '/api/v1';

const FALLBACK_TREE = {
  id: 1,
  slug: 'java-fundamental',
  title: 'Java Fundamental & OOP',
  description:
    'Kuasai dasar-dasar pemrograman Java hingga konsep Object-Oriented Programming (Encapsulation, Inheritance, Polymorphism, Abstraction).',
  icon: 'java:#EA2D2E',
  units: [
    {
      id: 1,
      course_id: 1,
      title: 'Unit 1: Fundamental Java',
      order_index: 1,
      lessons: [
        { id: 1, unit_id: 1, title: 'Struktur Program & Hello World', xp_reward: 15, order_index: 1 },
        { id: 2, unit_id: 1, title: 'Variabel & Tipe Data', xp_reward: 15, order_index: 2 },
        { id: 3, unit_id: 1, title: 'Operator & Percabangan', xp_reward: 20, order_index: 3 },
        { id: 4, unit_id: 1, title: 'Perulangan & Array', xp_reward: 20, order_index: 4 },
      ],
    },
    {
      id: 2,
      course_id: 1,
      title: 'Unit 2: Method & Konsep OOP',
      order_index: 2,
      lessons: [
        { id: 5, unit_id: 2, title: 'Method, Parameter & Return', xp_reward: 20, order_index: 1 },
        { id: 6, unit_id: 2, title: 'Class, Object & Constructor', xp_reward: 25, order_index: 2 },
        { id: 7, unit_id: 2, title: 'Encapsulation (private, Getter & Setter)', xp_reward: 25, order_index: 3 },
        { id: 8, unit_id: 2, title: 'Inheritance & Polymorphism', xp_reward: 30, order_index: 4 },
        { id: 9, unit_id: 2, title: 'Abstraction & Interface', xp_reward: 30, order_index: 5 },
      ],
    },
    {
      id: 3,
      course_id: 1,
      title: 'Unit 3: String, Input & Output',
      order_index: 3,
      lessons: [
        { id: 10, unit_id: 3, title: 'String & Method Pentingnya', xp_reward: 20, order_index: 1 },
        { id: 11, unit_id: 3, title: 'StringBuilder & Immutability', xp_reward: 20, order_index: 2 },
        { id: 12, unit_id: 3, title: 'Input Keyboard dengan Scanner', xp_reward: 20, order_index: 3 },
      ],
    },
    {
      id: 4,
      course_id: 1,
      title: 'Unit 4: Collections & Exception Handling',
      order_index: 4,
      lessons: [
        { id: 13, unit_id: 4, title: 'ArrayList — List Dinamis', xp_reward: 25, order_index: 1 },
        { id: 14, unit_id: 4, title: 'HashMap — Pasangan Key-Value', xp_reward: 25, order_index: 2 },
        { id: 15, unit_id: 4, title: 'Exception Handling (try-catch-finally)', xp_reward: 25, order_index: 3 },
      ],
    },
    {
      id: 5,
      course_id: 1,
      title: 'Unit 5: Java Modern (Lambda & Stream)',
      order_index: 5,
      lessons: [
        { id: 16, unit_id: 5, title: 'Lambda & Functional Interface', xp_reward: 30, order_index: 1 },
        { id: 17, unit_id: 5, title: 'Stream API (filter, map, collect)', xp_reward: 30, order_index: 2 },
      ],
    },
    {
      id: 6,
      course_id: 1,
      title: 'Unit 6: Topik Tambahan Java',
      order_index: 6,
      lessons: [
        { id: 18, unit_id: 6, title: 'Switch, Break & Continue', xp_reward: 20, order_index: 1 },
        { id: 19, unit_id: 6, title: 'Math, Casting & Wrapper Class', xp_reward: 20, order_index: 2 },
        { id: 20, unit_id: 6, title: 'HashSet & Iterator', xp_reward: 25, order_index: 3 },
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
      'Setiap kode Java harus berada di dalam sebuah class. Titik masuk eksekusi program dimulai dari method main.\n\n• public class Main mendefinisikan kelas utama.\n• public static void main(String[] args) adalah entry point yang dipanggil JVM.\n• System.out.println(...) mencetak teks ke konsol disertai baris baru.',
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
    title: 'Variabel & Tipe Data',
    summary_md:
      'Java adalah bahasa statically-typed — setiap variabel harus dideklarasikan tipe datanya:\n\n• int: bilangan bulat (42)\n• double: bilangan desimal (3.14)\n• boolean: nilai logika (true / false)\n• char: satu karakter dengan petik tunggal (\'A\')\n• String: teks dengan petik ganda ("Java")',
    code_example:
      'int umur = 20;\ndouble ipk = 3.85;\nboolean aktif = true;\nchar grade = \'A\';\nString nama = "Budi";\nSystem.out.println(nama + " - " + umur);',
    xp_reward: 15,
    challenges: [
      {
        id: 4,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Tipe data manakah yang tepat untuk menyimpan nilai desimal seperti 3.14?',
        code_snippet: null,
        options_json: ['double', 'int', 'boolean', 'char'],
        correct_answer: { value: 'double' },
        explanation: 'double digunakan untuk bilangan pecahan/floating-point presisi ganda.',
      },
      {
        id: 5,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi deklarasi variabel teks berikut:',
        code_snippet: '___ bahasa = "Java";',
        options_json: ['String', 'string', 'char', 'Text'],
        correct_answer: { value: 'String' },
        explanation: 'Di Java, tipe data teks adalah String (diawali huruf kapital S).',
      },
      {
        id: 6,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari potongan kode Java berikut?',
        code_snippet: 'int a = 5;\nint b = 2;\nSystem.out.println(a / b);',
        options_json: ['2', '2.5', '3', 'Error kompilasi'],
        correct_answer: { value: '2' },
        explanation: 'Pembagian antara dua int di Java melakukan integer division (bagian desimal dibuang).',
      },
    ],
  },
  3: {
    id: 3,
    unit_id: 1,
    title: 'Operator & Percabangan',
    summary_md:
      'Gunakan if, else if, dan else untuk mengambil keputusan berdasarkan kondisi boolean.\n\n• Operator perbandingan: ==, !=, >, <, >=, <=\n• Operator logika: && (AND), || (OR), ! (NOT)',
    code_example:
      'int nilai = 85;\nif (nilai >= 80) {\n    System.out.println("Lulus Memuaskan");\n} else if (nilai >= 60) {\n    System.out.println("Lulus");\n} else {\n    System.out.println("Mengulang");\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 7,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet: 'int x = 10;\nif (x > 5 && x < 8) {\n    System.out.println("A");\n} else {\n    System.out.println("B");\n}',
        options_json: ['B', 'A', 'AB', 'Tidak mencetak apa-apa'],
        correct_answer: { value: 'B' },
        explanation: 'x < 8 bernilai false untuk x = 10, sehingga kondisi && bernilai false dan masuk ke blok else.',
      },
      {
        id: 8,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi operator logika OR agar kondisi terpenuhi jika salah satu benar:',
        code_snippet: 'if (isAdmin ___ isModerator) { allowAccess(); }',
        options_json: ['||', '&&', '!=', '=='],
        correct_answer: { value: '||' },
        explanation: 'Operator || (OR) menghasilkan true jika minimal satu operand bernilai true.',
      },
    ],
  },
  4: {
    id: 4,
    unit_id: 1,
    title: 'Perulangan & Array',
    summary_md:
      'Loop & Array di Java:\n• for loop cocok saat jumlah iterasi sudah diketahui.\n• while loop berjalan selama kondisi bernilai true.\n• Array menyimpan kumpulan data bertipe sama dengan indeks mulai dari 0.',
    code_example:
      'int[] angka = {10, 20, 30};\nfor (int i = 0; i < angka.length; i++) {\n    System.out.println(angka[i]);\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 9,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa nilai yang dicetak oleh kode berikut?',
        code_snippet: 'int[] arr = {4, 7, 9};\nSystem.out.println(arr[1]);',
        options_json: ['7', '4', '9', 'ArrayIndexOutOfBoundsException'],
        correct_answer: { value: '7' },
        explanation: 'Indeks array di Java dimulai dari 0, jadi arr[1] adalah elemen kedua yaitu 7.',
      },
      {
        id: 10,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Properti apa yang digunakan untuk mengetahui panjang sebuah array di Java?',
        code_snippet: null,
        options_json: ['arr.length', 'arr.length()', 'arr.size()', 'arr.count'],
        correct_answer: { value: 'arr.length' },
        explanation: 'Pada array Java, length adalah field (tanpa tanda kurung), berbeda dengan String.length().',
      },
    ],
  },
  5: {
    id: 5,
    unit_id: 2,
    title: 'Method, Parameter & Return',
    summary_md:
      'Method adalah blok kode yang dapat dipanggil ulang.\n\n• Gunakan void jika method tidak mengembalikan nilai.\n• Tentukan tipe return (int, String, dll.) dan gunakan keyword return jika mengembalikan hasil.',
    code_example:
      'public static int tambah(int a, int b) {\n    return a + b;\n}\n\npublic static void main(String[] args) {\n    int hasil = tambah(3, 4);\n    System.out.println(hasil);\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 11,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Keyword apa yang dipakai pada deklarasi method jika method tersebut TIDAK mengembalikan nilai?',
        code_snippet: null,
        options_json: ['void', 'null', 'empty', 'return'],
        correct_answer: { value: 'void' },
        explanation: 'void menandakan method tidak memiliki return value.',
      },
      {
        id: 12,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk mengembalikan hasil perhitungan dari method:',
        code_snippet: 'int kali(int a, int b) {\n    ___ a * b;\n}',
        options_json: ['return', 'yield', 'output', 'send'],
        correct_answer: { value: 'return' },
        explanation: 'Keyword return menghentikan method dan mengirimkan nilai kembali ke pemanggil.',
      },
    ],
  },
  6: {
    id: 6,
    unit_id: 2,
    title: 'Class, Object & Constructor',
    summary_md:
      'Class & Object:\n• Class adalah cetak biru (blueprint) yang mendefinisikan atribut (field) dan perilaku (method).\n• Object adalah instansiasi nyata dari class menggunakan keyword new.\n• Constructor memiliki nama yang sama dengan class dan otomatis dipanggil saat object dibuat.',
    code_example:
      'class Mobil {\n    String merk;\n\n    Mobil(String merk) {\n        this.merk = merk;\n    }\n}\n\nMobil m = new Mobil("Toyota");',
    xp_reward: 25,
    challenges: [
      {
        id: 13,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk membuat object baru dari class Mahasiswa:',
        code_snippet: 'Mahasiswa mhs = ___ Mahasiswa("Sinta");',
        options_json: ['new', 'create', 'alloc', 'this'],
        correct_answer: { value: 'new' },
        explanation: 'Keyword new mengalokasikan memori dan memanggil constructor untuk membuat object baru.',
      },
      {
        id: 14,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa fungsi keyword `this` di dalam constructor Java?',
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
    ],
  },
  7: {
    id: 7,
    unit_id: 2,
    title: 'Encapsulation (private, Getter & Setter)',
    summary_md:
      'Encapsulation membungkus data agar tidak dimodifikasi sembarangan dari luar class.\n\n• Tandai atribut sensitif sebagai private.\n• Sediakan method public Getter (get...) dan Setter (set...) untuk kontrol akses dan validasi.',
    code_example:
      'class Akun {\n    private double saldo;\n\n    public double getSaldo() {\n        return saldo;\n    }\n\n    public void setSaldo(double saldo) {\n        if (saldo >= 0) this.saldo = saldo;\n    }\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 15,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Access modifier manakah yang membatasi atribut agar hanya bisa diakses di dalam class itu sendiri?',
        code_snippet: null,
        options_json: ['private', 'public', 'protected', 'default'],
        correct_answer: { value: 'private' },
        explanation: 'private mencegah akses langsung dari luar class sehingga integritas data terjaga.',
      },
      {
        id: 16,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa yang terjadi jika kita mencoba mengakses `akun.saldo` secara langsung dari class lain?',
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
    ],
  },
  8: {
    id: 8,
    unit_id: 2,
    title: 'Inheritance & Polymorphism',
    summary_md:
      'Inheritance & Polymorphism:\n• Inheritance (extends) memungkinkan subclass mewarisi atribut dan method dari superclass.\n• super(...) memanggil constructor atau method milik superclass.\n• Polymorphism (@Override) memungkinkan subclass mengubah perilaku method yang diwarisi sesuai kebutuhannya.',
    code_example:
      'class Hewan {\n    void suara() { System.out.println("..."); }\n}\n\nclass Kucing extends Hewan {\n    @Override\n    void suara() { System.out.println("Meong!"); }\n}',
    xp_reward: 30,
    challenges: [
      {
        id: 17,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword untuk mewarisi sifat dari class Pegawai:',
        code_snippet: 'class Manager ___ Pegawai { }',
        options_json: ['extends', 'implements', 'inherits', 'super'],
        correct_answer: { value: 'extends' },
        explanation: 'Java menggunakan keyword extends untuk pewarisan antar class.',
      },
      {
        id: 18,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari pemanggilan polymorphic berikut?',
        code_snippet: 'Hewan h = new Kucing();\nh.suara();',
        options_json: ['Meong!', '...', 'Error kompilasi', 'null'],
        correct_answer: { value: 'Meong!' },
        explanation: 'Runtime polymorphism (dynamic dispatch) memanggil implementasi suara() milik object Kucing.',
      },
    ],
  },
  9: {
    id: 9,
    unit_id: 2,
    title: 'Abstraction & Interface',
    summary_md:
      'Abstract Class & Interface:\n• Abstract Class (abstract) tidak bisa diinstansiasi langsung dan dapat berisi method abstrak maupun konkret.\n• Interface (interface) adalah kontrak perilaku murni yang diimplementasikan oleh class menggunakan keyword implements.',
    code_example:
      'interface BisaTerbang {\n    void terbang();\n}\n\nclass Burung implements BisaTerbang {\n    public void terbang() {\n        System.out.println("Burung terbang tinggi!");\n    }\n}',
    xp_reward: 30,
    challenges: [
      {
        id: 19,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi keyword agar class PembayaranQris menerapkan kontrak interface Pembayaran:',
        code_snippet: 'class PembayaranQris ___ Pembayaran { }',
        options_json: ['implements', 'extends', 'abstract', 'uses'],
        correct_answer: { value: 'implements' },
        explanation: 'Class menggunakan implements untuk menerapkan sebuah interface.',
      },
      {
        id: 20,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Manakah pernyataan yang BENAR tentang `abstract class` di Java?',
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
    ],
  },
  10: {
    id: 10,
    unit_id: 3,
    title: 'String & Method Pentingnya',
    summary_md:
      '### String di Java\nString adalah object yang merepresentasikan kumpulan karakter.\n\n• equals() untuk membandingkan ISI string, bukan operator == yang membandingkan referensi memori.\n• length() mengembalikan jumlah karakter.\n• charAt(i) mengambil karakter pada indeks i (mulai dari 0).\n• substring(a, b) memotong string mulai indeks a sampai sebelum b.\n• indexOf(x) mencari posisi kemunculan pertama x.',
    code_example:
      'String nama = "Java";\nSystem.out.println(nama.length());\nSystem.out.println(nama.charAt(0));\nSystem.out.println(nama.substring(1, 3));\nSystem.out.println(nama.toUpperCase());\n\nString a = new String("Java");\nSystem.out.println(a.equals(nama));',
    xp_reward: 20,
    challenges: [
      {
        id: 21,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Cara manakah yang BENAR untuk membandingkan isi dua String di Java?',
        code_snippet: null,
        options_json: ['s1.equals(s2)', 's1 == s2', 's1.compare(s2)', 's1 = s2'],
        correct_answer: { value: 's1.equals(s2)' },
        explanation: 'Operator == membandingkan referensi object, sedangkan equals() membandingkan isi karakternya.',
      },
      {
        id: 22,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet: 'String s = "Belajar";\nSystem.out.println(s.substring(0, 3));',
        options_json: ['Bel', 'Bela', 'ela', 'Error'],
        correct_answer: { value: 'Bel' },
        explanation: 'substring(0, 3) mengambil karakter indeks 0, 1, dan 2 karena indeks akhir bersifat exclusive.',
      },
      {
        id: 23,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi method untuk mengambil jumlah karakter pada sebuah String:',
        code_snippet: 'String s = "OOP";\nSystem.out.println(s.___());',
        options_json: ['length()', 'length', 'size', 'count'],
        correct_answer: { value: 'length()' },
        explanation: 'Pada String, panjang diambil dengan method length() — berbeda dengan array yang memakai field length.',
      },
    ],
  },
  11: {
    id: 11,
    unit_id: 3,
    title: 'StringBuilder & Immutability',
    summary_md:
      '### String itu Immutable\nObject String di Java TIDAK bisa diubah (immutable). Setiap penyambungan membuat object String baru sehingga boros memori di dalam loop.\n\nStringBuilder adalah solusinya:\n• append(...) menambah konten tanpa membuat object baru terus-menerus.\n• reverse() membalik isi.\n• toString() mengonversi hasil akhir menjadi String.',
    code_example:
      'StringBuilder sb = new StringBuilder();\nsb.append("Go");\nsb.append("Java");\nsb.append("!");\nSystem.out.println(sb.toString());\nSystem.out.println(sb.reverse().toString());',
    xp_reward: 20,
    challenges: [
      {
        id: 24,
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
        id: 25,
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
  12: {
    id: 12,
    unit_id: 3,
    title: 'Input Keyboard dengan Scanner',
    summary_md:
      '### Kelas Scanner\njava.util.Scanner dipakai untuk membaca input pengguna lewat konsol.\n\n• new Scanner(System.in) membaca dari keyboard.\n• nextLine() membaca satu baris teks.\n• nextInt() / nextDouble() membaca angka.\n• Panggil close() saat selesai agar resource terbebas.',
    code_example:
      'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Nama: ");\n        String nama = sc.nextLine();\n        System.out.print("Umur: ");\n        int umur = sc.nextInt();\n        System.out.println("Halo " + nama + ", umur " + umur);\n        sc.close();\n    }\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 26,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi sumber input agar Scanner membaca dari keyboard:',
        code_snippet: 'Scanner sc = new Scanner(___);',
        options_json: ['System.in', 'System.out', 'keyboard', 'Console.in'],
        correct_answer: { value: 'System.in' },
        explanation: 'System.in adalah stream input standar (keyboard), sedangkan System.out adalah stream output.',
      },
      {
        id: 27,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Method Scanner manakah yang tepat untuk membaca satu baris teks penuh dari pengguna?',
        code_snippet: null,
        options_json: ['nextLine()', 'nextInt()', 'readLine()', 'getText()'],
        correct_answer: { value: 'nextLine()' },
        explanation: 'nextLine() membaca seluruh baris hingga tombol Enter ditekan.',
      },
    ],
  },
  13: {
    id: 13,
    unit_id: 4,
    title: 'ArrayList — List Dinamis',
    summary_md:
      '### ArrayList\nArray biasa berukuran tetap; ArrayList berukuran DINAMIS dan hanya menyimpan reference type (mis. Integer, String).\n\n• add(x) menambah elemen.\n• get(i) mengambil elemen indeks ke-i.\n• remove(i) menghapus elemen.\n• size() mengembalikan jumlah elemen.\n• Bisa diiterasi dengan for-each.',
    code_example:
      'import java.util.ArrayList;\n\nArrayList<String> list = new ArrayList<>();\nlist.add("HTML");\nlist.add("CSS");\nlist.add("Java");\nSystem.out.println(list.size());\nSystem.out.println(list.get(1));\nlist.remove("CSS");\nfor (String item : list) {\n    System.out.println(item);\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 28,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'ArrayList<String> list = new ArrayList<>();\nlist.add("Satu");\nlist.add("Dua");\nlist.add("Tiga");\nSystem.out.println(list.get(2));',
        options_json: ['Tiga', 'Dua', 'Satu', 'IndexOutOfBoundsException'],
        correct_answer: { value: 'Tiga' },
        explanation: 'Indeks ArrayList juga mulai dari 0, sehingga get(2) mengembalikan elemen ketiga yaitu Tiga.',
      },
      {
        id: 29,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi method untuk mengetahui jumlah elemen pada sebuah ArrayList:',
        code_snippet: 'System.out.println(list.___());',
        options_json: ['size', 'length', 'count', 'total'],
        correct_answer: { value: 'size' },
        explanation: 'Collection memakai method size(), bukan field length seperti array.',
      },
    ],
  },
  14: {
    id: 14,
    unit_id: 4,
    title: 'HashMap — Pasangan Key-Value',
    summary_md:
      '### HashMap\nHashMap<K, V> menyimpan data sebagai pasangan key → value dengan pencarian sangat cepat.\n\n• put(k, v) menambah atau MENIMPA nilai lama jika key sudah ada.\n• get(k) mengambil nilai berdasarkan key (mengembalikan null jika tidak ada).\n• containsKey(k) memeriksa keberadaan key.\n• Iterasi entry dengan entrySet() dan Entry.getKey()/getValue().',
    code_example:
      'import java.util.HashMap;\n\nHashMap<String, Integer> stok = new HashMap<>();\nstok.put("Kopi", 10);\nstok.put("Teh", 5);\nstok.put("Kopi", 7);\nSystem.out.println(stok.get("Kopi"));\nSystem.out.println(stok.containsKey("Teh"));',
    xp_reward: 25,
    challenges: [
      {
        id: 30,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari kode berikut?',
        code_snippet:
          'HashMap<String, Integer> m = new HashMap<>();\nm.put("x", 1);\nm.put("x", 99);\nSystem.out.println(m.get("x"));',
        options_json: ['99', '1', '100', 'Error saat runtime'],
        correct_answer: { value: '99' },
        explanation: 'Key pada HashMap bersifat unik — put dengan key yang sama akan mengganti value lama.',
      },
      {
        id: 31,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Apa yang dikembalikan map.get("tidakAda") jika key tersebut tidak ada di dalam HashMap?',
        code_snippet: null,
        options_json: ['null', '0', 'false', 'Melempar exception'],
        correct_answer: { value: 'null' },
        explanation: 'get() mengembalikan null ketika key tidak ditemukan, bukan melempar error.',
      },
    ],
  },
  15: {
    id: 15,
    unit_id: 4,
    title: 'Exception Handling (try-catch-finally)',
    summary_md:
      '### Exception\nException adalah error yang terjadi saat runtime. Java menyediakan mekanisme penanganannya:\n\n• try { } membungkus kode yang berisiko error.\n• catch (Exception e) { } menangkap dan menangani error.\n• finally { } SELALU dijalankan, baik error maupun tidak (cocok untuk cleanup).\n• Contoh error umum: ArithmeticException (bagi nol), NullPointerException, ArrayIndexOutOfBoundsException.',
    code_example:
      'public class Main {\n    public static void main(String[] args) {\n        try {\n            int hasil = 10 / 0;\n            System.out.println(hasil);\n        } catch (ArithmeticException e) {\n            System.out.println("Terjadi error: " + e.getMessage());\n        } finally {\n            System.out.println("Program tetap berjalan.");\n        }\n    }\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 32,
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
        id: 33,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi blok untuk menangkap exception dari kode yang berisiko error:',
        code_snippet: '___ {\n    int x = 10 / 0;\n} catch (Exception e) {\n    System.out.println("Aman");\n}',
        options_json: ['try', 'catch', 'throw', 'finally'],
        correct_answer: { value: 'try' },
        explanation: 'Kode berisiko diletakkan dalam blok try; error ditangkap oleh catch.',
      },
    ],
  },
  16: {
    id: 16,
    unit_id: 5,
    title: 'Lambda & Functional Interface',
    summary_md:
      '### Ekspresi Lambda (Java 8+)\nLambda adalah cara ringkas menulis anonymous function: (parameter) -> ekspresi.\n\n• Cocok untuk implementasi functional interface (interface dengan tepat satu method abstrak) seperti Runnable atau Comparator.\n• Contoh: Runnable r = () -> System.out.println("Hi");\n• Method reference Kelas::method adalah bentuk lebih ringkas dari lambda.',
    code_example:
      'import java.util.Arrays;\nimport java.util.List;\n\nList<String> nama = Arrays.asList("Budi", "Ani", "Citra");\nnama.sort((a, b) -> a.compareTo(b));\nnama.forEach(n -> System.out.println(n));',
    xp_reward: 30,
    challenges: [
      {
        id: 34,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi operator pembentuk ekspresi lambda:',
        code_snippet: 'Runnable r = () ___ System.out.println("Berjalan");',
        options_json: ['->', '=>', '>>', '::'],
        correct_answer: { value: '->' },
        explanation: 'Java memakai tanda -> untuk memisahkan parameter lambda dengan body-nya.',
      },
      {
        id: 35,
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
        explanation:
          'Lambda memetakan ke satu method abstrak, sehingga hanya functional interface yang bisa diimplementasikan langsung.',
      },
    ],
  },
  17: {
    id: 17,
    unit_id: 5,
    title: 'Stream API (filter, map, collect)',
    summary_md:
      '### Stream API (Java 8+)\nStream memproses data secara deklaratif dan berantai (chaining).\n\n• .stream() mengubah collection menjadi stream.\n• .filter(x -> kondisi) menyaring elemen.\n• .map(x -> transformasi) mengubah tiap elemen.\n• .collect(Collectors.toList()) atau .toList() mengumpulkan hasil.\n• Operasi terminal lain: forEach, count, sum.',
    code_example:
      'import java.util.List;\nimport java.util.stream.Collectors;\n\nList<Integer> angka = List.of(1, 2, 3, 4, 5, 6);\n\nList<Integer> genapKaliDua = angka.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * 2)\n    .collect(Collectors.toList());\n\nSystem.out.println(genapKaliDua);',
    xp_reward: 30,
    challenges: [
      {
        id: 36,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa isi list hasil dari kode berikut?',
        code_snippet:
          'List<Integer> data = List.of(1, 2, 3, 4);\nList<Integer> hasil = data.stream()\n    .filter(n -> n > 2)\n    .map(n -> n * 10)\n    .collect(Collectors.toList());\nSystem.out.println(hasil);',
        options_json: ['[30, 40]', '[10, 20, 30, 40]', '[3, 4]', '[1, 2]'],
        correct_answer: { value: '[30, 40]' },
        explanation: 'filter menyisakan 3 dan 4, lalu map mengalikannya dengan 10 menjadi 30 dan 40.',
      },
      {
        id: 37,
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
  18: {
    id: 18,
    unit_id: 6,
    title: 'Switch, Break & Continue',
    summary_md:
      '### Switch Statement\nswitch memilih satu dari banyak cabang berdasarkan nilai sebuah variabel.\n\n• Tiap case diakhiri break; TANPA break eksekusi jatuh ke case berikutnya (fall-through).\n• default dijalankan bila tidak ada case yang cocok.\n\nBreak & Continue di loop:\n• break menghentikan loop sepenuhnya.\n• continue melewati sisa iterasi saat ini dan lanjut ke iterasi berikutnya.',
    code_example:
      'int hari = 3;\nswitch (hari) {\n    case 1:\n        System.out.println("Senin");\n        break;\n    case 2:\n        System.out.println("Selasa");\n        break;\n    default:\n        System.out.println("Bukan Senin/Selasa");\n}\n\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    System.out.println(i);\n}',
    xp_reward: 20,
    challenges: [
      {
        id: 38,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa output dari switch berikut (perhatikan letak break)?',
        code_snippet:
          'int x = 2;\nswitch (x) {\n    case 1:\n        System.out.println("Satu");\n    case 2:\n        System.out.println("Dua");\n    case 3:\n        System.out.println("Tiga");\n        break;\n    default:\n        System.out.println("Nol");\n}',
        options_json: ['Dua lalu Tiga (dua baris)', 'Dua saja', 'Tiga saja', 'Error kompilasi'],
        correct_answer: { value: 'Dua lalu Tiga (dua baris)' },
        explanation: 'Tanpa break setelah case 2, terjadi fall-through sehingga case 3 juga ikut mencetak Tiga.',
      },
      {
        id: 39,
        type: 'MULTIPLE_CHOICE',
        prompt: 'Keyword manakah yang digunakan untuk melewati sisa iterasi saat ini dan langsung lanjut ke iterasi berikutnya?',
        code_snippet: null,
        options_json: ['continue', 'break', 'return', 'skip'],
        correct_answer: { value: 'continue' },
        explanation: 'continue melompati sisa body loop untuk iterasi tersebut, sedangkan break menghentikan loop.',
      },
      {
        id: 40,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi blok switch yang dijalankan ketika tidak ada case yang cocok:',
        code_snippet: 'switch (kode) {\n    case 1: System.out.println("A"); break;\n    ___:\n        System.out.println("Tidak dikenal");\n        break;\n}',
        options_json: ['default', 'else', 'catch', 'other'],
        correct_answer: { value: 'default' },
        explanation: 'Blok default pada switch berperan seperti else pada if-else.',
      },
    ],
  },
  19: {
    id: 19,
    unit_id: 6,
    title: 'Math, Casting & Wrapper Class',
    summary_md:
      '### Kelas Math\n• Math.max(a, b) / Math.min(a, b) — nilai terbesar/terkecil.\n• Math.sqrt(x) — akar kuadrat, Math.pow(a, b) — pangkat.\n• Math.abs(x) — nilai absolut.\n• Math.random() — angka acak antara 0.0 (inklusif) dan 1.0 (eksklusif).\n\n### Casting\n• Implisit: int otomatis naik ke double.\n• Eksplisit: (int) 9.99 memotong desimal menjadi 9 (tidak dibulatkan).\n\n### Wrapper Class\nInteger.parseInt("42") dan Double.parseDouble("3.14") mengonversi teks menjadi angka.',
    code_example:
      'System.out.println(Math.max(7, 3));\nSystem.out.println(Math.sqrt(25));\nSystem.out.println(Math.abs(-8));\nSystem.out.println((int) (Math.random() * 6) + 1);\n\ndouble harga = 9.99;\nint bulat = (int) harga;\nSystem.out.println(bulat);\n\nint umur = Integer.parseInt("42");\nSystem.out.println(umur + 1);',
    xp_reward: 20,
    challenges: [
      {
        id: 41,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa hasil casting berikut?',
        code_snippet: 'double harga = 9.99;\nint bulat = (int) harga;\nSystem.out.println(bulat);',
        options_json: ['9', '10', '9.99', 'Error kompilasi'],
        correct_answer: { value: '9' },
        explanation: 'Casting double ke int memotong bagian desimal (truncation), bukan membulatkan ke 10.',
      },
      {
        id: 42,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi method wrapper untuk mengubah teks "25" menjadi int:',
        code_snippet: 'int umur = Integer.___("25");',
        options_json: ['parseInt', 'parse', 'valueOf', 'toInt'],
        correct_answer: { value: 'parseInt' },
        explanation: 'Integer.parseInt(String) mengonversi teks numerik menjadi primitif int.',
      },
      {
        id: 43,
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
    unit_id: 6,
    title: 'HashSet & Iterator',
    summary_md:
      '### HashSet\nHashSet adalah implementasi Set yang menyimpan nilai UNIK.\n\n• add(x) mengembalikan false bila elemen sudah ada (duplikat diabaikan).\n• contains(x) memeriksa keberadaan elemen.\n• remove(x) menghapus elemen.\n• size() menghitung jumlah elemen.\n\nPerbedaan dengan ArrayList: Set tidak menyimpan duplikat dan tidak menjamin urutan, sedangkan List berurutan dan boleh duplikat. Gunakan Iterator (atau for-each) untuk menelusuri anggota Set.',
    code_example:
      'import java.util.HashSet;\n\nHashSet<String> tag = new HashSet<>();\ntag.add("java");\ntag.add("oop");\ntag.add("java");\n\nSystem.out.println(tag.size());\nSystem.out.println(tag.contains("oop"));\n\nfor (String t : tag) {\n    System.out.println(t);\n}',
    xp_reward: 25,
    challenges: [
      {
        id: 44,
        type: 'PREDICT_OUTPUT',
        prompt: 'Apa nilai yang dicetak oleh kode berikut?',
        code_snippet:
          'HashSet<String> set = new HashSet<>();\nset.add("a");\nset.add("b");\nset.add("a");\nset.add("c");\nSystem.out.println(set.size());',
        options_json: ['3', '4', '2', 'Error saat runtime'],
        correct_answer: { value: '3' },
        explanation: 'Elemen "a" yang kedua adalah duplikat sehingga diabaikan; jumlah anggota unik adalah 3.',
      },
      {
        id: 45,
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
      {
        id: 46,
        type: 'FILL_BLANK',
        prompt: 'Lengkapi method untuk memeriksa apakah sebuah nilai ada di dalam HashSet:',
        code_snippet: 'HashSet<String> set = new HashSet<>();\nset.add("java");\nSystem.out.println(set.___("java"));',
        options_json: ['contains', 'has', 'includes', 'exists'],
        correct_answer: { value: 'contains' },
        explanation: 'Set memeriksa keanggotaan dengan method contains().',
      },
    ],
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

export async function fetchCourseTree(slug = 'java-fundamental') {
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

