// Set & hero props for "Kapur yang Tidak Pernah Habis" (9 Des 2026)
// 1 dunia: sekolah (KampungWorld, papan "KELAS 3" di fasad warung +
// bengkel dinamai "PERPUSTAKAAN" hijau).
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   BlackboardProp — papan tulis hijau 4,6 x 1,7 m di fasad (-24,
//                     1,78) + tulisan kapur sesuai boardK (0 kosong,
//                     1 penuh tulisan, 2 "BISA" besar) — reprise Poin 21.
//   TeacherDeskProp — meja guru (-22, 3,4) + kapur hero + kotak
//                     "SISA KAPUR" yang terisi bertahap (Poin 28).
//   ClassDeskProp  — 6 bangku kelas (2 baris) + buku warna-warni.
//   NoticeBoardProp — papan "JADWAL PELAJARAN" di lorong (-10, 5,0).
//   BenchProp      — bangku lorong + pot tanaman.
//   SelasarRoof    — atap selasar di atas lorong (x -16..-2, y 3,0).
//   FlagpoleProp   — tiang bendera 6 m di halaman (-6, 13).
//   FieldLines     — garis lapangan putih di jalan (x -5..5, z 14..19).
//   YardTrees      — pohon tinggi di utara (mengisi langit di WS
//                     halaman) + selatan (mengisi langit di WS kelas).
//   Bunting        — bendera segitiga di depan kelas (mengisi langit
//                     di WS kelas — pelajaran dari cacat Pesulap: langit
//                     biru kosong + awan elips di shot lebar).
//   ShedProp       — gudang kapur (-32,2, 5,6) + pintu + papan.
//   GudangTableProp — meja gudang + panci leleh (miring saat pourK)
//                     + uap (steamK) + cetakan (moldK).
//   GudangCrates   — peti + karung di gudang.
//   DarkCanopy + BackdropFence — kanopi gelap + pagar kayu gelap
//                     barat (Z4 GELAP + 1 lampu hangat, kontras).
//   ChalkDust      — debu kapur di papan saat menulis (dustK).
// Reused: <KampungWorld>, kit <Warung> pointLight hangat.
// Zona: Z1 kelas, Z2 lorong/selasar, Z3 halaman/lapangan, Z4 gudang kapur.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld} from '../../engine/kits/spbu/spbu';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---- canvas sign (pola kit: teks dicat ke canvas -> CanvasTexture) ----
const signCache = new Map<string, THREE.Texture>();
const signTex = (text: string, bg = '#241726', fg = '#ffe24a', w = 512, h = 256) => {
  const k = [text, bg, fg].join('|');
  if (!signCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const L = text.split('\n');
    let fs = 92;
    g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`;
    while (Math.max(...L.map((s) => g.measureText(s).width)) > w * 0.86 && fs > 20) { fs -= 4; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; }
    L.forEach((s, i) => g.fillText(s, w / 2, h / 2 + (i - (L.length - 1) / 2) * fs * 1.15));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    signCache.set(k, t);
  }
  return signCache.get(k)!;
};

// ---- tekstur kayu (Poin 35, v4): serat kayu untuk permukaan meja —
// bidang warna datar (meja oranye polos di MP4 final t_008/t_016)
// diganti tekstur garis serat + simpul. Story-local, kit tidak disentuh.
const woodCache = new Map<string, THREE.Texture>();
const woodTex = (base = '#a9713f', dark = '#7d4f27', light = '#c08a4e') => {
  const k = [base, dark, light].join('|');
  if (!woodCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = base; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 46; i++) {
      const y = Math.random() * 256;
      g.strokeStyle = Math.random() > 0.5 ? dark : light;
      g.globalAlpha = 0.25 + Math.random() * 0.35;
      g.lineWidth = 1 + Math.random() * 3;
      g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= 512; x += 64) g.lineTo(x, y + Math.sin(x * 0.02 + i) * 4);
      g.stroke();
    }
    g.globalAlpha = 0.5;
    for (let i = 0; i < 4; i++) {
      const x = 60 + Math.random() * 390, y = 30 + Math.random() * 190;
      g.strokeStyle = dark; g.lineWidth = 2;
      g.beginPath(); g.ellipse(x, y, 14, 7, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.ellipse(x, y, 6, 3, 0, 0, Math.PI * 2); g.stroke();
    }
    g.globalAlpha = 1;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    woodCache.set(k, t);
  }
  return woodCache.get(k)!;
};

// ---- tekstur karpet bermotif (Poin 35, v4): lantai ubin abu polos
// di WS/FS (MP4 final t_001/t_017: sepertiga bawah hanya ubin kosong)
// dipecah karpet berpola di tengah kelas.
const rugCache = new Map<string, THREE.Texture>();
const rugTex = () => {
  if (!rugCache.has('r')) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 384;
    const g = c.getContext('2d')!;
    g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 512, 384);
    g.strokeStyle = '#c8372a'; g.lineWidth = 22; g.strokeRect(14, 14, 484, 356);
    g.strokeStyle = '#2f6f73'; g.lineWidth = 6; g.strokeRect(40, 40, 432, 304);
    const cols = ['#c8372a', '#2f6f73', '#e8c33a'];
    for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) {
      const x = 96 + q * 106, y = 92 + r * 100;
      g.fillStyle = cols[(r + q) % 3];
      g.beginPath(); g.moveTo(x, y - 34); g.lineTo(x + 34, y); g.lineTo(x, y + 34); g.lineTo(x - 34, y); g.closePath(); g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    rugCache.set('r', t);
  }
  return rugCache.get('r')!;
};

// ---- papan tulis: tekstur kapur sesuai boardK (reprise Poin 21) ----
const boardCache = new Map<number, THREE.Texture>();
const boardTex = (k: number) => {
  if (!boardCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 384;
    const g = c.getContext('2d')!;
    g.fillStyle = '#2e7d32'; g.fillRect(0, 0, 1024, 384);
    // bingkai kayu
    g.strokeStyle = '#8a5a32'; g.lineWidth = 16; g.strokeRect(8, 8, 1008, 368);
    g.fillStyle = '#f4f1e2'; g.textBaseline = 'middle';
    if (k === 0) {
      // pagi kosong: bekas hapusan + coretan kapur samar (Poin 35)
      g.fillStyle = 'rgba(244,241,226,0.28)';
      for (let i = 0; i < 6; i++) { g.fillRect(120 + i * 40, 90 + i * 45, 260, 10); }
      g.strokeStyle = 'rgba(244,241,226,0.35)'; g.lineWidth = 6;
      g.beginPath(); g.moveTo(700, 120); g.quadraticCurveTo(800, 80, 900, 130); g.stroke();
      g.beginPath(); g.moveTo(720, 220); g.quadraticCurveTo(820, 260, 880, 210); g.stroke();
    } else if (k === 1) {
      // siang penuh tulisan — v4: SEMUA teks rata kanan (x 960) supaya
      // tidak tertutup kepala guru/Dodi yang berdiri di tengah papan
      // (MP4 final t_014 "BUDI MEMB..." terpotong kiri, t_017 "3 x 4"
      // tertutup kepala); "KELAS 3" di tengah bawah.
      // Coretan kapur kiri: matahari + rumah kecil (Poin 35).
      g.strokeStyle = 'rgba(244,241,226,0.85)'; g.lineWidth = 5;
      g.beginPath(); g.arc(110, 90, 34, 0, Math.PI * 2); g.stroke();
      for (let a = 0; a < 8; a++) { const t = (a / 8) * Math.PI * 2; g.beginPath(); g.moveTo(110 + Math.cos(t) * 44, 90 + Math.sin(t) * 44); g.lineTo(110 + Math.cos(t) * 58, 90 + Math.sin(t) * 58); g.stroke(); }
      g.strokeRect(70, 230, 90, 70); g.beginPath(); g.moveTo(60, 230); g.lineTo(115, 190); g.lineTo(170, 230); g.stroke();
      g.font = '900 64px "Archivo Black", Impact, sans-serif';
      g.textAlign = 'right';
      g.fillText('2 + 2 = 4', 960, 80);
      g.fillText('BUDI MEMBACA BUKU', 960, 170);
      g.fillText('3 x 4 = 12', 960, 260);
      g.font = '900 44px "Archivo Black", Impact, sans-serif';
      g.textAlign = 'center';
      g.fillText('KELAS 3', 512, 330);
    } else {
      // besok: "BISA" besar
      g.font = '900 190px "Archivo Black", Impact, sans-serif';
      g.textAlign = 'center';
      g.fillText('BISA', 512, 180);
      g.fillRect(300, 290, 424, 12);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    boardCache.set(k, t);
  }
  return boardCache.get(k)!;
};

// ---- kapur putih (batang + ujung runcing) ----
const ChalkStick: React.FC<{p: [number, number, number]; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={s} name="kapur_0900">
    <mesh position={[0, 0.012, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.011, 0.011, 0.075, 10]} />
      <meshStandardMaterial color="#fbf7ee" roughness={0.9} />
    </mesh>
    <mesh position={[0.048, 0.012, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
      <coneGeometry args={[0.011, 0.02, 10]} />
      <meshStandardMaterial color="#fbf7ee" roughness={0.9} />
    </mesh>
  </group>
);

// ---- papan tulis hijau di fasad ----
// v4: papan diturunkan (tengah y 1,55 -> 1,42; atas 2,40 -> 2,27)
// supaya tidak menutupi papan nama fasad "KELAS 3" di atasnya
// (MP4 final t_001/t_017: huruf "KELAS 3" terpotong bawahnya).
const BlackboardProp: React.FC<{k: number}> = ({k}) => (
  <group name="papan_tulis_0900">
    <mesh position={[-24, 1.42, 1.78]} castShadow receiveShadow>
      <boxGeometry args={[4.4, 1.7, 0.06]} />
      <meshStandardMaterial color="#2e7d32" roughness={0.85} />
    </mesh>
    <mesh position={[-24, 1.42, 1.82]}>
      <planeGeometry args={[4.3, 1.6]} />
      <meshBasicMaterial map={boardTex(k)} />
    </mesh>
    {/* baki kapur di bawah papan */}
    <mesh position={[-24, 0.54, 1.82]} castShadow>
      <boxGeometry args={[4.4, 0.05, 0.12]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
  </group>
);

// ---- meja guru + kapur hero + kotak SISA KAPUR ----
const TeacherDeskProp: React.FC<{boxLevel: number; chalkNew: number}> = ({boxLevel, chalkNew}) => {
  const stubs = Math.round(boxLevel * 6);
  return (
    <group name="meja_guru_0900">
      {/* kaki */}
      {[[-22.55, 3.1], [-21.45, 3.1], [-22.55, 3.7], [-21.45, 3.7]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.39, z]} castShadow>
          <boxGeometry args={[0.07, 0.78, 0.07]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.7} />
        </mesh>
      ))}
      {/* papan atas */}
      <mesh position={[-22, 0.78, 3.4]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.06, 0.7]} />
        <meshStandardMaterial color="#a9713f" roughness={0.6} />
      </mesh>
      {/* serat kayu di atas meja (Poin 35, v4) — bidang oranye datar
          di ECU (t_008/t_016) dipecah garis serat kayu. */}
      <mesh position={[-22, 0.815, 3.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.16, 0.66]} />
        <meshStandardMaterial map={woodTex()} roughness={0.6} />
      </mesh>
      {/* buku di atas meja — v4: pindah ke sudut barat-laut meja
          (-22,55, 3,06), jauh dari kamera ECU (az 30 dari tenggara);
          di posisi lama (-22,5, 3,15) buku mendominasi ECU kapur
          (t_003: ECU isinya cuma buku merah/biru, kapur tidak ada). */}
      <mesh position={[-22.55, 0.84, 3.06]} rotation={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.3, 0.05, 0.22]} />
        <meshStandardMaterial color="#2f6f73" roughness={0.6} />
      </mesh>
      <mesh position={[-22.55, 0.88, 3.06]} rotation={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.26, 0.04, 0.2]} />
        <meshStandardMaterial color="#c8372a" roughness={0.6} />
      </mesh>
      {/* globe kecil di sudut timur-laut meja — konteks kelas di ECU */}
      <group position={[-21.55, 0.81, 3.12]}>
        <mesh position={[0, 0.05, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.035, 0.1, 8]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.16, 0]} castShadow>
          <sphereGeometry args={[0.09, 12, 10]} />
          <meshStandardMaterial color="#5aa8ff" roughness={0.5} />
        </mesh>
      </group>
      {/* kapur hero di atas meja — v4: disembunyikan saat kapur baru
          muncul (penjelasan/end, chalkNew=1) supaya ECU kapur baru
          tidak menampilkan DUA kapur yang membingungkan (t_016). */}
      {chalkNew < 0.01 && <ChalkStick p={[-22, 0.82, 3.4]} ry={0.4} />}
      {/* kapur baru (penjelasan/end): putih bersih di samping kapur lama */}
      {chalkNew > 0.01 && <ChalkStick p={[-21.8, 0.82, 3.5]} ry={-0.3} s={chalkNew} />}
      {/* kotak SISA KAPUR: kotak terbuka + potongan kapur sesuai level.
          REV stills: dipindah dari (-21,6, 3,4) ke (-21,5, 3,62),
          0,55 m dari kapur, supaya tidak mendominasi ECU/CU kapur. */}
      <group position={[-21.5, 0.81, 3.62]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <boxGeometry args={[0.3, 0.12, 0.2]} />
          <meshStandardMaterial color="#8a5a32" roughness={0.7} />
        </mesh>
        {Array.from({length: stubs}, (_, i) => (
          <mesh key={i} position={[-0.09 + (i % 3) * 0.09, 0.14, -0.04 + Math.floor(i / 3) * 0.08]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.011, 0.011, 0.05 - (i % 3) * 0.008, 8]} />
            <meshStandardMaterial color="#fbf7ee" roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0, 0.06, 0.105]}>
          <planeGeometry args={[0.26, 0.08]} />
          <meshBasicMaterial map={signTex('SISA KAPUR', '#2e7d32', '#f4f1e2', 512, 160)} />
        </mesh>
      </group>
    </group>
  );
};

// ---- bangku kelas (2 baris x 3) + buku warna-warni ----
const ClassDesks: React.FC = () => {
  const cols = ['#2f6f73', '#c8372a', '#e8662a', '#4ade80', '#5aa8ff', '#ffd23c'];
  // indeks warna aman untuk x/z negatif (modulo JS bisa negatif)
  const ci = (i: number) => cols[((i % 6) + 6) % 6];
  return (
    <group name="bangku_kelas_0900">
      {[4.8, 6.4].map((z) =>
        [-27.5, -24.5, -21.5].map((x) => (
          <group key={x + '_' + z} position={[x, 0, z]}>
            <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.1, 0.06, 0.55]} />
              <meshStandardMaterial color="#a9713f" roughness={0.6} />
            </mesh>
            {[[-0.5, -0.22], [0.5, -0.22], [-0.5, 0.22], [0.5, 0.22]].map(([dx, dz], i) => (
              <mesh key={i} position={[dx, 0.36, dz]} castShadow>
                <boxGeometry args={[0.06, 0.72, 0.06]} />
                <meshStandardMaterial color="#5f3f24" roughness={0.7} />
              </mesh>
            ))}
            {/* serat kayu di atas bangku (Poin 35, v4) */}
            <mesh position={[0, 0.755, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[1.06, 0.51]} />
              <meshStandardMaterial map={woodTex()} roughness={0.6} />
            </mesh>
            {/* buku di atas bangku (warna beda tiap bangku — prop tidak copy-paste) */}
            <mesh position={[-0.2, 0.78, 0.05]} rotation={[0, 0.15, 0]} castShadow>
              <boxGeometry args={[0.28, 0.045, 0.2]} />
              <meshStandardMaterial color={ci(Math.round(x * 10) + Math.round(z))} roughness={0.6} />
            </mesh>
            <mesh position={[0.25, 0.77, -0.08]} rotation={[0, -0.3, 0]} castShadow>
              <boxGeometry args={[0.2, 0.04, 0.16]} />
              <meshStandardMaterial color={ci(Math.round(x * 10) + Math.round(z) + 2)} roughness={0.6} />
            </mesh>
          </group>
        )),
      )}
    </group>
  );
};

// ---- karpet kelas bermotif (Poin 35, v4) — lantai ubin abu polos
// di tengah kelas (WS/FS t_001/t_017: sepertiga bawah hanya ubin)
// dipecah karpet berpola di bawah bangku.
const ClassRug: React.FC = () => (
  <mesh position={[-24.5, 0.02, 5.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow name="karpet_kelas_0900">
    <planeGeometry args={[5.5, 4]} />
    <meshStandardMaterial map={rugTex()} roughness={0.9} />
  </mesh>
);

// ---- rak buku di ujung timur fasad (Poin 35, v4) — dinding oranye
// datar di WS/FS kelas diisi rak + buku warna-warni.
const Bookshelf: React.FC = () => {
  const cols = ['#c8372a', '#2f6f73', '#e8c33a', '#4ade80', '#5aa8ff', '#e8662a'];
  const books = (y: number, n: number, seed: number) =>
    Array.from({length: n}, (_, i) => ({
      x: -0.5 + i * (1.0 / n) + 0.05,
      h: 0.28 + ((i * 7 + seed) % 3) * 0.05,
      c: cols[(i + seed) % 6],
      lean: (i === n - 1 ? -0.15 : 0),
    })).map((b, i) => (
      <mesh key={i} position={[b.x, y + b.h / 2, 0]} rotation={[0, 0, b.lean]} castShadow>
        <boxGeometry args={[0.09, b.h, 0.24]} />
        <meshStandardMaterial color={b.c} roughness={0.7} />
      </mesh>
    ));
  return (
    <group position={[-19.3, 0, 1.9]} name="rak_buku_0900">
      {[[-0.6, 0], [0.6, 0]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.9, z]} castShadow>
          <boxGeometry args={[0.06, 1.8, 0.35]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.7} />
        </mesh>
      ))}
      {[0.05, 0.65, 1.25, 1.8].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.26, 0.05, 0.35]} />
          <meshStandardMaterial color="#8a5a32" roughness={0.7} />
        </mesh>
      ))}
      {books(0.075, 8, 1)}
      {books(0.675, 7, 3)}
      {books(1.275, 6, 5)}
      {/* bola dunia kecil di rak atas */}
      <mesh position={[0.35, 1.95, 0]} castShadow>
        <sphereGeometry args={[0.11, 12, 10]} />
        <meshStandardMaterial color="#5aa8ff" roughness={0.5} />
      </mesh>
    </group>
  );
};

// ---- papan JADWAL PELAJARAN di lorong ----
// v4: papan diperkecil (1,8x1,1 -> 1,5x0,95) + diturunkan (tengah
// y 1,6 -> 1,35) supaya seluruh teks masuk frame MCU Dodi
// (MP4 final t_004: "SELASA: BAHA..." terpotong kanan + "JADWAL"
// keluar frame atas).
const NoticeBoardProp: React.FC = () => (
  <group position={[-10, 0, 5.0]} name="papan_jadwal_0900">
    {[[-0.65, 0], [0.65, 0]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.95, z]} castShadow>
        <cylinderGeometry args={[0.05, 0.06, 1.9, 8]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.5, 0.95, 0.06]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[0, 1.35, 0.04]}>
      <planeGeometry args={[1.42, 0.88]} />
      <meshBasicMaterial map={signTex('JADWAL\nSENIN: MATEMATIKA\nSELASA: BAHASA', '#f6f1e2', '#241726', 512, 320)} />
    </mesh>
  </group>
);

// ---- bangku lorong + pot tanaman ----
const BenchProp: React.FC = () => (
  <group name="bangku_lorong_0900">
    <mesh position={[-6, 0.45, 5.6]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.08, 0.45]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    {[[-0.7, 5.6], [0.7, 5.6]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.22, z]} castShadow>
        <boxGeometry args={[0.08, 0.44, 0.4]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    {/* pot tanaman di samping bangku */}
    {[[-4.5, 5.2], [-7.5, 6.1]].map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.1, 0.36, 10]} />
          <meshStandardMaterial color="#c8372a" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.5, 0]} castShadow>
          <sphereGeometry args={[0.22, 10, 8]} />
          <meshStandardMaterial color="#4f9a45" roughness={0.8} />
        </mesh>
      </group>
    ))}
  </group>
);

// ---- atap selasar di atas lorong (x -16..-2, z 2..8, y 3,0) ----
const SelasarRoof: React.FC = () => (
  <group name="atap_selasar_0900">
    <mesh position={[-9, 3.0, 5]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
      <planeGeometry args={[14, 6]} />
      <meshStandardMaterial color="#2f6f73" roughness={0.9} side={THREE.DoubleSide} />
    </mesh>
    {[[-15.5, 2.5], [-15.5, 7.5], [-2.5, 2.5], [-2.5, 7.5]].map(([x, z], i) => (
      <mesh key={i} position={[x, 1.5, z]} castShadow>
        <cylinderGeometry args={[0.06, 0.07, 3.0, 8]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
  </group>
);

// ---- tiang bendera 6 m di halaman + bendera merah-putih ----
const FlagpoleProp: React.FC = () => (
  <group position={[-6, 0, 13]} name="tiang_bendera_0900">
    <mesh position={[0, 3.0, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.07, 6.0, 8]} />
      <meshStandardMaterial color="#9aa0a6" roughness={0.5} metalness={0.3} />
    </mesh>
    <mesh position={[0.35, 5.6, 0]}>
      <planeGeometry args={[0.7, 0.4]} />
      <meshBasicMaterial color="#c8372a" side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0.35, 5.2, 0]}>
      <planeGeometry args={[0.7, 0.4]} />
      <meshBasicMaterial color="#f4f1e2" side={THREE.DoubleSide} />
    </mesh>
    <pointLight position={[0, 3.0, 0]} intensity={4} distance={7} decay={1.6} color="#fff0d4" />
  </group>
);

// ---- garis lapangan putih di jalan ----
const FieldLines: React.FC = () => {
  const m = new THREE.MeshBasicMaterial({color: '#f4f1e2'});
  return (
    <group name="garis_lapangan_0900">
      {/* persegi 10 x 5 m */}
      <mesh material={m} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 14]}><planeGeometry args={[10, 0.14]} /></mesh>
      <mesh material={m} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 19]}><planeGeometry args={[10, 0.14]} /></mesh>
      <mesh material={m} rotation={[-Math.PI / 2, 0, 0]} position={[-5, 0.02, 16.5]}><planeGeometry args={[0.14, 5]} /></mesh>
      <mesh material={m} rotation={[-Math.PI / 2, 0, 0]} position={[5, 0.02, 16.5]}><planeGeometry args={[0.14, 5]} /></mesh>
      <mesh material={m} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 16.5]}><planeGeometry args={[0.14, 5]} /></mesh>
    </group>
  );
};

// ---- pohon tinggi (mengisi langit di WS): batang + 3 tajuk ----
const TallTree: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 2.2}) => (
  <group position={p} scale={s} name="pohon_tinggi_0900">
    <mesh position={[0, 0.9, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.18, 1.8, 8]} />
      <meshStandardMaterial color="#6b4a32" roughness={0.8} />
    </mesh>
    <mesh position={[0, 2.5, 0]} castShadow>
      <sphereGeometry args={[1.0, 12, 10]} />
      <meshStandardMaterial color="#4f9a45" roughness={0.8} />
    </mesh>
    <mesh position={[0.45, 2.1, 0.2]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
    <mesh position={[-0.4, 2.2, -0.1]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
  </group>
);

// ---- bendera segitiga di depan kelas (mengisi langit di WS kelas) ----
// v4: tali pengikat ditambahkan — di MP4 final (t_001/t_017) segitiga
// melayang seperti panah tanpa tali. Tali silinder tipis di y 3,3.
const Bunting: React.FC = () => {
  const cols = ['#ff5a3c', '#ffd23c', '#4ade80', '#5aa8ff'];
  return (
    <group name="bendera_kelas_0900">
      {[[-29, 8.5], [-19, 8.5]].map(([x, z], i) => (
        <mesh key={i} position={[x, 1.65, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.05, 3.3, 8]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.7} />
        </mesh>
      ))}
      {/* tali bunting */}
      <mesh position={[-24, 3.3, 8.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 10, 6]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.9} />
      </mesh>
      {Array.from({length: 9}, (_, i) => {
        const u = i / 8;
        const x = -29 + u * 10;
        const y = 3.3 - 0.18 * Math.sin(Math.PI * u);
        return (
          <mesh key={i} position={[x, y, 8.5]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.16, 0.42, 3]} />
            <meshBasicMaterial color={cols[i % 4]} />
          </mesh>
        );
      })}
    </group>
  );
};

// ---- gudang kapur (shed) + pintu + papan ----
// REV gates: gudang digeser 1,4 m ke utara (z 5,6 -> 4,2) — sudut
// tenggara gudang lama (x -31,0, z 6,5) memotong garis pandang
// over-shoulder F17 (kamera di (-32,4, 6,55) ke Pak Tua): wajah Pak
// Tua tertutup gudang 64 frame. Setelah geser, sinar di x -31,0
// lewat z 6,04 — di luar gudang (z maks 5,1).
const ShedProp: React.FC = () => (
  <group name="gudang_kapur_0900">
    <mesh position={[-32.2, 1.2, 4.2]} castShadow receiveShadow>
      <boxGeometry args={[2.4, 2.4, 1.8]} />
      <meshStandardMaterial color="#3a2a1a" roughness={0.9} />
    </mesh>
    {/* atap */}
    <mesh position={[-32.2, 2.5, 4.2]} castShadow>
      <boxGeometry args={[2.7, 0.12, 2.1]} />
      <meshStandardMaterial color="#5e606e" roughness={0.8} />
    </mesh>
    {/* pintu gelap di muka timur */}
    <mesh position={[-30.98, 0.9, 4.2]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[0.9, 1.8]} />
      <meshBasicMaterial color="#1a1410" />
    </mesh>
    {/* sambungan papan vertikal di muka timur gudang (Poin 35, v4) —
        dinding gudang datar dipecah garis papan (di luar pintu). */}
    {[3.45, 4.95].map((z, i) => (
      <mesh key={i} position={[-30.97, 1.2, z]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.1, 2.4, 0.05]} />
        <meshStandardMaterial color="#2a1e12" roughness={0.9} />
      </mesh>
    ))}
    {/* papan nama di atas pintu */}
    <mesh position={[-30.98, 2.05, 4.2]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[1.1, 0.35]} />
      <meshBasicMaterial map={signTex('GUDANG KAPUR', '#e8c33a', '#241726', 512, 160)} />
    </mesh>
  </group>
);

// ---- meja gudang + panci leleh (miring saat pourK) + uap + cetakan ----
// v4 (Poin 5 + cacat MP4 final t_013): panci lama MELAYANG 0,11 m di
// atas meja (grup y 0,95, dasar panci 0,94 vs meja 0,83) + badan
// hitam legam tanpa cairan/uap yang terbaca = "ember gelap".
// Perbaikan: grup turun ke permukaan meja (y 0,83), badan TEMBAGA
// (#b5651d, metalness 0,6 — menangkap lampu hangat), cairan kapur
// leleh BERCAHAYA (meshBasic #fff3c0, tepat di bawah bibir panci),
// uap 5 gumpalan lebih tebal (opacity 0,4), + pointLight hangat
// khusus di atas panci.
const GudangTableProp: React.FC<{pourK: number; moldK: number; steamK: number}> = ({pourK, moldK, steamK}) => (
  <group name="meja_gudang_0900">
    {/* kaki + papan atas */}
    {[[-30.75, 4.7], [-29.65, 4.7], [-30.75, 5.3], [-29.65, 5.3]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.4, z]} castShadow>
        <boxGeometry args={[0.07, 0.8, 0.07]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[-30.2, 0.8, 5.0]} castShadow receiveShadow>
      <boxGeometry args={[1.2, 0.06, 0.7]} />
      <meshStandardMaterial color="#a9713f" roughness={0.6} />
    </mesh>
    {/* serat kayu di atas meja gudang (Poin 35, v4) */}
    <mesh position={[-30.2, 0.835, 5.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[1.16, 0.66]} />
      <meshStandardMaterial map={woodTex('#8a5a32', '#5f3f24', '#a9713f')} roughness={0.6} />
    </mesh>
    {/* panci leleh: miring ke arah cetakan (timur) saat menuang */}
    <group position={[-30.4, 0.83, 5.0]} rotation={[0, 0, -pourK * 1.0]}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.12, 0.22, 14]} />
        <meshStandardMaterial color="#b5651d" roughness={0.35} metalness={0.6} />
      </mesh>
      {/* lelehan kapur putih di dalam panci — BERCAHAYA supaya terbaca
          di gudang gelap (meshBasic, bukan standard yang tenggelam).
          v4.1: cakram di y 0,215 (5 mm DI ATAS bibir panci 0,21) —
          di y 0,20 cairan tersembunyi di balik bibir dari sudut
          kamera CU el 15, panci terbaca sebagai ember kosong
          (still v4 f1120). */}
      <mesh position={[0, 0.215, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.015, 14]} />
        <meshBasicMaterial color="#fff3c0" />
      </mesh>
      {/* gagang */}
      <mesh position={[-0.2, 0.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.2, 8]} />
        <meshStandardMaterial color="#26222a" roughness={0.5} />
      </mesh>
    </group>
    {/* lampu hangat khusus di atas panci (Poin 5 + 9, v4) */}
    <pointLight position={[-30.4, 1.9, 5.0]} intensity={6} distance={3.5} decay={1.6} color="#ffb36a" />
    {/* uap panci (bola putih transparan, statis — engine tidak punya partikel).
        v4.1: gumpalan diperkecil (r 0,09–0,17 -> 0,06–0,10) + opacity
        0,4 -> 0,28 + diturunkan — di CU panci (still v4 f1120) uap lama
        mengisi separuh atas frame sebagai balon putih raksasa. */}
    {steamK > 0.01 && [[0, 1.12, 0, 0.06], [0.08, 1.22, 0.04, 0.07], [-0.06, 1.32, -0.03, 0.08], [0.04, 1.42, 0.05, 0.09], [-0.04, 1.52, -0.04, 0.10]].map(([dx, y, dz, r], i) => (
      <mesh key={i} position={[-30.4 + dx, y, 5.0 + dz]}>
        <sphereGeometry args={[r, 10, 8]} />
        <meshBasicMaterial color="#f4f1e2" transparent opacity={0.28 * steamK} depthWrite={false} />
      </mesh>
    ))}
    {/* cetakan: nampan + 3 kapur baru (muncul setelah dituang) */}
    <mesh position={[-30.0, 0.84, 5.1]} castShadow>
      <boxGeometry args={[0.4, 0.04, 0.15]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    {moldK > 0.01 && (
      <group scale={moldK}>
        <ChalkStick p={[-30.05, 0.87, 5.06]} ry={0.1} />
        <ChalkStick p={[-30.0, 0.87, 5.12]} ry={-0.15} />
        <ChalkStick p={[-29.95, 0.87, 5.05]} ry={0.3} />
      </group>
    )}
    {/* sisa kapur menunggu dilelehkan: potongan-potongan kecil di meja */}
    <mesh position={[-30.2, 0.85, 4.8]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.011, 0.011, 0.04, 8]} />
      <meshStandardMaterial color="#fbf7ee" roughness={0.9} />
    </mesh>
    <mesh position={[-30.1, 0.85, 4.75]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.011, 0.011, 0.03, 8]} />
      <meshStandardMaterial color="#fbf7ee" roughness={0.9} />
    </mesh>
  </group>
);

// ---- peti + karung di gudang ----
// REV gates: peti dipindah dari (-30,2, 7,6) ke (-30,5, 3,8) — menempel
// dinding timur gudang, utara meja. Posisi lama tepat di garis pandang
// EWS selidik (kamera timur z ~8 ke Dodi): wajah Dodi tertutup peti
// 93 frame; dan kamera CU low-angle temu (y 0,67, z 7,2-7,8) duduk DI
// DALAM peti (CAMIN). Tiang lampu ikut pindah ke sudut gudang
// (-30,8, 3,0) supaya tidak menembus peti.
const GudangCrates: React.FC = () => (
  <group name="peti_gudang_0900">
    <mesh position={[-30.5, 0.45, 3.8]} castShadow receiveShadow>
      <boxGeometry args={[0.9, 0.9, 0.9]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.8} />
    </mesh>
    <mesh position={[-30.5, 1.25, 3.8]} castShadow>
      <boxGeometry args={[0.7, 0.7, 0.7]} />
      <meshStandardMaterial color="#a9713f" roughness={0.8} />
    </mesh>
    {/* karung kapur */}
    <group position={[-33.0, 0, 6.0]}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <sphereGeometry args={[0.2, 12, 10]} />
        <meshStandardMaterial color="#e8dcc0" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.13, 0]} scale={[1, 0.75, 1]}>
        <sphereGeometry args={[0.2, 12, 10]} />
        <meshStandardMaterial color="#e8dcc0" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.03, 0.08, 0.08, 10]} />
        <meshStandardMaterial color="#a08a68" roughness={0.8} />
      </mesh>
    </group>
    {/* tiang lampu tunggal + lampu hangat gudang */}
    <mesh position={[-30.8, 1.1, 3.0]} castShadow>
      <cylinderGeometry args={[0.04, 0.05, 2.2, 8]} />
      <meshStandardMaterial color="#26222a" roughness={0.7} />
    </mesh>
    <mesh position={[-30.8, 2.22, 3.0]}>
      <sphereGeometry args={[0.09, 10, 8]} />
      <meshBasicMaterial color="#ffd97a" />
    </mesh>
    <pointLight position={[-30.8, 2.1, 3.0]} intensity={8} distance={5} decay={1.6} color="#ffb36a" />
  </group>
);

// ---- isi gudang tambahan (Poin 9 + 35, v4): lantai gudang yang
// terang (ubin abu kit) digelapkan alas gelap; zona gelap diberi
// lentera gantung hangat kedua + sapu + karung tambahan supaya
// dinding pagar gelap tidak lagi bidang kosong (MP4 final t_009).
const GudangExtras: React.FC = () => (
  <group name="isi_gudang_0900">
    {/* alas gelap di bawah meja gudang — lantai Z4 jadi gelap */}
    <mesh position={[-31.2, 0.02, 5.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[3.2, 2.6]} />
      <meshStandardMaterial color="#241a12" roughness={0.95} />
    </mesh>
    {/* bingkai alas */}
    {[[-31.2, 4.55], [-31.2, 7.05]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.025, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 0.12]} />
        <meshBasicMaterial color="#4a3826" />
      </mesh>
    ))}
    {/* lentera gantung dari kanopi gelap + cahaya hangat kedua.
        v4.1: lentera lama = kotak gelap solid (bola cahaya tersembunyi
        DI DALAM kotak) — di EWS selidik (still v4 f790) terbaca sebagai
        kotak gelap menggantung di langit. Sekarang: sangkar terbuka
        (4 tiang + piringan atas/bawah) + bola cahaya TERLIHAT. */}
    <mesh position={[-30.0, 2.8, 6.5]}>
      <cylinderGeometry args={[0.012, 0.012, 0.8, 6]} />
      <meshStandardMaterial color="#26222a" roughness={0.7} />
    </mesh>
    <mesh position={[-30.0, 2.44, 6.5]}>
      <coneGeometry args={[0.09, 0.08, 8]} />
      <meshStandardMaterial color="#26222a" roughness={0.6} />
    </mesh>
    {[[-0.06, -0.06], [0.06, -0.06], [-0.06, 0.06], [0.06, 0.06]].map(([dx, dz], i) => (
      <mesh key={i} position={[-30.0 + dx, 2.32, 6.5 + dz]}>
        <cylinderGeometry args={[0.008, 0.008, 0.2, 6]} />
        <meshStandardMaterial color="#26222a" roughness={0.6} />
      </mesh>
    ))}
    <mesh position={[-30.0, 2.32, 6.5]}>
      <sphereGeometry args={[0.07, 10, 8]} />
      <meshBasicMaterial color="#ffd97a" />
    </mesh>
    <mesh position={[-30.0, 2.21, 6.5]}>
      <cylinderGeometry args={[0.07, 0.07, 0.02, 10]} />
      <meshStandardMaterial color="#26222a" roughness={0.6} />
    </mesh>
    <pointLight position={[-30.0, 2.3, 6.5]} intensity={5} distance={4} decay={1.6} color="#ffb36a" />
    {/* sapu bersandar di sisi selatan gudang */}
    <group position={[-31.2, 0, 5.6]} rotation={[0, 0, 0.28]}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 1.4, 6]} />
        <meshStandardMaterial color="#8a5a32" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.08, 0]} castShadow>
        <coneGeometry args={[0.09, 0.22, 8]} />
        <meshStandardMaterial color="#e8c33a" roughness={0.8} />
      </mesh>
    </group>
    {/* karung tambahan di sudut gudang (di luar jalur jalan Dodi) */}
    {[[-32.8, 4.0], [-30.2, 3.6]].map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <mesh position={[0, 0.13, 0]} castShadow>
          <sphereGeometry args={[0.2, 12, 10]} />
          <meshStandardMaterial color="#e8dcc0" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.13, 0]} scale={[1, 0.75, 1]}>
          <sphereGeometry args={[0.2, 12, 10]} />
          <meshStandardMaterial color="#e8dcc0" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.03, 0.08, 0.08, 10]} />
          <meshStandardMaterial color="#a08a68" roughness={0.8} />
        </mesh>
      </group>
    ))}
  </group>
);

// ---- rumpun rumput di tepi lapangan (Poin 35, v4) — garis lapangan
// di halaman (t_005: lapangan hijau polos) dipecah rumpun rumput.
const GrassTufts: React.FC = () => (
  <group name="rumput_lapangan_0900">
    {[[-4.5, 14.2], [-2, 18.8], [0.5, 14.1], [2.5, 18.9], [4.5, 14.3], [-4.8, 17.5], [3.8, 15.5], [-1.5, 13.9]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.09, z]} castShadow>
        <coneGeometry args={[0.07, 0.18, 6]} />
        <meshStandardMaterial color={i % 2 ? '#4f9a45' : '#5fae52'} roughness={0.9} />
      </mesh>
    ))}
  </group>
);

// ---- kanopi gelap di atas Z4 (cahaya kontras: zona belakang GELAP +
// ---- 1 lampu hangat, bukan semua zona terang sama). Bidang gelap
// ---- 5 x 6 m di y 3,2 (x -34..-29, z 3..9), castShadow.
const DarkCanopy: React.FC = () => (
  <mesh position={[-31.5, 3.2, 6]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
    <planeGeometry args={[5, 6]} />
    <meshStandardMaterial color="#1a2233" roughness={0.95} side={THREE.DoubleSide} />
  </mesh>
);

// ---- pagar kayu gelap di barat (latar Z4/EWS) ----
// REV stills: tinggi 2,5 -> 1,8 m + tiang 2,8 -> 2,0 m + 3 rel
// horizontal + 2 semak di depan pagar — di tinggi lama pagar adalah
// dinding hitam datar yang mengisi 60% frame EWS selidik (f0780),
// tanpa tekstur, langit hanya pita tipis di atasnya. Sekarang langit
// + pohon terlihat di atas pagar dan rel/semak memecah bidang datar.
const BackdropFence: React.FC = () => (
  <group name="pagar_barat_0900">
    <mesh position={[-33.8, 0.9, 5]} castShadow receiveShadow>
      <boxGeometry args={[0.15, 1.8, 10]} />
      <meshStandardMaterial color="#3a2a1a" roughness={0.9} />
    </mesh>
    {([0, 2.5, 5, 7.5, 10] as number[]).map((z, i) => (
      <mesh key={i} position={[-33.7, 1.0, z]} castShadow>
        <boxGeometry args={[0.12, 2.0, 0.12]} />
        <meshStandardMaterial color="#2a1e12" roughness={0.9} />
      </mesh>
    ))}
    {/* 3 rel horizontal — tekstur kayu, pemecah bidang datar */}
    {[0.45, 0.95, 1.45].map((y, i) => (
      <mesh key={i} position={[-33.7, y, 5]} castShadow>
        <boxGeometry args={[0.08, 0.1, 10]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.85} />
      </mesh>
    ))}
    {/* sambungan papan vertikal (Poin 35, v4) — dinding pagar datar
        (MP4 final t_009: dinding gelap polos) dipecah garis papan. */}
    {[1, 2, 3, 4, 6, 7, 8, 9].map((z, i) => (
      <mesh key={i} position={[-33.7, 0.9, z]} castShadow>
        <boxGeometry args={[0.05, 1.8, 0.1]} />
        <meshStandardMaterial color={i % 2 ? '#2a1e12' : '#4a3826'} roughness={0.9} />
      </mesh>
    ))}
    {/* 2 semak di depan pagar — foreground/background EWS selidik.
        REV gates: semak pertama dipindah dari (-33,0, 7,0) ke
        (-33,2, 8,8) — di posisi lama ia hanya 0,43 m dari kamera
        over-shoulder F17 dan mengisi seperempat frame kanan-bawah
        sebagai gumpalan hijau gelap (f0860 v2).
        v4: diperkecil (r 0,36/0,34 -> 0,24/0,22) + digeser ke utara
        (z 8,8/9,0 -> 9,3/9,5) — di MP4 final t_009 semak lama terbaca
        sebagai bola hijau raksasa di tepi kiri frame EWS. */}
    {[
      [-33.2, 9.3, 0.24],
      [-33.0, 9.5, 0.22],
    ].map(([x, z, r], i) => (
      <group key={i} position={[x, 0, z]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.07, 0.4, 6]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.5, 0]} castShadow>
          <sphereGeometry args={[r, 10, 8]} />
          <meshStandardMaterial color="#3f7d3a" roughness={0.9} />
        </mesh>
      </group>
    ))}
  </group>
);

// ---- debu kapur di papan saat menulis ----
const ChalkDust: React.FC<{k: number}> = ({k}) => {
  if (k < 0.01) return null;
  return (
    <group name="debu_kapur_0900">
      {[[-25.2, 1.0], [-24.6, 1.3], [-23.8, 0.9], [-23.2, 1.2]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 1.86]}>
          <sphereGeometry args={[0.03 + i * 0.008, 8, 6]} />
          <meshBasicMaterial color="#f4f1e2" transparent opacity={0.3 * k} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({f, st, cam}) => (
  <>
    <KampungWorld warung="KELAS 3" bengkel="PERPUSTAKAAN" bengkelBg="#2e7d32" />
    <BlackboardProp k={st.boardK} />
    <TeacherDeskProp boxLevel={st.chalkBoxLevel} chalkNew={st.chalkNew} />
    <ClassDesks />
    <ClassRug />
    <Bookshelf />
    <NoticeBoardProp />
    <BenchProp />
    <SelasarRoof />
    <FlagpoleProp />
    <FieldLines />
    <GrassTufts />
    {/* pohon tinggi: 2 di utara gedung (naik di atas atap di WS
        halaman) + 2 di selatan jalan (naik di atas atap di WS kelas)
        + v4: 3 lagi di utara fasad (-28/-20/-14, z -3) supaya langit
        di atas atap kelas terisi di WS kelas / FS end (t_001/t_017). */}
    <TallTree p={[-4, 0, -3]} s={2.2} />
    <TallTree p={[10, 0, -3]} s={2.0} />
    <TallTree p={[-12, 0, 22]} s={2.2} />
    <TallTree p={[4, 0, 22]} s={2.0} />
    <TallTree p={[-28, 0, -3]} s={2.2} />
    <TallTree p={[-20, 0, -3]} s={2.4} />
    <TallTree p={[-14, 0, -3]} s={2.2} />
    {/* v4.1: 2 pohon di BARAT pagar (x -37) — kanopi pohon mengisi
        pita langit kosong di atas pagar pada EWS selidik (still v4
        f790: sepertiga atas hanya langit biru + lapangan hijau datar).
        Batang tersembunyi di balik pagar 1,8 m, kanopi (y 4–5 m)
        terlihat di atasnya dari kamera timur.
        v4.2: +1 pohon di (-37, 2) — kanopi 2 pohon pertama hanya
        mengisi kanan atas; kiri atas masih langit kosong. */}
    <TallTree p={[-37, 0, 6]} s={2.2} />
    <TallTree p={[-37, 0, 10]} s={2.0} />
    <TallTree p={[-37, 0, 2]} s={2.0} />
    <Bunting />
    <ShedProp />
    <GudangTableProp pourK={st.pourK} moldK={st.moldK} steamK={st.steamK} />
    <GudangCrates />
    <GudangExtras />
    <DarkCanopy />
    <BackdropFence />
    <ChalkDust k={st.dustK} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
