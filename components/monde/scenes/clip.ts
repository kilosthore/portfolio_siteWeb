import * as THREE from "three";
import { phone } from "@/components/orbite/objects";
import type { World } from "../engine";
import { box, part, shadow, smoothstep, toon } from "../toon";

const COUNT = 9;
const GAP = 1.42;

/** Le stream arrive à gauche en images larges. Seuls les bons moments ressortent, en format vertical. */
export function build(): World {
  const group = new THREE.Group();
  const cutter = new THREE.Group();
  phone(cutter, toon);
  cutter.scale.setScalar(1.75);
  group.add(cutter);
  shadow(group, 3, -1.5);

  const good = toon("#ff6f4e", "#4a1206");
  const plain = toon("#3c7fb4");
  const white = toon("#fff6e4", "#40382a");
  const edge = toon("#0a1b38");
  const frames = Array.from({ length: COUNT }, (_, i) => {
    const best = i % 3 === 1;
    const wide = new THREE.Group();
    part(wide, box(1.24, 0.74, 0.06), edge);
    part(wide, box(1.12, 0.62, 0.07), best ? good : plain);
    const play = part(wide, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 3), white, 0, 0, 0.05);
    play.rotation.set(Math.PI / 2, Math.PI / 2, 0);
    const short = new THREE.Group();
    part(short, box(0.74, 1.24, 0.06), edge);
    part(short, box(0.62, 1.12, 0.07), good);
    const again = part(short, play.geometry, white, 0, 0.12, 0.05);
    again.rotation.copy(play.rotation);
    part(short, box(0.44, 0.06, 0.03), white, 0, -0.28, 0.05);
    part(short, box(0.28, 0.06, 0.03), toon("#ffc233"), 0, -0.4, 0.05);
    group.add(wide, short);
    return { wide, short, best };
  });

  return {
    group,
    camera: { z: 11, y: 0.15, look: -0.05, tall: 1.1, shift: [0, -0.02] },
    update({ time, enter, pointer }) {
      const arrive = enter(0, 1.1);
      cutter.position.set(0, (1 - arrive) * -4 + Math.sin(time * 1.1) * 0.05, 0.35);
      cutter.rotation.set(pointer.y * 0.12, pointer.x * 0.3 - (1 - arrive) * 2.5, 0);
      const length = COUNT * GAP;
      frames.forEach(({ wide, short, best }, i) => {
        const x = ((((time * 0.62 + i * GAP) % length) + length) % length) - length / 2;
        const before = 1 - smoothstep(x, -0.55, 0.05);
        const after = best ? smoothstep(x, -0.05, 0.6) : 0;
        const y = -0.05 + Math.sin(x * 0.9 + time * 0.4) * 0.12;
        const ramp = enter(0.4, 1.2);
        for (const [frame, size] of [[wide, before], [short, after]] as const) {
          frame.visible = size > 0.01;
          frame.position.set(x * ramp * 1.05, y, -0.35);
          frame.scale.setScalar(Math.max(size * ramp, 0.001));
          frame.rotation.y = -x * 0.1;
        }
      });
    },
  };
}
