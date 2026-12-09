// Continuous camera takes for "Kapur yang Tidak Pernah Habis" (9 Des 2026)
// Aturan KOREKSI tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3/§3.6):
//   - 1 DUNIA (sekolah) + 4 ZONA + 2 perubahan waktu (pagi day ->
//     sore golden -> kilas balik day -> pagi day).
//   - GAYA A long-take travelling: 1 beat = 2-4 framing; total 28
//     framing, rata-rata ~1,97 dtk/framing; framing berganti tiap
//     ~2-3 dtk DALAM travelling (arc/dolly/pan panjang di dalam take),
//     bukan hard-cut rapat. Engine TIDAK PUNYA dissolve — jangan tulis
//     dissolve di sini.
//   - Rotasi skala: 7 dari 7 ukuran dipakai (ECU, CU, MCU, MS, FS, WS, EWS).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maksimal 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (hold + push creep): 9/28 framing (32%). Move eksplisit:
//     arc x10, dolly x6, pullpush x2, crane x1 (F26 FS end).
//   - ATURAN smooth/track (ditemukan di Pesulap saat gates FAIL 354):
//     camAt merata-rata posisi kamera ±5 frame — di cut ke subjek JAUH
//     (zona lain) kamera hasil blend menunjuk ke ruang kosong dan subjek
//     ter-CROP. Jadi SETIAP key di ujung cut jauh memakai smooth: 0
//     (tanpa blend antar key), dan key SUMBER juga track: 2 (jendela
//     smoothing anchor ±2/30 dtk supaya tidak menyeberangi cut).
//     Berlaku untuk F2/F3, F6/F7, F9/F10, F12/F13, F15/F16, F18/F19,
//     F22/F23, F25/F26.
//   - EWS hanya untuk subjek TUNGGAL/rapat (pola Pesulap: EWS
//     selidik = 1 orang, fov 22). Grup LEBAR (5 orang x -5..5 = 10 m)
//     di EWS fov 22 mendorong kamera ke z 178 m — melewati far plane
//     80 m sehingga semua titik wajah ter-CROP (proyeksi z=1,00) dan
//     subjek tak terlihat di render. Establishing grup = WS fov 55,
//     dan grup dirapatkan (x -2..2). F1 hook juga memakai track: 2
//     supaya jendela smoothing tidak menyeberangi teleport Dodi di cut.
//   - Guru di depan papan (meja guru 0,78 m di selatan guru): kamera
//     dari selatan (az ~0-25, el rendah) membuat garis pandang ke wajah
//     MELOMPATI meja (meja rendah, 0,78 m) — aman, tidak seperti meja
//     sulap Pesulap (0,95 m + el rendah = OCCL). Tetap: F23 penjelasan
//     pakai el 12 supaya meja jadi permukaan di bawah frame.
//   - Over-shoulder F17 (pola Kopi F9 + Pesulap F18): subjek oldman,
//     pengamat Dodi 1,28 m dari Pak Tua (az -59 dari Pak Tua), kamera
//     az -70 fov 22 (TELE — fov 30 menaruh kamera D 2,77 m, Dodi 28,7
//     derajat off-axis sehingga TIDAK masuk frame; fov 22 -> D ~3,8 m,
//     Dodi ~5 derajat off-axis, sepotong kepala di tepi frame).
//     REV gates: Dodi 1,9 m dari Pak Tua -> 1,28 m — di 1,9 m Dodi
//     2,25 m dari kamera sehingga kotaknya menutupi anchor (FGBLOCK
//     31%); di 1,28 m kotaknya x[0,54, 1,0], anchor tidak tertutup.
//     EDGE warning di sini EXPECTED (kepala di tepi), seperti di
//     Keranjang v2/Kopi/Pesulap — jangan "memperbaiki" sampai efek
//     over-shoulder-nya hilang. Verifikasi dengan still.
//   - Framing kunci (over-shoulder, ECU reveal) minimal ~1,2 dtk;
//     bila kata pemicunya hanya 1 kata, geser key berikutnya ke kata
//     ke-3 sesudahnya. F13 bukti digeser "memeriksa" -> "kapur"
//     (F13 = 1,17 dtk, bukan flash 0,69 dtk); F14 CU kapur jadi
//     2,43 dtk (dolly lambat gaya A, bukan flash).
//     REV stills: F5 ECU kapur tokoh dipicu "sejumput" (7,78) dengan
//     dur 0,75 — hold-nya hanya 0,09 dtk (3 frame), jadi di still
//     f255 kamera sudah dalam perjalanan ke F6 dan kapur keluar frame
//     (buku mendominasi). Sekarang dipicu "tinggal" (7,34) dur 0,5 —
//     hold 0,78 dtk. F8 ECU korban1 dur 0,75 -> 0,5 (hold 0,39 -> 0,64).
//     Aturan: ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk.
//   - Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya
//     di dekat fasad warung dan meja guru).
//   - v4 SNAP CUT (Poin 34, bukti MP4 final t_003/t_005): travelling
//     dolly/arc antar key yang subjek/zonanya BERBEDA melewati ruang
//     kosong — frame t_005 (12 dtk) SATU frame penuh tanpa subjek
//     (langit + lapangan + lantai), t_003 ECU tanpa kapur (kamera masih
//     dalam perjalanan di atas buku). Perjalanan itu terjadi karena
//     kamera mulai bergerak `lead` detik SEBELUM key dan bergerak
//     selama `dur` (0,5-0,8 dtk) — jadi ~40% tiap framing adalah
//     transit. Perbaikan: transisi antar subjek/zona = HARD CUT —
//     key target `move: 'dolly', lead: 0, dur: 0.05, smooth: 0` (kamera
//     melompat dalam 1-2 frame, seperti hard cut referensi) + key
//     SUMBER `track: 2`. Yang TETAP travelling (dur 0,75-0,8) hanya
//     push-in/arc ke subjek YANG SAMA (WS->CU, MS->CU, FS->CU):
//     subjek tidak pernah keluar frame selama gerak itu.
//   - v4 ECU (Poin 36): F14 + F24 yang dulu CU jadi ECU (ecu: true,
//     fov 35) — di CU, rect grup membuat kapur cuma ~15% lebar frame
//     (t_008/t_016). ECU + rect prop 0,11 m = kapur ~43% lebar frame.
//   - v4 sy (Poin 37 + CAPT): CU sy 0,08 / MCU sy 0,05 — subjek naik
//     ~8% frame supaya pita caption 70% jatuh di rok/celana, bukan di
//     dada/ikat pinggang. Cek still: sy kebesaran memotong topi (CROP).
//   - v4 langit (Poin 6): el wide naik — F1 8->10, F2 6->9, F26 5->8
//     (el tinggi = kamera menunduk = langit <20% frame).
//   - v4 papan (Poin 7): F7 az 10->0 — papan JADWAL tepat di belakang
//     Dodi, tidak terpotong tepi ("SELASA: BAHA..." di t_004).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z3->Z1   WS halaman az 0 el 8 fov 55 hold
//                        -> WS kelas az 15 el 6 dolly
//                        -> CU teacher az 20 el 4 arc
//   tokoh      Z1        MCU teacher az 25 el 4 hold
//                        -> ECU kapur az 30 el 10 dolly
//                        -> CU teacher az -20 el 4 arc
//   korban1    Z2        MCU kid az 10 el 4 hold
//                        -> ECU kapur az 45 el 8 dolly
//                        -> MCU kid az -25 el 5 arc
//   korban2    Z3        WS halaman az -15 el 6 hold
//                        -> CU youngman az 15 el 4 arc
//                        -> MCU youngman az -20 el 5 pullpush
//   bukti      Z1        CU nurse az 180 el 4 hold (kamera di UTARA
//                        Bu Sari — ia menghadap kapur ke utara, jadi
//                        wajahnya front-on; dan jalur dolly F13->F14
//                        berangkat dari utara kepalanya, tidak
//                        menembus kepala seperti az 10 dulu)
//                        -> CU kapur az 60 el 25 dolly (top-down-ish)
//                        -> MCU nurse az 180 el 6 arc (sisi yang sama
//                        dengan F13 supaya busur F14->F15 tidak
//                        menyeberangi kepalanya)
//   selidik    Z4        EWS kid az 90 el 8 fov 22 hold
//                        -> MCU oldman az -70 el 4 fov 22 pullpush (OVER-SHOULDER)
//                        -> CU kid az -20 el 5 arc
//   temu       Z4        MS oldman az 15 el 4 dolly (travelling panjang)
//                        -> CU oldman az -20 el -4 arc (low angle)
//                        -> CU panci az 20 el 10 arc
//                        -> ECU cetakan az 150 el 25 dolly (kamera dari
//                        TENGGARA — Pak Tua di timur laut meja, jadi
//                        kamera az 60 dulu duduk di samping kepalanya:
//                        CAMFACE 0,24 m + FGBLOCK 100%. Dolly, bukan
//                        arc: busur az 20->150 melewati az 52-64,
//                        tepat di kepala Pak Tua)
//   penjelasan Z1        MCU teacher az 55 el 12 hold
//                        -> CU kapurBaru az 120 el 25 dolly (dur 3,0)
//                        -> MCU teacher az -15 el 8 arc
//   end        Z1        FS grup az -15 el 5 crane 2
//                        -> CU kid az 0 el 3 dolly
//                        -> MCU kid az 10 el 5 arc
// Zona: Z1 kelas, Z2 lorong/selasar, Z3 halaman/lapangan, Z4 gudang
// kapur. Pindah zona: Z3->Z1 (hook), Z1->Z2 (korban1), Z2->Z3
// (korban2), Z3->Z1 (bukti), Z1->Z4 (selidik), Z4->Z1 (penjelasan) = 6x.
// Waktu: pagi (day) -> sore (golden) -> kilas balik (day) -> pagi (day).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (EWS hook/selidik,
// WS hook/korban2, FS end), low angle ✓ (temu F20 el -4), high
// angle/crane ✓ (crane 2 end, el 5-10 hook/selidik), over-shoulder ✓
// (selidik F17 MCU fov 30), ECU insert prop ✓ (tokoh F5 ECU kapur,
// korban1 F8 ECU kapur, temu F22 ECU cetakan, ecu: true).
//
// ECU pada prop memakai rect GROUP — framing ketat yang benar; opsi
// ecu: true membebaskan checker head-box. Rect ECU HARUS mencakup prop
// UTUH + konteks (pola Kopi: rect tepat sebesar prop membuat kamera
// terlalu dekat dan prop jadi dinding blur).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // kapur di atas meja guru (-22, 3.4), pusat y ~0.84 (meja 0,78 +
  // kapur 0,05). Rect v4 [0,11, 0,05, 0,11] (dulu 0,14): kapur
  // 0,095 m mengisi ~43% lebar frame ECU (Poin 36, >=40%) — rect
  // 0,14 membuat kapur cuma ~34% (MP4 final t_008/t_016: kapur
  // seperti pil kecil). Rect tetap mencakup kapur UTUH + konteks
  // meja ~5 cm tiap sisi (pola Kopi).
  kapur: [[-22, 0.84, 3.4], [0.11, 0.05, 0.11]],
  // kapur baru di atas meja guru (-21.8, 3.5), muncul di penjelasan/end
  kapurBaru: [[-21.8, 0.84, 3.5], [0.11, 0.05, 0.11]],
  // panci leleh di atas meja gudang (-30.4, 5.0), pusat y ~1.05
  panci: [[-30.4, 1.05, 5.0], [0.25, 0.2, 0.25]],
  // cetakan + kapur baru di atas meja gudang (-30.0, 5.1), pusat y ~0.86
  cetakan: [[-30.0, 0.86, 5.1], [0.16, 0.06, 0.16]],
  // kotak SISA KAPUR di atas meja guru (-21.5, 3.62), pusat y ~0.85
  // REV stills: kotak dipindah dari (-21.6, 3.4) ke (-21.5, 3.62) —
  // 0,55 m dari kapur, supaya tidak mendominasi ECU/CU kapur.
  kotak: [[-21.5, 0.85, 3.62], [0.2, 0.1, 0.15]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z3 HALAMAN (pagi, day) -> Z1 KELAS: WS halaman sebagai establishing (tiang bendera + kerumunan rapat + gedung sekolah + pohon tinggi di latar), WS kelas travelling masuk (papan KELAS 3 + bangku), CU guru saat "tidak pernah habis"',
    keys: [
      K(R.hook, ['kid', 'youngman', 'shopper2', 'preacher', 'rancher'], 'WS', 0, 8, 55, {push: 1.04, arc: 0, track: 2}),
      K(T('hook', 'kelas'), ['teacher', 'kid', 'youngman'], 'WS', 15, 6, 55, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.04, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'tidak'), 'teacher', 'CU', 20, 4, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, smooth: 0, track: 2, sy: 0.08}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z1 KELAS (pagi, day): MCU guru menulis di papan, ECU kapur saat "sejumput" (kapur tinggal sejumput — insert tepat saat kata diucapkan), CU guru bingung saat "tidak pernah memendek"',
    keys: [
      K(R.tokoh, 'teacher', 'MCU', 25, 4, 40, {push: 1.05, arc: 0, smooth: 0, track: 2, sy: 0.05}),
      K(T('tokoh', 'tinggal'), 'prop:kapur', 'ECU', 30, 10, 35, {ecu: true, move: 'dolly', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('tokoh', 'tidak'), 'teacher', 'CU', -20, 4, 40, {move: 'arc', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2, sy: 0.08}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z2 LORONG/SELASAR (pagi, day): MCU Dodi menghitung jarinya, ECU kapur saat "kapur yang sama" (ulang insert ECU dengan detail baru — pola ref05/06), MCU Dodi bangga saat "tetap sepanjang jari"',
    keys: [
      K(R.korban1, 'kid', 'MCU', 0, 4, 40, {push: 1.05, arc: 0, smooth: 0, track: 2, sy: 0.05}),
      K(T('korban1', 'kapur'), 'prop:kapur', 'ECU', 45, 8, 35, {ecu: true, move: 'dolly', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('korban1', 'tetap'), 'kid', 'MCU', -25, 5, 40, {move: 'arc', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2, sy: 0.05}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z3 HALAMAN (pagi, day): WS halaman (guru baru di tengah kerumunan + tiang bendera), CU guru baru tertawa, MCU guru baru menunjuk saat "mengganti kapur diam-diam"',
    keys: [
      K(R.korban2, ['youngman', 'kid', 'shopper2', 'preacher'], 'WS', -15, 6, 50, {push: 1.04, arc: 0, smooth: 0, track: 2}),
      K(T('korban2', 'tertawa.'), 'youngman', 'CU', 15, 4, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.08, arc: 0, smooth: 0, track: 2, sy: 0.08}),
      K(T('korban2', 'mengganti'), 'youngman', 'MCU', -20, 5, 40, {move: 'pullpush', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'bukti',
    why: 'Z1 KELAS (sore, golden): CU Bu Sari memeriksa kapur di meja guru, CU kapur dari atas (el 25, top-down-ish) saat "kapur" — kapur biasa + debu normal, MCU Bu Sari bingung saat "tidak ada yang aneh". F13 digeser "memeriksa" -> "kapur" supaya F13 1,17 dtk (bukan flash 0,69 dtk).',
    keys: [
      K(R.bukti, 'nurse', 'CU', 180, 4, 40, {push: 1.05, arc: 0, smooth: 0, track: 2, sy: 0.08}),
      K(T('bukti', 'kapur'), 'prop:kapur', 'ECU', 45, 14, 35, {ecu: true, move: 'dolly', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('bukti', 'tidak'), 'nurse', 'MCU', 180, 6, 40, {move: 'arc', lead: 0, dur: 0.05, push: 1.06, arc: 0, smooth: 0, track: 2, sy: 0.05}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z4 GUDANG KAPUR (malam, golden): EWS Dodi menyelinap dari selatan gudang (az 90: gudang + pagar + kanopi gelap jadi latar), MCU OVER-SHOULDER dari belakangnya ke arah Pak Tua saat "malam" (~1,9 dtk), CU Dodi curiga saat "menyentuh kapur"',
    keys: [
      K(R.selidik, 'kid', 'EWS', 90, 8, 22, {push: 1.04, arc: 0, smooth: 0, track: 2}),
      K(T('selidik', 'malam.'), 'oldman', 'MCU', -70, 4, 22, {move: 'pullpush', lead: 0, dur: 0.05, push: 1.06, arc: 0, smooth: 0, track: 2, sy: 0.05}),
      K(T('selidik', 'menyentuh'), 'kid', 'CU', -20, 5, 40, {move: 'arc', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2, sy: 0.08}),
    ],
  },
  {
    name: 'temu',
    why: 'KILAS BALIK day: MS Pak Tua mengumpulkan sisa kapur (travelling dolly panjang 2,5 dtk, gaya A), CU low-angle Pak Tua saat "kapur" (el -4 — sudut ekstrem video ini), CU panci leleh saat "melelehkannya", ECU cetakan saat "menuangnya" (kapur baru muncul di cetakan)',
    keys: [
      K(R.temu, 'oldman', 'MS', 15, 4, 44, {move: 'dolly', lead: 0.3, dur: 2.0, push: 1.1, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'kapur'), 'oldman', 'CU', -20, -4, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, smooth: 0, track: 2, sy: 0.08}),
      K(T('temu', 'melelehkannya'), 'prop:panci', 'CU', 20, 15, 40, {move: 'dolly', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'menuangnya'), 'prop:cetakan', 'ECU', 150, 45, 35, {ecu: true, move: 'dolly', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 KELAS (pagi besok, day): MCU guru menjelaskan "Kapur itu bukan ajaib" — el 12 (bukan 5) supaya kamera melompati meja guru 0,78 m: meja jadi permukaan di bawah frame, bukan dinding (pelajaran Pesulap F23). CU kapur baru di meja saat "kapur bekas" (dolly lambat 3,0 dtk karena hold-nya panjang 4,4 dtk), MCU guru bangga saat "dibuat ulang"',
    keys: [
      K(R.penjelasan, 'teacher', 'MCU', 55, 12, 40, {push: 1.05, arc: 0, smooth: 0, track: 2, sy: 0.05}),
      K(T('penjelasan', 'bekas'), 'prop:kapurBaru', 'ECU', 120, 20, 35, {ecu: true, move: 'dolly', lead: 0, dur: 0.05, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('penjelasan', 'dibuat'), 'teacher', 'MCU', -15, 8, 40, {move: 'arc', lead: 0, dur: 0.05, push: 1.06, arc: 0, smooth: 0, track: 2, sy: 0.05}),
    ],
  },
  {
    name: 'end',
    why: 'Z1 KELAS (pagi besok, day): FS crane-up rombongan (Dodi di papan, guru + guru baru + Bu Sari menonton) — az -15 dari barat daya supaya tiang listrik (x -20, z 12,6) keluar frame (pelajaran Pesulap: tiang az 18 membelah frame), CU Dodi saat "BISA", MCU Dodi saat "menyimpan potongannya"',
    keys: [
      K(R.end, ['kid', 'teacher', 'youngman', 'nurse'], 'FS', -15, 8, 50, {crane: 2, push: 1.04, arc: 0, smooth: 0, track: 2}),
      K(T('end', 'BISA'), 'kid', 'CU', 0, 3, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, sy: 0.08}),
      K(T('end', 'menyimpan'), 'kid', 'MCU', 10, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06, arc: 0, sy: 0.05}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 4.24, a: 0.012, z: 0.012}, // "Bu Guru menulis" (tokoh)
  {t: 31.6, a: 0.012, z: 0.012}, // "Ternyata" — kilas balik dimulai (temu)
  {t: 48.57, a: 0.01, z: 0.01}, // "Besoknya" — Dodi menulis BISA (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
