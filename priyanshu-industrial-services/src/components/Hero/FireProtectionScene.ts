import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type CameraPresetId = 'overview' | 'deluge' | 'valves' | 'sprinkler';

interface CameraPreset {
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  overview: {
    position: new THREE.Vector3(4.3, 2.75, 4.9),
    target: new THREE.Vector3(0, 1.35, 0),
  },
  deluge: {
    position: new THREE.Vector3(2.35, 1.95, 2.55),
    target: new THREE.Vector3(0.05, 1.45, 0.1),
  },
  valves: {
    position: new THREE.Vector3(2.1, 1.05, 3.25),
    target: new THREE.Vector3(0.35, 0.78, 0.45),
  },
  sprinkler: {
    position: new THREE.Vector3(3.1, 3.35, 3.4),
    target: new THREE.Vector3(0, 2.45, 0),
  },
};

// Pre-allocated math helpers outside render loop (zero GC)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createPressureGaugeTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.44;

  // Clean off-white enamel dial
  ctx.fillStyle = '#F5F7FA';
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.48, 0, Math.PI * 2);
  ctx.fill();

  // Outer industrial ring
  ctx.strokeStyle = '#101C2C';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Green operational arc (4 to 10 bar)
  const startAngle = Math.PI * 0.75;
  const totalSweep = Math.PI * 1.5;
  ctx.strokeStyle = '#1E7E4F';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 24, startAngle + totalSweep * 0.28, startAngle + totalSweep * 0.68);
  ctx.stroke();

  // Red high-pressure zone (12 to 16 bar)
  ctx.strokeStyle = '#C9302C';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 24, startAngle + totalSweep * 0.75, startAngle + totalSweep);
  ctx.stroke();

  // Tick marks and numerals 0-16
  ctx.fillStyle = '#101C2C';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 26px sans-serif';

  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const angle = startAngle + t * totalSweep;
    const isMajor = i % 4 === 0;
    const inner = isMajor ? r - 38 : r - 22;
    const outer = r - 6;

    ctx.strokeStyle = i >= 24 ? '#C9302C' : '#101C2C';
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
    ctx.stroke();

    if (isMajor) {
      const value = i / 2;
      const tr = r - 68;
      ctx.fillText(String(value), cx + Math.cos(angle) * tr, cy + Math.sin(angle) * tr);
    }
  }

  // Unit label
  ctx.fillStyle = '#4B5563';
  ctx.font = '600 20px sans-serif';
  ctx.fillText('kg/cm²', cx, cy + 72);
  ctx.font = '700 16px sans-serif';
  ctx.fillStyle = '#101C2C';
  ctx.fillText('FIRE WATER', cx, cy - 58);

  // Calibrated needle at ~7.2 kg/cm²
  const needleAngle = startAngle + (7.2 / 16) * totalSweep;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(needleAngle);
  ctx.fillStyle = '#101C2C';
  ctx.beginPath();
  ctx.moveTo(-26, -6);
  ctx.lineTo(r - 42, -2.5);
  ctx.lineTo(r - 42, 2.5);
  ctx.lineTo(-26, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Center pivot cap
  ctx.fillStyle = '#F36B21';
  ctx.beginPath();
  ctx.arc(cx, cy, 16, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(3, 8, 16, 0.72)');
    grad.addColorStop(0.55, 'rgba(3, 8, 16, 0.30)');
    grad.addColorStop(1, 'rgba(3, 8, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export interface FireProtectionSceneController {
  setPreset: (preset: CameraPresetId) => void;
  setPaused: (paused: boolean) => void;
  dispose: () => void;
}

export function mountFireProtectionScene(
  container: HTMLElement,
  onContextLost: () => void,
): FireProtectionSceneController {
  const isSoftwareGl = detectSoftwareWebGL();
  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 320);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#101C2C');
  scene.fog = new THREE.FogExp2('#101C2C', 0.048);

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
  camera.position.copy(CAMERA_PRESETS.overview.position);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  container.innerHTML = '';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  container.appendChild(renderer.domElement);

  const handleContextLost = (e: Event) => {
    e.preventDefault();
    onContextLost();
  };
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

  // Studio Environment Reflection (RoomEnvironment)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();

  // Three-point studio lighting rig
  const hemiLight = new THREE.HemisphereLight(0xc8dcf5, 0x162232, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.3);
  keyLight.position.set(5.5, 8.2, 5.2);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    const d = 4.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf36b21, 1.05);
  rimLight.position.set(-5.2, 4.0, -4.6);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x8bb6e8, 0.65);
  fillLight.position.set(-3.5, 2.2, 4.5);
  scene.add(fillLight);

  // Shared PBR Materials with deliberate roughness/metalness contrast
  const materials: THREE.Material[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const fireRedEnamel = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xa6211e,
      metalness: 0.25,
      roughness: 0.36,
      clearcoat: 0.55,
      clearcoatRoughness: 0.24,
    }),
  );

  const darkCastIron = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x26313f,
      metalness: 0.55,
      roughness: 0.68,
    }),
  );

  const brushedBrass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xc99c4a,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.65,
    }),
  );

  const stainlessSteel = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xd0d8e0,
      metalness: 0.92,
      roughness: 0.18,
      anisotropy: 0.5,
    }),
  );

  const safetyOrangeAccent = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf36b21,
      metalness: 0.22,
      roughness: 0.42,
    }),
  );

  const concretePlinthMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x323d4d,
      metalness: 0.08,
      roughness: 0.88,
    }),
  );

  const glassBezelMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.0,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.3 : 1.0,
      ior: 1.5,
      thickness: 0.2,
      depthWrite: false,
    }),
  );

  const thermalBulbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd9381e,
      emissive: 0x5c1106,
      emissiveIntensity: 0.35,
      metalness: 0.1,
      roughness: 0.2,
    }),
  );

  const assembly = new THREE.Group();
  scene.add(assembly);

  // 1. Grounding Contact Shadow & Subtle Engineering Datum Ring
  const contactTex = createContactShadowTexture();
  textures.push(contactTex);
  const contactShadow = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(5.6, 5.6)),
    trackMat(
      new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      }),
    ),
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.005;
  scene.add(contactShadow);

  const datumRingMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0x2c425d,
      transparent: true,
      opacity: 0.45,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  const outerDatum = new THREE.Mesh(trackGeo(new THREE.RingGeometry(2.15, 2.18, 72)), datumRingMat);
  outerDatum.rotation.x = -Math.PI / 2;
  outerDatum.position.y = 0.025;
  scene.add(outerDatum);

  const innerDatum = new THREE.Mesh(trackGeo(new THREE.RingGeometry(1.52, 1.54, 64)), datumRingMat);
  innerDatum.rotation.x = -Math.PI / 2;
  innerDatum.position.y = 0.025;
  scene.add(innerDatum);

  // 2. Reinforced Concrete Base Plinth (bottom sits at y = 0)
  const plinth = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.9, 0.14, 1.35)), concretePlinthMat);
  plinth.position.set(0, 0.07, 0);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  assembly.add(plinth);

  // 3. Dual Heavy Steel Support Stanchions + Base Plates
  const stanchionGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.62, 0.22));
  const plateGeo = trackGeo(new THREE.BoxGeometry(0.36, 0.04, 0.42));
  [-0.95, 0.95].forEach((xPos) => {
    const plate = new THREE.Mesh(plateGeo, darkCastIron);
    plate.position.set(xPos, 0.16, 0);
    plate.castShadow = true;
    plate.receiveShadow = true;
    assembly.add(plate);

    const col = new THREE.Mesh(stanchionGeo, fireRedEnamel);
    col.position.set(xPos, 0.48, 0);
    col.castShadow = true;
    col.receiveShadow = true;
    assembly.add(col);
  });

  // 4. Horizontal Main Fire Water Header Pipe (DN150) + Machined End Flanges
  const headerPipe = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.19, 0.19, 2.7, 32)),
    fireRedEnamel,
  );
  headerPipe.rotation.z = Math.PI / 2;
  headerPipe.position.set(0, 0.82, 0);
  headerPipe.castShadow = true;
  headerPipe.receiveShadow = true;
  assembly.add(headerPipe);

  const flangeGeo = trackGeo(new THREE.CylinderGeometry(0.29, 0.29, 0.06, 32));
  const flangePositionsX = [-1.35, -0.45, 0.45, 1.35];
  flangePositionsX.forEach((fx) => {
    const fl = new THREE.Mesh(flangeGeo, fireRedEnamel);
    fl.rotation.z = Math.PI / 2;
    fl.position.set(fx, 0.82, 0);
    fl.castShadow = true;
    assembly.add(fl);
  });

  // 5. Vertical Deluge Valve & Hydrant Riser Body (LatheGeometry silhouette)
  const riserProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.28, 0.0),
    new THREE.Vector2(0.28, 0.07),
    new THREE.Vector2(0.17, 0.12),
    new THREE.Vector2(0.17, 0.34),
    new THREE.Vector2(0.25, 0.42),
    new THREE.Vector2(0.25, 0.72),
    new THREE.Vector2(0.29, 0.76),
    new THREE.Vector2(0.29, 0.84),
    new THREE.Vector2(0.15, 0.9),
    new THREE.Vector2(0.15, 1.48),
    new THREE.Vector2(0.24, 1.52),
    new THREE.Vector2(0.24, 1.59),
    new THREE.Vector2(0.0, 1.59),
  ];
  const delugeBody = new THREE.Mesh(
    trackGeo(new THREE.LatheGeometry(riserProfile, 36)),
    fireRedEnamel,
  );
  delugeBody.position.set(0, 0.94, 0);
  delugeBody.castShadow = true;
  delugeBody.receiveShadow = true;
  assembly.add(delugeBody);

  // Deluge Inspection Cover Plate & Clapper Housing
  const coverPlate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.28, 0.12)), darkCastIron);
  coverPlate.position.set(0, 1.5, 0.23);
  coverPlate.castShadow = true;
  assembly.add(coverPlate);

  // Side Main Control Handwheel on Deluge Riser
  const createHandwheel = (radius: number, colorMat: THREE.Material) => {
    const wheelGroup = new THREE.Group();
    const rim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(radius, radius * 0.13, 14, 32)), colorMat);
    rim.castShadow = true;
    wheelGroup.add(rim);

    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, radius * 0.28, 16)),
      stainlessSteel,
    );
    hub.rotation.x = Math.PI / 2;
    wheelGroup.add(hub);

    const spokeGeo = trackGeo(new THREE.CylinderGeometry(radius * 0.06, radius * 0.06, radius * 1.9, 8));
    for (let i = 0; i < 3; i++) {
      const spoke = new THREE.Mesh(spokeGeo, colorMat);
      spoke.rotation.z = (i * Math.PI) / 3;
      wheelGroup.add(spoke);
    }
    return wheelGroup;
  };

  const mainValveStem = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.065, 0.08, 0.34, 20)),
    fireRedEnamel,
  );
  mainValveStem.rotation.z = Math.PI / 2;
  mainValveStem.position.set(0.32, 1.72, 0);
  assembly.add(mainValveStem);

  const mainHandwheel = createHandwheel(0.22, safetyOrangeAccent);
  mainHandwheel.rotation.y = Math.PI / 2;
  mainHandwheel.position.set(0.49, 1.72, 0);
  assembly.add(mainHandwheel);

  // 6. Dual Brushed Brass Fire Hydrant Landing Valves (Oblique Outlet Type)
  const createLandingValve = (xPos: number) => {
    const valveGroup = new THREE.Group();
    valveGroup.position.set(xPos, 0.82, 0.19);

    // Flanged neck
    const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.12, 0.26, 24)), brushedBrass);
    neck.rotation.x = Math.PI / 2;
    neck.position.set(0, 0, 0.12);
    neck.castShadow = true;
    valveGroup.add(neck);

    // Valve body sphere/collar
    const body = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.145, 24, 20)), brushedBrass);
    body.position.set(0, 0, 0.26);
    body.castShadow = true;
    valveGroup.add(body);

    // Instantaneous 63mm female coupling + safety cap
    const coupling = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.095, 0.105, 0.2, 24)), brushedBrass);
    coupling.rotation.x = Math.PI / 2 + 0.22;
    coupling.position.set(0, -0.04, 0.4);
    coupling.castShadow = true;
    valveGroup.add(coupling);

    const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.055, 24)), safetyOrangeAccent);
    cap.rotation.x = Math.PI / 2 + 0.22;
    cap.position.set(0, -0.065, 0.51);
    valveGroup.add(cap);

    // Top valve spindle + wheel
    const spindle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.032, 0.038, 0.24, 16)), stainlessSteel);
    spindle.position.set(0, 0.17, 0.25);
    valveGroup.add(spindle);

    const topWheel = createHandwheel(0.15, fireRedEnamel);
    topWheel.rotation.x = Math.PI / 2;
    topWheel.position.set(0, 0.29, 0.25);
    valveGroup.add(topWheel);

    return valveGroup;
  };

  assembly.add(createLandingValve(-0.62));
  assembly.add(createLandingValve(0.62));

  // 7. Stainless Steel Trim Lines (TubeGeometry) & Calibrated Bourdon Pressure Gauge
  const trimCurve1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 1.08, 0.12),
    new THREE.Vector3(-0.46, 1.08, 0.2),
    new THREE.Vector3(-0.46, 1.64, 0.2),
    new THREE.Vector3(-0.18, 1.64, 0.14),
  ]);
  const trimPipe1 = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(trimCurve1, 28, 0.024, 12, false)),
    stainlessSteel,
  );
  assembly.add(trimPipe1);

  const trimCurve2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.16, 1.18, 0.12),
    new THREE.Vector3(0.55, 1.18, 0.16),
    new THREE.Vector3(0.78, 1.24, 0.12),
    new THREE.Vector3(0.78, 1.46, 0.12),
  ]);
  const trimPipe2 = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(trimCurve2, 24, 0.022, 12, false)),
    stainlessSteel,
  );
  assembly.add(trimPipe2);

  // Bourdon Pressure Gauge assembly
  const gaugeGroup = new THREE.Group();
  gaugeGroup.position.set(0.78, 1.62, 0.12);

  const gaugeCasing = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.21, 0.21, 0.09, 32)),
    stainlessSteel,
  );
  gaugeCasing.rotation.x = Math.PI / 2;
  gaugeCasing.castShadow = true;
  gaugeGroup.add(gaugeCasing);

  const gaugeTex = createPressureGaugeTexture(renderer.capabilities.getMaxAnisotropy());
  textures.push(gaugeTex);
  const gaugeFace = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(0.188, 32)),
    trackMat(
      new THREE.MeshStandardMaterial({
        map: gaugeTex,
        roughness: 0.35,
        metalness: 0.05,
      }),
    ),
  );
  gaugeFace.position.z = 0.048;
  gaugeGroup.add(gaugeFace);

  const gaugeLens = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.195, 32)), glassBezelMat);
  gaugeLens.position.z = 0.054;
  gaugeLens.renderOrder = 3;
  gaugeGroup.add(gaugeLens);

  assembly.add(gaugeGroup);

  // 8. Overhead Fire Sprinkler Distribution Loop + 4 Pendant Brass Sprinkler Heads
  const loopY = 2.58;
  const loopHalfW = 1.28;
  const loopHalfD = 0.78;
  const pipeRad = 0.052;

  const overheadGroup = new THREE.Group();
  assembly.add(overheadGroup);

  // Central riser tee joining vertical deluge pipe to overhead loop
  const teeJoint = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.26, 24)), fireRedEnamel);
  teeJoint.rotation.z = Math.PI / 2;
  teeJoint.position.set(0, loopY, 0);
  overheadGroup.add(teeJoint);

  // Cross main pipe
  const crossPipe = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(pipeRad * 1.15, pipeRad * 1.15, loopHalfW * 2, 20)),
    fireRedEnamel,
  );
  crossPipe.rotation.z = Math.PI / 2;
  crossPipe.position.set(0, loopY, 0);
  crossPipe.castShadow = true;
  overheadGroup.add(crossPipe);

  // Front & back stainless branch rails
  [-loopHalfD, loopHalfD].forEach((zOff) => {
    const rail = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(pipeRad, pipeRad, loopHalfW * 2, 20)),
      stainlessSteel,
    );
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, loopY, zOff);
    rail.castShadow = true;
    overheadGroup.add(rail);
  });

  // Left & right side tie pipes
  [-loopHalfW, loopHalfW].forEach((xOff) => {
    const sidePipe = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(pipeRad, pipeRad, loopHalfD * 2, 20)),
      stainlessSteel,
    );
    sidePipe.rotation.x = Math.PI / 2;
    sidePipe.position.set(xOff, loopY, 0);
    overheadGroup.add(sidePipe);

    // Corner forged fittings
    [-loopHalfD, loopHalfD].forEach((zOff) => {
      const corner = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(pipeRad * 1.4, 16, 14)), brushedBrass);
      corner.position.set(xOff, loopY, zOff);
      overheadGroup.add(corner);
    });
  });

  // 4 Detailed Pendant Brass Sprinkler Heads
  const createSprinklerHead = (xPos: number, zPos: number) => {
    const sp = new THREE.Group();
    sp.position.set(xPos, loopY - pipeRad, zPos);

    // Threaded brass boss
    const boss = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.042, 0.036, 0.09, 16)), brushedBrass);
    boss.position.y = -0.045;
    sp.add(boss);

    // Frame arms (twin curved brackets simplified as clean struts)
    [-0.035, 0.035].forEach((ax) => {
      const arm = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.008, 0.008, 0.13, 8)), brushedBrass);
      arm.position.set(ax, -0.14, 0);
      arm.rotation.z = ax > 0 ? 0.18 : -0.18;
      sp.add(arm);
    });

    // Red glass thermal bulb
    const bulb = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.011, 0.05, 6, 10)), thermalBulbMat);
    bulb.position.y = -0.135;
    sp.add(bulb);

    // Deflector disc
    const deflector = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.068, 0.056, 0.014, 20)), brushedBrass);
    deflector.position.y = -0.21;
    sp.add(deflector);

    return sp;
  };

  [
    [-0.78, loopHalfD],
    [0.78, loopHalfD],
    [-0.78, -loopHalfD],
    [0.78, -loopHalfD],
  ].forEach(([sx, sz]) => {
    overheadGroup.add(createSprinklerHead(sx, sz));
  });

  // 9. Instanced Hex Bolts across flanges and anchor plates (>40 bolts in 1 draw call)
  const boltGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.09, 6));
  const boltMatrices: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();

  // Header flange bolts (4 flanges x 8 bolts = 32)
  flangePositionsX.forEach((fx) => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      dummy.position.set(fx, 0.82 + Math.cos(a) * 0.24, Math.sin(a) * 0.24);
      dummy.rotation.set(0, 0, Math.PI / 2);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      boltMatrices.push(dummy.matrix.clone());
    }
  });

  // Riser mid flange bolts (8 bolts)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.245, 1.74, Math.sin(a) * 0.245);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    boltMatrices.push(dummy.matrix.clone());
  }

  // Baseplate anchor bolts (8 bolts)
  [-0.95, 0.95].forEach((bx) => {
    [-0.13, 0.13].forEach((ox) => {
      [-0.15, 0.15].forEach((oz) => {
        dummy.position.set(bx + ox, 0.19, oz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(1.1);
        dummy.updateMatrix();
        boltMatrices.push(dummy.matrix.clone());
      });
    });
  });

  const boltInstanced = new THREE.InstancedMesh(boltGeo, stainlessSteel, boltMatrices.length);
  boltMatrices.forEach((mat, idx) => boltInstanced.setMatrixAt(idx, mat));
  boltInstanced.instanceMatrix.needsUpdate = true;
  boltInstanced.computeBoundingSphere();
  assembly.add(boltInstanced);

  // OrbitControls
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(CAMERA_PRESETS.overview.target);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI * 0.18;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.06;
  controls.rotateSpeed = 0.55;
  controls.update();

  // Transition & ambient rotation state
  let activePresetTransition = false;
  let userDragging = false;
  let isPaused = false;
  let disposed = false;
  let frameId = 0;

  _targetPos.copy(CAMERA_PRESETS.overview.position);
  _targetLook.copy(CAMERA_PRESETS.overview.target);

  controls.addEventListener('start', () => {
    userDragging = true;
    activePresetTransition = false;
  });
  controls.addEventListener('end', () => {
    userDragging = false;
  });

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  function afterDraw(cb: () => void) {
    if (disposed) return;
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    } else {
      frameId = window.setTimeout(cb, 80);
    }
  }

  let lastTime = performance.now();

  function tick() {
    if (disposed) return;

    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1000, 0.08);
    lastTime = now;

    // Gentle professional rotation & micro-float (never game-like)
    if (!userDragging && !isPaused) {
      assembly.rotation.y += dt * 0.16;
    }

    if (activePresetTransition) {
      const lambda = 4.8;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, lambda, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, lambda, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, lambda, dt);
      controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, lambda, dt);
      controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, lambda, dt);
      controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, lambda, dt);

      if (
        camera.position.distanceToSquared(_targetPos) < 0.0008 &&
        controls.target.distanceToSquared(_targetLook) < 0.0008
      ) {
        camera.position.copy(_targetPos);
        controls.target.copy(_targetLook);
        activePresetTransition = false;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  tick();

  // Responsive ResizeObserver
  const resizeObserver = new ResizeObserver((entries) => {
    if (disposed) return;
    const entry = entries[0];
    if (!entry) return;
    const w = Math.max(Math.floor(entry.contentRect.width), 280);
    const h = Math.max(Math.floor(entry.contentRect.height), 280);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);

  return {
    setPreset(preset: CameraPresetId) {
      const cfg = CAMERA_PRESETS[preset];
      _targetPos.copy(cfg.position);
      _targetLook.copy(cfg.target);
      activePresetTransition = true;
    },
    setPaused(paused: boolean) {
      isPaused = paused;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
