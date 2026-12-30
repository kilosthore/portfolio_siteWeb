import * as THREE from "three";
import { clamp, damp, land } from "./toon";

export type Frame = {
  time: number;
  dt: number;
  pointer: { x: number; y: number };
  /** Vrai sur un écran en hauteur : les scènes larges se resserrent. */
  tall: boolean;
  /** Avancement de l'entrée, de 0 à 1, avec un retard et une durée en secondes. */
  enter: (delay: number, duration?: number) => number;
  /** 0 à 1 : à quel point cet élément est mis en avant. */
  focus: (key: string) => number;
};

export type World = {
  group: THREE.Group;
  camera: { z: number; y: number; look: number; /** Recul sur téléphone. */ tall: number; /** Décalage du sujet, en part de l'écran. */ shift: [number, number] };
  keys?: string[];
  update: (frame: Frame) => void;
};

export type Stage = { highlight: (key: string | null) => void; pick: (x: number, y: number) => string | null; dispose: () => void };

/** Instant montré quand le visiteur demande moins d'animations. */
const STILL = 2.2;
/** Sous ce rapport largeur/hauteur, les scènes larges se resserrent. */
const TALL = 1.25;

/** La première image peut bloquer la carte graphique : l'entrée attend qu'elle ait fini. */
async function gpuDone(gl: WebGL2RenderingContext) {
  const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  if (!fence) return;
  gl.flush();
  while (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) await new Promise((done) => setTimeout(done, 30));
  gl.deleteSync(fence);
}

export async function createStage(host: HTMLElement, build: () => World, calm: boolean, onReady: () => void): Promise<Stage> {
  const canvas = document.createElement("canvas");
  host.append(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const sun = new THREE.DirectionalLight("#fff1dc", 2.6);
  sun.position.set(-4, 7, 6);
  const rim = new THREE.DirectionalLight("#ffd0a0", 1.1);
  rim.position.set(6, 2, -5);
  scene.add(sun, rim, new THREE.HemisphereLight("#ffffff", "#8a93a8", 1.3));
  const world = build();
  scene.add(world.group);

  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  const focus = new Map<string, number>((world.keys ?? []).map((key) => [key, 0]));
  let highlighted: string | null = null;
  let time = calm ? STILL : 0;
  let last = 0;
  let visible = true;
  let disposed = false;

  function draw(now: number) {
    const dt = calm ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    pointer.x = damp(pointer.x, target.x, 4, dt);
    pointer.y = damp(pointer.y, target.y, 4, dt);
    for (const [key, value] of focus) focus.set(key, calm ? Number(key === highlighted) : damp(value, Number(key === highlighted), 6, dt));
    const tall = camera.aspect < TALL;
    world.update({
      time,
      tall,
      dt,
      pointer,
      enter: (delay, duration = 1.1) => (calm ? 1 : land((time - delay) / duration)),
      focus: (key) => focus.get(key) ?? 0,
    });
    camera.position.set(pointer.x * 0.35, world.camera.y - pointer.y * 0.2, world.camera.z * (tall ? world.camera.tall : 1));
    camera.lookAt(0, world.camera.look, 0);
    renderer.render(scene, camera);
  }

  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const [x, y] = camera.aspect < TALL ? [0, 0] : world.camera.shift;
    camera.setViewOffset(width, height, -x * width, y * height, width, height);
    if (calm) draw(0);
  }

  const onPointer = (event: PointerEvent) => {
    target.x = clamp((event.clientX / innerWidth) * 2 - 1, -1, 1);
    target.y = clamp((event.clientY / innerHeight) * 2 - 1, -1, 1);
  };
  const play = () => renderer.setAnimationLoop(calm || !visible || disposed ? null : draw);
  const sizes = new ResizeObserver(resize);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = performance.now();
    play();
  });

  resize();
  await renderer.compileAsync(scene, camera);
  draw(0);
  await gpuDone(renderer.getContext() as WebGL2RenderingContext);
  last = performance.now();
  onReady();
  sizes.observe(host);
  seen.observe(host);
  addEventListener("pointermove", onPointer);
  play();

  const ray = new THREE.Raycaster();
  return {
    highlight(key) {
      highlighted = key;
      if (calm) draw(0);
    },
    pick(x, y) {
      const area = host.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((x - area.left) / area.width) * 2 - 1, 1 - ((y - area.top) / area.height) * 2), camera);
      const hit = ray.intersectObject(world.group, true).find(({ object }) => object.userData.key);
      return hit?.object.userData.key ?? null;
    },
    dispose() {
      disposed = true;
      renderer.setAnimationLoop(null);
      sizes.disconnect();
      seen.disconnect();
      removeEventListener("pointermove", onPointer);
      scene.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        child.geometry.dispose();
        for (const material of [child.material].flat()) {
          material.map?.dispose();
          material.dispose();
        }
        if (child instanceof THREE.InstancedMesh) child.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
