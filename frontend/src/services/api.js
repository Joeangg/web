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
};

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
