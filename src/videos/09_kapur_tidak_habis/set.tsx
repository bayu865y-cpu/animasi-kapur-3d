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
      // pagi kosong: hanya bekas hapusan samar
      g.fillStyle = 'rgba(244,241,226,0.18)';
      for (let i = 0; i < 5; i++) { g.fillRect(120 + i * 40, 90 + i * 45, 260, 10); }
    } else if (k === 1) {
      // siang penuh tulisan
      g.font = '900 64px "Archivo Black", Impact, sans-serif';
      g.textAlign = 'left';
      g.fillText('2 + 2 = 4', 70, 90);
      g.fillText('BUDI MEMBACA BUKU', 70, 180);
      g.fillText('3 x 4 = 12', 70, 270);
      g.font = '900 44px "Archivo Black", Impact, sans-serif';
      g.textAlign = 'right';
      g.fillText('KELAS 3', 960, 330);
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
const BlackboardProp: React.FC<{k: number}> = ({k}) => (
  <group name="papan_tulis_0900">
    <mesh position={[-24, 1.55, 1.78]} castShadow receiveShadow>
      <boxGeometry args={[4.6, 1.7, 0.06]} />
      <meshStandardMaterial color="#2e7d32" roughness={0.85} />
    </mesh>
    <mesh position={[-24, 1.55, 1.82]}>
      <planeGeometry args={[4.5, 1.6]} />
      <meshBasicMaterial map={boardTex(k)} />
    </mesh>
    {/* baki kapur di bawah papan */}
    <mesh position={[-24, 0.66, 1.82]} castShadow>
      <boxGeometry args={[4.6, 0.05, 0.12]} />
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
      {/* buku di atas meja — REV stills: dipindah dari (-22,35, 3,25) ke
          (-22,5, 3,15), 0,56 m dari kapur — di posisi lama buku 0,3 m
          mendominasi ECU kapur (f0245: kapur hanya sepotong di tepi). */}
      <mesh position={[-22.5, 0.84, 3.15]} rotation={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.3, 0.05, 0.22]} />
        <meshStandardMaterial color="#2f6f73" roughness={0.6} />
      </mesh>
      <mesh position={[-22.5, 0.88, 3.15]} rotation={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.26, 0.04, 0.2]} />
        <meshStandardMaterial color="#c8372a" roughness={0.6} />
      </mesh>
      {/* kapur hero di atas meja */}
      <ChalkStick p={[-22, 0.82, 3.4]} ry={0.4} />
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

// ---- papan JADWAL PELAJARAN di lorong ----
const NoticeBoardProp: React.FC = () => (
  <group position={[-10, 0, 5.0]} name="papan_jadwal_0900">
    {[[-0.8, 0], [0.8, 0]].map(([x, z], i) => (
      <mesh key={i} position={[x, 1.1, z]} castShadow>
        <cylinderGeometry args={[0.05, 0.06, 2.2, 8]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.8, 1.1, 0.06]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[0, 1.6, 0.04]}>
      <planeGeometry args={[1.7, 1.0]} />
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
    {/* papan nama di atas pintu */}
    <mesh position={[-30.98, 2.05, 4.2]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[1.1, 0.35]} />
      <meshBasicMaterial map={signTex('GUDANG KAPUR', '#e8c33a', '#241726', 512, 160)} />
    </mesh>
  </group>
);

// ---- meja gudang + panci leleh (miring saat pourK) + uap + cetakan ----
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
    {/* panci leleh: miring ke arah cetakan (timur) saat menuang */}
    <group position={[-30.4, 0.95, 5.0]} rotation={[0, 0, -pourK * 1.0]}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.12, 0.22, 14]} />
        <meshStandardMaterial color="#26222a" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* lelehan kapur putih di dalam panci */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.02, 14]} />
        <meshStandardMaterial color="#fbf7ee" roughness={0.4} />
      </mesh>
      {/* gagang */}
      <mesh position={[-0.2, 0.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.2, 8]} />
        <meshStandardMaterial color="#26222a" roughness={0.5} />
      </mesh>
    </group>
    {/* uap panci (bola putih transparan, statis — engine tidak punya partikel) */}
    {steamK > 0.01 && [[0, 1.3, 0], [0.1, 1.45, 0.05], [-0.08, 1.6, -0.04]].map(([dx, y, dz], i) => (
      <mesh key={i} position={[-30.4 + dx, y, 5.0 + dz]}>
        <sphereGeometry args={[0.08 + i * 0.02, 10, 8]} />
        <meshBasicMaterial color="#f4f1e2" transparent opacity={0.22 * steamK} depthWrite={false} />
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
    {/* 2 semak di depan pagar — foreground/background EWS selidik.
        REV gates: semak pertama dipindah dari (-33,0, 7,0) ke
        (-33,2, 8,8) — di posisi lama ia hanya 0,43 m dari kamera
        over-shoulder F17 dan mengisi seperempat frame kanan-bawah
        sebagai gumpalan hijau gelap (f0860 v2). */}
    {[
      [-33.2, 8.8, 0.36],
      [-33.0, 9.0, 0.34],
    ].map(([x, z, r], i) => (
      <group key={i} position={[x, 0, z]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.07, 0.4, 6]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow>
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
    <NoticeBoardProp />
    <BenchProp />
    <SelasarRoof />
    <FlagpoleProp />
    <FieldLines />
    {/* pohon tinggi: 2 di utara gedung (naik di atas atap di WS
        halaman) + 2 di selatan jalan (naik di atas atap di WS kelas) */}
    <TallTree p={[-4, 0, -3]} s={2.2} />
    <TallTree p={[10, 0, -3]} s={2.0} />
    <TallTree p={[-12, 0, 22]} s={2.2} />
    <TallTree p={[4, 0, 22]} s={2.0} />
    <Bunting />
    <ShedProp />
    <GudangTableProp pourK={st.pourK} moldK={st.moldK} steamK={st.steamK} />
    <GudangCrates />
    <DarkCanopy />
    <BackdropFence />
    <ChalkDust k={st.dustK} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
