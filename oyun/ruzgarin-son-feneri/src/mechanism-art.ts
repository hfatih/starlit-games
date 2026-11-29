import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const patina = new THREE.MeshStandardMaterial({ color: 0x46645b, metalness: 0.42, roughness: 0.66 });
export const bronze = new THREE.MeshStandardMaterial({ color: 0xb78048, metalness: 0.6, roughness: 0.42 });
export const brass = new THREE.MeshStandardMaterial({ color: 0xd5ad69, metalness: 0.48, roughness: 0.48 });
export const darkMetal = new THREE.MeshStandardMaterial({ color: 0x273737, metalness: 0.58, roughness: 0.5 });
export const plankedWood = new THREE.MeshStandardMaterial({ color: 0x664c3a, roughness: 0.93 });
export const endGrain = new THREE.MeshStandardMaterial({ color: 0xab8050, roughness: 0.95 });
export const stone = new THREE.MeshStandardMaterial({ color: 0x82908a, roughness: 0.96 });
export const stoneLight = new THREE.MeshStandardMaterial({ color: 0xc6c5ab, roughness: 0.9 });
export const cloth = new THREE.MeshStandardMaterial({ color: 0xb8613d, side: THREE.DoubleSide, roughness: 0.88 });
export const glow = new THREE.MeshBasicMaterial({ color: 0xffbd66 });

export function mesh(parent: THREE.Object3D, geo: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const object = new THREE.Mesh(geo, material);
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}

export function box(parent: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, d: number, material: THREE.Material) {
  return mesh(parent, new THREE.BoxGeometry(w, h, d), material, x, y, z);
}

export function tube(parent: THREE.Object3D, x: number, y: number, z: number, top: number, bottom: number, h: number, material: THREE.Material, sides = 12) {
  return mesh(parent, new THREE.CylinderGeometry(top, bottom, h, sides), material, x, y, z);
}

export function frame(parent: THREE.Object3D, x: number, y: number, z: number, radius: number, thickness: number, material: THREE.Material, segments = 24) {
  return mesh(parent, new THREE.TorusGeometry(radius, thickness, 6, segments), material, x, y, z);
}

export function compact(parent: THREE.Object3D) {
  const sets = new Map<THREE.Material, THREE.Mesh[]>();
  for (const child of parent.children) {
    if (!(child instanceof THREE.Mesh) || Reflect.get(child, 'isInstancedMesh') || Array.isArray(child.material) || child.material.transparent) continue;
    const entries = sets.get(child.material) ?? [];
    sets.set(child.material, entries);
    entries.push(child);
  }
  for (const [material, objects] of sets) {
    if (objects.length < 2) continue;
    const geometries = objects.map(object => {
      object.updateMatrix();
      const geometry = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
      return geometry.applyMatrix4(object.matrix);
    });
    const combined = mergeGeometries(geometries);
    geometries.forEach(geometry => geometry.dispose());
    if (!combined) continue;
    const baked = mesh(parent, combined, material);
    baked.castShadow = objects.some(object => object.castShadow);
    baked.receiveShadow = objects.some(object => object.receiveShadow);
    for (const object of objects) {
      object.removeFromParent();
      object.geometry.dispose();
    }
  }
}

export type Motif = 'shell' | 'gull' | 'star' | 'wave' | 'blank' | 'light' | 'lock';

function strokePath(ctx: CanvasRenderingContext2D, points: Array<[number, number]>, close = false) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
  if (close) ctx.closePath();
  ctx.stroke();
}

