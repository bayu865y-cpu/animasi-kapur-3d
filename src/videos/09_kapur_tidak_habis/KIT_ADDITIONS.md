# KIT ADDITIONS — Kapur yang Tidak Pernah Habis (stok #5, 9 Des 2026)

Catatan: story ini MEMAKAI kit Engine v1 + KampungWorld apa adanya, dengan
prop story-local di `set.tsx`. Tidak ada perubahan ke engine/kit bersama.
Yang dikembalikan ke kit bila video berikutnya membutuhkannya:

## v4 — Perbaikan 10 cacat MP4 final (9 Des 2026 19:56 WIB, Poin 32–37)
Perbandingan MP4 final (1 frame/3 detik, 18 frame) vs ref05/ref06 di
`workspace/animasi-kapur/perbandingan-final/PERBANDINGAN.md`.
Perubahan HANYA di story ini (stage/takes/set/solids/timeline):

- **Pose aman CU/MCU (Poin 33):** `think`/`shrug`/`point`/`present`/
  `eureka`/`cheer` DILARANG di CU/MCU — `think` terbukti menyilangkan
  lengan jadi X di dada (t_004, t_011); `point`/`eureka`/`cheer`
  mengangkat lengan lurus keluar frame (t_002, t_018). Aman:
  `idle`, `proud` (HIP_HAND), `lookSide`. 17 pose diganti di
  `stage.ts` (hook→end). `present`/`point` hanya WS/FS.
- **KOREKSI v4.1 — 'talk' TIDAK aman di CU/MCU:** 'talk' sempat
  dikira aman ("gestur dekat dada"), TAPI rig 'talk' mengayunkan
  lengan kanan ke [0,8, 2,0] rad tiap 16 frame — still v4 f503
  membuktikan lengan guru baru keluar frame kanan di CU. 6 pose
  'talk' di CU/MCU diganti 'idle' (tokoh F4, korban2 F11, bukti,
  temu F20/F21, penjelasan F23); 'talk' tersisa hanya di WS (F10)
  dan FS (F26). Properti `talk: true` (viseme mulut) TERPISAH dari
  aksi 'talk' — mulut tetap bergerak saat pose tubuh 'idle'.
  ATURAN BARU (masuk workflow): pose aman CU/MCU HANYA `idle`,
  `proud`, `lookSide`, `tired` (lengan di sisi).
- **Snap cut (Poin 34):** semua transisi dolly/arc antar-subjek yang
  melewati ruang kosong diganti hard cut (`lead: 0, dur: 0.05,
  smooth: 0` + `track: 2`) — kecuali travelling hook F1→F2 (WS
  halaman → WS kelas, dirancang, gates skip cek saat kamera bergerak).
  Pelajaran gates: snap cut MENGEKSPOS cacat framing F1 yang tadinya
  tersembunyi (youngman 14% di luar tepi kanan WS, CROP hook0 f24) —
  diperbaiki dengan menggeser youngman (-1,0, 13,5) → (-2,2, 13,2).
- **Tekstur story-local (Poin 35):** `woodTex()` (serat kayu canvas,
  dipakai di 3 meja), `rugTex()` (karpet berpola di tengah kelas),
  coretan kapur di `boardTex(0/1)` (matahari + rumah + bekas hapusan
  lebih tebal), sambungan papan pagar/gudang, tali bunting, rumpun
  rumput lapangan, rak buku + globe (`Bookshelf`, ujung timur fasad).
- **ECU prop ≥40% lebar frame (Poin 36):** rect prop kapur/kapurBaru
  [0,14] → [0,11, 0,05, 0,11] (~41–43% lebar frame); F14 + F24
  CU → ECU (`ecu: true`, fov 35, el 20); buku meja guru pindah ke
  sudut barat-laut (-22,55, 3,06); kapur lama disembunyikan saat
  kapur baru muncul (hindari 2 kapur di ECU penjelasan).
- **Panci terbaca (Poin 5):** grup turun ke permukaan meja (y 0,95 →
  0,83 — tadinya melayang 0,11 m), badan tembaga metalness 0,6,
  cairan kapur leleh BERCAHAYA (`meshBasic #fff3c0`), uap 5 gumpalan
  opacity 0,4, + `pointLight` hangat khusus di atas panci.
