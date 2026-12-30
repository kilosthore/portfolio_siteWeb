import * as THREE from "three";
import { piggy } from "@/components/orbite/objects";
import type { World } from "../engine";
import { part, shadow, toon, tube } from "../toon";

const FALL = 1.5;

/** Les pièces tombent dans la tirelire, et les piles d'épargne montent. */
export function build(): World {
  const group = new THREE.Group();
  const pig = new THREE.Group();
  piggy(pig, toon);
  pig.scale.setScalar(1.7);
  pig.rotation.y = -0.6;
  // La pièce fixe du dessus laisse la place aux pièces qui tombent.
  pig.children[pig.children.length - 1].visible = false;
  part(pig, new THREE.BoxGeometry(0.07, 0.03, 0.34), toon("#7a2415"), 0, 0.43, -0.02);
  group.add(pig);
  shadow(group, 3.6, -1.02);

  const gold = [toon("#ffb52e", "#5a3000"), toon("#ffd36b", "#5a3a00"), toon("#ffd36b", "#5a3a00")];
  const coins = [0, 1, 2].map(() => {
    const coin = part(group, tube(0.26, 0.07), gold);
    coin.rotation.x = Math.PI / 2;
    return coin;
  });
  const stacks = [[-1.95, 4], [-1.42, 7], [1.42, 9], [1.96, 5]].map(([x, count], s) =>
    Array.from({ length: count }, (_, i) => ({ s, i, mesh: part(group, tube(0.25, 0.1), gold, x + Math.sin(i * 7 + s) * 0.03, 0, s % 2 ? 0.35 : -0.3) })),
  );

  return {
    group,
    camera: { z: 10.5, y: 0.5, look: 0.12, tall: 1.2, shift: [0, -0.02] },
    update({ time, enter, pointer }) {
      const start = 1.1;
      const beat = Math.max(0, time - start) / (FALL / 3);
      const since = (beat % 1) * (FALL / 3);
      const landed = beat >= 3 ? Math.exp(-since * 9) * Math.cos(since * 22) * 0.07 : 0;
      const arrive = enter(0, 1);
      pig.scale.set(1.7 * (1 + landed), 1.7 * arrive * (1 - landed), 1.7 * (1 + landed));
      pig.position.y = -0.98 + 0.98 * arrive * (1 - landed);
      pig.rotation.y = -0.6 + pointer.x * 0.35;
      coins.forEach((coin, i) => {
        const t = (beat - i) / 3;
        coin.visible = t > 0;
        const fall = t % 1;
        coin.position.set(0, 3.1 - 2.35 * fall * fall, 0);
        coin.rotation.z = fall * 5 + i;
        coin.scale.setScalar(fall > 0.93 ? (1 - fall) / 0.07 : 1);
      });
      for (const stack of stacks) for (const { s, i, mesh } of stack) mesh.position.y = -0.95 + i * 0.105 + (1 - enter(0.5 + s * 0.12 + i * 0.07, 0.6)) * 5;
    },
  };
}
