// Solids untuk "Kapur yang Tidak Pernah Habis" (9 Des 2026)
// Pola kit: SOLIDS = [...spbuSolids().filter(KEEP), ...MINE];
// LOGIC_SOLIDS = SOLIDS.filter(b => b[2] < 1.0).
// KEEP dari spbuSolids: 'bldg warung' (fasad sekolah), 'bldg bengkel'
// (perpustakaan), 'counter' (etalase -> papan di depan?), 'tyres'.
// MINE (kolisi + shadow): meja guru, 6 bangku kelas, papan jadwal,
// bangku lorong, tiang bendera, gudang, meja gudang, peti, karung.
// TIDAK didaftarkan: kursi/peti tempat orang DUDUK (tidak ada di video
// ini), prop rendah/dekoratif (kapur, buku, garis lapangan, bunting,
// pot tanaman), tiang tipis (tiang bendera didaftarkan karena tebal
// dan di tengah halaman — kamera WS tidak boleh menembusnya), pohon
// (tajuk tinggi di atas kepala, batang tipis).
// Format: [xMin, xMax, yMin, yMax, zMin, zMax, label]
import {spbuSolids} from '../../engine/kits/spbu/spbuData';

const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];
const MINE: [number, number, number, number, number, number, string][] = [
  // meja guru: x -22.6..-21.4, z 3.05..3.75, tinggi 0.81
  [-22.6, -21.4, 0, 0.81, 3.05, 3.75, 'meja guru'],
  // 6 bangku kelas: x +-0.55, z +-0.28, tinggi 0.75
  [-28.05, -26.95, 0, 0.75, 4.52, 5.08, 'bangku kiri 1'],
  [-25.05, -23.95, 0, 0.75, 4.52, 5.08, 'bangku tengah 1'],
  [-22.05, -20.95, 0, 0.75, 4.52, 5.08, 'bangku kanan 1'],
  [-28.05, -26.95, 0, 0.75, 6.12, 6.68, 'bangku kiri 2'],
  [-25.05, -23.95, 0, 0.75, 6.12, 6.68, 'bangku tengah 2'],
  [-22.05, -20.95, 0, 0.75, 6.12, 6.68, 'bangku kanan 2'],
  // papan JADWAL PELAJARAN: x -10.8..-9.2, z 4.9..5.1, tinggi 1.9
  // (v4: papan diperkecil 1,8 -> 1,5 m + diturunkan)
  [-10.8, -9.2, 0, 1.9, 4.9, 5.1, 'papan jadwal'],
  // rak buku: x -20.0..-18.6, z 1.7..2.1, tinggi 1.95 (v4, baru)
  [-20.0, -18.6, 0, 1.95, 1.7, 2.1, 'rak buku'],
  // bangku lorong: x -6.8..-5.2, z 5.35..5.85, tinggi 0.5
  [-6.8, -5.2, 0, 0.5, 5.35, 5.85, 'bangku lorong'],
  // tiang bendera: x -6.1..-5.9, z 12.9..13.1, tinggi 6.0
  [-6.1, -5.9, 0, 6.0, 12.9, 13.1, 'tiang bendera'],
  // gudang kapur: x -33.4..-31.0, z 3.3..5.1, tinggi 2.5 (REV gates:
  // digeser 1,4 m ke utara dari z 4.7..6.5 — sudut tenggara lama
  // memotong garis pandang over-shoulder F17)
  [-33.4, -31.0, 0, 2.5, 3.3, 5.1, 'gudang kapur'],
  // meja gudang: x -30.8..-29.6, z 4.65..5.35, tinggi 0.83
  [-30.8, -29.6, 0, 0.83, 4.65, 5.35, 'meja gudang'],
  // peti gudang: x -31.0..-30.0, z 3.3..4.3, tinggi 1.6 (REV gates:
  // dipindah dari (-30.2, 7.6) ke (-30.5, 3.8) — menempel dinding
  // timur gudang; posisi lama menutup wajah Dodi di EWS selidik dan
  // menelan kamera CU low-angle temu)
  [-31.0, -30.0, 0, 1.6, 3.3, 4.3, 'peti gudang'],
  // karung kapur: x -33.2..-32.8, z 5.8..6.2, tinggi 0.35
  [-33.2, -32.8, 0, 0.35, 5.8, 6.2, 'karung kapur'],
];

export const SOLIDS = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
