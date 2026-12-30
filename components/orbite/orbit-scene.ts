import * as THREE from "three";
import type { PictogramName } from "@/lib/projects";
import { projectObject } from "./objects";

const PHOTO = 4.14;
const FOV = 26;
/** Angle d'or : il répartit les 89 grains sans jamais les aligner. */
const GOLD = Math.PI * (3 - Math.sqrt(5));
const { clamp, damp, lerp, smoothstep } = THREE.MathUtils;

type Options = {
  canvas: HTMLCanvasElement;
  /** L'image HTML déjà affichée : la photo 3D se place exactement dessus. */
  image: HTMLElement;
  photoUrl: string;
  reliefUrl: string;
  projects: PictogramName[];
  calm: boolean;
  onReady: () => void;
};

export type OrbitScene = {
  highlight: (name: PictogramName | null) => void;
  pick: (clientX: number, clientY: number) => PictogramName | null;
  dispose: () => void;
};

const vertexShader = "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";
/** Le relief décale chaque zone de 2 % au plus : le visage n'est pas modifié. */
const fragmentShader = `
uniform sampler2D photo, relief; uniform vec2 look; varying vec2 v;
void main() {
  vec2 d = look * .02; float z = .5;
  for (int i = 0; i < 4; i++) z = texture2D(relief, v - d * (z - .5)).r;
  vec4 c = texture2D(photo, v - d * (z - .5));
  c.a *= smoothstep(0., .16, v.y) * mix(1., smoothstep(0., .1, min(v.x, 1. - v.x)), smoothstep(.42, .2, v.y));
  if (c.a < .02) discard;
  gl_FragColor = c;
  #include <colorspace_fragment>
}`;

export async function createOrbit({ canvas, image, photoUrl, reliefUrl, projects, calm, onReady }: Options): Promise<OrbitScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  const sun = new THREE.DirectionalLight("#fff0dd", 3);
  sun.position.set(4, 6, 7);
  const rim = new THREE.DirectionalLight("#ffb067", 2.4);
  rim.position.set(-6, 3, -5);
  scene.add(sun, rim, new THREE.HemisphereLight("#eafff5", "#1c5b44", 1.5));

  const loader = new THREE.TextureLoader();
  const [photo, relief] = await Promise.all([loader.loadAsync(photoUrl), loader.loadAsync(reliefUrl)]);
  photo.colorSpace = THREE.SRGBColorSpace;
  const look = new THREE.Vector2();
  const portrait = new THREE.Mesh(
    new THREE.PlaneGeometry(PHOTO, PHOTO),
    new THREE.ShaderMaterial({ transparent: true, vertexShader, fragmentShader, uniforms: { photo: { value: photo }, relief: { value: relief }, look: { value: look } } }),
  );
  portrait.renderOrder = 1;
  scene.add(portrait);

  const orbit = new THREE.Group();
  orbit.rotation.set(0.33, 0, -0.1);
  orbit.position.y = -0.3;
  scene.add(orbit);
  const gold = new THREE.MeshStandardMaterial({ color: "#ffd9a6", emissive: "#ffb870", emissiveIntensity: 0.45, roughness: 0.5 });
  const radii = [1.95, 2.4];
  for (const radius of radii) orbit.add(new THREE.Mesh(new THREE.TorusGeometry(radius, 0.009, 8, 140).rotateX(Math.PI / 2), gold));

  const dust = new THREE.InstancedMesh(new THREE.SphereGeometry(0.026, 10, 8), gold, 89);
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < dust.count; i++) {
    const distance = 0.42 * Math.sqrt(i + 12);
    // Toujours derrière la photo, pour ne jamais couvrir le visage.
    matrix.setPosition(Math.cos(i * GOLD) * distance, (((i * 0.618) % 1) - 0.5) * 4.5, -0.6 - Math.abs(Math.sin(i * GOLD)) * distance);
    dust.setMatrixAt(i, matrix);
  }
  scene.add(dust);

  const objects = projects.map((name, i) => {
    const model = projectObject(name);
    orbit.add(model);
    return { name, model, radius: radii[i % 2], angle: (i * Math.PI) / 2 + 0.6, focus: 0 };
  });

  let highlighted: PictogramName | null = null;
  let pointerX = 0;
  let pointerY = 0;
  let time = 0;
  let age = calm ? 9 : 0;
  let last = 0;
  let visible = true;
  let disposed = false;

  function resize() {
    const frame = canvas.getBoundingClientRect();
    const target = image.getBoundingClientRect();
    if (!frame.width || !frame.height || !target.height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(frame.width, frame.height, false);
    camera.aspect = frame.width / frame.height;
    camera.position.z = (PHOTO * frame.height) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * target.height);
    const offsetX = frame.width / 2 - (target.left - frame.left + target.width / 2);
    const offsetY = frame.height / 2 - (target.top - frame.top + target.height / 2);
    camera.setViewOffset(frame.width, frame.height, offsetX, offsetY, frame.width, frame.height);
    if (calm) draw(0);
  }

  function draw(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!calm) {
      time += dt;
      age += dt;
      look.set(damp(look.x, -pointerX, 5, dt), damp(look.y, pointerY, 5, dt));
    }
    const enter = smoothstep(age, 0, 1.4);
    dust.rotation.z = Math.sin(time * 0.1) * 0.12;
    for (const item of objects) {
      const on = highlighted === item.name;
      item.focus = calm ? Number(on) : damp(item.focus, Number(on), 5, dt);
      const angle = item.angle + time * 0.24 + (1 - enter) * 3;
      item.model.position.set(
        lerp(Math.cos(angle) * item.radius, -1.45, item.focus),
        lerp(Math.sin(time * 1.4 + item.angle) * 0.06, -0.1, item.focus),
        lerp(Math.sin(angle) * item.radius, 1.9, item.focus),
      );
      item.model.rotation.set(0.1, lerp(time * 0.7 + item.angle, 0.35 + Math.sin(time) * 0.35, item.focus), 0);
      item.model.scale.setScalar(Math.max(0.001, enter * lerp(0.72, 1.05, item.focus)));
    }
    renderer.render(scene, camera);
  }

  const onPointer = (event: PointerEvent) => {
    pointerX = clamp((event.clientX / innerWidth) * 2 - 1, -1, 1);
    pointerY = clamp((event.clientY / innerHeight) * 2 - 1, -1, 1);
  };
  const play = () => renderer.setAnimationLoop(calm || !visible || disposed ? null : draw);
  const sizes = new ResizeObserver(resize);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = performance.now();
    play();
  });

  resize();
  // Les nuanceurs se préparent en arrière-plan : la page reste fluide pendant ce temps.
  await renderer.compileAsync(scene, camera);
  last = performance.now();
  draw(last);
  onReady();
  sizes.observe(canvas);
  sizes.observe(image);
  seen.observe(canvas);
  addEventListener("pointermove", onPointer);
  play();

  const ray = new THREE.Raycaster();
  return {
    highlight(name) {
      highlighted = name;
      if (calm) draw(0);
    },
    pick(clientX, clientY) {
      const box = canvas.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((clientX - box.left) / box.width) * 2 - 1, 1 - ((clientY - box.top) / box.height) * 2), camera);
      return ray.intersectObjects(objects.map((item) => item.model))[0]?.object.userData.key ?? null;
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
        child.material.dispose();
      });
      dust.dispose();
      photo.dispose();
      relief.dispose();
      renderer.dispose();
    },
  };
}
