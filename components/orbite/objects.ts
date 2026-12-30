import * as THREE from "three";
import type { PictogramName } from "@/lib/projects";
import { ball, box, part as add, tube, type Paint } from "@/components/monde/toon";

const glossy: Paint = (color, glow = "#000000") => new THREE.MeshStandardMaterial({ color, emissive: glow, roughness: 0.38 });

/** Tirelire et sa pièce, pour la banque. */
export function piggy(g: THREE.Group, paint: Paint = glossy) {
  const skin = paint("#ff6f4e");
  const dark = paint("#171b20");
  add(g, ball(0.5), skin).scale.set(0.92, 0.86, 1.12);
  add(g, tube(0.17, 0.16), paint("#fff4e2"), 0, 0, 0.58).rotation.x = Math.PI / 2;
  for (const side of [-1, 1]) {
    add(g, ball(0.045), dark, side * 0.2, 0.2, 0.46);
    add(g, ball(0.028), dark, side * 0.06, 0, 0.66);
    add(g, new THREE.ConeGeometry(0.13, 0.26, 18), skin, side * 0.25, 0.45, 0.18);
    for (const z of [-0.28, 0.3]) add(g, tube(0.09, 0.28), skin, side * 0.24, -0.44, z);
  }
  add(g, tube(0.2, 0.06), paint("#ffbd36", "#6b3f00"), 0, 0.66, -0.05).rotation.x = Math.PI / 2;
}

export function basketball(g: THREE.Group, paint: Paint = glossy) {
  const line = paint("#171b20");
  add(g, ball(0.55), paint("#ee7a2b"));
  for (const [x, y] of [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]]) {
    add(g, new THREE.TorusGeometry(0.553, 0.02, 8, 48), line).rotation.set(x, y, 0);
  }
  for (const side of [-1, 1]) add(g, new THREE.TorusGeometry(0.4, 0.02, 8, 40), line, side * 0.38).rotation.y = Math.PI / 2;
}

/** Téléphone en mode vidéo, pour les clips. */
export function phone(g: THREE.Group, paint: Paint = glossy) {
  add(g, box(0.76, 1.34, 0.14), paint("#25303a"));
  add(g, box(0.64, 1.18, 0.03), paint("#2b86dd", "#0c3c70"), 0, 0, 0.07);
  add(g, box(0.64, 1.18, 0.03), paint("#ffc233"), 0, 0, -0.07);
  add(g, new THREE.CylinderGeometry(0.19, 0.19, 0.07, 3), paint("#ffffff"), 0.02, 0.08, 0.11).rotation.set(Math.PI / 2, Math.PI / 2, 0);
  add(g, box(0.42, 0.06, 0.03), paint("#ffc233"), 0, -0.4, 0.09);
}

export function car(g: THREE.Group, paint: Paint = glossy) {
  const body = paint("#ffc233");
  const dark = paint("#171b20");
  add(g, box(1.3, 0.3, 0.6), body, 0, -0.1);
  add(g, box(0.78, 0.05, 0.54), body, -0.02, 0.36);
  for (const x of [-0.36, 0.33]) for (const z of [-0.22, 0.22]) add(g, tube(0.02, 0.34), body, x, 0.2, z);
  for (const x of [-0.38, 0.38]) {
    for (const z of [-0.3, 0.3]) {
      add(g, tube(0.17, 0.12), dark, x, -0.26, z).rotation.x = Math.PI / 2;
      add(g, tube(0.08, 0.13), paint("#ffffff"), x, -0.26, z).rotation.x = Math.PI / 2;
    }
  }
  for (const z of [-0.18, 0.18]) add(g, ball(0.05), paint("#fff3cf", "#ffe2a0"), 0.65, -0.06, z);
}

const builders: Record<PictogramName, (g: THREE.Group, paint?: Paint) => void> = { bank: piggy, ball: basketball, clip: phone, car };

export function projectObject(name: PictogramName, paint?: Paint) {
  const group = new THREE.Group();
  builders[name](group, paint);
  group.traverse((child) => (child.userData.key = name));
  return group;
}
