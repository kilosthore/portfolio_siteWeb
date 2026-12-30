import * as THREE from "three";

/** Quatre tons nets : la 3D prend le même style que les décors dessinés. */
const steps = new THREE.DataTexture(new Uint8Array([105, 165, 218, 255]), 4, 1, THREE.RedFormat);
steps.minFilter = steps.magFilter = THREE.NearestFilter;
steps.needsUpdate = true;

export type Paint = (color: string, glow?: string) => THREE.Material;
export const toon = (color: string, glow = "#000000") => new THREE.MeshToonMaterial({ color, emissive: glow, gradientMap: steps });
export const toonStripes = () => new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: steps });

export function part(parent: THREE.Object3D, shape: THREE.BufferGeometry, material: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(shape, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

export const ball = (r: number) => new THREE.SphereGeometry(r, 32, 24);
export const tube = (r: number, h: number, top = r) => new THREE.CylinderGeometry(top, r, h, 28);
export const box = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z);

/** Ombre douce posée au sol. */
export function shadow(parent: THREE.Object3D, width: number, y: number, depth = width * 0.5) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "rgba(0,0,0,.5)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 128, 128);
  const material = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false });
  return part(parent, new THREE.PlaneGeometry(width, depth).rotateX(-Math.PI / 2), material, 0, y);
}

export const GOLD = Math.PI * (3 - Math.sqrt(5));
export const { clamp, damp, lerp, smoothstep } = THREE.MathUtils;
/** Arrivée rapide puis longue décélération, sans rebond. */
export const land = (t: number) => 1 - (1 - clamp(t, 0, 1)) ** 4;
