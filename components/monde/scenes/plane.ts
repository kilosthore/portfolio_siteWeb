import * as THREE from "three";
import type { World } from "../engine";
import { ball, box, part, shadow, smoothstep, toon, tube } from "../toon";

function paperPlane() {
  const nose = [0, 0, 0.85], left = [-0.62, 0.12, -0.6], right = [0.62, 0.12, -0.6], foldL = [-0.1, 0.1, -0.6], foldR = [0.1, 0.1, -0.6], keel = [0, -0.24, -0.5];
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute([nose, foldL, left, nose, right, foldR, nose, keel, foldL, nose, foldR, keel].flat(), 3));
  shape.computeVertexNormals();
  const paper = toon("#ffffff", "#3a3a3a");
  paper.side = THREE.DoubleSide;
  return new THREE.Mesh(shape, paper);
}

/** Un avion en papier tourne autour de la boîte aux lettres. Il part quand le message est prêt. */
export function build(): World {
  const group = new THREE.Group();
  const mailbox = new THREE.Group();
  const red = toon("#ff6244");
  const deep = toon("#c63f28");
  part(mailbox, tube(0.1, 1.5), toon("#7a4b2a"), 0, -1.1);
  part(mailbox, box(0.95, 0.55, 1.35), red, 0, -0.1);
  const roof = part(mailbox, new THREE.CylinderGeometry(0.475, 0.475, 1.35, 32, 1, false, 0, Math.PI), red, 0, 0.17);
  roof.rotation.set(Math.PI / 2, -Math.PI / 2, 0, "XYZ");
  part(mailbox, new THREE.CylinderGeometry(0.4, 0.4, 0.05, 32), deep, 0, 0.12, 0.68).rotation.x = Math.PI / 2;
  part(mailbox, box(0.8, 0.42, 0.05), deep, 0, -0.1, 0.68);
  part(mailbox, box(0.56, 0.05, 0.06), toon("#5e1a0e"), 0, 0.2, 0.69);
  part(mailbox, ball(0.055), toon("#ffd36b"), 0, -0.02, 0.73);
  const flag = new THREE.Group();
  part(flag, box(0.05, 0.6, 0.05), toon("#ffd36b"), 0, 0.3);
  part(flag, box(0.05, 0.2, 0.32), toon("#ffd36b"), 0, 0.5, -0.14);
  flag.position.set(0.52, 0, 0.15);
  mailbox.add(flag);
  mailbox.scale.setScalar(1.1);
  mailbox.rotation.y = -0.55;
  group.add(mailbox);
  shadow(group, 2.6, -2);

  const plane = paperPlane();
  plane.scale.setScalar(0.85);
  group.add(plane);
  const trail = Array.from({ length: 26 }, () => part(group, ball(0.035), toon("#ffffff", "#555555")));
  const spot = (t: number, away: number, into: THREE.Vector3) => {
    const a = t * 0.85;
    return into.set(Math.cos(a) * 2.1 + away * 5, 0.35 + Math.sin(a * 2) * 0.55 + away * 3.2, Math.sin(a) * 1.5 - away * 2);
  };
  const ahead = new THREE.Vector3();

  return {
    group,
    camera: { z: 11.5, y: 0.5, look: -0.1, tall: 1.25, shift: [0, -0.02] },
    keys: ["envoi"],
    update({ time, enter, focus, tall }) {
      const arrive = enter(0, 1);
      const away = smoothstep(focus("envoi"), 0, 1);
      group.scale.setScalar(tall ? 0.9 : 1);
      mailbox.position.y = 0.15 - (1 - arrive) * 4;
      flag.rotation.x = -Math.PI / 2 + Math.max(enter(1, 0.7), away) * (Math.PI / 2);
      spot(time, away, plane.position);
      plane.lookAt(group.localToWorld(spot(time + 0.08, away + 0.01, ahead)));
      plane.rotateZ(Math.sin(time * 0.85) * 0.45);
      trail.forEach((dot, i) => {
        spot(time - 0.35 - i * 0.075, away * (1 - i / 40), dot.position);
        dot.scale.setScalar(Math.max(0.01, (1 - i / 26) * enter(0.6, 1)));
      });
    },
  };
}