- **Langit terisi (Poin 6):** +3 pohon tinggi di utara fasad
  (-28/-20/-14, z -3); papan tulis diturunkan (tengah y 1,55 → 1,42)
  supaya papan nama fasad "KELAS 3" tidak terpotong.
- **Teks utuh (Poin 7):** teks papan tulis rata kanan (x 960) +
  "KELAS 3" tengah bawah; papan jadwal diperkecil (1,8×1,1 →
  1,5×0,95) + diturunkan (y 1,6 → 1,35); guru end pindah
  (-24,5, 2,6) → (-25,5, 5,4) supaya tidak menutupi "3 x 4 = 12".
- **Caption maks 2 kata (Poin 37):** 3 pasangan CAPS dipecah
  (44/45, 82/83, 126/127) — total 69 pasangan; `sy` 0,05–0,08 di
  CU/MCU menggeser pita caption ke rok/celana.
- **Zona gelap (Poin 9):** `GudangExtras` — alas gelap lantai Z4,
  lentera gantung hangat kedua + `pointLight`, sapu, 2 karung
  tambahan; semak pagar diperkecil (r 0,36 → 0,24) + digeser utara.
- **Verifikasi v4:** tsc bersih; gates PASS hard=0 warnings=61
  (3 EDGE lunak: wajah non-subjek di tepi frame WS/over-shoulder);
  test render 30 frame 1080×1920 (Video) + 15 still skala penuh
  dibaca sendiri (10 PASS, 5 perlu perbaikan -> v4.1).
- **KOREKSI v4.1 (still v4, 9 Des 2026 ~21:00 WIB):** F14 ECU
  kapur el 20→14, az 60→45 (kapur cuma ~35% + buku mendominasi);
  F22 ECU cetakan el 25→45 (kamera terlalu rendah — hanya sisi
  baki terlihat, 3 kapur baru tersembunyi; frame verifikasi
  digeser f1170→f1185 karena moldK=1 baru di f1184); cairan panci
  naik ke y 0,215 (di atas bibir — dari el 15 cairan di y 0,20
  tersembunyi, panci terbaca ember kosong); uap diperkecil
  (r 0,06–0,10, opacity 0,28 — tadinya balon putih raksasa di CU);
  lentera gantung dibuat sangkar terbuka + bola cahaya terlihat
  (kotak gelap solid terbaca sebagai kotak menggantung di langit
  pada EWS f790); +2 pohon di barat pagar (x -37) mengisi pita
  langit kosong di atas pagar pada EWS selidik.
- **v4.2 (still F16, 9 Des 2026 ~21:27 WIB):** +1 pohon di (-37, 2)
  untuk mengisi kiri atas EWS — TERNYATA di luar frustum kamera
  EWS (pohon 5 m di selatan sumbu pandang, setengah lebar frame
  hanya ~3,7 m di jarak 13 m), jadi tidak terlihat; pohon dibiarkan
  (tidak mengganggu shot lain, tidak ada solid). Langit kiri atas
  EWS tetap pita biru pucat + lapangan hijau ~20% frame — DITERIMA
  sebagai langit EWS (bukan frame kosong: Dodi + pagar + lentera +
  karung + alas + meja mengisi 2/3 bawah frame). Verifikasi akhir
  v4.2: tsc bersih, gates PASS hard=0 warnings=61 (sama), 8 still
  v4.1/v4.2 dibaca ulang SEMUA PASS (F4, F11, F14, F16, F20, F21,
  F22 f1185, F23) + frame f12 diekstrak dari MP4 test render
  (cocok dengan still F1: hook WS + tiang bendera + kerumunan 5
  orang + caption "kapur di").

## 1. Papan tulis bertekstur kapur 3-state (`BlackboardProp`)
- Papan hijau 4,4 x 1,7 m (v4: diturunkan, tengah y 1,42 — supaya papan
  nama fasad "KELAS 3" utuh) + tekstur canvas `boardTex(k)`: 0 kosong
  (bekas hapusan + coretan kapur samar), 1 penuh tulisan (soal
  matematika, SEMUA teks rata kanan supaya tidak tertutup kepala),
  2 "BISA" besar.
