(function (global) {
  "use strict";

  const MODULES = [
    {
      id: "logika",
      badge: "Modul 1",
      title: "Logika & Dasar Coding",
      description:
        "Kenalan dengan cara berpikir komputer: perintah berurutan, variabel, keputusan if/else, dan perulangan."
    },
    {
      id: "html",
      badge: "Modul 2",
      title: "HTML: Kerangka Web",
      description:
        "Belajar menyusun judul, paragraf, daftar, tautan, dan tombol yang menjadi tulang punggung setiap website."
    },
    {
      id: "css",
      badge: "Modul 3",
      title: "CSS: Desain & Tata Letak",
      description:
        "Mempercantik halaman web dengan warna, ukuran huruf, jarak kotak (box model), dan tata letak Flexbox."
    },
    {
      id: "js-dom",
      badge: "Modul 4",
      title: "JavaScript Interaktif",
      description:
        "Membuat halaman web merespons klik pengguna dengan fungsi dan manipulasi elemen halaman (DOM)."
    }
  ];

  function parseHtmlDoc(html) {
    const parser = new DOMParser();
    return parser.parseFromString(html || "", "text/html");
  }

  const LESSONS = [
    // ================= MODUL 1: LOGIKA =================
    {
      id: "js-hello",
      moduleId: "logika",
      title: "1. Halo Dunia & Perintah Pertama",
      subtitle: "Memahami apa itu coding dan menyuruh komputer mencetak teks.",
      xp: 20,
      mode: "js",
      defaultTab: "console",
      starterCode: '// Ubah teks di dalam tanda kutip di bawah ini\nconsole.log("Halo, saya mulai belajar coding!");\n',
      solution: 'console.log("Halo, Dunia!");\nconsole.log("Saya siap belajar coding dari nol!");\n',
      hint: 'Gunakan console.log("teks kamu") dan pastikan tanda kutip serta kurungnya berpasangan.',
      bodyHtml: `
        <p>
          <strong>Coding</strong> adalah cara kita memberi instruksi langkah demi langkah kepada komputer
          menggunakan bahasa yang bisa dipahami oleh komputer.
        </p>
        <div class="analogy-box">
          <strong>Analogi Resep Masakan:</strong> Bayangkan komputer adalah asisten dapur yang sangat patuh
          tapi tidak bisa menebak. Jika resep berkata <em>"pecahkan telur, lalu goreng"</em>, ia akan
          melakukannya persis sesuai urutan itu.
        </div>
        <h3>Mencetak Teks ke Layar</h3>
        <p>
          Di JavaScript, perintah paling dasar untuk menampilkan pesan ke konsol adalah
          <code>console.log(...)</code>. Teks yang ingin ditampilkan harus diapit tanda kutip
          (<code>"..."</code> atau <code>'...'</code>).
        </p>
        <pre><code>console.log("Selamat pagi!");
console.log(10 + 5);</code></pre>
      `,
      quiz: {
        question: "Mengapa teks di dalam console.log(\"Halo\") harus memakai tanda kutip?",
        options: [
          "Agar komputer tahu bahwa itu adalah teks (string), bukan nama perintah",
          "Supaya warnanya berubah menjadi hijau di browser",
          "Karena komputer hanya bisa membaca huruf kapital"
        ],
        correctIndex: 0,
        explanation:
          "Tepat! Tanda kutip memberi tahu komputer bahwa isinya adalah data teks biasa, bukan perintah atau variabel."
      },
      mission: {
        instruction: "Buat komputer menampilkan minimal 2 baris pesan menggunakan console.log, dan salah satunya harus menyapa namamu atau menyebut kata 'coding'.",
        checklist: [
          "Tulis minimal 2 perintah console.log(...)",
          "Jalankan kode dan pastikan muncul di Konsol Output tanpa error"
        ]
      },
      validate({ logs, errors }) {
        if (errors.length > 0) {
          return { passed: false, message: "Masih ada error pada kodemu. Periksa tanda kutip dan tanda kurung." };
        }
        if (logs.length < 2) {
          return { passed: false, message: "Baru ada " + logs.length + " baris output. Tambahkan minimal 2 baris console.log ya!" };
        }
        return { passed: true, message: "Mantap! Kamu baru saja memberi beberapa instruksi berurutan ke komputer." };
      }
    },
    {
      id: "js-variables",
      moduleId: "logika",
      title: "2. Variabel & Tipe Data",
      subtitle: "Menyimpan data teks, angka, dan status benar/salah di memori.",
      xp: 25,
      mode: "js",
      defaultTab: "console",
      starterCode: 'let nama = "Budi";\nlet umur = 17;\n\nconsole.log("Nama:", nama);\nconsole.log("Umur:", umur);\n',
      solution: 'let nama = "Sinta";\nlet kota = "Bandung";\nlet umur = 20;\n\nconsole.log("Halo, saya " + nama + " dari " + kota);\nconsole.log("Tahun depan umur saya", umur + 1);\n',
      hint: 'Buat variabel baru memakai kata kunci let, misalnya: let kota = "Jakarta"; lalu tampilkan dengan console.log.',
      bodyHtml: `
        <p>
          Saat membuat program, kita sering perlu mengingat suatu nilai (seperti nama pengguna, skor game,
          atau harga barang). Untuk itu kita menggunakan <strong>variabel</strong>.
        </p>
        <div class="analogy-box">
          <strong>Analogi Kotak Berlabel:</strong> Variabel itu seperti kotak penyimpanan yang ditempeli label.
          <code>let skor = 10;</code> artinya kita membuat kotak berlabel <code>skor</code> dan mengisi angka <code>10</code> ke dalamnya.
        </div>
        <h3>3 Tipe Data Paling Dasar</h3>
        <ul>
          <li><strong>String (Teks):</strong> diapit tanda kutip, contoh: <code>"Ani"</code></li>
          <li><strong>Number (Angka):</strong> tanpa tanda kutip, contoh: <code>25</code>, <code>3.14</code></li>
          <li><strong>Boolean (Logika):</strong> hanya bernilai <code>true</code> (benar) atau <code>false</code> (salah)</li>
        </ul>
        <pre><code>let produk = "Buku";
let harga = 45000;
let diskon = true;</code></pre>
      `,
      quiz: {
        question: "Manakah penulisan variabel angka yang paling tepat untuk dihitung?",
        options: [
          'let jumlah = "5";',
          "let jumlah = 5;",
          "5 = let jumlah;"
        ],
        correctIndex: 1,
        explanation:
          "Benar! Angka tidak memakai tanda kutip agar bisa dijumlahkan atau dikalikan secara matematis."
      },
      mission: {
        instruction: "Buat variabel bernama `nama` (teks), `kota` (teks), dan `umur` (angka), lalu tampilkan semuanya di console.log.",
        checklist: [
          "Deklarasikan variabel nama, kota, dan umur",
          "Cetak minimal nama dan kota ke Konsol Output"
        ]
      },
      validate({ code, logs, errors }) {
        if (errors.length > 0) {
          return { passed: false, message: "Ada error sintaks. Pastikan nama teks diapit tanda kutip." };
        }
        const hasNama = /\b(let|const|var)\s+nama\s*=/.test(code);
        const hasKota = /\b(let|const|var)\s+kota\s*=/.test(code);
        const hasUmur = /\b(let|const|var)\s+umur\s*=/.test(code);
        if (!hasNama || !hasKota || !hasUmur) {
          return { passed: false, message: "Pastikan kamu membuat ketiga variabel: nama, kota, dan umur." };
        }
        if (logs.length < 1) {
          return { passed: false, message: "Tampilkan hasilnya memakai console.log ya!" };
        }
        return { passed: true, message: "Keren! Kamu sudah bisa menyimpan dan memanggil data dari variabel." };
      }
    },
    {
      id: "js-conditionals",
      moduleId: "logika",
      title: "3. Membuat Keputusan (If / Else)",
      subtitle: "Mengajarkan komputer memilih tindakan berdasarkan kondisi.",
      xp: 30,
      mode: "js",
      defaultTab: "console",
      starterCode: 'let nilai = 65;\n\nif (nilai >= 75) {\n  console.log("Lulus!");\n} else {\n  console.log("Belajar lagi ya!");\n}\n',
      solution: 'let nilai = 85;\n\nif (nilai >= 75) {\n  console.log("Selamat, kamu Lulus!");\n} else {\n  console.log("Coba lagi!");\n}\n',
      hint: 'Ubah nilai variabel `nilai` menjadi 75 atau lebih, lalu tambahkan kondisi sesuai instruksi.',
      bodyHtml: `
        <p>
          Program yang pintar harus bisa mengambil keputusan. Misalnya: <em>"Jika password benar, izinkan masuk.
          Jika salah, tampilkan peringatan."</em> Di coding, logika ini disebut <strong>percabangan (if / else)</strong>.
        </p>
        <pre><code>let hujan = true;

if (hujan) {
  console.log("Bawa payung!");
} else {
  console.log("Cuaca cerah, jalan santai.");
}</code></pre>
        <h3>Operator Perbandingan</h3>
        <p>
          Kamu bisa membandingkan nilai dengan <code>&gt;</code> (lebih besar), <code>&lt;</code> (lebih kecil),
          <code>&gt;=</code> (lebih besar atau sama dengan), dan <code>===</code> (sama persis).
        </p>
      `,
      quiz: {
        question: "Jika let suhu = 30; lalu dijalankan if (suhu > 35) { ... } else { ... }, bagian mana yang berjalan?",
        options: [
          "Bagian if, karena 30 adalah angka positif",
          "Bagian else, karena 30 tidak lebih besar dari 35",
          "Keduanya berjalan bergantian"
        ],
        correctIndex: 1,
        explanation:
          "Benar! Kondisi 30 > 35 bernilai salah (false), sehingga komputer langsung melompat ke blok else."
      },
      mission: {
        instruction: "Ubah nilai variabel `nilai` agar kondisi `if (nilai >= 75)` terpenuhi dan Konsol menampilkan kata 'Lulus'.",
        checklist: [
          "Tetap gunakan struktur if (...) { ... } else { ... }",
          "Hasil output di konsol mengandung kata 'Lulus'"
        ]
      },
      validate({ code, logs, errors }) {
        if (errors.length > 0) {
          return { passed: false, message: "Periksa kembali tanda kurung kurawal { } pada blok if/else." };
        }
        if (!/\bif\s*\(/.test(code) || !/\belse\b/.test(code)) {
          return { passed: false, message: "Gunakan struktur if dan else dalam kodemu." };
        }
        const joined = logs.join(" ").toLowerCase();
        if (!joined.includes("lulus")) {
          return { passed: false, message: "Pastikan output konsol menampilkan kata 'Lulus' saat nilai >= 75." };
        }
        return { passed: true, message: "Hebat! Programmu sekarang bisa mengambil keputusan secara otomatis." };
      }
    },
    {
      id: "js-loops",
      moduleId: "logika",
      title: "4. Perulangan (Loop)",
      subtitle: "Mengulang tugas berulang kali dengan hanya beberapa baris kode.",
      xp: 30,
      mode: "js",
      defaultTab: "console",
      starterCode: '// Contoh mencetak angka 1 sampai 3\nfor (let i = 1; i <= 3; i++) {\n  console.log("Hitungan ke-" + i);\n}\n',
      solution: 'for (let i = 1; i <= 5; i++) {\n  console.log("Push up ke-" + i);\n}\n',
      hint: 'Ubah angka batas di tengah loop: i <= 3 menjadi i <= 5.',
      bodyHtml: `
        <p>
          Bayangkan kamu diminta menulis <em>"Saya rajin coding"</em> sebanyak 100 kali. Menulis
          <code>console.log</code> 100 kali pasti melelahkan! Dengan <strong>Loop (perulangan)</strong>,
          cukup 3 baris saja.
        </p>
        <pre><code>for (let i = 1; i <= 5; i++) {
  console.log("Nomor:", i);
}</code></pre>
        <p>Cara membacanya:</p>
        <ul>
          <li><code>let i = 1</code> → Mulai menghitung dari 1</li>
          <li><code>i &lt;= 5</code> → Terus ulang selama <code>i</code> belum melewati 5</li>
          <li><code>i++</code> → Setiap selesai satu putaran, tambah <code>i</code> dengan 1</li>
        </ul>
      `,
      quiz: {
        question: "Berapa kali perulangan for (let i = 1; i <= 4; i++) akan berjalan?",
        options: ["3 kali", "4 kali", "5 kali"],
        correctIndex: 1,
        explanation: "Loop berjalan untuk i = 1, 2, 3, dan 4 — totalnya tepat 4 kali."
      },
      mission: {
        instruction: "Ubah perulangan `for` agar mencetak tepat 5 baris output (dari hitungan 1 sampai 5).",
        checklist: [
          "Gunakan perulangan for",
          "Hasil output berjumlah tepat 5 baris"
        ]
      },
      validate({ code, logs, errors }) {
        if (errors.length > 0) {
          return { passed: false, message: "Ada error pada loop. Cek tanda titik koma (;) di dalam for(...)." };
        }
        if (!/\bfor\s*\(/.test(code)) {
          return { passed: false, message: "Gunakan kata kunci for untuk membuat perulangan." };
        }
        if (logs.length !== 5) {
          return { passed: false, message: "Saat ini muncul " + logs.length + " baris. Atur supaya keluar tepat 5 baris (1 sampai 5)." };
        }
        return { passed: true, message: "Luar biasa! Kamu baru saja mengotomatiskan pekerjaan berulang dengan loop." };
      }
    },

    // ================= MODUL 2: HTML =================
    {
      id: "html-basics",
      moduleId: "html",
      title: "5. Mengenal Tag HTML",
      subtitle: "Membangun judul dan paragraf pertama di halaman web.",
      xp: 25,
      mode: "web",
      defaultTab: "preview",
      activeFile: "html",
      starterFiles: {
        html: "<h1>Website Pertamaku</h1>\n<p>Halo! Ini adalah paragraf pertamaku.</p>\n",
        css: "body { font-family: sans-serif; padding: 20px; color: #1e293b; }\nh1 { color: #4f46e5; }",
        js: ""
      },
      solution: {
        html: "<h1>Portofolio Saya</h1>\n<p>Halo, saya sedang belajar membuat website dari nol.</p>\n<h2>Hobi Saya</h2>\n<p>Membaca buku dan belajar pemrograman web.</p>\n",
        css: "body { font-family: sans-serif; padding: 20px; color: #1e293b; }\nh1 { color: #4f46e5; }",
        js: ""
      },
      hint: "Tambahkan tag <h2>Judul Kecil</h2> dan satu lagi tag <p>...</p> di editor index.html.",
      bodyHtml: `
        <p>
          <strong>HTML</strong> (HyperText Markup Language) adalah kerangka sebuah website. Jika website
          adalah sebuah rumah, HTML adalah dinding, pintu, dan jendelanya.
        </p>
        <p>HTML bekerja memakai <strong>tag</strong> yang diapit kurung siku <code>&lt;...&gt;</code>:</p>
        <ul>
          <li><code>&lt;h1&gt;...&lt;/h1&gt;</code> → Judul utama paling besar (ada juga <code>h2</code> hingga <code>h6</code>)</li>
          <li><code>&lt;p&gt;...&lt;/p&gt;</code> → Paragraf teks biasa</li>
        </ul>
        <pre><code>&lt;h1&gt;Judul Halaman&lt;/h1&gt;
&lt;p&gt;Ini isi paragrafnya.&lt;/p&gt;</code></pre>
        <p><em>Tips:</em> Hampir setiap tag pembuka <code>&lt;p&gt;</code> harus ditutup dengan <code>&lt;/p&gt;</code>.</p>
      `,
      quiz: {
        question: "Tag HTML manakah yang digunakan untuk membuat judul utama yang paling besar?",
        options: ["<p>", "<h1>", "<title-big>"],
        correctIndex: 1,
        explanation: "<h1> adalah heading tingkat 1, digunakan untuk judul utama halaman."
      },
      mission: {
        instruction: "Di tab index.html, buatlah minimal satu judul <h1>, satu subjudul <h2>, dan dua paragraf <p>.",
        checklist: [
          "Memiliki tag <h1> dan <h2>",
          "Memiliki minimal 2 tag <p> yang berisi teks"
        ]
      },
      validate({ files }) {
        const doc = parseHtmlDoc(files.html);
        const h1 = doc.querySelector("h1");
        const h2 = doc.querySelector("h2");
        const ps = Array.from(doc.querySelectorAll("p")).filter((el) => el.textContent.trim().length > 0);
        if (!h1 || !h1.textContent.trim()) {
          return { passed: false, message: "Belum ada tag <h1> yang berisi teks." };
        }
        if (!h2 || !h2.textContent.trim()) {
          return { passed: false, message: "Tambahkan satu subjudul menggunakan tag <h2>...</h2>." };
        }
        if (ps.length < 2) {
          return { passed: false, message: "Tambahkan minimal 2 paragraf (<p>) yang berisi teks." };
        }
        return { passed: true, message: "Bagus! Struktur judul dan paragraf HTML-mu sudah rapi." };
      }
    },
    {
      id: "html-list-button",
      moduleId: "html",
      title: "6. Daftar, Tautan & Tombol",
      subtitle: "Menambahkan list bullet, link, dan tombol ke halaman.",
      xp: 25,
      mode: "web",
      defaultTab: "preview",
      activeFile: "html",
      starterFiles: {
        html: '<h2>Daftar Belanja</h2>\n<ul>\n  <li>Apel</li>\n  <li>Roti</li>\n</ul>\n\n<a href="https://example.com" target="_blank">Kunjungi Tautan</a>\n',
        css: "body { font-family: sans-serif; padding: 20px; }\nbutton { margin-top: 12px; padding: 8px 14px; cursor: pointer; }",
        js: ""
      },
      solution: {
        html: '<h2>Target Belajar Minggu Ini</h2>\n<ul>\n  <li>Dasar HTML</li>\n  <li>Styling CSS</li>\n  <li>Logika JavaScript</li>\n</ul>\n\n<a href="https://example.com" target="_blank">Baca Referensi</a>\n<br />\n<button>Mulai Sekarang</button>\n',
        css: "body { font-family: sans-serif; padding: 20px; }\nbutton { margin-top: 12px; padding: 8px 14px; cursor: pointer; }",
        js: ""
      },
      hint: "Tambahkan satu lagi <li>...</li> di dalam <ul>, lalu tambahkan <button>Teks Tombol</button> di bawahnya.",
      bodyHtml: `
        <p>Selain teks, website biasanya punya daftar poin, tautan (link), dan tombol:</p>
        <ul>
          <li><code>&lt;ul&gt;</code> &amp; <code>&lt;li&gt;</code> → Membuat daftar berpoin (unordered list)</li>
          <li><code>&lt;a href="..."&gt;</code> → Tautan yang bisa diklik menuju alamat lain</li>
          <li><code>&lt;button&gt;...&lt;/button&gt;</code> → Tombol aksi</li>
        </ul>
        <pre><code>&lt;ul&gt;
  &lt;li&gt;Poin satu&lt;/li&gt;
  &lt;li&gt;Poin dua&lt;/li&gt;
&lt;/ul&gt;
&lt;button&gt;Klik Saya&lt;/button&gt;</code></pre>
      `,
      quiz: {
        question: "Di dalam tag <ul>, tag apa yang dipakai untuk menulis setiap baris itemnya?",
        options: ["<item>", "<li>", "<p>"],
        correctIndex: 1,
        explanation: "<li> adalah singkatan dari List Item, selalu berada di dalam <ul> atau <ol>."
      },
      mission: {
        instruction: "Tambahkan minimal 3 item <li> di dalam <ul>, dan tambahkan sebuah elemen <button>.",
        checklist: [
          "Minimal 3 item <li> di dalam daftar <ul>",
          "Ada elemen <button> dengan teks di dalamnya"
        ]
      },
      validate({ files }) {
        const doc = parseHtmlDoc(files.html);
        const items = Array.from(doc.querySelectorAll("ul li")).filter((el) => el.textContent.trim().length > 0);
        const btn = doc.querySelector("button");
        if (items.length < 3) {
          return { passed: false, message: "Daftar <ul> baru memiliki " + items.length + " item. Buat minimal 3 item <li>!" };
        }
        if (!btn || !btn.textContent.trim()) {
          return { passed: false, message: "Tambahkan sebuah <button> yang memiliki teks di dalamnya." };
        }
        return { passed: true, message: "Sempurna! Halamanmu kini punya daftar poin dan tombol." };
      }
    },
    {
      id: "html-profile",
      moduleId: "html",
      title: "7. Mini Proyek: Kartu Biodata HTML",
      subtitle: "Menggabungkan elemen div, gambar/emoji, judul, dan daftar.",
      xp: 35,
      mode: "web",
      defaultTab: "preview",
      activeFile: "html",
      starterFiles: {
        html: '<div class="kartu">\n  <h1>Nama Kamu</h1>\n  <p>Tulis bio singkatmu di sini.</p>\n</div>\n',
        css: "body { font-family: sans-serif; padding: 20px; background: #f1f5f9; }\n.kartu { background: white; padding: 20px; border-radius: 12px; border: 1px solid #cbd5e1; max-width: 340px; }",
        js: ""
      },
      solution: {
        html: '<div class="kartu">\n  <h1>Raka Pratama</h1>\n  <p>Calon web developer yang suka desain dan teknologi.</p>\n  <h3>Keahlian yang Dipelajari</h3>\n  <ul>\n    <li>HTML</li>\n    <li>CSS</li>\n  </ul>\n  <button>Hubungi Saya</button>\n</div>\n',
        css: "body { font-family: sans-serif; padding: 20px; background: #f1f5f9; }\n.kartu { background: white; padding: 20px; border-radius: 12px; border: 1px solid #cbd5e1; max-width: 340px; }",
        js: ""
      },
      hint: 'Pastikan semua elemen berada di dalam <div class="kartu">...</div>, termasuk <ul> dan <button>.',
      bodyHtml: `
        <p>
          Tag <code>&lt;div&gt;</code> berfungsi seperti wadah/kotak tak terlihat untuk mengelompokkan
          beberapa elemen agar bisa ditata bersama.
        </p>
        <p>
          Atribut <code>class="kartu"</code> memberi nama panggilan pada wadah tersebut supaya CSS bisa
          mengubah tampilannya nanti.
        </p>
      `,
      quiz: {
        question: "Apa fungsi utama tag <div> dalam HTML?",
        options: [
          "Membuat tulisan menjadi miring",
          "Mengelompokkan beberapa elemen menjadi satu wadah/blok",
          "Menjalankan kode matematika"
        ],
        correctIndex: 1,
        explanation: "Benar! <div> adalah wadah (division) untuk mengelompokkan bagian-bagian halaman web."
      },
      mission: {
        instruction: 'Lengkapi kartu di dalam <div class="kartu"> agar memiliki judul <h1>, paragraf <p>, daftar keahlian <ul> (min. 2 item), dan tombol <button>.',
        checklist: [
          "Semua elemen berada di dalam .kartu",
          "Ada <h1>, <p>, <ul> dengan >= 2 <li>, dan <button>"
        ]
      },
      validate({ files }) {
        const doc = parseHtmlDoc(files.html);
        const card = doc.querySelector(".kartu");
        if (!card) {
          return { passed: false, message: 'Jangan hapus wadah <div class="kartu"> ya!' };
        }
        const h1 = card.querySelector("h1");
        const p = card.querySelector("p");
        const lis = card.querySelectorAll("ul li");
        const btn = card.querySelector("button");
        if (!h1 || !p || lis.length < 2 || !btn) {
          return { passed: false, message: "Di dalam .kartu harus ada <h1>, <p>, <ul> (minimal 2 <li>), dan <button>." };
        }
        return { passed: true, message: "Keren! Kerangka Kartu Biodata HTML pertamamu sudah selesai." };
      }
    },

    // ================= MODUL 3: CSS =================
    {
      id: "css-colors",
      moduleId: "css",
      title: "8. Warna & Tipografi CSS",
      subtitle: "Mengubah warna teks, latar belakang, dan ukuran font.",
      xp: 25,
      mode: "web",
      defaultTab: "preview",
      activeFile: "css",
      starterFiles: {
        html: '<h1 class="judul">Selamat Datang di CSS</h1>\n<p class="deskripsi">CSS membuat website terlihat hidup dan menarik.</p>\n',
        css: "body {\n  font-family: sans-serif;\n  padding: 24px;\n}\n\n.judul {\n  color: black;\n  font-size: 24px;\n}\n",
        js: ""
      },
      solution: {
        html: '<h1 class="judul">Selamat Datang di CSS</h1>\n<p class="deskripsi">CSS membuat website terlihat hidup dan menarik.</p>\n',
        css: "body {\n  font-family: sans-serif;\n  padding: 24px;\n  background-color: #eef2ff;\n}\n\n.judul {\n  color: #4f46e5;\n  font-size: 32px;\n}\n\n.deskripsi {\n  color: #334155;\n  font-size: 18px;\n}\n",
        js: ""
      },
      hint: "Klik tab style.css, lalu ubah color pada .judul (misal: #4f46e5 atau blue) dan tambahkan background-color pada body.",
      bodyHtml: `
        <p>
          Jika HTML adalah kerangka rumah, maka <strong>CSS</strong> (Cascading Style Sheets) adalah cat dinding,
          pilihan font, dan dekorasinya.
        </p>
        <pre><code>.judul {
  color: #2563eb;
  font-size: 32px;
}</code></pre>
        <p>
          Tanda titik <code>.judul</code> artinya: <em>"Cari elemen HTML yang punya <code>class="judul"</code>,
          lalu terapkan gaya ini padanya."</em>
        </p>
      `,
      quiz: {
        question: "Di CSS, simbol apa yang digunakan untuk memilih elemen berdasarkan nama class?",
        options: ["Tanda pagar (#)", "Tanda titik (.)", "Tanda bintang (*)"],
        correctIndex: 1,
        explanation: "Tepat! Titik (.) memilih class (misal .judul), sedangkan pagar (#) memilih id."
      },
      mission: {
        instruction: "Di tab style.css, ubah warna .judul (selain black), perbesar font-size .judul menjadi minimal 28px, dan beri background-color pada body.",
        checklist: [
          "Warna .judul diubah dari black",
          "font-size .judul >= 28px",
          "body memiliki properti background atau background-color"
        ]
      },
      validate({ files }) {
        const css = files.css || "";
        const hasBg = /body\s*\{[^}]*background(-color)?\s*:/i.test(css);
        const colorMatch = css.match(/\.judul\s*\{[^}]*color\s*:\s*([^;\}]+)/i);
        const sizeMatch = css.match(/\.judul\s*\{[^}]*font-size\s*:\s*(\d+)px/i);
        if (!colorMatch || colorMatch[1].trim().toLowerCase() === "black") {
          return { passed: false, message: "Ubah properti color pada .judul menjadi warna lain (misal: royalblue atau #4f46e5)." };
        }
        if (!sizeMatch || Number(sizeMatch[1]) < 28) {
          return { passed: false, message: "Ubah font-size pada .judul menjadi minimal 28px." };
        }
        if (!hasBg) {
          return { passed: false, message: "Tambahkan background-color pada blok body { ... }." };
        }
        return { passed: true, message: "Mantap! Halamanmu sekarang jauh lebih berwarna dan nyaman dibaca." };
      }
    },
    {
      id: "css-box-model",
      moduleId: "css",
      title: "9. Box Model: Padding, Border & Margin",
      subtitle: "Mengatur ruang napas di dalam dan luar kotak elemen.",
      xp: 30,
      mode: "web",
      defaultTab: "preview",
      activeFile: "css",
      starterFiles: {
        html: '<div class="kotak">Kotak Belajar CSS</div>\n<div class="kotak">Kotak Kedua</div>\n',
        css: "body {\n  font-family: sans-serif;\n  padding: 20px;\n}\n\n.kotak {\n  background: #dbeafe;\n  /* Tambahkan padding, border, dan margin di sini */\n}\n",
        js: ""
      },
      solution: {
        html: '<div class="kotak">Kotak Belajar CSS</div>\n<div class="kotak">Kotak Kedua</div>\n',
        css: "body {\n  font-family: sans-serif;\n  padding: 20px;\n}\n\n.kotak {\n  background: #dbeafe;\n  padding: 16px;\n  border: 2px solid #3b82f6;\n  border-radius: 10px;\n  margin-bottom: 14px;\n}\n",
        js: ""
      },
      hint: "Tambahkan di dalam .kotak: padding: 16px; border: 2px solid #3b82f6; margin: 12px;",
      bodyHtml: `
        <p>Di mata CSS, setiap elemen HTML adalah sebuah <strong>kotak</strong> yang punya 3 lapisan jarak:</p>
        <ul>
          <li><strong>Padding:</strong> Jarak di <em>dalam</em> kotak (antara teks dan garis tepi).</li>
          <li><strong>Border:</strong> Garis bingkai kotak (misal: <code>2px solid blue</code>).</li>
          <li><strong>Margin:</strong> Jarak di <em>luar</em> kotak (memisahkan antar elemen).</li>
        </ul>
        <div class="analogy-box">
          <strong>Analogi Bingkai Foto:</strong> Foto adalah konten, ruang putih di dalam bingkai adalah
          <em>padding</em>, kayunya adalah <em>border</em>, dan jarak antar bingkai di dinding adalah <em>margin</em>.
        </div>
      `,
      quiz: {
        question: "Properti mana yang memberi jarak di DALAM kotak antara teks dan garis tepinya?",
        options: ["margin", "padding", "border-radius"],
        correctIndex: 1,
        explanation: "Benar! Padding adalah bantalan jarak di bagian dalam kotak."
      },
      mission: {
        instruction: "Atur .kotak di style.css agar memiliki padding, border, dan margin (atau margin-bottom/top) sehingga kedua kotak terlihat lega dan terpisah.",
        checklist: [
          "Memiliki padding pada .kotak",
          "Memiliki border pada .kotak",
          "Memiliki margin pada .kotak"
        ]
      },
      validate({ files }) {
        const blockMatch = (files.css || "").match(/\.kotak\s*\{([^}]*)\}/i);
        if (!blockMatch) {
          return { passed: false, message: "Blok aturan .kotak { ... } tidak ditemukan di style.css." };
        }
        const rules = blockMatch[1];
        if (!/padding\s*:/i.test(rules)) {
          return { passed: false, message: "Tambahkan properti padding di dalam .kotak." };
        }
        if (!/border\s*:/i.test(rules)) {
          return { passed: false, message: "Tambahkan properti border di dalam .kotak (contoh: border: 2px solid #3b82f6;)." };
        }
        if (!/margin(-top|-bottom|-left|-right)?\s*:/i.test(rules)) {
          return { passed: false, message: "Tambahkan properti margin agar antar kotak ada jarak pemisah." };
        }
        return { passed: true, message: "Hebat! Kamu sudah menguasai konsep Box Model CSS." };
      }
    },
    {
      id: "css-flexbox",
      moduleId: "css",
      title: "10. Menyusun Elemen dengan Flexbox",
      subtitle: "Membuat elemen berjajar rapi secara horizontal atau di tengah.",
      xp: 35,
      mode: "web",
      defaultTab: "preview",
      activeFile: "css",
      starterFiles: {
        html: '<div class="wadah">\n  <div class="item">Menu 1</div>\n  <div class="item">Menu 2</div>\n  <div class="item">Menu 3</div>\n</div>\n',
        css: "body { font-family: sans-serif; padding: 20px; }\n\n.wadah {\n  background: #f1f5f9;\n  padding: 16px;\n  border-radius: 10px;\n  /* Aktifkan flex di sini */\n}\n\n.item {\n  background: #4f46e5;\n  color: white;\n  padding: 12px 18px;\n  border-radius: 8px;\n}\n",
        js: ""
      },
      solution: {
        html: '<div class="wadah">\n  <div class="item">Menu 1</div>\n  <div class="item">Menu 2</div>\n  <div class="item">Menu 3</div>\n</div>\n',
        css: "body { font-family: sans-serif; padding: 20px; }\n\n.wadah {\n  background: #f1f5f9;\n  padding: 16px;\n  border-radius: 10px;\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}\n\n.item {\n  background: #4f46e5;\n  color: white;\n  padding: 12px 18px;\n  border-radius: 8px;\n}\n",
        js: ""
      },
      hint: "Tambahkan display: flex; gap: 12px; dan justify-content: center; di dalam .wadah.",
      bodyHtml: `
        <p>
          Secara default, tag <code>&lt;div&gt;</code> selalu menumpuk ke bawah. Untuk menyusunnya berjajar
          ke samping dengan rapi, programmer modern memakai <strong>Flexbox</strong>!
        </p>
        <pre><code>.wadah {
  display: flex;
  gap: 12px;
  justify-content: center;
}</code></pre>
        <ul>
          <li><code>display: flex;</code> → Mengaktifkan mode sejajar</li>
          <li><code>gap: 12px;</code> → Memberi jarak otomatis antar item</li>
          <li><code>justify-content: center;</code> → Menaruh semua item di tengah</li>
        </ul>
      `,
      quiz: {
        question: "Properti CSS mana yang harus ditulis pada elemen pembungkus (.wadah) untuk mengaktifkan Flexbox?",
        options: ["float: flex;", "display: flex;", "align: horizontal;"],
        correctIndex: 1,
        explanation: "Benar! display: flex; mengubah wadah menjadi flex container."
      },
      mission: {
        instruction: "Ubah .wadah di style.css menjadi flex container dengan display: flex, tambahkan gap, dan atur justify-content.",
        checklist: [
          "Memakai display: flex pada .wadah",
          "Memakai gap untuk jarak antar kotak",
          "Memakai justify-content (misal center atau space-between)"
        ]
      },
      validate({ files }) {
        const blockMatch = (files.css || "").match(/\.wadah\s*\{([^}]*)\}/i);
        if (!blockMatch) {
          return { passed: false, message: "Blok .wadah { ... } tidak ditemukan." };
        }
        const rules = blockMatch[1];
        if (!/display\s*:\s*flex/i.test(rules)) {
          return { passed: false, message: "Tambahkan display: flex; pada .wadah." };
        }
        if (!/gap\s*:/i.test(rules)) {
          return { passed: false, message: "Tambahkan properti gap (misal: gap: 12px;) agar kotak tidak menempel." };
        }
        if (!/justify-content\s*:/i.test(rules)) {
          return { passed: false, message: "Tambahkan justify-content (misal: justify-content: center;)." };
        }
        return { passed: true, message: "Keren! Tata letak horizontal dengan Flexbox sudah kamu kuasai." };
      }
    },

    // ================= MODUL 4: JS INTERAKTIF =================
    {
      id: "js-functions",
      moduleId: "js-dom",
      title: "11. Fungsi (Function) yang Bisa Dipakai Ulang",
      subtitle: "Membungkus serangkaian instruksi ke dalam satu perintah buatan sendiri.",
      xp: 35,
      mode: "js",
      defaultTab: "console",
      starterCode: 'function sapa(nama) {\n  return "Halo, " + nama + "! Semangat belajar!";\n}\n\nconsole.log(sapa("Andi"));\n',
      solution: 'function hitungLuas(panjang, lebar) {\n  return panjang * lebar;\n}\n\nconsole.log("Luas 1:", hitungLuas(5, 4));\nconsole.log("Luas 2:", hitungLuas(10, 3));\n',
      hint: "Buat fungsi bernama hitungLuas(panjang, lebar) yang mengembalikan return panjang * lebar; lalu cetak dengan console.log.",
      bodyHtml: `
        <p>
          <strong>Function (Fungsi)</strong> adalah blok kode yang diberi nama agar bisa dipanggil berkali-kali
          tanpa menulis ulang logikanya.
        </p>
        <pre><code>function tambah(a, b) {
  return a + b;
}

console.log(tambah(3, 5)); // Hasil: 8</code></pre>
        <p>
          Di sini <code>a</code> dan <code>b</code> disebut <strong>parameter</strong> (bahan masukan), dan
          <code>return</code> adalah hasil keluarannya.
        </p>
      `,
      quiz: {
        question: "Apa guna kata kunci `return` di dalam sebuah function?",
        options: [
          "Mengulang fungsi dari awal",
          "Mengembalikan nilai hasil proses fungsi agar bisa dipakai",
          "Menghapus variabel"
        ],
        correctIndex: 1,
        explanation: "Tepat! return mengirimkan hasil perhitungan keluar dari fungsi."
      },
      mission: {
        instruction: "Buat sebuah fungsi bernama `hitungLuas` dengan parameter `(panjang, lebar)` yang mengembalikan hasil `panjang * lebar`, lalu panggil di `console.log`.",
        checklist: [
          "Terdapat function hitungLuas(panjang, lebar)",
          "Mengembalikan perkalian dengan return",
          "Menampilkan hasil pemanggilan fungsi di Konsol Output"
        ]
      },
      validate({ code, logs, errors }) {
        if (errors.length > 0) {
          return { passed: false, message: "Masih ada error di kodemu. Periksa kurung dan ejaan nama fungsi." };
        }
        if (!/function\s+hitungLuas\s*\(/.test(code)) {
          return { passed: false, message: "Buat fungsi dengan nama persis: function hitungLuas(panjang, lebar) { ... }" };
        }
        if (!/\breturn\b/.test(code)) {
          return { passed: false, message: "Gunakan kata kunci return di dalam fungsi hitungLuas." };
        }
        if (logs.length < 1) {
          return { passed: false, message: "Panggil hitungLuas(...) di dalam console.log(...) untuk melihat hasilnya." };
        }
        return { passed: true, message: "Hebat! Kamu sudah bisa membuat perintah (function) milikmu sendiri." };
      }
    },
    {
      id: "final-interactive-card",
      moduleId: "js-dom",
      title: "12. Proyek Akhir: Tombol Interaktif Web",
      subtitle: "Menghubungkan HTML, CSS, dan JavaScript agar tombol merespons klik.",
      xp: 50,
      mode: "web",
      defaultTab: "preview",
      activeFile: "js",
      starterFiles: {
        html: '<div class="kartu">\n  <h2 id="judul">Halo, Pengunjung!</h2>\n  <p>Jumlah klik: <strong id="angka">0</strong></p>\n  <button id="tombol">Tambah Klik</button>\n</div>\n',
        css: "body { font-family: sans-serif; padding: 24px; background: #f8fafc; }\n.kartu { background: white; padding: 24px; border-radius: 14px; border: 1px solid #cbd5e1; max-width: 320px; text-align: center; }\nbutton { background: #4f46e5; color: white; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; font-weight: 600; }",
        js: 'let hitung = 0;\nconst tombol = document.getElementById("tombol");\nconst angka = document.getElementById("angka");\n\n// Tambahkan addEventListener("click", ...) di bawah ini\n'
      },
      solution: {
        html: '<div class="kartu">\n  <h2 id="judul">Halo, Pengunjung!</h2>\n  <p>Jumlah klik: <strong id="angka">0</strong></p>\n  <button id="tombol">Tambah Klik</button>\n</div>\n',
        css: "body { font-family: sans-serif; padding: 24px; background: #f8fafc; }\n.kartu { background: white; padding: 24px; border-radius: 14px; border: 1px solid #cbd5e1; max-width: 320px; text-align: center; }\nbutton { background: #4f46e5; color: white; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; font-weight: 600; }",
        js: 'let hitung = 0;\nconst tombol = document.getElementById("tombol");\nconst angka = document.getElementById("angka");\n\ntombol.addEventListener("click", function () {\n  hitung = hitung + 1;\n  angka.textContent = hitung;\n  console.log("Tombol diklik:", hitung);\n});\n'
      },
      hint: 'Di tab script.js, tulis: tombol.addEventListener("click", function () { hitung++; angka.textContent = hitung; });',
      bodyHtml: `
        <p>
          Inilah puncak dari 3 teknologi web: <strong>HTML</strong> membuat tombol, <strong>CSS</strong>
          membuatnya cantik, dan <strong>JavaScript (DOM)</strong> membuatnya bereaksi saat diklik!
        </p>
        <pre><code>const tombol = document.getElementById("tombol");
tombol.addEventListener("click", function () {
  angka.textContent = hitung;
});</code></pre>
        <p>Setelah dijalankan, coba klik tombol biru di area <strong>Pratinjau Web</strong>!</p>
      `,
      quiz: {
        question: "Perintah JavaScript mana yang digunakan untuk mencari elemen HTML berdasarkan id-nya?",
        options: [
          "document.findClass(...)",
          "document.getElementById(...)",
          "window.searchTag(...)"
        ],
        correctIndex: 1,
        explanation: "Benar! document.getElementById(...) mengambil elemen HTML sesuai atribut id yang dimilikinya."
      },
      mission: {
        instruction: 'Lengkapi tab script.js agar ketika tombol dengan id "tombol" diklik, nilai variabel `hitung` bertambah dan teks di elemen `angka` ikut berubah.',
        checklist: [
          'Memasang addEventListener("click", ...) pada tombol',
          "Mengubah angka.textContent saat tombol diklik",
          "Uji coba klik tombol di Pratinjau Web!"
        ]
      },
      validate({ files }) {
        const js = files.js || "";
        if (!/addEventListener\s*\(\s*["']click["']/.test(js)) {
          return { passed: false, message: 'Pasang event listener klik dengan tombol.addEventListener("click", function () { ... });' };
        }
        if (!/textContent\s*=|innerText\s*=/.test(js)) {
          return { passed: false, message: "Ubah teks angka di layar memakai angka.textContent = hitung;" };
        }
        return { passed: true, message: "Selamat! Kamu baru saja menyelesaikan seluruh kurikulum dasar KodeNol!" };
      }
    }
  ];

  const GLOSSARY = [
    {
      term: "Algoritma",
      meaning: "Urutan langkah logis yang tersusun rapi untuk menyelesaikan suatu masalah.",
      example: "1. Cek saldo → 2. Kurangi harga → 3. Cetak struk"
    },
    {
      term: "Variabel",
      meaning: "Wadah penyimpanan data di dalam memori program yang memiliki nama.",
      example: 'let nama = "Dina";'
    },
    {
      term: "String",
      meaning: "Tipe data berupa teks atau kumpulan karakter yang diapit tanda kutip.",
      example: '"Halo Dunia"'
    },
    {
      term: "Boolean",
      meaning: "Tipe data logika yang hanya punya dua nilai: benar (true) atau salah (false).",
      example: "let sudahLogin = true;"
    },
    {
      term: "Conditional (If / Else)",
      meaning: "Percabangan kode untuk membuat keputusan berdasarkan kondisi tertentu.",
      example: "if (umur >= 17) { ... }"
    },
    {
      term: "Loop (Perulangan)",
      meaning: "Perintah untuk menjalankan blok kode yang sama secara berulang-ulang.",
      example: "for (let i = 1; i <= 5; i++) { ... }"
    },
    {
      term: "Function (Fungsi)",
      meaning: "Sekumpulan kode yang dibungkus dalam satu nama agar mudah dipakai berulang kali.",
      example: "function sapa() { ... }"
    },
    {
      term: "Bug & Debugging",
      meaning: "Bug adalah kesalahan pada program; debugging adalah proses mencari dan memperbaikinya.",
      example: "Lupa menutup tanda kutip atau salah ketik nama variabel."
    },
    {
      term: "HTML",
      meaning: "Bahasa markup untuk menyusun kerangka dan isi sebuah halaman website.",
      example: "<h1>Judul</h1> <p>Paragraf</p>"
    },
    {
      term: "CSS",
      meaning: "Bahasa untuk mengatur tampilan visual website: warna, ukuran, font, dan tata letak.",
      example: "h1 { color: blue; }"
    },
    {
      term: "Flexbox",
      meaning: "Sistem tata letak CSS yang memudahkan penyusunan elemen sejajar horizontal atau vertikal.",
      example: "display: flex; gap: 12px;"
    },
    {
      term: "DOM (Document Object Model)",
      meaning: "Representasi halaman HTML yang bisa diubah secara langsung oleh JavaScript.",
      example: 'document.getElementById("judul").textContent = "Baru";'
    }
  ];

  const PLAYGROUND_TEMPLATES = {
    counter: {
      html: '<div class="box">\n  <h2>Penghitung Klik</h2>\n  <p id="nilai">0</p>\n  <div class="row">\n    <button id="kurang">- Kurang</button>\n    <button id="tambah">+ Tambah</button>\n  </div>\n</div>',
      css: "body {\n  font-family: sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 85vh;\n  background: #f1f5f9;\n}\n.box {\n  background: white;\n  padding: 28px;\n  border-radius: 16px;\n  text-align: center;\n  box-shadow: 0 10px 25px rgba(0,0,0,0.08);\n}\n#nilai {\n  font-size: 42px;\n  font-weight: 700;\n  margin: 12px 0;\n  color: #4f46e5;\n}\n.row { display: flex; gap: 10px; justify-content: center; }\nbutton {\n  padding: 10px 16px;\n  border: none;\n  border-radius: 8px;\n  background: #4f46e5;\n  color: white;\n  cursor: pointer;\n  font-weight: 600;\n}",
      js: 'let angka = 0;\nconst tampil = document.getElementById("nilai");\n\ndocument.getElementById("tambah").onclick = () => {\n  angka++;\n  tampil.textContent = angka;\n  console.log("Angka sekarang:", angka);\n};\n\ndocument.getElementById("kurang").onclick = () => {\n  angka--;\n  tampil.textContent = angka;\n  console.log("Angka sekarang:", angka);\n};'
    },
    profile: {
      html: '<div class="card">\n  <div class="avatar">KN</div>\n  <h1>Belajar Web</h1>\n  <p>Membuat kartu nama digital dengan HTML &amp; CSS Flexbox.</p>\n  <div class="tags">\n    <span>HTML</span>\n    <span>CSS</span>\n    <span>JavaScript</span>\n  </div>\n</div>',
      css: "body {\n  font-family: sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 85vh;\n  background: linear-gradient(135deg, #e0e7ff, #cffafe);\n}\n.card {\n  background: white;\n  padding: 28px;\n  border-radius: 18px;\n  max-width: 300px;\n  text-align: center;\n  box-shadow: 0 14px 30px rgba(15,23,42,0.1);\n}\n.avatar {\n  width: 64px;\n  height: 64px;\n  margin: 0 auto 12px;\n  border-radius: 50%;\n  background: #4f46e5;\n  color: white;\n  display: grid;\n  place-items: center;\n  font-weight: bold;\n  font-size: 20px;\n}\n.tags {\n  display: flex;\n  gap: 8px;\n  justify-content: center;\n  margin-top: 14px;\n}\n.tags span {\n  background: #eef2ff;\n  color: #4338ca;\n  padding: 4px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 600;\n}",
      js: 'console.log("Kartu profil dimuat!");'
    },
    calculator: {
      html: '<div class="calc">\n  <h2>Kalkulator Tambah</h2>\n  <input id="a" type="number" value="10" />\n  <span>+</span>\n  <input id="b" type="number" value="5" />\n  <button id="hitung">=</button>\n  <div class="hasil">Hasil: <strong id="out">15</strong></div>\n</div>',
      css: "body { font-family: sans-serif; padding: 30px; background: #f8fafc; }\n.calc { background: white; padding: 20px; border-radius: 12px; border: 1px solid #cbd5e1; max-width: 340px; }\ninput { width: 70px; padding: 8px; border: 1px solid #94a3b8; border-radius: 6px; }\nbutton { padding: 8px 14px; background: #10b981; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; }\n.hasil { margin-top: 14px; font-size: 18px; }",
      js: 'document.getElementById("hitung").onclick = () => {\n  const a = Number(document.getElementById("a").value);\n  const b = Number(document.getElementById("b").value);\n  const total = a + b;\n  document.getElementById("out").textContent = total;\n  console.log(a + " + " + b + " = " + total);\n};'
    },
    blank: {
      html: "<h1>Halo dari Playground!</h1>\n<p>Edit kode sesukamu di sebelah kiri.</p>",
      css: "body {\n  font-family: sans-serif;\n  padding: 20px;\n}",
      js: 'console.log("Siap bereksperimen!");'
    }
  };

  global.KodeNolData = {
    MODULES,
    LESSONS,
    GLOSSARY,
    PLAYGROUND_TEMPLATES
  };
})(window);
