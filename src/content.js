// ============================================================
//  EDIT FILE INI untuk mengganti isi cerita.
//  Teks mendukung `kode inline` (pakai backtick) dan *miring*.
// ============================================================

export const profile = {
  nama: 'M Dafa Dwi Saputra',
  kampus: 'Universitas Teknologi Bandung (UTB)', // <- cek, ganti kalau kampusmu beda
  prodi: 'Teknik Informatika',
  semester: 5,
  mataKuliah: 'Personal Development',
  terbit: '28 November 2026',
  waktuBaca: '5 menit',
};

export const judul = {
  sebelum: 'Membangun Aplikasi Pertama di Laravel, dan',
  cmd: 'migrate:fresh',
  sesudah: 'yang Menghapus Semua Datanya',
};

export const deck =
  'Catatan seorang mahasiswa yang membangun aplikasi Laravel pertamanya: dari php artisan serve yang pertama, form yang menolak menyimpan, sampai satu perintah yang menghapus semua data.';

const migrationCode = String.raw`Schema::create('catatan', function (Blueprint $table) {
    $table->id();
    $table->string('judul', 80);
    $table->text('isi');
    $table->timestamps();
});`;

const routeCode = String.raw`// routes/web.php
Route::get('/catatan', [CatatanController::class, 'index']);
Route::post('/catatan', [CatatanController::class, 'store']);

// app/Http/Controllers/CatatanController.php
public function store(Request $request)
{
    $data = $request->validate([
        'judul' => 'required|max:80',
        'isi'   => 'required',
    ]);

    Catatan::create($data);

    return redirect('/catatan');
}`;

const fillableCode = String.raw`// app/Models/Catatan.php
class Catatan extends Model
{
    protected $fillable = ['judul', 'isi'];
}

// database/seeders/DatabaseSeeder.php
public function run(): void
{
    Catatan::create([
        'judul' => 'Hari pertama dengan artisan',
        'isi'   => 'serve berjalan, lampu menyala.',
    ]);
}`;

