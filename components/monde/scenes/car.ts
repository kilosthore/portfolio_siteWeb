import * as THREE from "three";
import { car } from "@/components/orbite/objects";
import type { World } from "../engine";
import { ball, box, GOLD, part, toon, tube } from "../toon";

const R = 3;

/** Une petite planète tourne sous l'auto. Les repères sont les passagers à prendre. */
export function build(): World {
  const group = new THREE.Group();
  const planet = new THREE.Group();
  planet.position.y = -R - 0.45;
  group.add(planet);
  part(planet, new THREE.SphereGeometry(R, 64, 48), toon("#e2913a"));
  part(planet, new THREE.CylinderGeometry(R + 0.03, R + 0.03, 1.05, 96), toon("#4b3a3a")).rotation.x = Math.PI / 2;
  const dash = toon("#fff0c9");
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    part(planet, box(0.3, 0.02, 0.06), dash, Math.sin(a) * (R + 0.035), Math.cos(a) * (R + 0.035), 0).rotation.z = -a;
  }

  const stand = (a: number, side: number) => {
    const spot = new THREE.Group();
    const tilt = Math.asin(side / R);
    spot.position.set(Math.sin(a) * Math.cos(tilt) * R, Math.cos(a) * Math.cos(tilt) * R, side);
    spot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), spot.position.clone().normalize());
    planet.add(spot);
    return spot;
  };
  const leaves = ["#d8432b", "#f08a24", "#ffc233", "#b8321f"].map((color) => toon(color));
  const trunk = toon("#5b3a22");
  for (let i = 0; i < 46; i++) {
    const side = (i % 3 === 0 ? 1 : -1) * (0.85 + ((i * 0.618) % 1) * 0.9);
    const tree = stand(i * GOLD, side);
    const size = side > 0 ? 0.55 : 0.75 + ((i * 0.382) % 1) * 0.55;
    tree.scale.setScalar(size);
    part(tree, tube(0.05, 0.4), trunk, 0, 0.15);
    if (i % 4) part(tree, ball(0.3), leaves[i % 4], 0, 0.55).scale.y = 1.2;
    else part(tree, new THREE.ConeGeometry(0.27, 0.85, 14), toon("#1f6b4f"), 0, 0.62);
  }
  for (let i = 0; i < 5; i++) {
    const house = stand(i * 1.257 + 0.5, -0.95);
    part(house, box(0.5, 0.42, 0.42), toon("#fff0d6"), 0, 0.16);
    part(house, new THREE.ConeGeometry(0.44, 0.32, 4), toon("#b8321f"), 0, 0.53).rotation.y = Math.PI / 4;
    part(house, box(0.12, 0.2, 0.02), toon("#1f5f73"), 0, 0.08, 0.22);
  }
  const pins = [0.7, 2.3, 3.8, 5.3].map((a) => {
    const pin = new THREE.Group();
    const blue = toon("#1977c9", "#06264a");
    part(pin, ball(0.2), blue, 0, 0.55);
    part(pin, new THREE.ConeGeometry(0.17, 0.42, 20), blue, 0, 0.28).rotation.x = Math.PI;
    part(pin, ball(0.09), toon("#ffffff"), 0, 0.57, 0.15);
    stand(a, 0.72).add(pin);
    return { pin, a };
  });

  const ride = new THREE.Group();
  car(ride, toon);
  ride.scale.setScalar(1.05);
  ride.rotation.y = -0.16;
  group.add(ride);

  return {
    group,
    camera: { z: 10.5, y: 0.75, look: -0.2, tall: 1.05, shift: [0, -0.04] },
    update({ time, enter, pointer }) {
      const arrive = enter(0, 1.4);
      const turn = time * 0.32 + (arrive - 1) * 2.2;
      planet.rotation.z = turn;
      planet.position.y = -R - 0.45 - (1 - arrive) * 4;
      ride.position.set((enter(0.5, 1.3) - 1) * 6 + pointer.x * 0.12, 0.04 + Math.abs(Math.sin(time * 7)) * 0.025, 0.05);
      ride.rotation.z = Math.sin(time * 3.5) * 0.014;
      for (const { pin, a } of pins) {
        const near = Math.max(0, Math.cos(a - turn));
        pin.position.y = Math.abs(Math.sin(time * 3 + a)) * 0.12;
        pin.scale.setScalar(0.55 + near ** 6 * 0.55);
        pin.rotation.z = 0;
      }
    },
  };
}
