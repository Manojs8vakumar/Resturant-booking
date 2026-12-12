'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { X, Check, Compass, Maximize2 } from 'lucide-react';
import { SEAT_ZONES, SeatZone } from '@/data/restaurant';

interface Venue3DModalProps {
  open: boolean;
  selectedZone: SeatZone['id'];
  onSelectZone: (zoneId: SeatZone['id']) => void;
  onClose: () => void;
}

interface CameraPreset {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

const CAMERA_PRESETS: Record<'overview' | SeatZone['id'], CameraPreset> = {
  overview: {
    pos: [0.4, 11.8, 14.2],
    lookAt: [0.0, 0.8, 0.0],
  },
  bar: {
    pos: [-1.1, 2.25, -0.35],
    lookAt: [-4.6, 1.45, -4.1],
  },
  terrace: {
    pos: [1.5, 2.55, -0.1],
    lookAt: [4.6, 1.3, -4.0],
  },
  lounge: {
    pos: [-1.2, 2.2, 6.2],
    lookAt: [-4.5, 1.25, 2.8],
  },
  sunset: {
    pos: [1.3, 2.35, 6.1],
    lookAt: [5.4, 1.25, 2.5],
  },
};

// Procedural canvas textures so 3D marble, wood, stone, and rugs look rich with zero flat plastic
function makeMarbleTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#191414';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(218, 178, 118, 0.32)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * 256, 0);
    ctx.bezierCurveTo(
      Math.random() * 256,
      85,
      Math.random() * 256,
      170,
      Math.random() * 256,
      256
    );
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStoneTileTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#3d2820';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) {
    for (let x = 0; x < 256; x += 64) {
      const shade = 48 + Math.floor(Math.random() * 18);
      ctx.fillStyle = `rgb(${shade + 12}, ${shade - 4}, ${shade - 12})`;
      ctx.fillRect(x + 2, y + 2, 60, 60);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRugTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#5c101d';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, 228, 228);
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, 200, 200);
  ctx.fillStyle = '#851629';
  ctx.beginPath();
  ctx.arc(128, 128, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Venue3DModal({
  open,
  selectedZone,
  onSelectZone,
  onClose,
}: Venue3DModalProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hoveredZone, setHoveredZone] = useState<SeatZone['id'] | null>(null);
  const [viewMode, setViewMode] = useState<'overview' | SeatZone['id']>(selectedZone);

  const selectedZoneRef = useRef<SeatZone['id']>(selectedZone);
  const hoveredZoneRef = useRef<SeatZone['id'] | null>(null);
  const onSelectZoneRef = useRef(onSelectZone);
  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    lookAt: THREE.Vector3;
    flying: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS[selectedZone].pos),
    lookAt: new THREE.Vector3(...CAMERA_PRESETS[selectedZone].lookAt),
    flying: true,
  });

  useEffect(() => {
    selectedZoneRef.current = selectedZone;
  }, [selectedZone]);

  useEffect(() => {
    hoveredZoneRef.current = hoveredZone;
  }, [hoveredZone]);

  useEffect(() => {
    onSelectZoneRef.current = onSelectZone;
  }, [onSelectZone]);

  const flyToView = (target: 'overview' | SeatZone['id']) => {
    setViewMode(target);
    const preset = CAMERA_PRESETS[target];
    cameraGoalRef.current.pos.set(...preset.pos);
    cameraGoalRef.current.lookAt.set(...preset.lookAt);
    cameraGoalRef.current.flying = true;
  };

  useEffect(() => {
    if (open) {
      flyToView(selectedZone);
    }
  }, [open, selectedZone]);

  const activeZoneId = hoveredZone || selectedZone;
  const activeZoneObj = SEAT_ZONES.find((z) => z.id === activeZoneId) || SEAT_ZONES[0];

  useEffect(() => {
    if (!open || !mountRef.current) return;
    const container = mountRef.current;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 470;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#19101a');
    scene.fog = new THREE.FogExp2('#19101a', 0.015);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 160);
    const currentLookAt = new THREE.Vector3(...CAMERA_PRESETS[selectedZoneRef.current].lookAt);
    camera.position.set(...CAMERA_PRESETS[selectedZoneRef.current].pos);
    camera.lookAt(currentLookAt);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.HemisphereLight('#ffdcb8', '#152d3e', 0.9));

    const sunDir = new THREE.DirectionalLight('#ff9a48', 1.6);
    sunDir.position.set(22, 9, -8);
    sunDir.castShadow = true;
    sunDir.shadow.mapSize.set(1024, 1024);
    scene.add(sunDir);

    // Procedural Textures & Shared Materials
    const marbleTex = makeMarbleTexture();
    const stoneTex = makeStoneTileTexture();
    const rugTex = makeRugTexture();

    const darkWoodMat = new THREE.MeshStandardMaterial({ color: '#2b140d', roughness: 0.5 });
    const rosewoodMat = new THREE.MeshStandardMaterial({ color: '#451c12', roughness: 0.42 });
    const crimsonVelvetMat = new THREE.MeshStandardMaterial({ color: '#9c142a', roughness: 0.72 });
    const emeraldVelvetMat = new THREE.MeshStandardMaterial({ color: '#0d4e42', roughness: 0.72 });
    const brassMat = new THREE.MeshStandardMaterial({ color: '#eab308', metalness: 0.85, roughness: 0.22 });
    const porcelainMat = new THREE.MeshStandardMaterial({ color: '#ebe6dc', roughness: 0.28 });
    const linenMat = new THREE.MeshStandardMaterial({ color: '#f6efe4', roughness: 0.82 });
    const blossomMat = new THREE.MeshStandardMaterial({ color: '#f47286', roughness: 0.7 });
    const stoneFloorMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.55, metalness: 0.12 });
    const marbleMat = new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.18, metalness: 0.3 });

    // Ocean Water & Coastal Sunset Horizon
    const oceanGeo = new THREE.PlaneGeometry(110, 110, 64, 64);
    oceanGeo.rotateX(-Math.PI / 2);
    const ocean = new THREE.Mesh(
      oceanGeo,
      new THREE.MeshStandardMaterial({
        color: '#114357',
        roughness: 0.18,
        metalness: 0.75,
        flatShading: true,
      })
    );
    ocean.position.y = -0.38;
    scene.add(ocean);

    // Distant Sunset Sun & Twilight City Skyline across the Bay
    const sunsetSun = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 32),
      new THREE.MeshBasicMaterial({ color: '#ff9436' })
    );
    sunsetSun.position.set(28, 3.6, -16);
    sunsetSun.lookAt(0, 2, 2);
    scene.add(sunsetSun);

    const skylineMat = new THREE.MeshBasicMaterial({ color: '#261420' });
    for (let i = 0; i < 24; i++) {
      const h = 1.2 + ((i * 7) % 5) * 0.65;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, h, 0.9), skylineMat);
      b.position.set(16 + (i - 12) * 1.45, h / 2 - 0.35, -24 - (i % 3) * 1.5);
      scene.add(b);
    }

    // Main Pavilion Stone Deck
    const mainDeck = new THREE.Mesh(new THREE.BoxGeometry(17.4, 0.42, 14.8), stoneFloorMat);
    mainDeck.position.set(0, -0.05, 0);
    mainDeck.receiveShadow = true;
    scene.add(mainDeck);

    const interactiveMeshes: THREE.Object3D[] = [];
    const zoneRings: Record<string, THREE.Mesh> = {};
    const lanterns: THREE.Group[] = [];
    const flames: THREE.Mesh[] = [];
    const fireLights: THREE.PointLight[] = [];

    const bindZone = (obj: THREE.Object3D, zoneId: SeatZone['id']) => {
      obj.userData = { zoneId };
      interactiveMeshes.push(obj);
    };

    const addZoneRing = (zoneId: SeatZone['id'], x: number, z: number, radius: number) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(radius - 0.14, radius, 48),
        new THREE.MeshBasicMaterial({
          color: '#ffc72c',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.2,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.2, z);
      scene.add(ring);
      zoneRings[zoneId] = ring;
    };

    // Detailed 3D Chinese Silk Lantern (gold caps + ribbed red body + tassel)
    const addSilkLantern = (x: number, y: number, z: number, scale = 1) => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.22 * scale, 16, 12),
        new THREE.MeshStandardMaterial({
          color: '#ef2323',
          emissive: '#ff3614',
          emissiveIntensity: 1.6,
          roughness: 0.4,
        })
      );
      body.scale.set(1, 1.25, 1);
      g.add(body);

      const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * scale, 0.13 * scale, 0.06 * scale, 12), brassMat);
      capTop.position.y = 0.26 * scale;
      g.add(capTop);

      const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * scale, 0.1 * scale, 0.05 * scale, 12), brassMat);
      capBot.position.y = -0.26 * scale;
      g.add(capBot);

      const tassel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015 * scale, 0.03 * scale, 0.22 * scale, 8),
        crimsonVelvetMat
      );
      tassel.position.y = -0.4 * scale;
      g.add(tassel);

      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.65, 6), darkWoodMat);
      cord.position.y = 0.55 * scale;
      g.add(cord);

      g.position.set(x, y, z);
      scene.add(g);
      lanterns.push(g);
    };

    // Detailed 3D Porcelain Vase with Blossom Branches
    const addPorcelainVase = (x: number, y: number, z: number, zoneId: SeatZone['id'], scale = 1) => {
      const pts = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.14 * scale, 0),
        new THREE.Vector2(0.22 * scale, 0.24 * scale),
        new THREE.Vector2(0.1 * scale, 0.44 * scale),
        new THREE.Vector2(0.13 * scale, 0.52 * scale),
      ];
      const vase = new THREE.Mesh(new THREE.LatheGeometry(pts, 18), porcelainMat);
      vase.position.set(x, y, z);
      scene.add(vase);
      bindZone(vase, zoneId);

      // Decorative blue cobalt band
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.2 * scale, 0.018 * scale, 8, 20),
        new THREE.MeshStandardMaterial({ color: '#1e3a8a' })
      );
      band.rotation.x = Math.PI / 2;
      band.position.set(x, y + 0.26 * scale, z);
      scene.add(band);

      // Blossom twigs
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.45 * scale, 6), darkWoodMat);
        twig.position.set(x + Math.cos(a) * 0.08 * scale, y + 0.65 * scale, z + Math.sin(a) * 0.08 * scale);
        twig.rotation.z = Math.cos(a) * 0.35;
        twig.rotation.x = Math.sin(a) * 0.35;
        scene.add(twig);

        const cluster = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11 * scale), blossomMat);
        cluster.position.set(
          x + Math.cos(a) * 0.2 * scale,
          y + 0.85 * scale + (i % 2) * 0.08,
          z + Math.sin(a) * 0.2 * scale
        );
        scene.add(cluster);
      }
    };

    // Helper for 3D Chinese Lattice Window Screen
    const addLatticeScreen = (x: number, y: number, z: number, w: number, h: number, rotY = 0) => {
      const grp = new THREE.Group();
      const frame = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), darkWoodMat);
      frame.material = new THREE.MeshStandardMaterial({
        color: '#2b140d',
        transparent: true,
        opacity: 0.22,
      });
      grp.add(frame);
      const borderTop = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.1), darkWoodMat);
      borderTop.position.y = h / 2;
      grp.add(borderTop);
      const cols = Math.max(3, Math.round(w * 2));
      for (let i = 0; i <= cols; i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.04, h, 0.08), darkWoodMat);
        bar.position.x = -w / 2 + (i / cols) * w;
        grp.add(bar);
      }
      const rows = Math.max(3, Math.round(h * 1.5));
      for (let j = 0; j <= rows; j++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, 0.08), darkWoodMat);
        bar.position.y = -h / 2 + (j / rows) * h;
        grp.add(bar);
      }
      grp.position.set(x, y, z);
      grp.rotation.y = rotY;
      scene.add(grp);
    };

    // =========================================================================
    // 1. BAR COUNTER (-4.3, -3.7) — Marble Bar, Lit Liquor Shelves, Velvet Stools
    // =========================================================================
    const barZonePad = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.08, 5.0), stoneFloorMat);
    barZonePad.position.set(-4.3, 0.18, -3.7);
    scene.add(barZonePad);
    bindZone(barZonePad, 'bar');
    addZoneRing('bar', -4.3, -3.4, 2.75);

    const barLight = new THREE.PointLight('#ff9436', 4.5, 9);
    barLight.position.set(-4.3, 2.6, -3.3);
    scene.add(barLight);

    // Veined Marble Bar Counter + Gold LED Under-Strip
    const barBody = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.02, 0.85), marbleMat);
    barBody.position.set(-4.3, 0.72, -3.15);
    barBody.castShadow = true;
    scene.add(barBody);
    bindZone(barBody, 'bar');

    const barTop = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.1, 1.08), marbleMat);
    barTop.position.set(-4.3, 1.28, -3.15);
    scene.add(barTop);
    bindZone(barTop, 'bar');

    const barLedStrip = new THREE.Mesh(
      new THREE.BoxGeometry(4.85, 0.05, 0.9),
      new THREE.MeshBasicMaterial({ color: '#ffd166' })
    );
    barLedStrip.position.set(-4.3, 1.18, -3.15);
    scene.add(barLedStrip);

    // Backlit 3-tier Liquor Shelf Wall behind bar
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.3, 0.16), darkWoodMat);
    backWall.position.set(-4.3, 1.85, -4.85);
    scene.add(backWall);
    bindZone(backWall, 'bar');

    const backGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 2.5),
      new THREE.MeshBasicMaterial({ color: '#693413' })
    );
    backGlow.position.set(-4.3, 1.95, -4.75);
    scene.add(backGlow);

    for (let tier = 0; tier < 3; tier++) {
      const sy = 1.1 + tier * 0.78;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.07, 0.35), rosewoodMat);
      shelf.position.set(-4.3, sy, -4.65);
      scene.add(shelf);

      const shelfStrip = new THREE.Mesh(
        new THREE.BoxGeometry(5.2, 0.03, 0.05),
        new THREE.MeshBasicMaterial({ color: '#ffcb6b' })
      );
      shelfStrip.position.set(-4.3, sy + 0.04, -4.75);
      scene.add(shelfStrip);

      // Individual 3D Bottles
      for (let b = 0; b < 9; b++) {
        const bx = -6.5 + b * 0.54;
        const bottleMat = new THREE.MeshStandardMaterial({
          color: b % 3 === 0 ? '#f59e0b' : b % 3 === 1 ? '#b45309' : '#166534',
          emissive: '#ff9e2c',
          emissiveIntensity: 0.28,
          roughness: 0.15,
          metalness: 0.2,
        });
        const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.34, 10), bottleMat);
        bottle.position.set(bx, sy + 0.21, -4.62);
        scene.add(bottle);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.04, 0.12, 8), bottleMat);
        neck.position.set(bx, sy + 0.42, -4.62);
        scene.add(neck);
      }
    }

    // 4 Detailed 3D Bar Stools (cushion + curved backrest + brass pole + ring)
    for (let s = 0; s < 4; s++) {
      const sx = -5.75 + s * 0.96;
      const sz = -2.25;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.72, 12), brassMat);
      pole.position.set(sx, 0.56, sz);
      scene.add(pole);
      const footRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 8, 20), brassMat);
      footRing.rotation.x = Math.PI / 2;
      footRing.position.set(sx, 0.42, sz);
      scene.add(footRing);
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.23, 0.12, 18), crimsonVelvetMat);
      seat.position.set(sx, 0.94, sz);
      scene.add(seat);
      bindZone(seat, 'bar');
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.24, 0.08), crimsonVelvetMat);
      back.position.set(sx, 1.12, sz + 0.2);
      scene.add(back);
      bindZone(back, 'bar');
    }

    // Porcelain Blossom Vase on left edge of bar + Teapot & Glasses + Silk Lanterns
    addPorcelainVase(-6.45, 1.33, -3.1, 'bar', 0.85);
    const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), rosewoodMat);
    teapot.position.set(-4.0, 1.42, -3.1);
    scene.add(teapot);
    addSilkLantern(-5.6, 3.05, -3.1, 1.0);
    addSilkLantern(-4.2, 3.05, -3.1, 1.0);
    addSilkLantern(-2.8, 3.05, -3.1, 1.0);

    // =========================================================================
    // 2. TERRACE (4.3, -3.7) — Moon Gate, Koi Pond, Stone Bridge, Pagoda & Tables
    // =========================================================================
    const terracePad = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 5.2), stoneFloorMat);
    terracePad.position.set(4.3, 0.18, -3.7);
    scene.add(terracePad);
    bindZone(terracePad, 'terrace');
    addZoneRing('terrace', 4.3, -3.3, 2.8);

    const terraceLight = new THREE.PointLight('#ffd27d', 4.0, 10);
    terraceLight.position.set(4.3, 3.2, -3.4);
    scene.add(terraceLight);

    // Koi Pond & Arched Stone Bridge (Right side of Terrace)
    const pond = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.45, 0.08, 28),
      new THREE.MeshStandardMaterial({ color: '#0d4f5c', roughness: 0.12, metalness: 0.65 })
    );
    pond.position.set(6.0, 0.21, -3.3);
    scene.add(pond);
    bindZone(pond, 'terrace');

    // Arched Stone Bridge over Koi Pond
    const bridgeDeck = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.18, 10, 24, Math.PI * 0.72),
      new THREE.MeshStandardMaterial({ color: '#b5ab9e', roughness: 0.75 })
    );
    bridgeDeck.position.set(6.0, 0.05, -3.3);
    bridgeDeck.rotation.z = Math.PI * 0.14;
    scene.add(bridgeDeck);
    bindZone(bridgeDeck, 'terrace');

    // Circular Moon-Gate Archway in the Terrace backdrop
    const moonWall = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.8, 0.25), darkWoodMat);
    moonWall.position.set(4.3, 1.6, -5.5);
    scene.add(moonWall);
    const moonRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.12, 12, 32),
      new THREE.MeshStandardMaterial({ color: '#d6cfc2', roughness: 0.6 })
    );
    moonRing.position.set(4.3, 1.45, -5.32);
    scene.add(moonRing);
    bindZone(moonRing, 'terrace');

    // Curved Pagoda Roof Pavilion over the Koi Pond & Terrace
    const pagodaRoof = new THREE.Mesh(
      new THREE.ConeGeometry(2.8, 1.05, 4),
      new THREE.MeshStandardMaterial({ color: '#1b1d24', roughness: 0.5 })
    );
    pagodaRoof.rotation.y = Math.PI / 4;
    pagodaRoof.position.set(5.4, 3.65, -4.1);
    scene.add(pagodaRoof);
    [
      [3.9, -5.2],
      [6.8, -5.2],
      [3.9, -2.9],
      [6.8, -2.9],
    ].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 3.1, 10), crimsonVelvetMat);
      col.position.set(px, 1.72, pz);
      scene.add(col);
    });

    // Bamboo grove + Cherry blossom canopy on left of Terrace
    for (let b = 0; b < 6; b++) {
      const stalk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.045, 3.1, 8),
        new THREE.MeshStandardMaterial({ color: '#4d7c2b', roughness: 0.6 })
      );
      stalk.position.set(1.55 + b * 0.18, 1.72, -5.2 + (b % 2) * 0.25);
      scene.add(stalk);
    }
    const terraceBlossom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), blossomMat);
    terraceBlossom.position.set(2.1, 3.05, -4.9);
    scene.add(terraceBlossom);

    // 2 White-Linen Round Dining Tables + Red Wooden Chairs
    [
      [2.55, -3.4],
      [4.2, -2.4],
    ].forEach(([tx, tz]) => {
      const cloth = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 0.56, 24), linenMat);
      cloth.position.set(tx, 0.54, tz);
      scene.add(cloth);
      bindZone(cloth, 'terrace');
      const plateCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 14), porcelainMat);
      plateCenter.position.set(tx, 0.84, tz);
      scene.add(plateCenter);

      for (let c = 0; c < 4; c++) {
        const a = (c * Math.PI) / 2 + 0.45;
        const cx = tx + Math.cos(a) * 0.86;
        const cz = tz + Math.sin(a) * 0.86;
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.3), crimsonVelvetMat);
        seat.position.set(cx, 0.56, cz);
        seat.rotation.y = -a;
        scene.add(seat);
        bindZone(seat, 'terrace');
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.06), rosewoodMat);
        back.position.set(tx + Math.cos(a) * 0.99, 0.75, tz + Math.sin(a) * 0.99);
        back.rotation.y = -a + Math.PI / 2;
        scene.add(back);
      }
    });
    addSilkLantern(4.4, 3.05, -3.5, 0.95);
    addSilkLantern(5.9, 3.05, -3.1, 0.95);

    // =========================================================================
    // 3. LOUNGE (-4.3, 3.4) — Velvet Sofas, Rosewood Table, Rug & Lattice Screens
    // =========================================================================
    const loungePad = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 5.2), stoneFloorMat);
    loungePad.position.set(-4.3, 0.18, 3.4);
    scene.add(loungePad);
    bindZone(loungePad, 'lounge');
    addZoneRing('lounge', -4.3, 3.4, 2.8);

    const loungeLight = new THREE.PointLight('#ff9d5c', 4.2, 9);
    loungeLight.position.set(-4.3, 2.7, 3.4);
    scene.add(loungeLight);

    // Patterned Lounge Rug
    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 3.6),
      new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.88 })
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(-4.3, 0.23, 3.4);
    scene.add(rug);
    bindZone(rug, 'lounge');

    // Architectural Lattice Screen & Recessed Mountain Mural Scroll behind Lounge
    addLatticeScreen(-6.9, 1.75, 2.8, 2.4, 2.9, Math.PI / 2);
    const muralFrame = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.3, 0.12), darkWoodMat);
    muralFrame.position.set(-4.3, 1.9, 1.15);
    scene.add(muralFrame);
    const muralGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.85, 1.95),
      new THREE.MeshStandardMaterial({ color: '#e6d8be', emissive: '#ffcf87', emissiveIntensity: 0.35 })
    );
    muralGlow.position.set(-4.3, 1.9, 1.22);
    scene.add(muralGlow);
    // 3D Layered Mountain Peaks inside the mural frame
    [
      [-5.2, 1.35, 0.9],
      [-4.2, 1.5, 1.25],
      [-3.3, 1.3, 0.85],
    ].forEach(([mx, my, mh]) => {
      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(0.65, mh, 5),
        new THREE.MeshStandardMaterial({ color: '#423834', roughness: 0.9 })
      );
      peak.position.set(mx, my, 1.32);
      peak.scale.set(1, 1, 0.2);
      scene.add(peak);
    });

    // Detailed Red Velvet Sofa (Left) & Emerald Velvet Sofa (Right)
    const addVelvetSofa = (sx: number, sz: number, rotY: number, mat: THREE.Material) => {
      const grp = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.38, 0.85), mat);
      base.position.y = 0.26;
      grp.add(base);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.56, 0.2), mat);
      back.position.set(0, 0.62, -0.32);
      grp.add(back);
      [-0.9, 0.9].forEach((ax) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.85), mat);
        arm.position.set(ax, 0.46, 0);
        grp.add(arm);
      });
      // Gold accent throw pillows
      [-0.55, 0.55].forEach((px) => {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.12), brassMat);
        pil.position.set(px, 0.58, -0.14);
        pil.rotation.z = px > 0 ? -0.2 : 0.2;
        grp.add(pil);
      });
      grp.position.set(sx, 0.2, sz);
      grp.rotation.y = rotY;
      scene.add(grp);
      bindZone(base, 'lounge');
    };

    addVelvetSofa(-5.7, 3.3, Math.PI / 2, crimsonVelvetMat);
    addVelvetSofa(-2.9, 3.3, -Math.PI / 2, emeraldVelvetMat);

    // Carved Rosewood Coffee Table + Tea Tray + Porcelain Blossom Vases
    const coffeeTbl = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.36, 0.95), rosewoodMat);
    coffeeTbl.position.set(-4.3, 0.4, 3.4);
    scene.add(coffeeTbl);
    bindZone(coffeeTbl, 'lounge');
    const teaPot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), porcelainMat);
    teaPot.position.set(-4.4, 0.64, 3.4);
    scene.add(teaPot);

    addPorcelainVase(-6.45, 0.22, 1.9, 'lounge', 1.15);
    addPorcelainVase(-2.1, 0.22, 1.9, 'lounge', 1.05);

    // Octagonal Palace Lanterns overhead
    [-4.3, -3.1].forEach((lx) => {
      const oct = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.24, 0.46, 6),
        new THREE.MeshStandardMaterial({
          color: '#fde68a',
          emissive: '#ffaa33',
          emissiveIntensity: 1.1,
        })
      );
      oct.position.set(lx, 2.85, 3.2);
      scene.add(oct);
    });

    // =========================================================================
    // 4. SUNSET DECK (4.3, 3.4) — Banquet Table, 6 Armchairs, Fire Bowls & Tree
    // =========================================================================
    const sunsetPad = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 5.4), stoneFloorMat);
    sunsetPad.position.set(4.5, 0.16, 3.4);
    scene.add(sunsetPad);
    bindZone(sunsetPad, 'sunset');
    addZoneRing('sunset', 4.5, 3.4, 2.85);

    const sunsetGlowLight = new THREE.PointLight('#ff8a3d', 4.5, 11);
    sunsetGlowLight.position.set(4.5, 2.7, 3.4);
    scene.add(sunsetGlowLight);

    // Oceanfront Timber Railings on Sunset Deck edges
    const addDeckRail = (x1: number, z1: number, x2: number, z2: number) => {
      for (let i = 0; i <= 4; i++) {
        const t = i / 4;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.85, 0.09), darkWoodMat);
        post.position.set(x1 + (x2 - x1) * t, 0.56, z1 + (z2 - z1) * t);
        scene.add(post);
      }
      const len = Math.hypot(x2 - x1, z2 - z1);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.07, 0.07), darkWoodMat);
      rail.position.set((x1 + x2) / 2, 0.96, (z1 + z2) / 2);
      rail.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      scene.add(rail);
    };
    addDeckRail(8.0, 0.8, 8.0, 5.9);
    addDeckRail(1.1, 5.9, 8.0, 5.9);

    // Large Round Rosewood Banquet Table + Lazy Susan + Floral Centerpiece + Wine Glasses
    const banquetTop = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.1, 32), rosewoodMat);
    banquetTop.position.set(4.5, 0.88, 3.4);
    banquetTop.castShadow = true;
    scene.add(banquetTop);
    bindZone(banquetTop, 'sunset');

    const banquetBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.65, 16), darkWoodMat);
    banquetBase.position.set(4.5, 0.52, 3.4);
    scene.add(banquetBase);

    const bouquet = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), crimsonVelvetMat);
    bouquet.position.set(4.5, 1.04, 3.4);
    scene.add(bouquet);

    // 6 Red-Upholstered Banquet Armchairs + Table Place Settings
    for (let c = 0; c < 6; c++) {
      const a = (c * Math.PI * 2) / 6 + 0.25;
      const px = 4.5 + Math.cos(a) * 0.86;
      const pz = 3.4 + Math.sin(a) * 0.86;
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 14), porcelainMat);
      plate.position.set(px, 0.94, pz);
      scene.add(plate);

      const cx = 4.5 + Math.cos(a) * 1.46;
      const cz = 3.4 + Math.sin(a) * 1.46;
      const chairGrp = new THREE.Group();
      const cSeat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.38), crimsonVelvetMat);
      cSeat.position.y = 0.48;
      chairGrp.add(cSeat);
      const cBack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.08), crimsonVelvetMat);
      cBack.position.set(0, 0.74, 0.16);
      chairGrp.add(cBack);
      const cLegs = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.34), darkWoodMat);
      cLegs.position.y = 0.24;
      chairGrp.add(cLegs);
      chairGrp.position.set(cx, 0.2, cz);
      chairGrp.rotation.y = -a + Math.PI / 2;
      scene.add(chairGrp);
      bindZone(cSeat, 'sunset');
    }

    // Two Blazing Bronze Fire Bowls flanking the Sunset Deck
    [
      [2.1, 2.2],
      [6.9, 2.2],
    ].forEach(([fx, fz]) => {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.2, 0.36, 18), brassMat);
      bowl.position.set(fx, 0.4, fz);
      scene.add(bowl);
      bindZone(bowl, 'sunset');

      const flameOuter = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.58, 12),
        new THREE.MeshBasicMaterial({ color: '#ff6d1f' })
      );
      flameOuter.position.set(fx, 0.82, fz);
      scene.add(flameOuter);
      flames.push(flameOuter);

      const flameInner = new THREE.Mesh(
        new THREE.ConeGeometry(0.13, 0.38, 10),
        new THREE.MeshBasicMaterial({ color: '#ffe066' })
      );
      flameInner.position.set(fx, 0.74, fz);
      scene.add(flameInner);
      flames.push(flameInner);

      const fl = new THREE.PointLight('#ff7722', 3.4, 8);
      fl.position.set(fx, 1.15, fz);
      scene.add(fl);
      fireLights.push(fl);
    });

    // Cherry Blossom Tree in Large Porcelain Planter (Left of Sunset Deck)
    addPorcelainVase(1.55, 0.22, 3.6, 'sunset', 1.45);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 2.0, 10), darkWoodMat);
    trunk.position.set(1.55, 1.55, 3.6);
    trunk.rotation.z = -0.22;
    scene.add(trunk);
    [
      [1.8, 2.75, 3.6, 0.65],
      [2.35, 2.95, 3.3, 0.55],
      [1.4, 2.6, 3.9, 0.5],
    ].forEach(([bx, by, bz, br]) => {
      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(br, 1), blossomMat);
      canopy.position.set(bx, by, bz);
      scene.add(canopy);
    });

    // Pagoda Eave & Red Lanterns on Right side of Sunset Deck
    addLatticeScreen(7.6, 1.85, 3.4, 3.2, 3.0, -Math.PI / 2);
    addSilkLantern(6.9, 3.0, 3.0, 1.0);
    addSilkLantern(6.9, 3.0, 4.4, 1.0);

    // =========================================================================
    // Orbit, Raycast Selection & Wheel Zoom
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragging = false;
    let movedDist = 0;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      movedDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      cameraGoalRef.current.flying = false;
    };

    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        movedDist += Math.abs(dx) + Math.abs(dy);
        prevX = e.clientX;
        prevY = e.clientY;

        const offset = camera.position.clone().sub(currentLookAt);
        const spherical = new THREE.Spherical().setFromVector3(offset);
        spherical.theta -= dx * 0.0065;
        spherical.phi = Math.max(0.28, Math.min(1.45, spherical.phi - dy * 0.0055));
        offset.setFromSpherical(spherical);
        camera.position.copy(currentLookAt).add(offset);
        camera.lookAt(currentLookAt);
      } else {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        const hitZone = hits[0]?.object?.userData?.zoneId as SeatZone['id'] | undefined;
        setHoveredZone(hitZone || null);
        renderer.domElement.style.cursor = hitZone ? 'pointer' : 'grab';
      }
    };

    const onUp = (e: PointerEvent) => {
      if (dragging && movedDist < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        const hitZone = hits[0]?.object?.userData?.zoneId as SeatZone['id'] | undefined;
        if (hitZone) {
          onSelectZoneRef.current(hitZone);
        }
      }
      dragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cameraGoalRef.current.flying = false;
      const offset = camera.position.clone().sub(currentLookAt);
      const len = offset.length();
      const nextLen = Math.max(2.6, Math.min(24, len + e.deltaY * 0.008));
      offset.setLength(nextLen);
      camera.position.copy(currentLookAt).add(offset);
      camera.lookAt(currentLookAt);
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation Loop
    let rafId = 0;
    const posAttr = oceanGeo.attributes.position;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) baseY[i] = posAttr.getY(i);

    let clock = 0;
    const animate = () => {
      clock += 0.025;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vz = posAttr.getZ(i);
        posAttr.setY(
          i,
          baseY[i] + Math.sin(vx * 0.35 + clock) * 0.14 + Math.cos(vz * 0.3 + clock * 0.8) * 0.12
        );
      }
      posAttr.needsUpdate = true;

      flames.forEach((f, idx) => {
        const s = 0.88 + Math.sin(clock * 11 + idx * 1.7) * 0.18;
        f.scale.set(1, s, 1);
      });
      fireLights.forEach((fl, i) => {
        fl.intensity = 3.0 + Math.sin(clock * 8 + i * 2.1) * 0.8;
      });
      lanterns.forEach((l, idx) => {
        l.rotation.z = Math.sin(clock * 1.3 + idx) * 0.04;
      });

      if (cameraGoalRef.current.flying && !dragging) {
        camera.position.lerp(cameraGoalRef.current.pos, 0.085);
        currentLookAt.lerp(cameraGoalRef.current.lookAt, 0.085);
        camera.lookAt(currentLookAt);
        if (
          camera.position.distanceTo(cameraGoalRef.current.pos) < 0.03 &&
          currentLookAt.distanceTo(cameraGoalRef.current.lookAt) < 0.03
        ) {
          cameraGoalRef.current.flying = false;
        }
      }

      Object.entries(zoneRings).forEach(([id, ring]) => {
        const mat = ring.material as THREE.MeshBasicMaterial;
        mat.opacity =
          id === selectedZoneRef.current
            ? 0.92
            : id === hoveredZoneRef.current
            ? 0.6
            : 0.16;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      marbleTex.dispose();
      stoneTex.dispose();
      rugTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 md:p-6">
      <div className="relative w-full max-w-5xl rounded-[28px] bg-[#170b0d] border border-[#ffc72c]/35 overflow-hidden shadow-2xl text-white">
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-[#ffc72c]" />
            <div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-[#ffc72c] uppercase">
                INTERACTIVE 3D VENUE ARCHITECTURE
              </div>
              <h3 className="font-poster text-2xl uppercase">PICK YOUR SEAT BY THE SEA</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            aria-label="Close 3D view"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3D Canvas + Zone Selector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 relative h-[360px] sm:h-[470px] bg-[#19101a]">
            <div ref={mountRef} className="w-full h-full" />

            {/* Top-left View Switcher */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <button
                onClick={() => flyToView('overview')}
                className={`px-3 py-1.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase flex items-center gap-1.5 backdrop-blur-md border transition cursor-pointer ${
                  viewMode === 'overview'
                    ? 'bg-[#ffc72c] text-[#2a0c06] border-[#ffc72c]'
                    : 'bg-black/60 text-white border-white/20 hover:border-[#ffc72c]'
                }`}
              >
                <Maximize2 className="w-3 h-3" />
                FULL VENUE VIEW
              </button>

              {viewMode !== 'overview' && (
                <span className="px-3 py-1.5 rounded-full bg-[#b8122f]/90 text-white text-[10px] font-extrabold tracking-wider uppercase shadow">
                  3D VIEW · {activeZoneObj.name}
                </span>
              )}
            </div>

            <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/65 text-[10px] font-bold tracking-widest text-white/80 uppercase">
              DRAG TO ORBIT · SCROLL TO ZOOM · CLICK ANY 3D STRUCTURE
            </div>
          </div>

          {/* Zone Selector Panel */}
          <div className="lg:col-span-4 p-5 bg-[#201013] border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-[#ffc72c] uppercase mb-3">
                CLICK AN AREA TO PREVIEW 3D VIEW
              </div>
              <div className="space-y-2.5">
                {SEAT_ZONES.map((z) => {
                  const selected = z.id === selectedZone;
                  return (
                    <button
                      key={z.id}
                      onClick={() => {
                        onSelectZone(z.id);
                        flyToView(z.id);
                      }}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                        selected
                          ? 'bg-[#b8122f]/30 border-[#ffc72c]'
                          : 'bg-white/5 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <img
                        src={z.image}
                        alt={z.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-white">{z.name}</span>
                          {selected && <Check className="w-4 h-4 text-[#ffc72c]" />}
                        </div>
                        <div className="text-[11px] text-white/65 truncate">{z.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10">
              <div className="text-xs text-white/75 mb-3">
                Active selection: <strong className="text-[#ffc72c]">{activeZoneObj.name}</strong> (
                {activeZoneObj.capacity})
              </div>
              <button
                onClick={() => {
                  onClose();
                  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3 rounded-full bg-[#ffc72c] text-[#2a0c06] text-xs font-extrabold tracking-[0.12em] uppercase hover:brightness-105 transition cursor-pointer"
              >
                CONFIRM {activeZoneObj.name.toUpperCase()} &amp; BOOK →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