export const chapters = [
  {
    id: 'pembuka',
    file: 'create_ide_aplikasi',
    label: 'Pembuka',
    title: 'Dari Ide ke Folder Kosong',
    blocks: [
      {
        t: 'p',
        lede: true,
        text: 'Aplikasi pertamaku di Laravel sangat sederhana: sebuah aplikasi catatan. Pengguna bisa menulis judul dan isi, menyimpannya, lalu melihat daftarnya. Tidak ada yang spektakuler, tapi bagiku itu pertama kalinya membangun sesuatu dari folder kosong sampai bisa dipakai.',
      },
      {
        t: 'p',
        text: 'Sebelumnya, web yang kubuat cuma satu file `index.php` berisi campuran query SQL, HTML, dan CSS. Jalan, tapi sulit dirawat. Begitu membuka proyek Laravel baru, kesan pertamaku: kok folder-nya banyak sekali? `app`, `routes`, `resources`, `database`, `storage`.',
      },
      {
        t: 'p',
        text: 'Belakangan aku paham, folder-folder itu bukan untuk mempersulit. Mereka adalah laci: setiap jenis kode punya tempatnya sendiri, dan gunanya baru terasa ketika aplikasinya mulai membesar.',
      },
    ],
  },
  {
    id: 'artisan',
    file: 'create_artisan',
    label: 'Mulai',
    title: 'Lampu Pertama Menyala',
    blocks: [
      {
        t: 'p',
        text: 'Langkah pertama adalah membuat proyek dengan Composer, lalu mengetik `php artisan serve`. Ketika terminal menulis bahwa server berjalan di `127.0.0.1:8000` dan halaman bawaan Laravel muncul di browser, rasanya seperti menyalakan lampu di ruangan yang selama ini gelap.',
      },
      {
        t: 'p',
        text: 'Alur dasarnya kupahami lewat tiga kata: *route*, *controller*, *view*. Browser meminta sebuah alamat, route menunjuk controller, controller mengambil data lewat model, lalu view menampilkannya. Setelah alur ini masuk kepala, kode yang tadinya terasa tersebar mulai punya urutan.',
      },
      { t: 'code', file: 'routes + controller', code: routeCode },
    ],
  },
  {
    id: 'migrasi',
    file: 'create_catatan_table',
    label: 'Database',
    title: 'Menyiapkan Tempat Menyimpan Catatan',
    blocks: [
      {
        t: 'p',
        text: 'Agar catatan bisa disimpan, aplikasi butuh tabel. Di Laravel, tabel dibuat lewat *migration*: struktur database ditulis sebagai kode, punya nama file bertanggal, dan bisa dijalankan ulang di komputer mana pun. Seperti buku catatan perubahan untuk database.',
      },
      { t: 'code', file: 'database/migrations/..._create_catatan_table.php', code: migrationCode },
      {
        t: 'p',
        text: 'Coba sendiri di meja kecil di bawah ini. Ini simulasi, bukan Laravel sungguhan, tapi perilakunya sengaja dibuat mirip dengan yang terjadi ketika membangun aplikasi catatan tadi. Klik `migrate` dulu, lalu `db:seed`, lalu coba tambah catatan sendiri dan baca pesan errornya.',
      },
      { t: 'demo' },
    ],
  },
  {
    id: 'kesalahan',
    file: 'add_kesalahan_to_aplikasi',
    label: 'Kesalahan',
    title: 'Tiga Hal yang Membuat Aplikasiku Berhenti',
    blocks: [
      {
        t: 'p',
        text: 'Membangun aplikasi pertama tidak mulus, dan justru bagian tidak mulus inilah yang paling banyak mengajariku. Ini tiga yang paling terasa.',
      },
      {
        t: 'errata',
        items: [
          {
            code: '419',
            title: 'Page Expired',
            text: 'Form catatanku tidak mau menyimpan apa pun. Layar hanya menulis *419 | Page Expired*. Ternyata ada satu baris yang kulupakan di dalam form: `@csrf`. Token itu cara Laravel memastikan form benar-benar dikirim dari halaman kita sendiri.',
          },
          {
            code: 'Mass',
            title: 'MassAssignmentException',
            text: 'Setelah form jalan, `Catatan::create($data)` melempar error yang menyuruhku menambahkan kolom ke `$fillable`. Awalnya kesal. Lalu paham: itu pagar pengaman supaya tidak sembarang kolom bisa diisi lewat request.',
          },
          {
            code: '-all',
            title: 'migrate:fresh',
            text: 'Yang paling mahal harganya. Ketika kolom baru tidak muncul, aku menjalankan `php artisan migrate:fresh` karena kukira itu jalan pintas. Kolomnya muncul. Seluruh data uji yang sudah kuketik ikut hilang. Perintah itu memang menghapus semua tabel lalu membuatnya ulang. Salahku, bukan salah Laravel.',
          },
        ],
      },
    ],
  },
  {
    id: 'pelajaran',
    file: 'create_pelajaran_table',
    label: 'Pelajaran',
    title: 'Yang Kubawa Pulang',
    blocks: [
      {
        t: 'p',
        text: 'Setelah aplikasi catatan pertamaku akhirnya berjalan, caraku bekerja berubah. Bukan jadi sempurna, tapi lebih hati-hati dan lebih mudah pulih ketika salah.',
      },
      {
        t: 'lessons',
        items: [
          {
            h: 'Baca error dari atas.',
            text: 'Nama file dan nomor baris di pesan error biasanya sudah menunjuk lokasinya. Dulu aku langsung panik dan mengubah kode di tempat yang salah.',
          },
          {
            h: 'Ubah tabel lewat migration baru.',
            text: 'Untuk menambah kolom, buat migration baru lalu `migrate`. `migrate:fresh` hanya untuk saat memang ingin mulai dari nol.',
          },
          {
            h: 'Data uji harus bisa dibuat ulang.',
            text: 'Itulah gunanya seeder. Sekarang data contoh bisa kembali dengan satu perintah, `php artisan db:seed`.',
          },
          {
            h: 'Ikuti konvensi dulu.',
            text: 'Nama tabel jamak, nama model tunggal, struktur folder bawaan. Melawan aturan itu menghabiskan tenaga yang sebenarnya bisa dipakai membangun fitur.',
          },
        ],
      },
      { t: 'code', file: 'Model + Seeder', code: fillableCode },
      {
        t: 'quote',
        text: 'Framework tidak menghilangkan kesalahan. Ia hanya membuat kesalahan punya nama yang bisa dicari.',
      },
    ],
  },
  {
    id: 'penutup',
    file: 'create_langkah_berikutnya',
    label: 'Penutup',
    title: 'Langkah Berikutnya',
    blocks: [
      {
        t: 'p',
        text: 'Berikutnya aku ingin menambahkan fitur edit dan hapus pada aplikasi catatan, lalu belajar relasi antar model (`hasMany` dan `belongsTo`) dan autentikasi supaya tiap pengguna punya catatannya sendiri.',
      },
      {
        t: 'p',
        text: 'Kalau kamu juga sedang membangun aplikasi Laravel pertamamu dan pernah menjalankan `migrate:fresh` di saat yang salah, kamu tidak sendirian. Tinggalkan catatan di buku tamu di bawah.',
      },
      { t: 'guestbook' },
    ],
  },
];
