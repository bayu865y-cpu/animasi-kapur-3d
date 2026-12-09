// stage.ts — Kapur yang Tidak Pernah Habis (9 Des 2026)
// 3D Engine v1 · 1 DUNIA (sekolah, KampungWorld, papan "KELAS 3" +
// "PERPUSTAKAAN") + 4 ZONA + perubahan waktu (pagi day -> sore golden
// -> kilas balik day -> pagi day). Zona: Z1 kelas (papan tulis hijau
// di fasad warung x -24 + bangku berderet), Z2 lorong/selasar (papan
// "JADWAL PELAJARAN" + bangku + atap selasar), Z3 halaman/lapangan
// (tiang bendera + garis lapangan + kerumunan), Z4 gudang kapur
// (gudang + meja panci/cetakan + kanopi gelap + 1 lampu hangat).
//
// Peta dunia (KampungWorld): fasad warung x -29..-19 (z 1,2..1,7,
// papan di z 1,73), trotoar z 0..12, jalan z 12..21,2, bengkel
// x 15..29 (dinamai "PERPUSTAKAAN"). Guru berdiri di depan papan
// (-24, 2,6); bangku kelas z 4,8/6,4; meja guru (-22, 3,4) dengan
// kapur + kotak "SISA KAPUR". Karakter engine selalu menghadap
// kamera (billboard) — arah hadap diatur lewat gaze.
//
// Aksi: 'present'/'point'/'think'/'shrug'/'cheer'/'eureka'/'talk'
// DILARANG di CU/MCU (v4, Poin 33 — bukti MP4 final + still v4):
// 'point'/'eureka'/'cheer' mengangkat 1-2 lengan lurus keluar frame
// (t_002, t_018); 'shrug'/'think' menyilangkan kedua lengan jadi X
// di dada (t_004, t_011); 'talk' TIDAK AMAN di CU/MCU meski sempat
// dikira aman — rig 'talk' (rig.tsx) mengayunkan lengan kanan ke
// [0,8, 2,0] rad setiap 16 frame, dan di CU F11 (still v4 f503)
// lengan guru baru keluar frame kanan (tangan tidak terlihat).
// 'talk' hanya di WS/FS/MS. Pose aman CU/MCU: 'idle' (lengan di
// sisi, terbukti aman di F18 f915), 'proud' (HIP_HAND, tangan di
// pinggang, terbukti aman di F3/F27/F28), 'lookSide' (lengan idle +
// kepala menoleh). CATATAN: properti `talk: true` pada PersonP
// (viseme mulut) TERPISAH dari aksi 'talk' — mulut tetap bergerak
// saat pose tubuh 'idle' selama `talk: true` dipasang.
//
// Papan tulis (reprise Poin 21): boardK 0 = pagi kosong, 1 = penuh
// tulisan (setelah guru menulis), 2 = "BISA" besar (end).
// Kotak SISA KAPUR (Poin 28): chalkBoxLevel naik 0,15 -> 1,0
// mengikuti narasi (kosong -> setengah -> penuh).
import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze, type Key} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** papan tulis: 0 kosong, 1 penuh tulisan, 2 "BISA" */
  boardK: number;
  /** isi kotak SISA KAPUR 0..1 */
  chalkBoxLevel: number;
  /** panci miring menuang 0..1 */
  pourK: number;
  /** kapur baru di cetakan 0..1 */
  moldK: number;
  /** uap panci leleh 0..1 */
  steamK: number;
  /** debu kapur di papan 0..1 */
  dustK: number;
  /** kapur baru di meja guru 0..1 */
  chalkNew: number;
};

type V3 = [number, number, number];

