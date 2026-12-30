import * as THREE from "three";
import { projects } from "@/lib/projects";
import { projectObject } from "@/components/orbite/objects";
import type { World } from "../engine";
import { part, toon, toonStripes, tube } from "../toon";

const colors: [string, string][] = [["#ff6f4e", "#fff3dc"], ["#0f7a6c", "#ffd58a"], ["#2b86dd", "#fff3dc"], ["#ffb52e", "#0f7a6c"]];

function envelope([a, b]: [string, string]) {
  const profile = [[0.14, -0.95], [0.3, -0.72], [0.62, -0.3], [0.8, 0.08], [0.82, 0.32], [0.7, 0.62], [0.42, 0.86], [0, 0.95]].map(([x, y]) => new THREE.Vector2(x, y));
  const curve = new THREE.SplineCurve(profile).getPoints(28).map((p) => new THREE.Vector2(Math.max(p.x, 0), p.y));
  const shape = new THREE.LatheGeometry(curve, 48).toNonIndexed();
  const at = shape.attributes.position;
  const paint = new Float32Array(at.count * 3);
  const pair = [new THREE.Color(a), new THREE.Color(b)];
  for (let i = 0; i < at.count; i += 3) {
    const angle = Math.atan2(at.getZ(i) + at.getZ(i + 1) + at.getZ(i + 2), at.getX(i) + at.getX(i + 1) + at.getX(i + 2)) + Math.PI;
    const color = pair[Math.floor((angle / Math.PI) * 6) % 2];
    for (let k = 0; k < 3; k++) color.toArray(paint, (i + k) * 3);
  }
  shape.setAttribute("color", new THREE.BufferAttribute(paint, 3));
  return shape;
}

/** Quatre montgolfières : chacune transporte l'objet d'un projet. */
export function build(): World {
  const group = new THREE.Group();
  const balloons = projects.map(({ pictogram }, i) => {
    const balloon = new THREE.Group();
    part(balloon, envelope(colors[i % colors.length]), toonStripes(), 0, 0.75);
    for (const x of [-1, 1]) for (const z of [-1, 1]) part(balloon, tube(0.012, 0.5), toon("#5b3a22"), x * 0.13, -0.4, z * 0.13);
    const cargo = projectObject(pictogram, toon);
    cargo.scale.setScalar(pictogram === "clip" ? 0.52 : 0.66);
    cargo.position.y = -0.98;
    balloon.add(cargo);
    balloon.traverse((child) => (child.userData.key = pictogram));
    group.add(balloon);
    return { balloon, cargo, key: pictogram };
  });

  return {
    group,
    camera: { z: 13, y: 0, look: 0, tall: 1.12, shift: [0, 0] },
    keys: projects.map(({ pictogram }) => pictogram),
    update({ time, enter, focus, tall }) {
      balloons.forEach(({ balloon, cargo, key }, i) => {
        const f = focus(key);
        const x = tall ? (i % 2 ? 0.98 : -0.98) : (i - 1.5) * 2.35;
        const y = tall ? (i < 2 ? 0.52 : -1.9) + (i % 2) * 0.3 : i % 2 ? 0.34 : 0.14;
        const arrive = enter(i * 0.1, 1.3);
        balloon.position.set(x + Math.sin(time * 0.5 + i * 2) * 0.09, y - (1 - arrive) * 7 + Math.sin(time * 0.9 + i * 1.7) * 0.1, (i % 2 ? -0.7 : 0) + f * 1.5);
        balloon.scale.setScalar(tall ? 0.78 : 0.8);
        balloon.rotation.z = Math.sin(time * 0.7 + i) * 0.04;
        balloon.rotation.y = time * 0.12 + i;
        cargo.rotation.y = -balloon.rotation.y - 0.5 + Math.sin(time * 0.6 + i) * 0.5 + f * Math.PI * 2;
      });
    },
  };
}
