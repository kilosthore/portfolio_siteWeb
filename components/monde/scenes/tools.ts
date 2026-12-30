import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { logosFor, type Logo } from "@/lib/icons";
import { skills } from "@/lib/projects";
import type { World } from "../engine";
import { GOLD, part, toon } from "../toon";

function face({ path, hex }: Logo) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 256);
  ctx.translate(44, 44);
  ctx.scale(7, 7);
  ctx.fillStyle = `#${hex}`;
  ctx.fill(new Path2D(path));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return new THREE.MeshBasicMaterial({ map: texture });
}

/** Les logos sont rangés comme les graines d'un tournesol : angle d'or et rayon en racine carrée. */
export function build(): World {
  const group = new THREE.Group();
  const shape = new RoundedBoxGeometry(0.86, 0.86, 0.2, 4, 0.1);
  const front = new THREE.PlaneGeometry(0.72, 0.72);
  const white = toon("#ffffff", "#2a2a2a");
  const tiles = skills
    .flatMap(({ name }) => logosFor(name).map((logo) => ({ name, logo })))
    .map(({ name, logo }, i) => {
      const tile = new THREE.Group();
      part(tile, shape, white);
      part(tile, front, face(logo), 0, 0, 0.103);
      tile.traverse((child) => (child.userData.key = name));
      group.add(tile);
      const r = 0.62 * Math.sqrt(i + 0.35);
      return { tile, name, x: Math.cos(i * GOLD) * r, y: Math.sin(i * GOLD) * r };
    });

  return {
    group,
    camera: { z: 11, y: 0, look: 0, tall: 1.15, shift: [0.08, -0.12] },
    keys: skills.map(({ name }) => name),
    update({ time, enter, focus, pointer, tall }) {
      const turn = Math.sin(time * 0.12) * 0.25;
      tiles.forEach(({ tile, name, x, y }, i) => {
        const out = enter(0.2 + i * 0.06, 1.3);
        const f = focus(name);
        const c = Math.cos(turn + (1 - out) * 2.5);
        const s = Math.sin(turn + (1 - out) * 2.5);
        tile.position.set((x * c - y * s) * (tall ? 0.8 : 1.12) * out, (x * s + y * c) * (tall ? 0.8 : 0.52) * out + Math.sin(time * 0.9 + i) * 0.05 - (tall ? 0.45 : 0), -Math.hypot(x, y) * 0.3 + f * 2.2);
        tile.rotation.set(pointer.y * 0.25 + Math.sin(time * 0.7 + i) * 0.08, pointer.x * 0.35 + Math.sin(time * 0.6 + i * 1.3) * 0.18 + (1 - out) * 6, 0);
        tile.scale.setScalar(Math.max(out * 0.64, 0.001));
      });
    },
  };
}
