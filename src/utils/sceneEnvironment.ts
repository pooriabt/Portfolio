import * as THREE from "three";

export type SceneEnvironment = {
  scene: THREE.Scene;
  sceneRoot: THREE.Group;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  width: number;
  height: number;
};

/**
 * Initializes the Three.js scene, root group, perspective camera, WebGL renderer,
 * and default hemisphere + directional lighting.
 */
export function createSceneEnvironment(
  mount: HTMLDivElement,
  sceneOffsetY: number
): SceneEnvironment {
  const scene = new THREE.Scene();
  const sceneRoot = new THREE.Group();
  sceneRoot.position.y = sceneOffsetY;
  scene.add(sceneRoot);

  const width = mount.clientWidth || window.innerWidth;
  const height = mount.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0, 4.8);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  mount.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 0.85));
  const dir = new THREE.DirectionalLight(0xffffff, 0.6);
  dir.position.set(5, 10, 7);
  scene.add(dir);

  return { scene, sceneRoot, camera, renderer, width, height };
}
