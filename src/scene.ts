import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import type { DinoVariant } from './types';

const MODEL_PATHS: Record<DinoVariant, string | null> = {
  spinosaurus: `${import.meta.env.BASE_URL}models/dinosaurs/spinosaurus-realistic.glb`,
  trex: `${import.meta.env.BASE_URL}models/dinosaurs/trex-realistic.glb`,
  triceratops: `${import.meta.env.BASE_URL}models/dinosaurs/triceratops-realistic.glb`,
  velociraptor: `${import.meta.env.BASE_URL}models/dinosaurs/velociraptor.glb`,
  allosaurus: `${import.meta.env.BASE_URL}models/dinosaurs/allosaurus.glb`,
  stegosaurus: `${import.meta.env.BASE_URL}models/dinosaurs/stegosaurus.glb`,
  brachiosaurus: `${import.meta.env.BASE_URL}models/dinosaurs/brachiosaurus.glb`,
  ankylosaurus: `${import.meta.env.BASE_URL}models/dinosaurs/ankylosaurus.glb`,
  carnotaurus: `${import.meta.env.BASE_URL}models/dinosaurs/carnotaurus.glb`,
  pachycephalosaurus: `${import.meta.env.BASE_URL}models/dinosaurs/pachycephalosaurus.glb`,
  giganotosaurus: `${import.meta.env.BASE_URL}models/dinosaurs/giganotosaurus.glb`,
};

export function hasDinoModel(variant: DinoVariant): boolean {
  return Boolean(MODEL_PATHS[variant]);
}

export class DinoScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly controls: OrbitControls;
  private readonly dinosaur: THREE.Group;
  private readonly loader = new GLTFLoader();
  private readonly clock = new THREE.Clock();
  private readonly reduceMotion: boolean;
  private readonly resizeObserver: ResizeObserver;
  private mixer: THREE.AnimationMixer | null = null;
  private staticModel = false;
  private raf = 0;
  private loadToken = 0;
  private currentVariant: DinoVariant;
  private disposed = false;

  constructor(
    private readonly host: HTMLElement,
    variant: DinoVariant,
    private readonly onError: () => void
  ) {
    this.currentVariant = variant;
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.setClearColor(0x000000, 0);
    this.host.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    this.camera.position.set(3.8, 2.3, 4.5);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 1.1, 0);
    this.controls.enableDamping = true;
    this.controls.minDistance = 2.2;
    this.controls.maxDistance = 9;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.update();

    this.dinosaur = new THREE.Group();
    this.scene.add(this.dinosaur);

    this.scene.add(new THREE.HemisphereLight(0xe8f2ff, 0x30251b, 2));
    const key = new THREE.DirectionalLight(0xffe5c2, 3.2);
    key.position.set(3, 5, 4);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x73c69b, 2);
    rim.position.set(-4, 3, -3);
    this.scene.add(rim);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.host);
    this.resize();
    this.loadModel(variant);

    this.raf = requestAnimationFrame(this.tick);
  }

  setVariant(variant: DinoVariant): void {
    if (variant === this.currentVariant) return;
    this.currentVariant = variant;
    this.loadModel(variant);
  }

  setZoom(zoom: number): void {
    this.camera.zoom = zoom;
    this.camera.updateProjectionMatrix();
  }

  dispose(): void {
    this.disposed = true;
    this.loadToken += 1;
    cancelAnimationFrame(this.raf);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.clearDinosaur();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  private readonly tick = (): void => {
    if (this.disposed) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    if (!this.reduceMotion) this.mixer?.update(delta);
    if (!this.reduceMotion && this.staticModel) {
      const elapsed = this.clock.elapsedTime;
      this.dinosaur.rotation.y = Math.sin(elapsed * 0.32) * 0.045;
      this.dinosaur.position.y = Math.sin(elapsed * 1.4) * 0.018;
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.tick);
  };

  private loadModel(variant: DinoVariant): void {
    const modelPath = MODEL_PATHS[variant];
    if (!modelPath) return;
    const token = ++this.loadToken;
    this.loader.load(
      modelPath,
      (gltf) => {
        if (this.disposed || token !== this.loadToken) {
          this.disposeObject(gltf.scene);
          return;
        }

        this.clearDinosaur();
        this.dinosaur.position.y = 0;
        this.dinosaur.rotation.set(0, 0, 0);
        const model = gltf.scene;
        model.traverse((object) => {
          const mesh = object as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            materials.forEach((material) => { material.needsUpdate = true; });
          }
        });

        const bounds = new THREE.Box3().setFromObject(model);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        const longestSide = Math.max(size.x, size.y, size.z, 0.001);
        const scale = 3.1 / longestSide;
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
        this.controls.target.set(0, size.y * scale * 0.5, 0);
        this.controls.update();
        this.dinosaur.add(model);

        this.mixer = new THREE.AnimationMixer(model);
        const walk = gltf.animations.find((clip) => clip.name.toLowerCase() === 'walk');
        const idle = gltf.animations.find((clip) => clip.name.toLowerCase() === 'idle');
        const animation = walk ?? idle ?? gltf.animations[0];
        this.staticModel = !animation;
        if (animation) this.mixer.clipAction(animation).play();

        if (this.reduceMotion) this.renderer.render(this.scene, this.camera);
      },
      undefined,
      (error) => {
        if (this.disposed || token !== this.loadToken) return;
        console.error('Não foi possível carregar o modelo 3D do dinossauro.', error);
        this.onError();
      }
    );
  }

  private resize(): void {
    const width = this.host.clientWidth || 1;
    const height = this.host.clientHeight || 1;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  private clearDinosaur(): void {
    this.mixer?.stopAllAction();
    this.mixer = null;
    this.staticModel = false;
    for (const child of [...this.dinosaur.children]) {
      this.dinosaur.remove(child);
      this.disposeObject(child);
    }
  }

  private disposeObject(object: THREE.Object3D): void {
    object.traverse((entry) => {
      const mesh = entry as THREE.Mesh;
      mesh.geometry?.dispose();
      const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material?.dispose();
      if ((mesh as THREE.SkinnedMesh).isSkinnedMesh) (mesh as THREE.SkinnedMesh).skeleton.dispose();
    });
  }
}
