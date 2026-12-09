# KIT ADDITIONS — Kapur yang Tidak Pernah Habis (stok #5, 9 Des 2026)

Catatan: story ini MEMAKAI kit Engine v1 + KampungWorld apa adanya, dengan
prop story-local di `set.tsx`. Tidak ada perubahan ke engine/kit bersama.
Yang dikembalikan ke kit bila video berikutnya membutuhkannya:

## 1. Papan tulis bertekstur kapur 3-state (`BlackboardProp`)
- Papan hijau 4,6 x 1,7 m + tekstur canvas `boardTex(k)`: 0 kosong (bekas
  hapusan samar), 1 penuh tulisan (soal matematika), 2 "BISA" besar.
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
- Semak bola hijau (batang + sphere) di depan pagar barat, (-33,2, 8,8)
  dan (-33,0, 9,0) — foreground EWS selidik, pemecah bidang pagar.
- ATURAN PENEMPATAN (REV stills): semak TIDAK BOLEH dalam 1,5 m dari
  kamera over-shoulder F17 (kamera di (-33,43, 6,91)) — semak di
  (-33,0, 7,0) hanya 0,43 m dari kamera dan mengisi seperempat frame
  kanan-bawah sebagai gumpalan hijau gelap. Selalu cek jarak semak/
  foreground ke SEMUA posisi kamera, bukan hanya ke subjek.
