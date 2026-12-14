<?php

namespace Database\Seeders;

use App\Models\Challenge;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\Unit;
use Illuminate\Database\Seeder;

class JavaCourseSeeder extends Seeder
{
    public function run(): void
    {
        // Remove legacy HTML starter course if present so Java is the primary curriculum
        Course::where('slug', 'html-dasar')->delete();

        $course = Course::updateOrCreate(
            ['slug' => 'java-fundamental'],
            [
                'title' => 'Java Fundamental & OOP',
                'description' => 'Kuasai dasar-dasar pemrograman Java hingga konsep Object-Oriented Programming (Encapsulation, Inheritance, Polymorphism, Abstraction).',
                'icon' => 'java:#EA2D2E',
                'order_index' => 1,
            ]
        );

        // ==========================================
        // UNIT 1: FUNDAMENTAL JAVA
        // ==========================================
        $unit1 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 1],
            ['title' => 'Unit 1: Fundamental Java']
        );

        $l1 = Lesson::updateOrCreate(
            ['unit_id' => $unit1->id, 'order_index' => 1],
            [
                'title' => 'Struktur Program & Hello World',
                'summary_md' => "### Anatomi Program Java\nSetiap kode Java harus berada di dalam sebuah `class`. Titik masuk eksekusi program dimulai dari method `main`.\n\n- `public class Main` mendefinisikan kelas utama (nama file harus sama dengan nama class).\n- `public static void main(String[] args)` adalah entry point yang dipanggil JVM.\n- `System.out.println(...)` mencetak teks ke konsol disertai baris baru.",
                'code_example' => "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Halo, Java!\");\n    }\n}",
                'xp_reward' => 15,
            ]
        );
        $this->seedChallenges($l1, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Method manakah yang menjadi titik awal eksekusi program Java oleh JVM?',
                'code_snippet' => null,
                'options_json' => [
                    'public static void main(String[] args)',
                    'public void start()',
                    'static int init()',
                    'public class Main()',
                ],
                'correct_answer' => ['value' => 'public static void main(String[] args)'],
                'explanation' => 'JVM selalu mencari method public static void main(String[] args) untuk memulai eksekusi.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi perintah untuk mencetak teks ke layar dengan baris baru:',
                'code_snippet' => 'System.out.___("Belajar Java");',
                'options_json' => ['println', 'printline', 'echo', 'console'],
                'correct_answer' => ['value' => 'println'],
                'explanation' => 'System.out.println() mencetak teks lalu menambahkan newline.',
                'order_index' => 2,
            ],
            [
                'type' => 'ORDER_BLOCKS',
                'prompt' => 'Susun blok kode berikut menjadi program Java Hello World yang valid:',
                'code_snippet' => null,
                'options_json' => ['}', 'public class Main {', 'System.out.println("Hi");', 'public static void main(String[] args) {'],
                'correct_answer' => [
                    'sequence' => [
                        'public class Main {',
                        'public static void main(String[] args) {',
                        'System.out.println("Hi");',
                        '}',
                    ],
                ],
                'explanation' => 'Program Java dibuka dengan deklarasi class, diikuti method main, lalu statement di dalamnya.',
                'order_index' => 3,
            ],
        ]);

        $l2 = Lesson::updateOrCreate(
            ['unit_id' => $unit1->id, 'order_index' => 2],
            [
                'title' => 'Variabel & Tipe Data',
                'summary_md' => "### Tipe Data di Java\nJava adalah bahasa *statically-typed* — setiap variabel harus dideklarasikan tipe datanya:\n\n- `int`: bilangan bulat (`42`)\n- `double`: bilangan desimal (`3.14`)\n- `boolean`: nilai logika (`true` / `false`)\n- `char`: satu karakter dengan petik tunggal (`'A'`)\n- `String`: teks dengan petik ganda (`\"Java\"`)",
                'code_example' => "int umur = 20;\ndouble ipk = 3.85;\nboolean aktif = true;\nchar grade = 'A';\nString nama = \"Budi\";\nSystem.out.println(nama + \" - \" + umur);",
                'xp_reward' => 15,
            ]
        );
        $this->seedChallenges($l2, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Tipe data manakah yang tepat untuk menyimpan nilai desimal seperti 3.14?',
                'code_snippet' => null,
                'options_json' => ['double', 'int', 'boolean', 'char'],
                'correct_answer' => ['value' => 'double'],
                'explanation' => 'double digunakan untuk bilangan pecahan/floating-point presisi ganda.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi deklarasi variabel teks berikut:',
                'code_snippet' => '___ bahasa = "Java";',
                'options_json' => ['String', 'string', 'char', 'Text'],
                'correct_answer' => ['value' => 'String'],
                'explanation' => 'Di Java, tipe data teks adalah String (diawali huruf kapital S).',
                'order_index' => 2,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari potongan kode Java berikut?',
                'code_snippet' => "int a = 5;\nint b = 2;\nSystem.out.println(a / b);",
                'options_json' => ['2', '2.5', '3', 'Error kompilasi'],
                'correct_answer' => ['value' => '2'],
                'explanation' => 'Pembagian antara dua int di Java melakukan integer division (bagian desimal dibuang).',
                'order_index' => 3,
            ],
        ]);

        $l3 = Lesson::updateOrCreate(
            ['unit_id' => $unit1->id, 'order_index' => 3],
            [
                'title' => 'Operator & Percabangan',
                'summary_md' => "### Percabangan (if / else & switch)\nGunakan `if`, `else if`, dan `else` untuk mengambil keputusan berdasarkan kondisi boolean.\n\n- Operator perbandingan: `==`, `!=`, `>`, `<`, `>=`, `<=`\n- Operator logika: `&&` (AND), `||` (OR), `!` (NOT)",
                'code_example' => "int nilai = 85;\nif (nilai >= 80) {\n    System.out.println(\"Lulus Memuaskan\");\n} else if (nilai >= 60) {\n    System.out.println(\"Lulus\");\n} else {\n    System.out.println(\"Mengulang\");\n}",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l3, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari kode berikut?',
                'code_snippet' => "int x = 10;\nif (x > 5 && x < 8) {\n    System.out.println(\"A\");\n} else {\n    System.out.println(\"B\");\n}",
                'options_json' => ['B', 'A', 'AB', 'Tidak mencetak apa-apa'],
                'correct_answer' => ['value' => 'B'],
                'explanation' => 'x < 8 bernilai false untuk x = 10, sehingga kondisi && bernilai false dan masuk ke blok else.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi operator logika OR agar kondisi terpenuhi jika salah satu benar:',
                'code_snippet' => 'if (isAdmin ___ isModerator) { allowAccess(); }',
                'options_json' => ['||', '&&', '!=', '=='],
                'correct_answer' => ['value' => '||'],
                'explanation' => 'Operator || (OR) menghasilkan true jika minimal satu operand bernilai true.',
                'order_index' => 2,
            ],
        ]);

        $l4 = Lesson::updateOrCreate(
            ['unit_id' => $unit1->id, 'order_index' => 4],
            [
                'title' => 'Perulangan & Array',
                'summary_md' => "### Loop & Array di Java\n- `for` loop cocok saat jumlah iterasi sudah diketahui.\n- `while` loop berjalan selama kondisi bernilai `true`.\n- **Array** menyimpan kumpulan data bertipe sama dengan indeks mulai dari `0`.",
                'code_example' => "int[] angka = {10, 20, 30};\nfor (int i = 0; i < angka.length; i++) {\n    System.out.println(angka[i]);\n}",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l4, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa nilai yang dicetak oleh kode berikut?',
                'code_snippet' => "int[] arr = {4, 7, 9};\nSystem.out.println(arr[1]);",
                'options_json' => ['7', '4', '9', 'ArrayIndexOutOfBoundsException'],
                'correct_answer' => ['value' => '7'],
                'explanation' => 'Indeks array di Java dimulai dari 0, jadi arr[1] adalah elemen kedua yaitu 7.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Properti apa yang digunakan untuk mengetahui panjang sebuah array di Java?',
                'code_snippet' => null,
                'options_json' => ['arr.length', 'arr.length()', 'arr.size()', 'arr.count'],
                'correct_answer' => ['value' => 'arr.length'],
                'explanation' => 'Pada array Java, length adalah field (tanpa tanda kurung), berbeda dengan String.length().',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 2: METHOD & OOP JAVA
        // ==========================================
        $unit2 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 2],
            ['title' => 'Unit 2: Method & Konsep OOP']
        );

        $l5 = Lesson::updateOrCreate(
            ['unit_id' => $unit2->id, 'order_index' => 1],
            [
                'title' => 'Method, Parameter & Return',
                'summary_md' => "### Method di Java\nMethod adalah blok kode yang dapat dipanggil ulang.\n\n- Gunakan `void` jika method tidak mengembalikan nilai.\n- Tentukan tipe return (`int`, `String`, dll.) dan gunakan keyword `return` jika mengembalikan hasil.",
                'code_example' => "public static int tambah(int a, int b) {\n    return a + b;\n}\n\npublic static void main(String[] args) {\n    int hasil = tambah(3, 4);\n    System.out.println(hasil);\n}",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l5, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Keyword apa yang dipakai pada deklarasi method jika method tersebut TIDAK mengembalikan nilai?',
                'code_snippet' => null,
                'options_json' => ['void', 'null', 'empty', 'return'],
                'correct_answer' => ['value' => 'void'],
                'explanation' => 'void menandakan method tidak memiliki return value.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi keyword untuk mengembalikan hasil perhitungan dari method:',
                'code_snippet' => "int kali(int a, int b) {\n    ___ a * b;\n}",
                'options_json' => ['return', 'yield', 'output', 'send'],
                'correct_answer' => ['value' => 'return'],
                'explanation' => 'Keyword return menghentikan method dan mengirimkan nilai kembali ke pemanggil.',
                'order_index' => 2,
            ],
        ]);

        $l6 = Lesson::updateOrCreate(
            ['unit_id' => $unit2->id, 'order_index' => 2],
            [
                'title' => 'Class, Object & Constructor',
                'summary_md' => "### Class & Object\n- **Class** adalah cetak biru (*blueprint*) yang mendefinisikan atribut (field) dan perilaku (method).\n- **Object** adalah instansiasi nyata dari class menggunakan keyword `new`.\n- **Constructor** memiliki nama yang sama dengan class dan otomatis dipanggil saat object dibuat.",
                'code_example' => "class Mobil {\n    String merk;\n\n    Mobil(String merk) {\n        this.merk = merk;\n    }\n}\n\nMobil m = new Mobil(\"Toyota\");",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l6, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi keyword untuk membuat object baru dari class Mahasiswa:',
                'code_snippet' => 'Mahasiswa mhs = ___ Mahasiswa("Sinta");',
                'options_json' => ['new', 'create', 'alloc', 'this'],
                'correct_answer' => ['value' => 'new'],
                'explanation' => 'Keyword new mengalokasikan memori dan memanggil constructor untuk membuat object baru.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa fungsi keyword `this` di dalam constructor Java?',
                'code_snippet' => 'this.merk = merk;',
                'options_json' => [
                    'Merujuk ke atribut/instance milik object saat ini',
                    'Memanggil class parent',
                    'Menghapus object dari memori',
                    'Membuat variabel menjadi static',
                ],
                'correct_answer' => ['value' => 'Merujuk ke atribut/instance milik object saat ini'],
                'explanation' => 'this membedakan field milik object dengan parameter lokal yang namanya sama.',
                'order_index' => 2,
            ],
        ]);

        $l7 = Lesson::updateOrCreate(
            ['unit_id' => $unit2->id, 'order_index' => 3],
            [
                'title' => 'Encapsulation (private, Getter & Setter)',
                'summary_md' => "### Encapsulation\nEncapsulation membungkus data agar tidak dimodifikasi sembarangan dari luar class.\n\n- Tandai atribut sensitif sebagai `private`.\n- Sediakan method `public` **Getter** (`get...`) dan **Setter** (`set...`) untuk kontrol akses dan validasi.",
                'code_example' => "class Akun {\n    private double saldo;\n\n    public double getSaldo() {\n        return saldo;\n    }\n\n    public void setSaldo(double saldo) {\n        if (saldo >= 0) this.saldo = saldo;\n    }\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l7, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Access modifier manakah yang membatasi atribut agar hanya bisa diakses di dalam class itu sendiri?',
                'code_snippet' => null,
                'options_json' => ['private', 'public', 'protected', 'default'],
                'correct_answer' => ['value' => 'private'],
                'explanation' => 'private mencegah akses langsung dari luar class sehingga integritas data terjaga.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa yang terjadi jika kita mencoba mengakses `akun.saldo` secara langsung dari class lain?',
                'code_snippet' => "Akun akun = new Akun();\nSystem.out.println(akun.saldo);",
                'options_json' => [
                    'Error kompilasi karena saldo bersifat private',
                    'Mencetak 0.0',
                    'Mencetak null',
                    'Berjalan normal tanpa error',
                ],
                'correct_answer' => ['value' => 'Error kompilasi karena saldo bersifat private'],
                'explanation' => 'Field private hanya dapat diakses melalui method public seperti getSaldo().',
                'order_index' => 2,
            ],
        ]);

        $l8 = Lesson::updateOrCreate(
            ['unit_id' => $unit2->id, 'order_index' => 4],
            [
                'title' => 'Inheritance & Polymorphism',
                'summary_md' => "### Inheritance & Polymorphism\n- **Inheritance** (`extends`) memungkinkan subclass mewarisi atribut dan method dari superclass.\n- `super(...)` memanggil constructor atau method milik superclass.\n- **Polymorphism** (`@Override`) memungkinkan subclass mengubah perilaku method yang diwarisi sesuai kebutuhannya.",
                'code_example' => "class Hewan {\n    void suara() { System.out.println(\"...\"); }\n}\n\nclass Kucing extends Hewan {\n    @Override\n    void suara() { System.out.println(\"Meong!\"); }\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l8, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi keyword untuk mewarisi sifat dari class Pegawai:',
                'code_snippet' => 'class Manager ___ Pegawai { }',
                'options_json' => ['extends', 'implements', 'inherits', 'super'],
                'correct_answer' => ['value' => 'extends'],
                'explanation' => 'Java menggunakan keyword extends untuk pewarisan antar class.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari pemanggilan polymorphic berikut?',
                'code_snippet' => "Hewan h = new Kucing();\nh.suara();",
                'options_json' => ['Meong!', '...', 'Error kompilasi', 'null'],
                'correct_answer' => ['value' => 'Meong!'],
                'explanation' => 'Runtime polymorphism (dynamic dispatch) memanggil implementasi suara() milik object Kucing.',
                'order_index' => 2,
            ],
        ]);

        $l9 = Lesson::updateOrCreate(
            ['unit_id' => $unit2->id, 'order_index' => 5],
            [
                'title' => 'Abstraction & Interface',
                'summary_md' => "### Abstract Class & Interface\n- **Abstract Class** (`abstract`) tidak bisa diinstansiasi langsung dan dapat berisi method abstrak (tanpa body) maupun konkret.\n- **Interface** (`interface`) adalah kontrak perilaku murni yang diimplementasikan oleh class menggunakan keyword `implements`. Satu class boleh mengimplementasikan banyak interface.",
                'code_example' => "interface BisaTerbang {\n    void terbang();\n}\n\nclass Burung implements BisaTerbang {\n    public void terbang() {\n        System.out.println(\"Burung terbang tinggi!\");\n    }\n}",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l9, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi keyword agar class PembayaranQris menerapkan kontrak interface Pembayaran:',
                'code_snippet' => 'class PembayaranQris ___ Pembayaran { }',
                'options_json' => ['implements', 'extends', 'abstract', 'uses'],
                'correct_answer' => ['value' => 'implements'],
                'explanation' => 'Class menggunakan implements untuk menerapkan sebuah interface.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Manakah pernyataan yang BENAR tentang `abstract class` di Java?',
                'code_snippet' => null,
                'options_json' => [
                    'Tidak dapat dibuat object-nya langsung dengan keyword new',
                    'Tidak boleh memiliki constructor sama sekali',
                    'Semua method di dalamnya wajib static',
                    'Satu class bisa extends banyak abstract class sekaligus',
                ],
                'correct_answer' => ['value' => 'Tidak dapat dibuat object-nya langsung dengan keyword new'],
                'explanation' => 'Abstract class hanya berfungsi sebagai cetak biru dasar bagi subclass-nya dan tidak bisa diinstansiasi langsung.',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 3: STRING, INPUT & OUTPUT
        // ==========================================
        $unit3 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 3],
            ['title' => 'Unit 3: String, Input & Output']
        );

        $l10 = Lesson::updateOrCreate(
            ['unit_id' => $unit3->id, 'order_index' => 1],
            [
                'title' => 'String & Method Pentingnya',
                'summary_md' => "### String di Java\nString adalah object yang merepresentasikan kumpulan karakter.\n\n- Gunakan `equals()` untuk membandingkan **isi** string, bukan operator `==` (yang membandingkan referensi memori).\n- `length()` mengembalikan jumlah karakter.\n- `charAt(i)` mengambil karakter pada indeks `i` (mulai dari 0).\n- `substring(a, b)` memotong string mulai indeks `a` sampai sebelum `b`.\n- `indexOf(x)` mencari posisi kemunculan pertama `x`.",
                'code_example' => "String nama = \"Java\";\nSystem.out.println(nama.length());        // 4\nSystem.out.println(nama.charAt(0));        // J\nSystem.out.println(nama.substring(1, 3)); // av\nSystem.out.println(nama.toUpperCase());   // JAVA\n\nString a = new String(\"Java\");\nSystem.out.println(a.equals(nama));        // true",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l10, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Cara manakah yang BENAR untuk membandingkan isi dua String di Java?',
                'code_snippet' => null,
                'options_json' => [
                    's1.equals(s2)',
                    's1 == s2',
                    's1.compare(s2)',
                    's1 = s2',
                ],
                'correct_answer' => ['value' => 's1.equals(s2)'],
                'explanation' => 'Operator == membandingkan referensi object, sedangkan equals() membandingkan isi karakternya.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari kode berikut?',
                'code_snippet' => "String s = \"Belajar\";\nSystem.out.println(s.substring(0, 3));",
                'options_json' => ['Bel', 'Bela', 'ela', 'Error'],
                'correct_answer' => ['value' => 'Bel'],
                'explanation' => 'substring(0, 3) mengambil karakter indeks 0, 1, dan 2 (indeks akhir bersifat exclusive).',
                'order_index' => 2,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi method untuk mengambil jumlah karakter pada sebuah String:',
                'code_snippet' => 'String s = "OOP";\nSystem.out.println(s.___());',
                'options_json' => ['length', 'length()', 'size', 'count'],
                'correct_answer' => ['value' => 'length()'],
                'explanation' => 'Pada String, panjang diambil dengan method length() — berbeda dengan array yang memakai field length.',
                'order_index' => 3,
            ],
        ]);

        $l11 = Lesson::updateOrCreate(
            ['unit_id' => $unit3->id, 'order_index' => 2],
            [
                'title' => 'StringBuilder & Immutability',
                'summary_md' => "### String itu Immutable\nObject `String` di Java **tidak bisa diubah** (immutable). Setiap operasi penyambungan membuat object String baru sehingga boros memori di dalam loop.\n\n**StringBuilder** adalah solusinya:\n- `append(...)` menambah konten tanpa membuat object baru terus-menerus.\n- `reverse()` membalik isi.\n- `toString()` mengonversi hasil akhir menjadi String.",
                'code_example' => "StringBuilder sb = new StringBuilder();\nsb.append(\"Go\");\nsb.append(\"Java\");\nsb.append(\"!\");\nSystem.out.println(sb.toString()); // GoJava!\nSystem.out.println(sb.reverse().toString()); // !avaJoG",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l11, [
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Mengapa lebih baik memakai StringBuilder daripada `+` saat menyambung string di dalam loop?',
                'code_snippet' => null,
                'options_json' => [
                    'String immutable, penggabungan berulang membuat banyak object baru sehingga boros memori',
                    'StringBuilder otomatis membuat string menjadi uppercase',
                    'Operator + tidak bisa dipakai untuk String',
                    'StringBuilder membuat hasil penggabungan terenkripsi',
                ],
                'correct_answer' => ['value' => 'String immutable, penggabungan berulang membuat banyak object baru sehingga boros memori'],
                'explanation' => 'Karena String immutable, operasi + di loop menghasilkan object baru tiap iterasi; StringBuilder memodifikasi buffer yang sama.',
                'order_index' => 1,
            ],
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari kode berikut?',
                'code_snippet' => "StringBuilder sb = new StringBuilder(\"AB\");\nsb.append(\"CD\");\nSystem.out.println(sb.toString());",
                'options_json' => ['ABCD', 'AB', 'CD', 'Error kompilasi'],
                'correct_answer' => ['value' => 'ABCD'],
                'explanation' => 'append menambahkan CD setelah AB di buffer yang sama, lalu toString mengembalikan ABCD.',
                'order_index' => 2,
            ],
        ]);

        $l12 = Lesson::updateOrCreate(
            ['unit_id' => $unit3->id, 'order_index' => 3],
            [
                'title' => 'Input Keyboard dengan Scanner',
                'summary_md' => "### Kelas Scanner\n`java.util.Scanner` dipakai untuk membaca input dari pengguna lewat konsol.\n\n- `new Scanner(System.in)` membaca dari keyboard.\n- `nextLine()` membaca satu baris teks.\n- `nextInt()` / `nextDouble()` membaca angka.\n- Panggil `close()` saat selesai agar resource terbebas.",
                'code_example' => "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Nama: \");\n        String nama = sc.nextLine();\n        System.out.print(\"Umur: \");\n        int umur = sc.nextInt();\n        System.out.println(\"Halo \" + nama + \", umur \" + umur);\n        sc.close();\n    }\n}",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l12, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi sumber input agar Scanner membaca dari keyboard:',
                'code_snippet' => 'Scanner sc = new Scanner(___);',
                'options_json' => ['System.in', 'System.out', 'keyboard', 'Console.in'],
                'correct_answer' => ['value' => 'System.in'],
                'explanation' => 'System.in adalah stream input standar (keyboard), sedangkan System.out adalah stream output.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Method Scanner manakah yang tepat untuk membaca satu baris teks penuh dari pengguna?',
                'code_snippet' => null,
                'options_json' => ['nextLine()', 'nextInt()', 'readLine()', 'getText()'],
                'correct_answer' => ['value' => 'nextLine()'],
                'explanation' => 'nextLine() membaca seluruh baris hingga tombol Enter ditekan.',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 4: COLLECTIONS & EXCEPTION HANDLING
        // ==========================================
        $unit4 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 4],
            ['title' => 'Unit 4: Collections & Exception Handling']
        );

        $l13 = Lesson::updateOrCreate(
            ['unit_id' => $unit4->id, 'order_index' => 1],
            [
                'title' => 'ArrayList — List Dinamis',
                'summary_md' => "### ArrayList\nArray biasa berukuran tetap; `ArrayList` berukuran **dinamis** dan hanya menyimpan reference type (mis. `Integer`, `String`).\n\n- `add(x)` menambah elemen.\n- `get(i)` mengambil elemen indeks ke-i.\n- `remove(i)` menghapus elemen.\n- `size()` mengembalikan jumlah elemen.\n- Bisa diiterasi dengan for-each.",
                'code_example' => "import java.util.ArrayList;\n\nArrayList<String> list = new ArrayList<>();\nlist.add(\"HTML\");\nlist.add(\"CSS\");\nlist.add(\"Java\");\nSystem.out.println(list.size());   // 3\nSystem.out.println(list.get(1));   // CSS\nlist.remove(\"CSS\");\nfor (String item : list) {\n    System.out.println(item);\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l13, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari kode berikut?',
                'code_snippet' => "ArrayList<String> list = new ArrayList<>();\nlist.add(\"Satu\");\nlist.add(\"Dua\");\nlist.add(\"Tiga\");\nSystem.out.println(list.get(2));",
                'options_json' => ['Tiga', 'Dua', 'Satu', 'IndexOutOfBoundsException'],
                'correct_answer' => ['value' => 'Tiga'],
                'explanation' => 'Indeks ArrayList juga mulai dari 0, sehingga get(2) mengembalikan elemen ketiga yaitu Tiga.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi method untuk mengetahui jumlah elemen pada sebuah ArrayList:',
                'code_snippet' => 'System.out.println(list.___());',
                'options_json' => ['size', 'length', 'count', 'total'],
                'correct_answer' => ['value' => 'size'],
                'explanation' => 'Collection memakai method size(), bukan field length seperti array.',
                'order_index' => 2,
            ],
        ]);

        $l14 = Lesson::updateOrCreate(
            ['unit_id' => $unit4->id, 'order_index' => 2],
            [
                'title' => 'HashMap — Pasangan Key-Value',
                'summary_md' => "### HashMap\n`HashMap<K, V>` menyimpan data sebagai pasangan **key → value** dengan pencarian sangat cepat.\n\n- `put(k, v)` menambah atau **menimpa** nilai lama jika key sudah ada.\n- `get(k)` mengambil nilai berdasarkan key (mengembalikan `null` jika tidak ada).\n- `containsKey(k)` memeriksa keberadaan key.\n- Iterasi entry dengan `entrySet()` dan `Entry.getKey()/getValue()`.",
                'code_example' => "import java.util.HashMap;\n\nHashMap<String, Integer> stok = new HashMap<>();\nstok.put(\"Kopi\", 10);\nstok.put(\"Teh\", 5);\nstok.put(\"Kopi\", 7); // timpa nilai lama\nSystem.out.println(stok.get(\"Kopi\")); // 7\nSystem.out.println(stok.containsKey(\"Teh\")); // true",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l14, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari kode berikut?',
                'code_snippet' => "HashMap<String, Integer> m = new HashMap<>();\nm.put(\"x\", 1);\nm.put(\"x\", 99);\nSystem.out.println(m.get(\"x\"));",
                'options_json' => ['99', '1', '100', 'Error saat runtime'],
                'correct_answer' => ['value' => '99'],
                'explanation' => 'Key pada HashMap bersifat unik — put dengan key yang sama akan mengganti value lama.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa yang dikembalikan `map.get("tidakAda")` jika key tersebut tidak ada di dalam HashMap?',
                'code_snippet' => null,
                'options_json' => ['null', '0', 'false', 'Melempar exception'],
                'correct_answer' => ['value' => 'null'],
                'explanation' => 'get() mengembalikan null ketika key tidak ditemukan, bukan melempar error.',
                'order_index' => 2,
            ],
        ]);

        $l15 = Lesson::updateOrCreate(
            ['unit_id' => $unit4->id, 'order_index' => 3],
            [
                'title' => 'Exception Handling (try-catch-finally)',
                'summary_md' => "### Exception\nException adalah error yang terjadi **saat runtime**. Java menyediakan mekanisme penanganannya:\n\n- `try { }` membungkus kode yang berisiko error.\n- `catch (Exception e) { }` menangkap dan menangani error.\n- `finally { }` **selalu** dijalankan, baik error maupun tidak (cocok untuk cleanup).\n- Contoh error umum: `ArithmeticException` (bagi nol), `NullPointerException`, `ArrayIndexOutOfBoundsException`.",
                'code_example' => "public class Main {\n    public static void main(String[] args) {\n        try {\n            int hasil = 10 / 0;\n            System.out.println(hasil);\n        } catch (ArithmeticException e) {\n            System.out.println(\"Terjadi error: \" + e.getMessage());\n        } finally {\n            System.out.println(\"Program tetap berjalan.\");\n        }\n    }\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l15, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari kode berikut?',
                'code_snippet' => "try {\n    System.out.println(\"A\");\n    int x = 5 / 0;\n    System.out.println(\"B\");\n} catch (ArithmeticException e) {\n    System.out.println(\"C\");\n} finally {\n    System.out.println(\"D\");\n}",
                'options_json' => ['A C D', 'A B D', 'A B C D', 'C D'],
                'correct_answer' => ['value' => 'A C D'],
                'explanation' => 'A tercetak, lalu 5/0 melempar ArithmeticException sehingga B dilewati, C dijalankan di catch, dan D selalu dijalankan oleh finally.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi blok untuk menangkap exception dari kode yang berisiko error:',
                'code_snippet' => '___ {\n    int x = 10 / 0;\n} catch (Exception e) {\n    System.out.println("Aman");\n}',
                'options_json' => ['try', 'catch', 'throw', 'finally'],
                'correct_answer' => ['value' => 'try'],
                'explanation' => 'Kode berisiko diletakkan dalam blok try; error ditangkap oleh catch.',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 5: JAVA MODERN (LAMBDA & STREAM)
        // ==========================================
        $unit5 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 5],
            ['title' => 'Unit 5: Java Modern (Lambda & Stream)']
        );

        $l16 = Lesson::updateOrCreate(
            ['unit_id' => $unit5->id, 'order_index' => 1],
            [
                'title' => 'Lambda & Functional Interface',
                'summary_md' => "### Ekspresi Lambda (Java 8+)\nLambda adalah cara ringkas menulis *anonymous function*: `(parameter) -> ekspresi`.\n\n- Cocok untuk implementasi **functional interface** (interface dengan tepat satu method abstrak), seperti `Runnable` atau `Comparator`.\n- `Runnable r = () -> System.out.println(\"Hi\");`\n- Method reference `Kelas::method` adalah bentuk lebih ringkas dari lambda.",
                'code_example' => "import java.util.Arrays;\nimport java.util.List;\n\nList<String> nama = Arrays.asList(\"Budi\", \"Ani\", \"Citra\");\nnama.sort((a, b) -> a.compareTo(b));\nnama.forEach(n -> System.out.println(n));",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l16, [
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi operator pembentuk ekspresi lambda:',
                'code_snippet' => 'Runnable r = () ___ System.out.println("Berjalan");',
                'options_json' => ['->', '=>', '>>', '::'],
                'correct_answer' => ['value' => '->'],
                'explanation' => 'Java memakai tanda -> untuk memisahkan parameter lambda dengan body-nya.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Lambda hanya bisa mengimplementasikan interface dengan syarat tertentu. Apa syaratnya?',
                'code_snippet' => null,
                'options_json' => [
                    'Memiliki tepat satu method abstrak (functional interface)',
                    'Memiliki minimal tiga method',
                    'Merupakan interface extends class lain',
                    'Semua methodnya sudah static',
                ],
                'correct_answer' => ['value' => 'Memiliki tepat satu method abstrak (functional interface)'],
                'explanation' => 'Lambda memetakan ke satu method abstrak, sehingga hanya functional interface yang bisa diimplementasikan langsung.',
                'order_index' => 2,
            ],
        ]);

        $l17 = Lesson::updateOrCreate(
            ['unit_id' => $unit5->id, 'order_index' => 2],
            [
                'title' => 'Stream API (filter, map, collect)',
                'summary_md' => "### Stream API (Java 8+)\nStream memproses data secara deklaratif dan berantai (*chaining*).\n\n- `.stream()` mengubah collection menjadi stream.\n- `.filter(x -> kondisi)` menyaring elemen.\n- `.map(x -> transformasi)` mengubah tiap elemen.\n- `.collect(Collectors.toList())` atau `.toList()` mengumpulkan hasil.\n- Operasi terminal lain: `forEach`, `count`, `sum`.",
                'code_example' => "import java.util.List;\nimport java.util.stream.Collectors;\n\nList<Integer> angka = List.of(1, 2, 3, 4, 5, 6);\n\nList<Integer> genapKaliDua = angka.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * 2)\n    .collect(Collectors.toList());\n\nSystem.out.println(genapKaliDua); // [4, 8, 12]",
                'xp_reward' => 30,
            ]
        );
        $this->seedChallenges($l17, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa isi list hasil dari kode berikut?',
                'code_snippet' => "List<Integer> data = List.of(1, 2, 3, 4);\nList<Integer> hasil = data.stream()\n    .filter(n -> n > 2)\n    .map(n -> n * 10)\n    .collect(Collectors.toList());\nSystem.out.println(hasil);",
                'options_json' => ['[30, 40]', '[10, 20, 30, 40]', '[3, 4]', '[1, 2]'],
                'correct_answer' => ['value' => '[30, 40]'],
                'explanation' => 'filter menyisakan 3 dan 4, lalu map mengalikannya dengan 10 menjadi 30 dan 40.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi operasi stream untuk menyaring hanya elemen yang memenuhi kondisi:',
                'code_snippet' => 'List<Integer> hasil = angka.stream()\n    .___(n -> n % 2 == 0)\n    .collect(Collectors.toList());',
                'options_json' => ['filter', 'map', 'forEach', 'sorted'],
                'correct_answer' => ['value' => 'filter'],
                'explanation' => 'filter menerima Predicate untuk memilih elemen yang lolos ke tahap berikutnya.',
                'order_index' => 2,
            ],
        ]);

        // ==========================================
        // UNIT 6: TOPIK TAMBAHAN (ALA W3SCHOOLS)
        // ==========================================
        $unit6 = Unit::updateOrCreate(
            ['course_id' => $course->id, 'order_index' => 6],
            ['title' => 'Unit 6: Topik Tambahan Java']
        );

        $l18 = Lesson::updateOrCreate(
            ['unit_id' => $unit6->id, 'order_index' => 1],
            [
                'title' => 'Switch, Break & Continue',
                'summary_md' => "### Switch Statement\n`switch` memilih satu dari banyak cabang berdasarkan nilai sebuah variabel.\n\n- Tiap `case` diakhiri `break`; **tanpa break** eksekusi jatuh ke case berikutnya (*fall-through*).\n- `default` dijalankan bila tidak ada case yang cocok.\n\n**Break & Continue di loop:**\n- `break` menghentikan loop sepenuhnya.\n- `continue` melewati sisa iterasi saat ini dan lanjut ke iterasi berikutnya.",
                'code_example' => "int hari = 3;\nswitch (hari) {\n    case 1:\n        System.out.println(\"Senin\");\n        break;\n    case 2:\n        System.out.println(\"Selasa\");\n        break;\n    default:\n        System.out.println(\"Bukan Senin/Selasa\");\n}\n\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    System.out.println(i);\n}",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l18, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa output dari switch berikut (perhatikan letak break)?',
                'code_snippet' => "int x = 2;\nswitch (x) {\n    case 1:\n        System.out.println(\"Satu\");\n    case 2:\n        System.out.println(\"Dua\");\n    case 3:\n        System.out.println(\"Tiga\");\n        break;\n    default:\n        System.out.println(\"Nol\");\n}",
                'options_json' => ['Dua lalu Tiga (dua baris)', 'Dua saja', 'Tiga saja', 'Error kompilasi'],
                'correct_answer' => ['value' => 'Dua lalu Tiga (dua baris)'],
                'explanation' => 'Tanpa break setelah case 2, terjadi fall-through sehingga case 3 juga ikut mencetak Tiga.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Keyword manakah yang digunakan untuk melewati sisa iterasi saat ini dan langsung lanjut ke iterasi berikutnya?',
                'code_snippet' => null,
                'options_json' => ['continue', 'break', 'return', 'skip'],
                'correct_answer' => ['value' => 'continue'],
                'explanation' => 'continue melompati sisa body loop untuk iterasi tersebut, sedangkan break menghentikan loop.',
                'order_index' => 2,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi blok switch yang dijalankan ketika tidak ada case yang cocok:',
                'code_snippet' => "switch (kode) {\n    case 1: System.out.println(\"A\"); break;\n    ___:\n        System.out.println(\"Tidak dikenal\");\n        break;\n}",
                'options_json' => ['default', 'else', 'catch', 'other'],
                'correct_answer' => ['value' => 'default'],
                'explanation' => 'Blok default pada switch berperan seperti else pada if-else.',
                'order_index' => 3,
            ],
        ]);

        $l19 = Lesson::updateOrCreate(
            ['unit_id' => $unit6->id, 'order_index' => 2],
            [
                'title' => 'Math, Casting & Wrapper Class',
                'summary_md' => "### Kelas Math\n- `Math.max(a, b)` / `Math.min(a, b)` — nilai terbesar/terkecil.\n- `Math.sqrt(x)` — akar kuadrat, `Math.pow(a, b)` — pangkat.\n- `Math.abs(x)` — nilai absolut.\n- `Math.random()` — angka acak antara `0.0` (inklusif) dan `1.0` (eksklusif).\n\n### Casting\n- Implisit: `int` otomatis naik ke `double`.\n- Eksplisit: `(int) 9.99` memotong desimal menjadi `9` (tidak dibulatkan).\n\n### Wrapper Class\n`Integer.parseInt(\"42\")` dan `Double.parseDouble(\"3.14\")` mengonversi teks menjadi angka.",
                'code_example' => "System.out.println(Math.max(7, 3));\nSystem.out.println(Math.sqrt(25));\nSystem.out.println(Math.abs(-8));\nSystem.out.println((int) (Math.random() * 6) + 1);\n\ndouble harga = 9.99;\nint bulat = (int) harga;\nSystem.out.println(bulat);\n\nint umur = Integer.parseInt(\"42\");\nSystem.out.println(umur + 1);",
                'xp_reward' => 20,
            ]
        );
        $this->seedChallenges($l19, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa hasil casting berikut?',
                'code_snippet' => "double harga = 9.99;\nint bulat = (int) harga;\nSystem.out.println(bulat);",
                'options_json' => ['9', '10', '9.99', 'Error kompilasi'],
                'correct_answer' => ['value' => '9'],
                'explanation' => 'Casting double ke int memotong bagian desimal (truncation), bukan membulatkan ke 10.',
                'order_index' => 1,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi method wrapper untuk mengubah teks "25" menjadi int:',
                'code_snippet' => 'int umur = Integer.___("25");',
                'options_json' => ['parseInt', 'parse', 'valueOf', 'toInt'],
                'correct_answer' => ['value' => 'parseInt'],
                'explanation' => 'Integer.parseInt(String) mengonversi teks numerik menjadi primitif int.',
                'order_index' => 2,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Rentang nilai apa yang dikembalikan Math.random()?',
                'code_snippet' => null,
                'options_json' => [
                    'Acak antara 0.0 (inklusif) dan 1.0 (eksklusif)',
                    'Acak antara 0 dan 100',
                    'Selalu bilangan bulat',
                    'Acak antara -1.0 dan 1.0',
                ],
                'correct_answer' => ['value' => 'Acak antara 0.0 (inklusif) dan 1.0 (eksklusif)'],
                'explanation' => 'Math.random() mengembalikan double >= 0.0 dan < 1.0.',
                'order_index' => 3,
            ],
        ]);

        $l20 = Lesson::updateOrCreate(
            ['unit_id' => $unit6->id, 'order_index' => 3],
            [
                'title' => 'HashSet & Iterator',
                'summary_md' => "### HashSet\n`HashSet` adalah implementasi `Set` yang menyimpan **nilai unik**.\n\n- `add(x)` mengembalikan `false` bila elemen sudah ada (duplikat diabaikan).\n- `contains(x)` memeriksa keberadaan elemen.\n- `remove(x)` menghapus elemen.\n- `size()` menghitung jumlah elemen.\n\n**Perbedaan dengan ArrayList:** Set tidak menyimpan duplikat dan tidak menjamin urutan, sedangkan List berurutan dan boleh duplikat. Gunakan `Iterator` (atau for-each) untuk menelusuri anggota Set.",
                'code_example' => "import java.util.HashSet;\n\nHashSet<String> tag = new HashSet<>();\ntag.add(\"java\");\ntag.add(\"oop\");\ntag.add(\"java\");\n\nSystem.out.println(tag.size());\nSystem.out.println(tag.contains(\"oop\"));\n\nfor (String t : tag) {\n    System.out.println(t);\n}",
                'xp_reward' => 25,
            ]
        );
        $this->seedChallenges($l20, [
            [
                'type' => 'PREDICT_OUTPUT',
                'prompt' => 'Apa nilai yang dicetak oleh kode berikut?',
                'code_snippet' => "HashSet<String> set = new HashSet<>();\nset.add(\"a\");\nset.add(\"b\");\nset.add(\"a\");\nset.add(\"c\");\nSystem.out.println(set.size());",
                'options_json' => ['3', '4', '2', 'Error saat runtime'],
                'correct_answer' => ['value' => '3'],
                'explanation' => 'Elemen "a" yang kedua adalah duplikat sehingga diabaikan; jumlah anggota unik adalah 3.',
                'order_index' => 1,
            ],
            [
                'type' => 'MULTIPLE_CHOICE',
                'prompt' => 'Apa perbedaan utama HashSet dibanding ArrayList?',
                'code_snippet' => null,
                'options_json' => [
                    'HashSet tidak menyimpan duplikat dan tidak menjamin urutan',
                    'HashSet selalu lebih lambat daripada ArrayList',
                    'HashSet hanya bisa menyimpan angka',
                    'ArrayList juga otomatis menghapus duplikat',
                ],
                'correct_answer' => ['value' => 'HashSet tidak menyimpan duplikat dan tidak menjamin urutan'],
                'explanation' => 'Set menuntun keunikan elemen tanpa janji urutan; List menjaga urutan penyisipan dan mengizinkan duplikat.',
                'order_index' => 2,
            ],
            [
                'type' => 'FILL_BLANK',
                'prompt' => 'Lengkapi method untuk memeriksa apakah sebuah nilai ada di dalam HashSet:',
                'code_snippet' => "HashSet<String> set = new HashSet<>();\nset.add(\"java\");\nSystem.out.println(set.___(\"java\"));",
                'options_json' => ['contains', 'has', 'includes', 'exists'],
                'correct_answer' => ['value' => 'contains'],
                'explanation' => 'Set memeriksa keanggotaan dengan method contains().',
                'order_index' => 3,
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
