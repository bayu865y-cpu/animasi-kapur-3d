// Light story for "Kapur yang Tidak Pernah Habis" (9 Des 2026)
// 1 dunia (sekolah, KampungWorld, papan "KELAS 3" + "PERPUSTAKAAN")
// + PERUBAHAN WAKTU: pagi day (hook-korban2) -> sore golden (bukti,
// selidik malam gudang) -> kilas balik day (temu, "seharian") -> pagi
// day (penjelasan, end, "besoknya"). TOD berganti tepat pada cut
// (bukti 19.66 dtk, temu 31.60 dtk). 'golden' adalah tampilan
// senja/malam terhangat engine (cahaya #f2c6a8 + lampu hangat);
// SKY_V5 dipakai untuk SEMUA TOD, jadi langit tetap biru siang —
// "malam" di gudang dibaca dari kanopi gelap + 1 lampu hangat +
// narasi "sampai malam", bukan dari langit gelap (batas engine,
// sama seperti Pesulap). Kilas balik tetap 'day' (siang terang,
// kontras jelas dengan golden). MOOD hanya dokumentasi (renderer
// tidak memakainya kecuali kit grocery).
import type {Tod} from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [19.66, 'golden'],
  [31.6, 'day'],
];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
/** store mood 0..1 (0 = bright, 1 = deep tension) — dokumentasi */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 19.66) return 0.3; // pagi terang (hook-korban2)
  if (t < 31.6) return 0.8; // sore golden -> malam gudang gelap berlampu
  if (t < 39.94) return 0.3; // kilas balik siang
  return 0.35; // pagi besoknya
};
// Lampu: 3 bohlam warung (kit) + lampu gudang hangat + lampu lorong +
// lampu tiang bendera halaman. Glow sprite dirender Video.tsx.
export const LAMPS = [...KIT_LAMPS.slice(3), [-30.8, 2.2, 3.0], [-10, 2.6, 5.0], [-6, 3.0, 13.0]] as [number, number, number][];
export const SHAFTS: [number, number][] = [[-24, 4], [-6, 13]];
