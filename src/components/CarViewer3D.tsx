import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import {
  Lightbulb,
  Maximize2,
  Minimize2,
  Mouse,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import { CAMERA_PRESETS } from '../data/carData';
import type {
  CameraPresetId,
  CarModelSpec,
  StudioTheme,
} from '../types/showroom';

interface CarViewer3DProps {
  carModel: CarModelSpec;
  paintHex: string;
  paintName: string;
  caliperHex: string;
  studioTheme: StudioTheme;
  activePreset: CameraPresetId;
  onSelectPreset: (preset: CameraPresetId) => void;
}

interface MaterialRefs {
  bodyShell: THREE.MeshPhongMaterial[];
  calipers: THREE.MeshPhongMaterial[];
  headlights: THREE.MeshPhongMaterial[];
  taillights: THREE.MeshPhongMaterial[];
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        const phong = m as THREE.MeshPhongMaterial;
        phong.map?.dispose();
        phong.dispose();
      });
    }
  });
}

export const CarViewer3D: React.FC<CarViewer3DProps> = ({
  carModel,
  paintHex,
  paintName,
  caliperHex,
  studioTheme,
  activePreset,
  onSelectPreset,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [lightsOn, setLightsOn] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const currentModelGroupRef = useRef<THREE.Group | null>(null);
  const floorMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const podiumMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const ringMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const materialRefs = useRef<MaterialRefs>({
    bodyShell: [],
    calipers: [],
    headlights: [],
    taillights: [],
  });

  const camTransitionRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    targetLook: THREE.Vector3;
  }>({
    active: false,
    targetPos: new THREE.Vector3(4.25, 1.65, 4.45),
    targetLook: new THREE.Vector3(0, 0.55, 0),
  });

  const paintHexRef = useRef(paintHex);
  paintHexRef.current = paintHex;
  const caliperHexRef = useRef(caliperHex);
  caliperHexRef.current = caliperHex;
  const lightsOnRef = useRef(lightsOn);
  lightsOnRef.current = lightsOn;
  const studioThemeRef = useRef(studioTheme);
  studioThemeRef.current = studioTheme;

  // Initialize Three.js Scene, Camera, Renderer, Lights, Floor, OrbitControls once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let animationFrameId = 0;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 620;

    const initialBg = studioThemeRef.current === 'light' ? 0xe9ecf1 : 0x0c0e13;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.Fog(initialBg, 15, 36);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(4.25, 1.65, 4.45);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.target.set(0, 0.55, 0);
    controls.minDistance = 2.6;
    controls.maxDistance = 10.5;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minPolarAngle = 0.12;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.75;
    controls.update();
    controlsRef.current = controls;

    const handleControlStart = () => {
      camTransitionRef.current.active = false;
    };
    controls.addEventListener('start', handleControlStart);

    // Studio Lighting (Ambient + Hemisphere + 3 Directional lights so model never renders black)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.1);
    hemiLight.position.set(0, 12, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.35);
    keyLight.position.set(6, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.15);
    fillLight.position.set(-7, 5, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.45);
    rimLight.position.set(-3, 6, -7);
    scene.add(rimLight);

    // Porsche Experience Center architectural studio floor & subtle turntable
    const isLight = studioThemeRef.current === 'light';
    const floorGeom = new THREE.CircleGeometry(28, 72);
    const floorMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0xe2e6ec : 0x0e1118,
      roughness: 0.72,
      metalness: 0.08,
    });
    floorMatRef.current = floorMat;
    const floorMesh = new THREE.Mesh(floorGeom, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.06;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const podiumGeom = new THREE.CylinderGeometry(3.3, 3.45, 0.06, 80);
    const podiumMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0xf3f5f8 : 0x161a23,
      roughness: 0.42,
      metalness: 0.28,
    });
    podiumMatRef.current = podiumMat;
    const podiumMesh = new THREE.Mesh(podiumGeom, podiumMat);
    podiumMesh.position.y = -0.03;
    podiumMesh.receiveShadow = true;
    scene.add(podiumMesh);

    const ringGeom = new THREE.RingGeometry(3.26, 3.3, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0xb8bec8 : 0x3b4252,
      roughness: 0.3,
      metalness: 0.65,
      side: THREE.DoubleSide,
    });
    ringMatRef.current = ringMat;
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.002;
    scene.add(ringMesh);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = entry.contentRect.width;
        const nextH = entry.contentRect.height;
        if (nextW <= 0 || nextH <= 0) continue;
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      }
    });
    resizeObserver.observe(container);

    const animate = () => {
      if (disposed) return;
      animationFrameId = requestAnimationFrame(animate);

      if (camTransitionRef.current.active) {
        camera.position.lerp(camTransitionRef.current.targetPos, 0.09);
        controls.target.lerp(camTransitionRef.current.targetLook, 0.09);
        if (
          camera.position.distanceTo(camTransitionRef.current.targetPos) < 0.03
        ) {
          camTransitionRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      if (currentModelGroupRef.current) {
        disposeObject3D(currentModelGroupRef.current);
        currentModelGroupRef.current = null;
      }
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Load selected car model (MTL + OBJ) whenever carModel changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    let cancelled = false;
    setIsLoaded(false);
    setLoadProgress(0);
    setLoadError(null);

    // Remove previous model cleanly
    if (currentModelGroupRef.current) {
      scene.remove(currentModelGroupRef.current);
      disposeObject3D(currentModelGroupRef.current);
      currentModelGroupRef.current = null;
    }
    materialRefs.current = {
      bodyShell: [],
      calipers: [],
      headlights: [],
      taillights: [],
    };

    const mtlLoader = new MTLLoader();
    mtlLoader.setPath(carModel.modelBasePath);
    mtlLoader.load(
      carModel.mtlFile,
      (materials) => {
        if (cancelled) return;
        materials.preload();

        const objLoader = new OBJLoader();
        objLoader.setMaterials(materials);
        objLoader.setPath(carModel.modelBasePath);
        objLoader.load(
          carModel.objFile,
          (object) => {
            if (cancelled) {
              disposeObject3D(object);
              return;
            }

            const pivot = new THREE.Group();
            object.rotation.y = carModel.rotationY;
            pivot.add(object);

            pivot.updateMatrixWorld(true);
            const rawBox = new THREE.Box3().setFromObject(pivot);
            const rawSize = rawBox.getSize(new THREE.Vector3());
            const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
            const scaleFactor = 4.65 / maxDim;
            pivot.scale.setScalar(scaleFactor);

            pivot.updateMatrixWorld(true);
            const scaledBox = new THREE.Box3().setFromObject(pivot);
            const center = scaledBox.getCenter(new THREE.Vector3());
            pivot.position.set(-center.x, -scaledBox.min.y, -center.z);

            const bodyShell: THREE.MeshPhongMaterial[] = [];
            const calipers: THREE.MeshPhongMaterial[] = [];
            const headlights: THREE.MeshPhongMaterial[] = [];
            const taillights: THREE.MeshPhongMaterial[] = [];

            object.traverse((child) => {
              if (!(child instanceof THREE.Mesh)) return;
              const mats = Array.isArray(child.material)
                ? child.material
                : [child.material];

              let isGlass = false;
              mats.forEach((mat) => {
                if (!(mat instanceof THREE.MeshPhongMaterial)) return;
                const name = mat.name;

                if (carModel.paintMaterialNames.includes(name)) {
                  mat.color.set(paintHexRef.current);
                  mat.shininess = 135;
                  mat.specular.set(0x8fa3bf);
                  mat.side = THREE.DoubleSide;
                  bodyShell.push(mat);
                } else if (carModel.caliperMaterialNames.includes(name)) {
                  if (carModel.supportsCaliperColor) {
                    mat.color.set(caliperHexRef.current);
                    mat.shininess = 90;
                    mat.specular.set(0x94a3b8);
                  }
                  calipers.push(mat);
                } else if (carModel.glassMaterialNames.includes(name)) {
                  isGlass = true;
                  mat.transparent = true;
                  mat.opacity = 0.34;
                  mat.color.set(0x0f172a);
                  mat.specular.set(0xffffff);
                  mat.shininess = 140;
                  mat.depthWrite = false;
                } else if (carModel.lightMaterialNames.includes(name)) {
                  mat.emissive.set(0xe0f2fe);
                  mat.emissiveIntensity = lightsOnRef.current ? 1.0 : 0.05;
                  headlights.push(mat);
                } else if (carModel.taillightMaterialNames.includes(name)) {
                  mat.emissive.set(0xef4444);
                  mat.emissiveIntensity = lightsOnRef.current ? 1.05 : 0.05;
                  taillights.push(mat);
                } else if (/chrome|rim/i.test(name)) {
                  mat.shininess = 120;
                  mat.specular.set(0xe2e8f0);
                } else if (/tire/i.test(name)) {
                  mat.shininess = 10;
                }
              });

              child.castShadow = !isGlass;
              child.receiveShadow = !isGlass;
            });

            materialRefs.current = {
              bodyShell,
              calipers,
              headlights,
              taillights,
            };
            currentModelGroupRef.current = pivot;
            scene.add(pivot);
            setLoadProgress(100);
            setIsLoaded(true);
          },
          (xhr) => {
            if (cancelled || !xhr.total) return;
            const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
            setLoadProgress(pct);
          },
          (err) => {
            if (cancelled) return;
            console.error('OBJ load error:', err);
            setLoadError(`Не удалось загрузить 3D-модель ${carModel.objFile}.`);
          }
        );
      },
      undefined,
      (err) => {
        if (cancelled) return;
        console.error('MTL load error:', err);
        setLoadError(`Не удалось загрузить материалы ${carModel.mtlFile}.`);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [carModel]);

  // Update body paint dynamically
  useEffect(() => {
    materialRefs.current.bodyShell.forEach((mat) => {
      mat.color.set(paintHex);
      mat.needsUpdate = true;
    });
  }, [paintHex]);

  // Update caliper color dynamically
  useEffect(() => {
    if (!carModel.supportsCaliperColor) return;
    materialRefs.current.calipers.forEach((mat) => {
      mat.color.set(caliperHex);
      mat.needsUpdate = true;
    });
  }, [caliperHex, carModel.supportsCaliperColor]);

  // Toggle autoRotate
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Toggle headlights & taillights
  useEffect(() => {
    materialRefs.current.headlights.forEach((mat) => {
      mat.emissiveIntensity = lightsOn ? 1.0 : 0.05;
    });
    materialRefs.current.taillights.forEach((mat) => {
      mat.emissiveIntensity = lightsOn ? 1.05 : 0.05;
    });
  }, [lightsOn]);

  // Update studio lighting theme (Porsche Gallery Light vs Dark Studio)
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (studioTheme === 'light') {
      scene.background = new THREE.Color(0xe9ecf1);
      scene.fog = new THREE.Fog(0xe9ecf1, 16, 36);
      floorMatRef.current?.color.set(0xe2e6ec);
      podiumMatRef.current?.color.set(0xf3f5f8);
      ringMatRef.current?.color.set(0xb8bec8);
    } else {
      scene.background = new THREE.Color(0x0c0e13);
      scene.fog = new THREE.Fog(0x0c0e13, 15, 36);
      floorMatRef.current?.color.set(0x0e1118);
      podiumMatRef.current?.color.set(0x161a23);
      ringMatRef.current?.color.set(0x3b4252);
    }
  }, [studioTheme]);

  // Smooth camera preset transition
  useEffect(() => {
    const preset = CAMERA_PRESETS.find((p) => p.id === activePreset);
    if (!preset) return;
    camTransitionRef.current = {
      active: true,
      targetPos: new THREE.Vector3(...preset.position),
      targetLook: new THREE.Vector3(...preset.target),
    };
  }, [activePreset]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleResetCamera = () => {
    onSelectPreset('hero');
    const hero = CAMERA_PRESETS[0];
    camTransitionRef.current = {
      active: true,
      targetPos: new THREE.Vector3(...hero.position),
      targetLook: new THREE.Vector3(...hero.target),
    };
  };

  const handleToggleFullscreen = async () => {
    const el = cardRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  return (
    <div ref={cardRef} className="viewer-card">
      <div className="viewer-stage">
        <div
          ref={containerRef}
          className="viewer-canvas-host"
          aria-label={`Интерактивный 3D-просмотр ${carModel.name}`}
        />

        {/* Top minimalist Porsche-style HUD */}
        <div className="viewer-top-bar">
          <div className="studio-badge">
            <span className="series-dot" />
            <span>{carModel.shortName}</span>
            <span className="hud-sep">•</span>
            <span>{paintName}</span>
          </div>

          <div className="viewer-tool-group">
            <button
              type="button"
              className={`viewer-tool-btn ${autoRotate ? 'active' : ''}`}
              onClick={() => setAutoRotate((v) => !v)}
              title="Автоповорот модели"
            >
              <RotateCw size={14} />
              <span>{autoRotate ? '360° Вкл' : '360° Выкл'}</span>
            </button>

            <button
              type="button"
              className={`viewer-tool-btn ${lightsOn ? 'active' : ''}`}
              onClick={() => setLightsOn((v) => !v)}
              title="Освещение оптики"
            >
              <Lightbulb size={14} />
              <span>Оптика</span>
            </button>

            <button
              type="button"
              className="viewer-tool-btn"
              onClick={handleResetCamera}
              title="Сброс ракурса"
            >
              <RotateCcw size={14} />
              <span>Сброс</span>
            </button>

            <button
              type="button"
              className="viewer-tool-btn"
              onClick={handleToggleFullscreen}
              title="Полноэкранный режим"
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>
        </div>

        {/* Bottom HUD */}
        <div className="viewer-bottom-bar">
          <div className="camera-presets" role="group" aria-label="Ракурсы камеры">
            {CAMERA_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`preset-btn ${activePreset === preset.id ? 'active' : ''}`}
                onClick={() => onSelectPreset(preset.id)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="controls-hint">
            <Mouse size={14} />
            <span>ЛКМ — вращение • Колёсико — зум • ПКМ — сдвиг</span>
          </div>
        </div>

        {/* Loading overlay */}
        {!isLoaded && (
          <div className="viewer-loading">
            {loadError ? (
              <>
                <strong style={{ color: '#d5001c' }}>Ошибка загрузки 3D-модели</strong>
                <span style={{ fontSize: 13, opacity: 0.8 }}>{loadError}</span>
              </>
            ) : (
              <>
                <div className="loading-spinner" />
                <div>
                  <strong>{carModel.name}</strong>
                  <div style={{ fontSize: 12.5, opacity: 0.72, marginTop: 4 }}>
                    Загрузка геометрии и материалов ({loadProgress}%)
                  </div>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${Math.max(loadProgress, 10)}%` }}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
