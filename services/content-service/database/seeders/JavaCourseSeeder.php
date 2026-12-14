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