- Reprise Poin 21: papan yang sama berubah isinya sepanjang cerita.
- Bisa dipakai ulang untuk papan tulis/papan menu/papan pengumuman lain
  (ganti fungsi `boardTex` sesuai tema).

## 2. Kotak SISA KAPUR dengan isi bertahap (`TeacherDeskProp`)
- Kotak kayu terbuka + label "SISA KAPUR" + 0-6 potongan kapur kecil
  sesuai `chalkBoxLevel` (0,15 -> 1,0 sepanjang cerita).
- Pola "prop pengumpul" (Poin 28): benda yang terisi sedikit demi sedikit
  jadi bukti visual perubahan — bisa dipakai ulang (kotak koin, toples,
  keranjang) dengan mengganti isi + label.

## 3. Meja + panci leleh + cetakan (`GudangTableProp`)
- Panci miring `pourK` (0..1 -> rotasi z -1,0 rad), uap transparan
  `steamK`, cetakan berisi 3 kapur baru `moldK` (scale pop).
- Pola "mesin daur ulang mini": panci + cetakan + uap = proses
  transformasi yang terlihat. Bisa dipakai ulang untuk proses masak/
  leleh/tuang lain (ganti warna isi + bentuk cetakan).

## 4. Bangku kelas + buku warna-warni (`ClassDesks`)
- 6 bangku (2 baris x 3) + buku 2 warna beda tiap bangku — prop TIDAK
  copy-paste (kritik L di Keranjang v2: rak copy-paste kaleng yang sama).
- Pola: warna buku dipilih dari palet lewat indeks aman (modulo positif).

## 5. Zona sekolah dari KampungWorld (tanpa kit baru)
- Fasad warung = "KELAS 3", bengkel = "PERPUSTAKAAN" hijau (`bengkelBg`).
- Papan jadwal, bangku lorong + atap selasar, tiang bendera 6 m +
  garis lapangan, pohon tinggi (pengisi langit di WS), bunting segitiga
  (pengisi langit di WS kelas — pelajaran dari cacat Pesulap: langit
  biru kosong + awan elips di shot lebar).
- Gudang kapur + kanopi gelap + pagar kayu + 1 lampu hangat (Z4 GELAP,
  kontras dengan zona terang — kritik L: zona terasa 1 tempat yang sama).
- REV stills: pagar barat 2,5 -> 1,8 m + 3 rel horizontal + 2 semak
  (lihat §7) — di tinggi lama pagar adalah dinding hitam datar yang
  mengisi 60% frame EWS selidik; sekarang langit + lapangan terlihat
  di atas pagar dan rel memecah bidang datar.

## 6. Aksi/ekspresi yang dipakai (tidak ada aksi baru)
- `point` (menulis di papan) + `dustK` (debu kapur) = menulis.
- `pull` (mengumpulkan sisa kapur) + `pourK` (panci miring) = menuang.
- `cross`, `think`, `lookSide`, `tiredWalk`, `wave`, `cheer`, `proud`.
- Ekspresi: `neutral`, `confused`, `determined`, `surprised`, `happy`,
  `suspicious`, `proud`.

## 7. Semak pagar gudang (`BackdropFence` — 2 semak)
- Semak bola hijau (batang + sphere) di depan pagar barat, v4:
  (-33,2, 9,3) r 0,24 dan (-33,0, 9,5) r 0,22 (diperkecil dari 0,36
  + digeser utara — di MP4 final semak lama terbaca sebagai bola
  hijau raksasa di tepi kiri frame EWS selidik).
- ATURAN PENEMPATAN (REV stills): semak TIDAK BOLEH dalam 1,5 m dari
  kamera over-shoulder F17 (kamera di (-33,43, 6,91)) — semak di
  (-33,0, 7,0) hanya 0,43 m dari kamera dan mengisi seperempat frame
  kanan-bawah sebagai gumpalan hijau gelap. Selalu cek jarak semak/
  foreground ke SEMUA posisi kamera, bukan hanya ke subjek.
