import * as THREE from "three";
import { basketball } from "@/components/orbite/objects";
import type { World } from "../engine";
import { ball as sphere, box, part, shadow, toon, tube } from "../toon";

const FLOOR = -1.25;
const R = 0.42;
const HOOP = { x: 1.05, y: -0.02 };
/** Départ, arrivée, hauteur de l'arc, durée. Le dernier rebond ramène le ballon. */
const path = [
  { from: [-2.1, FLOOR + R], to: [-1.1, FLOOR + R], high: 1, time: 0.75 },
  { from: [-1.1, FLOOR + R], to: [HOOP.x, HOOP.y], high: 1.25, time: 1.15 },
  { from: [HOOP.x, HOOP.y], to: [HOOP.x, FLOOR + R], high: 0, time: 0.45 },
  { from: [HOOP.x, FLOOR + R], to: [-2.1, FLOOR + R], high: 1.15, time: 1.2 },
];
const LOOP = path.reduce((sum, { time }) => sum + time, 0);

function arc({ from, to, high }: (typeof path)[number], t: number): [number, number] {
  const drop = high ? t : t * t;
  // Parabole qui passe par le départ, le sommet et l'arrivée.
  return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * drop + 4 * high * t * (1 - t)];
}

/** La courbe en pointillés est la prédiction. Le tir est le résultat. */
export function build(): World {
  const group = new THREE.Group();
  const ball = new THREE.Group();
  basketball(ball, toon);
  ball.scale.setScalar(R / 0.55);
  const squash = new THREE.Group();
  squash.add(ball);
  group.add(squash);
  const under = shadow(group, 1.3, FLOOR + 0.01);

  const hoop = new THREE.Group();
  const dark = toon("#43201a");
  const white = toon("#fff6e4");
  const red = toon("#e8452c");
  part(hoop, tube(0.09, 3.4), dark, 0, -0.55, -1.15);
  part(hoop, box(2.1, 1.35, 0.1), white, 0, 0.55, -0.85);
  for (const [w, h, x, y] of [[0.8, 0.06, 0, 0.75], [0.8, 0.06, 0, 0.2], [0.06, 0.6, -0.38, 0.47], [0.06, 0.6, 0.38, 0.47]]) part(hoop, box(w, h, 0.04), red, x, y, -0.79);
  part(hoop, new THREE.TorusGeometry(0.56, 0.04, 12, 48), red).rotation.x = Math.PI / 2;
  part(hoop, box(0.2, 0.06, 0.3), red, 0, 0, -0.68);
  const net = part(hoop, new THREE.CylinderGeometry(0.55, 0.34, 0.62, 14, 4, true), new THREE.MeshBasicMaterial({ color: "#fff6e4", wireframe: true, transparent: true, opacity: 0.85 }), 0, -0.32);
  hoop.position.set(HOOP.x, HOOP.y, 0);
  group.add(hoop);
  shadow(group, 2.4, FLOOR, 1).position.x = HOOP.x;

  const dots = Array.from({ length: 17 }, (_, i) => {
    const [x, y] = arc(path[1], (i + 0.5) / 17);
    return part(group, sphere(0.045), toon("#fff6e4", "#7a5a30"), x, y);
  });

  return {
    group,
    camera: { z: 11.5, y: 0.2, look: 0.05, tall: 1.25, shift: [0, -0.02] },
    update({ time, enter }) {
      let t = Math.max(0, time - 0.9) % LOOP;
      let step = 0;
      while (t > path[step].time) t -= path[step++].time;
      const progress = t / path[step].time;
      const [x, y] = arc(path[step], progress);
      const arrive = enter(0.2, 0.9);
      squash.position.set(x, y + (1 - arrive) * 4, 0);
      const flat = Math.max(0, 1 - Math.abs(y - FLOOR - R) / 0.14) * 0.14 * arrive;
      squash.scale.set(1 + flat * 0.6, 1 - flat, 1 + flat * 0.6);
      ball.rotation.z = -time * 4;
      under.position.x = x;
      under.scale.setScalar(1 / (1 + (y - FLOOR) * 0.35));
      const swish = step === 2 ? Math.sin(progress * Math.PI) : 0;
      net.scale.set(1 + swish * 0.12, 1 + swish * 0.3, 1 + swish * 0.12);
      hoop.position.y = HOOP.y + (1 - enter(0, 1)) * 5;
      dots.forEach((dot, i) => dot.scale.setScalar(enter(0.7 + i * 0.03, 0.4) * (step === 1 && progress > i / 17 ? 0.45 : 1)));
    },
  };
}