// Dodi menyelinap di selidik: (-33.2, 8.2) -> (-31.34, 6.72)
// (di selatan gudang, di luar kotak gudang; selesai tepat sebelum
// cut F17 over-shoulder. Titik akhir dihitung dari geometri
// over-shoulder F17: Dodi 1,9 m dari Pak Tua (az -54), kamera
// az -70 fov 30 -> Dodi ~16° off-axis, sepotong kepala di tepi frame
// (pola Kopi F9 + Pesulap F18).)
function walkP(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 7;
  let boardK = 1;
  let chalkBoxLevel = 0.3;
  let pourK = 0;
  let moldK = 0;
  let steamK = 0;
  let dustK = 0;
  let chalkNew = 0;

  if (shot === 'hook') {
    // Z3 HALAMAN (pagi, day) -> Z1 KELAS: WS halaman (kerumunan rapat
    // x -2..2 + tiang bendera + gedung sekolah), lalu WS kelas + CU guru.
    // REV stills: kerumunan hook dipindah ke barat + utara, mengelilingi
    // tiang bendera (x -4,5..-1, z 13,5-15) — di posisi lama (x -2..2,
    // z 15,5-17) tiang bendera jatuh di luar frame kiri WS, dan sepertiga
    // bawah frame hanya rumput hijau kosong. Sekarang bendera merah-putih
    // masuk frame dan rombongan berdiri di tepi lapangan (apel pagi).
    // REV gates: kerumunan hook dirapatkan dari x -5..5 (10 m) ke x -2..2
    // — grup 10 m di EWS fov 22 mendorong kamera ke z 178 m, melewati
    // far plane 80 m sehingga semua titik wajah ter-CROP (z=1,00).
    // F1 jadi WS fov 55 (pola Pesulap: WS establishing untuk grup).
    // Dodi + guru baru "teleport" halaman -> kelas tepat pada cut
    // F1->F2 (kata "kelas") — cut menyembunyikan pindahnya.
    clock = 7;
    boardK = 0;
    chalkBoxLevel = 0.15;
    const inClass = lf >= W('hook', 'kelas');
    P.push(
      {
        who: 'teacher',
        p: [-24, 0, 2.6],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [W('hook', 'tidak'), 'proud', 'proud'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'kid',
        p: inClass ? [-24.5, 0, 5.4] : [-2.5, 0, 14.0],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: inClass ? [-24, 1.0, 2.6] : [-6, 1.0, 13.0],
      },
      {
        who: 'youngman',
        // v4: digeser dari (-1,0, 13,5) ke (-2,2, 13,2) — di posisi
        // lama ia subjek paling timur dan kepalanya jatuh 14% di luar
        // tepi kanan frame WS F1 (gates CROP hook0 f24, terungkap
        // setelah snap cut F2; di v3 lolos karena kamera sedang
        // bergerak saat frame itu dicek).
        p: inClass ? [-21.5, 0, 5.4] : [-2.2, 0, 13.2],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: inClass ? [-24, 1.0, 2.6] : [-6, 1.0, 13.0],
      },
      {
        who: 'shopper2',
        p: [-4.0, 0, 14.5],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-6, 1.0, 13.0],
      },
      {
        who: 'preacher',
        p: [-4.5, 0, 13.5],
        ...seq(lf, [[0, 'idle', 'neutral']]),
        gaze: [-6, 1.0, 13.0],
      },
      {
        who: 'rancher',
        p: [-2.0, 0, 15.0],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-6, 1.0, 13.0],
      },
    );
  } else if (shot === 'tokoh') {
    // Z1 KELAS (pagi, day): Bu Guru menulis di papan — kapur tinggal
    // sejumput tapi tidak memendek. Papan terisi setelah "menulis".
    clock = 7;
    boardK = lf < W('tokoh', 'menulis') ? 0 : 1;
    dustK = 1;
    chalkBoxLevel = 0.15;
    P.push({
      who: 'teacher',
      p: [-24, 0, 2.6],
      ...seq(lf, [
        [0, 'idle', 'happy'],
        [W('tokoh', 'tidak'), 'lookSide', 'confused'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'korban1') {
    // Z2 LORONG/SELASAR (pagi, day): Dodi menghitung jarinya — tiga
    // tahun, kapur yang sama, tetap sepanjang jari.
    clock = 8;
    boardK = 1;
    chalkBoxLevel = 0.3;
    P.push({
      who: 'kid',
      p: [-10, 0, 6.6],
      ...seq(lf, [
        [0, 'idle', 'neutral'],
        [W('korban1', 'sama,'), 'idle', 'surprised'],
        [W('korban1', 'tetap'), 'proud', 'proud'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'korban2') {
    // Z3 HALAMAN (pagi, day): guru baru tertawa — pasti ada yang
    // mengganti kapur diam-diam.
    // REV stills: kerumunan korban2 dipindah ke barat (pusat x -2,25)
    // supaya tiang bendera (-6, 13) masuk frame kiri WS — di posisi lama
    // (pusat x 0,5) bendera jatuh di luar frame.
    // REV gates: preacher di (-2,5, 14,8), di utara youngman — di
    // posisi lama (-2,5, 16,8) ia hanya 0,66 m dari kamera CU F11
    // (az +15) sehingga sebagian kepalanya jatuh di belakang bidang
    // kamera dan proyeksinya terbalik menjadi kotak full-frame
    // (FGBLOCK 100% + OCCL youngman). Sekarang 2,5 m dari kamera F11.
    clock = 9;
    boardK = 1;
    chalkBoxLevel = 0.3;
    P.push(
      {
        who: 'youngman',
        p: [-3.5, 0, 15.5],
        ...seq(lf, [
          [0, 'talk', 'happy'],
          [W('korban2', 'tertawa.'), 'idle', 'happy'],
          [W('korban2', 'mengganti'), 'proud', 'proud'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'kid',
        p: [-2.0, 0, 16.5],
        ...seq(lf, [[0, 'idle', 'neutral']]),
        gaze: [-3.5, 1.0, 15.5],
      },
      {
        who: 'shopper2',
        p: [-1.0, 0, 15.5],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-3.5, 1.0, 15.5],
      },
      {
        who: 'preacher',
        p: [-2.5, 0, 14.8],
        ...seq(lf, [[0, 'idle', 'neutral']]),
        gaze: [-3.5, 1.0, 15.5],
      },
    );
  } else if (shot === 'bukti') {
    // Z1 KELAS (sore, golden): Bu Sari memeriksa kapur di meja guru —
    // kapur biasa, debu normal, tidak ada yang aneh.
    clock = 16;
    boardK = 1;
    chalkBoxLevel = 0.5;
    P.push({
      who: 'nurse',
      p: [-21.5, 0, 5.6],
      ...seq(lf, [
        [0, 'idle', 'suspicious'],
        [W('bukti', 'debunya'), 'idle', 'suspicious'],
        [W('bukti', 'aneh.'), 'idle', 'confused'],
      ]),
      gaze: [-22, 1.0, 3.4],
    });
  } else if (shot === 'selidik') {
    // Z4 GUDANG KAPUR (malam, golden): Dodi menyelinap dari selatan
    // gudang ke posisi mengintai (-30,9, 6,25) selama F16 EWS;
    // F17 over-shoulder dari belakangnya ke arah Pak Tua di meja.
    // REV gates: ujung jalan (-31,2, 6,3) -> (-30,9, 6,25) — di posisi
    // lama Dodi 2,25 m dari kamera F17 (fov 22) sehingga kepalanya
    // selebar ~1,0 NDC dan kotaknya menutupi anchor Pak Tua (FGBLOCK
    // 31%). Posisi baru: Dodi 2,61 m dari kamera, kotak kepalanya
    // x[0,54, 1,0] — anchor (0,0) tidak tertutup, kepala tetap
    // sepotong di tepi kanan (EDGE lunak, expected).
    clock = 19;
    boardK = 1;
    chalkBoxLevel = 0.5;
    const p = walkP(-33.2, 8.2, -30.9, 6.25, 0, W('selidik', 'malam.'), lf);
    P.push(
      {
        who: 'kid',
        p,
        ...seq(lf, [
          [0, 'tiredWalk', 'suspicious'],
          [W('selidik', 'menyentuh'), 'idle', 'determined'],
        ]),
        gaze: [-29.8, 1.0, 5.6],
      },
      {
        who: 'oldman',
        p: [-29.8, 0, 5.6],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('selidik', 'tidak'), 'lookSide', 'suspicious'],
        ]),
        gaze: [-30.2, 1.0, 5.0],
      },
    );
  } else if (shot === 'temu') {
    // KILAS BALIK day: F19-F20 Pak Tua mengumpulkan sisa kapur +
    // melelehkan di panci (Z4), F21-F22 kapur baru di cetakan.
    // Panci miring (pourK) + uap (steamK) + cetakan terisi (moldK)
    // mengikuti kata "melelehkannya" / "menuangnya".
    clock = 12;
    boardK = 1;
    steamK = lf < W('temu', 'melelehkannya') ? 0 : 1;
    pourK = lf < W('temu', 'menuangnya') ? 0 : sm01(cl((lf - W('temu', 'menuangnya')) / 30, 0, 1));
    moldK = lf < W('temu', 'menuangnya') + 20 ? 0 : sm01(cl((lf - W('temu', 'menuangnya') - 20) / 12, 0, 1));
    chalkBoxLevel = 0.5 + 0.4 * pourK;
    P.push({
      who: 'oldman',
      // REV gates: (-29.8, 5.6) -> (-29.3, 5.8) -> (-28.8, 5.8) — di
      // temu Pak Tua berdiri di ujung timur meja (0,8 m dari tepi meja)
      // supaya kamera CU panci (di selatan meja) tidak duduk di samping
      // kepalanya: di (-29.3, 5.8) badannya masih menutupi panci 100%
      // (FGBLOCK temu2); di (-28.8, 5.8) ia jatuh di belakang bidang
      // pandang kamera (dz < 0,1). Di selidik ia TETAP di (-29.8, 5.6)
      // — posisi itu yang membuat geometri over-shoulder F17 benar
      // (Dodi az -54 dari Pak Tua, kamera az -70). Pindah posisi antar
      // shot tidak terlihat: selidik->temu adalah lompat kilas balik.
      p: [-28.8, 0, 5.8],
      ...seq(lf, [
        [0, 'tiredWalk', 'neutral'],
        [W('temu', 'melelehkannya'), 'idle', 'happy'],
        [W('temu', 'menuangnya'), 'idle', 'proud'],
        [W('temu', 'cetakan.'), 'proud', 'proud'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'penjelasan') {
    // Z1 KELAS (pagi besok, day): Bu Guru menjelaskan — kapur bukan
    // ajaib; kapur baru tergeletak di meja guru sebagai bukti.
    clock = 7;
    boardK = 1;
    chalkBoxLevel = 1;
    chalkNew = 1;
    P.push({
      who: 'teacher',
      p: [-24, 0, 2.6],
      talk: true,
      ...seq(lf, [
        [0, 'idle', 'neutral'],
        [W('penjelasan', 'bekas'), 'proud', 'proud'],
        [W('penjelasan', 'dibuat'), 'proud', 'proud'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'end') {
    // Z1 KELAS (pagi besok, day): Dodi menulis "BISA" di papan dengan
    // kapur itu, lalu menyimpan potongannya di kotak sisa kapur.
    // Papan jadi "BISA" setelah kata itu; kotak berkurang sedikit
    // setelah "menyimpan" (satu potong diambil... lalu dikembalikan —
    // level turun 1,0 -> 0,85 setelah kata "menyimpan").
    clock = 7;
    boardK = lf < W('end', 'BISA') ? 1 : 2;
    dustK = lf < W('end', 'BISA') ? 0 : 1;
    chalkBoxLevel = lf < W('end', 'menyimpan') ? 1 : 0.85;
    chalkNew = 1;
    P.push(
      {
        who: 'kid',
        p: [-23, 0, 2.9],
        ...seq(lf, [
          [0, 'talk', 'happy'],
          [W('end', 'BISA'), 'proud', 'proud'],
          [W('end', 'menyimpan'), 'proud', 'happy'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'teacher',
        // v4: guru menonton dari baris bangku (x -25,5, z 5,4), bukan
        // di depan papan — di posisi lama (-24,5, 2,6) kepalanya
        // menutupi "3 x 4 = 12" di papan pada FS end (MP4 final t_017).
        p: [-25.5, 0, 5.4],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-23, 1.0, 2.9],
      },
      {
        who: 'youngman',
        p: [-21.5, 0, 5.4],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-23, 1.0, 2.9],
      },
      {
        who: 'nurse',
        p: [-27, 0, 5.4],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-23, 1.0, 2.9],
      },
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    boardK,
    chalkBoxLevel,
    pourK,
    moldK,
    steamK,
    dustK,
    chalkNew,
  };
}