export function drawMotif(ctx: CanvasRenderingContext2D, motif: Motif, x: number, y: number, size: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 0.047;
  ctx.strokeStyle = color;
  if (motif === 'shell') {
    ctx.beginPath();
    ctx.moveTo(-0.12, 0.36);
    ctx.bezierCurveTo(-0.4, 0.19, -0.59, -0.05, -0.35, -0.24);
    ctx.bezierCurveTo(-0.23, -0.42, 0.22, -0.42, 0.35, -0.24);
    ctx.bezierCurveTo(0.6, -0.03, 0.4, 0.22, 0.12, 0.36);
    ctx.closePath();
    ctx.stroke();
    [-0.31, -0.17, 0, 0.17, 0.31].forEach(line => strokePath(ctx, [[line, -0.22 - (0.31 - Math.abs(line)) * 0.3], [line * 0.28, 0.28]]));
  } else if (motif === 'gull') {
    ctx.beginPath();
    ctx.moveTo(-0.46, -0.16);
    ctx.bezierCurveTo(-0.2, -0.31, -0.23, 0.14, 0, 0.22);
    ctx.bezierCurveTo(0.23, 0.14, 0.2, -0.31, 0.46, -0.16);
    ctx.moveTo(-0.44, -0.16);
    ctx.quadraticCurveTo(-0.19, -0.23, 0, 0.02);
    ctx.quadraticCurveTo(0.19, -0.23, 0.44, -0.16);
    ctx.stroke();
  } else if (motif === 'star') {
    const points = Array.from({ length: 10 }, (_, index): [number, number] => {
      const angle = Math.PI * index / 5 - Math.PI / 2;
      const radius = index % 2 === 0 ? 0.46 : 0.19;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius];
    });
    strokePath(ctx, points, true);
  } else if (motif === 'wave') {
    for (const offset of [-0.17, 0.025, 0.22]) {
      ctx.beginPath();
      ctx.moveTo(-0.42, offset);
      ctx.bezierCurveTo(-0.26, offset + 0.19, -0.13, offset - 0.19, 0.04, offset);
      ctx.bezierCurveTo(0.19, offset + 0.19, 0.28, offset - 0.19, 0.42, offset);
      ctx.stroke();
    }
  } else if (motif === 'lock') {
    ctx.strokeRect(-0.28, -0.02, 0.56, 0.4);
    ctx.beginPath();
    ctx.moveTo(-0.16, -0.02);
    ctx.lineTo(-0.16, -0.2);
    ctx.arc(0, -0.2, 0.16, Math.PI, Math.PI * 2);
    ctx.lineTo(0.16, -0.02);
    ctx.stroke();
    strokePath(ctx, [[0, 0.13], [0, 0.21]]);
  } else if (motif === 'light') {
    strokePath(ctx, [[0, -0.39], [0.25, 0], [0, 0.39], [-0.25, 0]], true);
    strokePath(ctx, [[-0.44, 0], [0.44, 0]]);
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, 0.28, 0, Math.PI * 2);
    ctx.stroke();
    strokePath(ctx, [[-0.13, 0], [0.13, 0]]);
  }
  ctx.restore();
}

export function artwork(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void, transparent = false) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('İşaret dokusu oluşturulamadı.');
  draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, transparent, alphaTest: transparent ? 0.03 : 0, color: 0xe4d7ba });
}

export function planarArt(parent: THREE.Object3D, material: THREE.Material, targetWidth: number, targetHeight: number, x: number, y: number, z: number) {
  const panel = mesh(parent, new THREE.PlaneGeometry(targetWidth, targetHeight), material, x, y, z);
  panel.rotation.y = Math.PI;
  return panel;
}

export function plaque(parent: THREE.Object3D, title: string, caption: string, width: number, height: number, x: number, y: number, z: number, motif?: Motif) {
  const data = artwork(512, Math.round(512 * height / width), ctx => {
    const h = ctx.canvas.height;
    ctx.fillStyle = '#343c36';
    ctx.fillRect(0, 0, 512, h);
    ctx.strokeStyle = '#b39764';
    ctx.lineWidth = 5;
    ctx.strokeRect(9, 9, 494, h - 18);
    ctx.strokeStyle = '#6f6750';
    ctx.lineWidth = 2;
    ctx.strokeRect(19, 19, 474, h - 38);
    const tx = motif ? 190 : 256;
    if (motif) drawMotif(ctx, motif, 99, h * 0.51, Math.min(88, h - 22), '#ddc383');
    ctx.textAlign = motif ? 'left' : 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f6e7bc';
    const fontSize = Math.min(caption ? 46 : 49, h * 0.5);
    ctx.font = `bold ${fontSize}px Georgia, serif`;
    ctx.fillText(title, tx, h * (caption ? 0.43 : 0.52), motif ? 288 : 452);
    if (caption) {
      ctx.font = `${Math.min(29, h * 0.22)}px system-ui, sans-serif`;
      ctx.fillStyle = '#d2bf93';
      ctx.fillText(caption, tx, h * 0.71, motif ? 288 : 452);
    }
  });
  box(parent, x, y, z + 0.04, width + 0.055, height + 0.055, 0.11, endGrain);
  return planarArt(parent, data, width, height, x, y, z - 0.025);
}

export function stand(parent: THREE.Object3D, x: number, y: number, z: number, height: number, title: string, caption: string, motif?: Motif, angle = 0) {
  const sign = new THREE.Group();
  sign.position.set(x, y, z);
  sign.rotation.y = angle;
  parent.add(sign);
  box(sign, 0, height * 0.47, 0.03, 0.16, height, 0.18, plankedWood);
  plaque(sign, title, caption, 1.58, 0.53, 0, height + 0.02, -0.12, motif);
  return sign;
}
