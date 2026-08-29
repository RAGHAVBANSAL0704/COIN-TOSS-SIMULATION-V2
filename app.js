/**
 * Three.js 3D Physics Studio & Statistical Workbench - Coin Dynamics & DHM Mechanics Engine
 * Features Three.js WebGL PBR Shading, HDRI Studio Lighting, 3D Multi-Ghost Coin Playback,
 * Magnus Effect Spin-Drift, Atmospheric Crosswind Vectors, 3D Impact Friction Tensors,
 * High-DPR Auto-Scaling, Web Audio Synthesis, PNG Viewport Snapshots & Statistical Engine.
 */

// DOM References
const elements = {
  // Presets & Material
  envPreset: document.getElementById('envPreset'),
  coinPreset: document.getElementById('coinPreset'),
  metalMaterial: document.getElementById('metalMaterial'),
  surfacePreset: document.getElementById('surfacePreset'),
  tossPreset: document.getElementById('tossPreset'),
  
  // Launch Inputs
  v0: document.getElementById('v0'),
  force: document.getElementById('force'),
  impulseTime: document.getElementById('impulseTime'),
  omega: document.getElementById('omega'),
  wobble: document.getElementById('wobble'),
  height: document.getElementById('height'),
  crosswind: document.getElementById('crosswind'),
  magnusCoeff: document.getElementById('magnusCoeff'),
  mass: document.getElementById('mass'),
  radius: document.getElementById('radius'),
  thickness: document.getElementById('thickness'),
  gravity: document.getElementById('gravity'),
  airDensity: document.getElementById('airDensity'),
  restitution: document.getElementById('restitution'),
  friction: document.getElementById('friction'),
  startFace: document.getElementById('startFace'),
  predict: document.getElementById('predict'),

  // Accordion Controls
  controlsHeader: document.getElementById('controlsHeader'),
  controlsBody: document.getElementById('controlsBody'),

  // Nav & Audio
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  exportPngSnapshot: document.getElementById('exportPngSnapshot'),

  // Viewport & HUD
  coin3DCanvas: document.getElementById('coin3DCanvas'),
  camOrbitBtn: document.getElementById('camOrbitBtn'),
  camFollowBtn: document.getElementById('camFollowBtn'),
  camTopBtn: document.getElementById('camTopBtn'),
  resetCamBtn: document.getElementById('resetCamBtn'),
  toggleVelVector: document.getElementById('toggleVelVector'),
  toggleSpinVector: document.getElementById('toggleSpinVector'),
  toggleNormalVector: document.getElementById('toggleNormalVector'),
  toggleDragVector: document.getElementById('toggleDragVector'),
  toggleMagnusVector: document.getElementById('toggleMagnusVector'),
  toggleRibbon: document.getElementById('toggleRibbon'),
  toggleGhostCoin: document.getElementById('toggleGhostCoin'),
  hudOutcomeBadge: document.getElementById('hudOutcomeBadge'),
  hudStateBadge: document.getElementById('hudStateBadge'),
  hudTimeBadge: document.getElementById('hudTimeBadge'),
  hudGhostBadge: document.getElementById('hudGhostBadge'),

  // Playback Dock
  playPauseBtn: document.getElementById('playPauseBtn'),
  stepBackBtn: document.getElementById('stepBackBtn'),
  stepFwdBtn: document.getElementById('stepFwdBtn'),
  timeScrubber: document.getElementById('timeScrubber'),
  timeDisplay: document.getElementById('timeDisplay'),
  speedSelect: document.getElementById('speedSelect'),

  // Inspector & Telemetry
  outcome: document.getElementById('outcome'),
  dhmBiasBadge: document.getElementById('dhmBiasBadge'),
  landingStateBadge: document.getElementById('landingStateBadge'),
  compareMode: document.getElementById('compareMode'),
  compareGrid: document.getElementById('compareGrid'),
  deltaV0: document.getElementById('deltaV0'),
  deltaOmega: document.getElementById('deltaOmega'),
  deltaWobble: document.getElementById('deltaWobble'),
  outcomeCompare: document.getElementById('outcomeCompare'),
  compareSummary: document.getElementById('compareSummary'),
  
  // Telemetry Grid
  timeFlight: document.getElementById('timeFlight'),
  rotations: document.getElementById('rotations'),
  angleMod: document.getElementById('angleMod'),
  peakHeight: document.getElementById('peakHeight'),
  impactVelocity: document.getElementById('impactVelocity'),
  bounceCount: document.getElementById('bounceCount'),
  energyRetained: document.getElementById('energyRetained'),
  sensitivity: document.getElementById('sensitivity'),
  interpretation: document.getElementById('interpretation'),

  // Diaconis Canvas
  diaconisCanvas: document.getElementById('diaconisCanvas'),
  refreshDiaconisBtn: document.getElementById('refreshDiaconisBtn'),

  // Basin Heatmap
  basinCanvas: document.getElementById('basinCanvas'),
  generateHeatmap: document.getElementById('generateHeatmap'),

  // Motion & Kinematics Chart
  motionChart: document.getElementById('motionChart'),
  chartMode: document.getElementById('chartMode'),
  exportCsv: document.getElementById('exportCsv'),

  // Monte Carlo & Histogram
  coinCount: document.getElementById('coinCount'),
  trialCount: document.getElementById('trialCount'),
  jitterV0: document.getElementById('jitterV0'),
  jitterOmega: document.getElementById('jitterOmega'),
  jitterWobble: document.getElementById('jitterWobble'),
  jitterMode: document.getElementById('jitterMode'),
  runMulti: document.getElementById('runMulti'),
  multiSummary: document.getElementById('multiSummary'),
  multiStatus: document.getElementById('multiStatus'),
  progressFill: document.getElementById('progressFill'),
  histogramCanvas: document.getElementById('histogramCanvas'),
  probTable: document.getElementById('probTable'),

  // Chaos Inspector
  runChaosBtn: document.getElementById('runChaosBtn'),
  chaosAxis: document.getElementById('chaosAxis'),
  chaosCanvas: document.getElementById('chaosCanvas'),
  chaosReport: document.getElementById('chaosReport'),

  // Challenge Mode
  newChallengeBtn: document.getElementById('newChallengeBtn'),
  challengeTargetText: document.getElementById('challengeTargetText'),
  challengeScore: document.getElementById('challengeScore'),
  challengeStreak: document.getElementById('challengeStreak'),
  challengeFeedback: document.getElementById('challengeFeedback'),
};

// Preset Definitions
const PRESETS = {
  env: {
    earth: { gravity: 9.81, airDensity: 1.225, height: 1.5 },
    denver: { gravity: 9.80, airDensity: 1.000, height: 1.5 },
    vacuum: { gravity: 9.81, airDensity: 0.000, height: 1.5 },
    moon: { gravity: 1.62, airDensity: 0.000, height: 1.5 },
    mars: { gravity: 3.71, airDensity: 0.020, height: 1.5 },
  },
  coin: {
    usQuarter: { mass: 5.67, radius: 12.13, thickness: 1.75 },
    euro1: { mass: 7.50, radius: 11.625, thickness: 2.33 },
    inr10: { mass: 7.71, radius: 13.50, thickness: 1.80 },
    ukPound: { mass: 8.75, radius: 11.70, thickness: 2.80 },
    thickToken: { mass: 12.00, radius: 10.00, thickness: 5.00 },
  },
  metalDensity: {
    cupronickel: 8.90,
    gold: 19.32,
    silver: 10.49,
    copper: 8.96,
    aluminum: 2.70,
  },
  surface: {
    concrete: { restitution: 0.65, friction: 0.50 },
    wood: { restitution: 0.50, friction: 0.40 },
    felt: { restitution: 0.25, friction: 0.60 },
    rubber: { restitution: 0.75, friction: 0.70 },
    ideal: { restitution: 0.00, friction: 0.00 },
  },
  toss: {
    normal: { v0: 4.5, omega: 65, wobble: 12 },
    gentle: { v0: 2.5, omega: 35, wobble: 8 },
    fast: { v0: 7.0, omega: 120, wobble: 15 },
    wobbly: { v0: 4.8, omega: 55, wobble: 25 },
  },
};

// Global State
let soundEnabled = true;
let lastPrimarySim = null;
let lastCompareSim = null;
let runningMonteCarlo = false;

let cameraMode = 'orbit';
let cameraAngleX = 0.35;
let cameraAngleY = 0.45;
let isDraggingCamera = false;

let isPlaying = false;
let animationFrameId = null;
let playbackTime = 0;
let playbackSpeed = 1.0;

// ----------------------------------------------------
// WEB AUDIO API PROCEDURAL SOUND SYNTHESIZER
// ----------------------------------------------------
class SoundEngine {
  constructor() { this.ctx = null; }

  init() {
    if (!this.ctx && typeof AudioContext !== 'undefined') {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  playFlick() {
    if (!soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(); osc.stop(this.ctx.currentTime + 0.12);
  }

  playImpact(velocity, surfaceType) {
    if (!soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const volume = Math.min(0.6, Math.max(0.05, velocity / 15));
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = surfaceType === 'concrete' ? 'square' : 'triangle';
    const freq = surfaceType === 'wood' ? 450 : (surfaceType === 'felt' ? 250 : 850);
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(); osc.stop(this.ctx.currentTime + 0.08);
  }
}

const audioSynth = new SoundEngine();

// Helper Calculations
function getMode() {
  const sel = document.querySelector('input[name="vMode"]:checked');
  return sel ? sel.value : 'velocity';
}

function computeInitialVelocity() {
  if (getMode() === 'velocity') return Number(elements.v0.value);
  const f = Number(elements.force.value);
  const dt = Number(elements.impulseTime.value);
  const m = Number(elements.mass.value) / 1000;
  if (m <= 0 || dt <= 0) return 0;
  return (f * dt) / m;
}

function randn() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function clampAngle(angle) {
  const twoPi = Math.PI * 2;
  return ((angle % twoPi) + twoPi) % twoPi;
}

function computeDiaconisTheoreticalBias(wobbleDeg) {
  const alpha = (wobbleDeg * Math.PI) / 180;
  const tanA = Math.tan(alpha);
  if (tanA >= 1.0) return 1.0;
  return 0.5 + (1 / Math.PI) * Math.asin(tanA);
}

function computeWilsonCI(k, n) {
  if (n <= 0) return { lower: 0, upper: 0 };
  const p = k / n;
  const z = 1.96;
  const denominator = 1 + (z * z) / n;
  const centre = p + (z * z) / (2 * n);
  const spread = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return {
    lower: Math.max(0, (centre - spread) / denominator),
    upper: Math.min(1, (centre + spread) / denominator),
  };
}

// ----------------------------------------------------
// DYNAMIC RESIZE OBSERVER ENGINE FOR CANVASES
// ----------------------------------------------------
function setupCanvasAutoResize(canvas, renderCallback) {
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const dpr = window.devicePixelRatio || 1;
      const rect = entry.contentRect;
      if (rect.width <= 0 || rect.height <= 0) return;

      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      renderCallback(rect.width, rect.height, dpr);
    }
  });
  if (canvas.parentElement) {
    observer.observe(canvas.parentElement);
  }
}

// ----------------------------------------------------
// RK4 PHYSICS ENGINE WITH MAGNUS DRIFT & WIND
// ----------------------------------------------------
function simulateTrajectory3D(params) {
  const { v0, omega0, wobbleDeg, g, h, crosswind, magnusCoeff, massG, radiusMm, thicknessMm, airDensity, restitution, friction, startFace } = params;
  if (g <= 0) return null;

  const m = Math.max(0.0001, massG / 1000);
  const R = Math.max(0.001, radiusMm / 1000);
  const t_h = Math.max(0.0005, thicknessMm / 1000);

  const Iz = 0.5 * m * R * R;
  const Ix = 0.25 * m * R * R + (1 / 12) * m * t_h * t_h;

  const alpha = (Math.min(45, Math.max(0, wobbleDeg)) * Math.PI) / 180;
  const omegaPrecess = (Iz / Ix) * omega0 * Math.cos(alpha);

  const dt = 0.0015;
  let x = 0, y = h, z = 0;
  let vx = crosswind || 0, vy = v0, vz = 0;
  let omega = omega0, theta = 0, precAngle = 0, t = 0, bounces = 0, peakY = h;
  let accumulatedDragWork = 0;
  const samples = [];
  const initialEnergy = m * g * h + 0.5 * m * v0 * v0 + 0.5 * Iz * omega0 * omega0;

  function getDerivatives(currY, currVy, currVx, currTheta, currOmega) {
    const pitch = Math.abs(Math.sin(currTheta * Math.cos(alpha)));
    const cosPitch = Math.abs(Math.cos(currTheta * Math.cos(alpha)));
    const Area = Math.PI * R * R * cosPitch + 2 * R * t_h * pitch;
    const Cd = 1.15 * cosPitch + 0.40 * pitch;

    let dragAccY = 0, dragAccX = 0;
    if (airDensity > 0) {
      dragAccY = -0.5 * airDensity * Cd * Area * currVy * Math.abs(currVy) / m;
      dragAccX = -0.5 * airDensity * Cd * Area * currVx * Math.abs(currVx) / m;
    }

    // Magnus Effect Spin-Drift (F_M = S0 * (ω × v))
    let magnusAccX = 0;
    if (magnusCoeff > 0) {
      magnusAccX = (magnusCoeff / m) * currOmega * currVy;
    }

    let spinDecay = 0;
    if (airDensity > 0) {
      spinDecay = -0.5 * airDensity * 0.05 * Math.pow(R, 5) * currOmega * Math.abs(currOmega) / Iz;
    }

    return {
      dy: currVy,
      dx: currVx,
      dvy: -g + dragAccY,
      dvx: dragAccX + magnusAccX,
      dtheta: currOmega,
      domega: spinDecay,
      dragForce: Math.abs(dragAccY * m),
      magnusForce: Math.abs(magnusAccX * m),
    };
  }

  let finalState = 'bounce';
  let firstImpactVelocity = 0;

  for (let step = 0; step < 10000; step++) {
    if (y > peakY) peakY = y;

    const E_pot = m * g * y;
    const E_kt = 0.5 * m * (vy * vy + vx * vx);
    const E_kr = 0.5 * Iz * omega * omega;
    const E_tot = E_pot + E_kt + E_kr;

    const deriv = getDerivatives(y, vy, vx, theta, omega);
    accumulatedDragWork += Math.abs(deriv.dvy * m * vy) * dt;

    const pitchAngle = clampAngle(theta);
    const rollAngle = alpha * Math.sin(precAngle);
    const yawAngle = precAngle;

    samples.push({
      t, x, y, z, vx, vy, vz, theta, omega, precAngle,
      pitchAngle, rollAngle, yawAngle,
      E_pot, E_kt, E_kr, W_drag: accumulatedDragWork,
      energy: E_tot,
      normEnergy: initialEnergy > 0 ? E_tot / initialEnergy : 1.0,
      dragForce: deriv.dragForce,
      magnusForce: deriv.magnusForce,
    });

    // RK4 Step
    const k1 = getDerivatives(y, vy, vx, theta, omega);
    const k2 = getDerivatives(y + 0.5 * dt * k1.dy, vy + 0.5 * dt * k1.dvy, vx + 0.5 * dt * k1.dvx, theta + 0.5 * dt * k1.dtheta, omega + 0.5 * dt * k1.domega);
    const k3 = getDerivatives(y + 0.5 * dt * k2.dy, vy + 0.5 * dt * k2.dvy, vx + 0.5 * dt * k2.dvx, theta + 0.5 * dt * k3.dtheta, omega + 0.5 * dt * k2.domega);
    const k4 = getDerivatives(y + dt * k3.dy, vy + dt * k3.dvy, vx + dt * k3.dvx, theta + dt * k3.dtheta, omega + dt * k3.domega);

    y += (dt / 6) * (k1.dy + 2 * k2.dy + 2 * k3.dy + k4.dy);
    x += (dt / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx);
    vy += (dt / 6) * (k1.dvy + 2 * k2.dvy + 2 * k3.dvy + k4.dvy);
    vx += (dt / 6) * (k1.dvx + 2 * k2.dvx + 2 * k3.dvx + k4.dvx);
    theta += (dt / 6) * (k1.dtheta + 2 * k2.dtheta + 2 * k3.dtheta + k4.dtheta);
    omega += (dt / 6) * (k1.domega + 2 * k2.domega + 2 * k3.domega + k4.domega);
    precAngle += omegaPrecess * dt;
    t += dt;

    // Contact Check
    const pitchNorm = Math.abs(Math.sin(theta));
    const effectiveR = R * pitchNorm + (t_h / 2) * Math.abs(Math.cos(theta));

    if (y <= effectiveR && vy < 0) {
      if (bounces === 0) firstImpactVelocity = Math.abs(vy);

      if (restitution <= 0.05 || bounces > 12 || Math.abs(vy) < 0.1) {
        y = effectiveR; vy = 0; vx = 0;
        const normA = clampAngle(theta);
        const distEdge1 = Math.abs(normA - Math.PI / 2);
        const distEdge2 = Math.abs(normA - (3 * Math.PI) / 2);
        if (distEdge1 < Math.atan(t_h / (2 * R)) || distEdge2 < Math.atan(t_h / (2 * R))) {
          finalState = 'edge';
        } else {
          finalState = 'flat';
        }
        break;
      } else {
        vy = -restitution * vy;
        vx *= (1 - friction * 0.4);
        omega *= (1 - friction * 0.25);
        y = effectiveR + 0.001;
        bounces++;
      }
    }
  }

  const finalAngle = clampAngle(theta);
  const headsUpInSim = finalAngle < Math.PI / 2 || finalAngle > (3 * Math.PI) / 2;
  let landingFace = finalState === 'edge' ? 'edge' : (startFace === 'heads' ? (headsUpInSim ? 'heads' : 'tails') : (headsUpInSim ? 'tails' : 'heads'));

  return {
    t, theta, finalAngle, landingFace, finalState, bounces, peakY, firstImpactVelocity,
    samples, initialEnergy, finalEnergy: samples[samples.length - 1]?.energy || 0,
    m, R, t_h, Iz, Ix, alpha,
  };
}

// ----------------------------------------------------
// THREE.JS WEBGL RENDERER STAGE WITH GHOST COIN OVERLAY
// ----------------------------------------------------
class ThreeStage3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = null;
    this.camera = null;
    this.renderer = null;

    this.coinMesh = null;
    this.ghostCoinMesh = null;
    this.ribbonLine = null;
    this.arrowHelpers = {};

    this.initThreeJS();
  }

  initThreeJS() {
    if (typeof THREE === 'undefined') return;

    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x04080a);

    // 2. Camera
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.set(0, 1.8, 4.2);
    this.camera.lookAt(0, 0.8, 0);

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(window.devicePixelRatio || 1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 4. Lighting Setup (Dark High-End Studio)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
    dirLight.position.set(3, 6, 4);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    this.scene.add(dirLight);

    const rimLight = new THREE.SpotLight(0x61e6c8, 1.5);
    rimLight.position.set(-4, 5, -3);
    this.scene.add(rimLight);

    // 5. Dark Glass Floor Plane
    const floorGeo = new THREE.PlaneGeometry(8, 8);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x091215, roughness: 0.3, metalness: 0.6 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    this.scene.add(floorMesh);

    // 6. Grid Helper
    const gridHelper = new THREE.GridHelper(8, 16, 0x61e6c8, 0x16252a);
    this.scene.add(gridHelper);

    // 7. Coin Mesh (Primary PBR Metallic)
    const coinGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.08, 32);
    const coinMat = new THREE.MeshStandardMaterial({ color: 0xf2b705, metalness: 0.85, roughness: 0.25 });
    this.coinMesh = new THREE.Mesh(coinGeo, coinMat);
    this.coinMesh.castShadow = true;
    this.scene.add(this.coinMesh);

    // 8. Ghost Coin Mesh (Comparison Overlay)
    const ghostMat = new THREE.MeshStandardMaterial({ color: 0xff5d5d, transparent: true, opacity: 0.45, wireframe: false });
    this.ghostCoinMesh = new THREE.Mesh(coinGeo, ghostMat);
    this.ghostCoinMesh.visible = false;
    this.scene.add(this.ghostCoinMesh);

    // 9. 3D Vector Arrow Helpers
    this.arrowHelpers.v = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 1, 0x34d399);
    this.arrowHelpers.L = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 1, 0xf2b705);
    this.arrowHelpers.n = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 1, 0x61e6c8);
    this.arrowHelpers.Fd = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(), 1, 0xff5d5d);
    this.arrowHelpers.Fm = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 1, 0xa855f7);

    Object.values(this.arrowHelpers).forEach((arrow) => this.scene.add(arrow));

    // 10. Auto-Resizing Observer
    setupCanvasAutoResize(this.canvas, (w, h) => {
      if (this.renderer && this.camera) {
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h, false);
        this.renderCurrentFrame();
      }
    });

    this.initMouseOrbit();
  }

  initMouseOrbit() {
    let lx = 0, ly = 0;
    this.canvas.addEventListener('mousedown', (e) => {
      isDraggingCamera = true; lx = e.clientX; ly = e.clientY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDraggingCamera) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;

      if (cameraMode === 'orbit') {
        cameraAngleY += dx * 0.008;
        cameraAngleX = Math.max(-0.2, Math.min(1.2, cameraAngleX + dy * 0.008));
        this.updateCameraTransform(lastPrimarySim?.samples[0]?.y || 1.0);
        this.renderCurrentFrame();
      }
    });

    window.addEventListener('mouseup', () => { isDraggingCamera = false; });
  }

  updateCameraTransform(coinY = 1.0) {
    if (!this.camera) return;

    if (cameraMode === 'orbit') {
      const radius = 4.2;
      this.camera.position.x = radius * Math.sin(cameraAngleY) * Math.cos(cameraAngleX);
      this.camera.position.y = radius * Math.sin(cameraAngleX) + 0.5;
      this.camera.position.z = radius * Math.cos(cameraAngleY) * Math.cos(cameraAngleX);
      this.camera.lookAt(0, 0.8, 0);
    } else if (cameraMode === 'follow') {
      this.camera.position.set(0, coinY + 0.6, 3.5);
      this.camera.lookAt(0, coinY, 0);
    } else if (cameraMode === 'top') {
      this.camera.position.set(0, 5.5, 0.01);
      this.camera.lookAt(0, 0, 0);
    }
  }

  renderCurrentFrame() {
    if (!this.renderer || !this.scene || !this.camera) return;

    if (!lastPrimarySim) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const totalT = lastPrimarySim.t;
    const idx = Math.min(lastPrimarySim.samples.length - 1, Math.floor((playbackTime / totalT) * lastPrimarySim.samples.length));
    const sample = lastPrimarySim.samples[idx];

    // Update Primary Coin Position & Rotation
    if (this.coinMesh) {
      this.coinMesh.position.set(sample.x, sample.y, sample.z);
      this.coinMesh.rotation.set(sample.pitchAngle, sample.rollAngle, sample.yawAngle);
    }

    // Update Ghost Coin Mesh Position
    if (this.ghostCoinMesh && elements.toggleGhostCoin.checked && lastCompareSim) {
      const gIdx = Math.min(lastCompareSim.samples.length - 1, Math.floor((playbackTime / lastCompareSim.t) * lastCompareSim.samples.length));
      const gSample = lastCompareSim.samples[gIdx];
      this.ghostCoinMesh.position.set(gSample.x, gSample.y, gSample.z);
      this.ghostCoinMesh.rotation.set(gSample.pitchAngle, gSample.rollAngle, gSample.yawAngle);
      this.ghostCoinMesh.visible = true;
      elements.hudGhostBadge.style.display = 'inline-block';
    } else if (this.ghostCoinMesh) {
      this.ghostCoinMesh.visible = false;
      elements.hudGhostBadge.style.display = 'none';
    }

    // Update Vectors
    const pos = new THREE.Vector3(sample.x, sample.y, sample.z);

    if (this.arrowHelpers.v) {
      this.arrowHelpers.v.position.copy(pos);
      this.arrowHelpers.v.setLength(Math.max(0.1, sample.vy * 0.3));
      this.arrowHelpers.v.visible = elements.toggleVelVector.checked;
    }
    if (this.arrowHelpers.L) {
      this.arrowHelpers.L.position.copy(pos);
      this.arrowHelpers.L.setLength(Math.max(0.1, (sample.omega / 60) * 0.8));
      this.arrowHelpers.L.visible = elements.toggleSpinVector.checked;
    }
    if (this.arrowHelpers.n) {
      this.arrowHelpers.n.position.copy(pos);
      this.arrowHelpers.n.setLength(0.8);
      this.arrowHelpers.n.visible = elements.toggleNormalVector.checked;
    }
    if (this.arrowHelpers.Fd) {
      this.arrowHelpers.Fd.position.copy(pos);
      this.arrowHelpers.Fd.setLength(Math.max(0.1, sample.dragForce * 15));
      this.arrowHelpers.Fd.visible = elements.toggleDragVector.checked;
    }
    if (this.arrowHelpers.Fm) {
      this.arrowHelpers.Fm.position.copy(pos);
      this.arrowHelpers.Fm.setLength(Math.max(0.1, sample.magnusForce * 30));
      this.arrowHelpers.Fm.visible = elements.toggleMagnusVector.checked;
    }

    this.updateCameraTransform(sample.y);
    this.renderer.render(this.scene, this.camera);
  }
}

let renderer3D = null;

// Playback Logic
function setPlaybackTime(tSec) {
  if (!lastPrimarySim) return;
  playbackTime = Math.max(0, Math.min(lastPrimarySim.t, tSec));
  elements.timeScrubber.value = ((playbackTime / lastPrimarySim.t) * 100).toFixed(1);
  elements.timeDisplay.textContent = `${playbackTime.toFixed(3)}s`;
  elements.hudTimeBadge.textContent = `t: ${playbackTime.toFixed(3)}s`;
  renderer3D.renderCurrentFrame();
}

function togglePlayPause() {
  if (!lastPrimarySim) return;
  isPlaying = !isPlaying;
  elements.playPauseBtn.textContent = isPlaying ? '⏸' : '▶';

  if (isPlaying) {
    audioSynth.playFlick();
    if (playbackTime >= lastPrimarySim.t) playbackTime = 0;
    let lastT = performance.now();

    function step(now) {
      if (!isPlaying) return;
      const dtSec = ((now - lastT) / 1000) * playbackSpeed;
      lastT = now;

      setPlaybackTime(playbackTime + dtSec);

      if (playbackTime >= lastPrimarySim.t) {
        isPlaying = false;
        elements.playPauseBtn.textContent = '▶';
        audioSynth.playImpact(lastPrimarySim.firstImpactVelocity, elements.surfacePreset.value);
        return;
      }
      animationFrameId = requestAnimationFrame(step);
    }
    animationFrameId = requestAnimationFrame(step);
  } else if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
}

// ----------------------------------------------------
// DIACONIS ANALYTICAL VS EMPIRICAL BIAS CURVE
// ----------------------------------------------------
function drawDiaconisBiasCurve() {
  const canvas = elements.diaconisCanvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr, h = canvas.height / dpr;
  ctx.save(); ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#04080a'; ctx.fillRect(0, 0, w, h);

  const pad = 35;
  const plotW = w - pad * 2, plotH = h - pad * 2;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'; ctx.lineWidth = 1;
  ctx.strokeRect(pad, pad, plotW, plotH);

  // Plot Analytical Diaconis Curve
  ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let aDeg = 0; aDeg <= 45; aDeg += 0.5) {
    const pVal = computeDiaconisTheoreticalBias(aDeg);
    const x = pad + (aDeg / 45) * plotW;
    const y = pad + plotH - ((pVal - 0.5) / 0.5) * plotH;
    if (aDeg === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Active Wobble Dot
  const activeAlpha = Number(elements.wobble.value);
  const activeP = computeDiaconisTheoreticalBias(activeAlpha);
  const activeX = pad + (activeAlpha / 45) * plotW;
  const activeY = pad + plotH - ((activeP - 0.5) / 0.5) * plotH;

  ctx.fillStyle = '#61e6c8';
  ctx.beginPath(); ctx.arc(activeX, activeY, 6, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = '11px "Fira Code", monospace';
  ctx.fillText('0° (50%)', pad, h - 10);
  ctx.fillText('45° (100%)', w - pad - 60, h - 10);
  ctx.fillText(`α = ${activeAlpha}° (${(activeP * 100).toFixed(1)}%)`, activeX - 35, activeY - 10);

  ctx.restore();
}

// ----------------------------------------------------
// BASIN HEATMAP GENERATOR
// ----------------------------------------------------
function generateBasinMap() {
  const canvas = elements.basinCanvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr, h = canvas.height / dpr;
  ctx.save(); ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#04080a'; ctx.fillRect(0, 0, w, h);

  const res = 35;
  const cw = w / res, ch = h / res;
  const minV = 1.0, maxV = 10.0, minW = 10.0, maxW = 150.0;

  const p = {
    wobbleDeg: Number(elements.wobble.value), g: Number(elements.gravity.value), h: Number(elements.height.value),
    crosswind: Number(elements.crosswind.value), magnusCoeff: Number(elements.magnusCoeff.value),
    massG: Number(elements.mass.value), radiusMm: Number(elements.radius.value), thicknessMm: Number(elements.thickness.value),
    airDensity: Number(elements.airDensity.value), restitution: Number(elements.restitution.value), friction: Number(elements.friction.value),
    startFace: elements.startFace.value,
  };

  for (let gx = 0; gx < res; gx++) {
    const v0Val = minV + (gx / res) * (maxV - minV);
    for (let gy = 0; gy < res; gy++) {
      const omVal = minW + ((res - 1 - gy) / res) * (maxW - minW);
      const sim = simulateTrajectory3D({ ...p, v0: v0Val, omega0: omVal });

      ctx.fillStyle = sim.landingFace === 'heads' ? '#61e6c8' : (sim.landingFace === 'tails' ? '#f2b705' : '#a855f7');
      ctx.fillRect(Math.floor(gx * cw), Math.floor(gy * ch), Math.ceil(cw), Math.ceil(ch));
    }
  }

  ctx.restore();
}

// ----------------------------------------------------
// MOTION & KINEMATICS CHARTS
// ----------------------------------------------------
function drawMotionChart(primarySim) {
  const canvas = elements.motionChart;
  const ctx = canvas.getContext('2d');
  if (!ctx || !primarySim) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr, h = canvas.height / dpr;
  ctx.save(); ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#04080a'; ctx.fillRect(0, 0, w, h);

  const samples = primarySim.samples;
  const mode = elements.chartMode.value;
  const pad = 35;
  const plotW = w - pad * 2, plotH = h - pad * 2;

  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
  ctx.strokeRect(pad, pad, plotW, plotH);

  const tMax = primarySim.t;

  if (mode === 'time') {
    const yMax = Math.max(0.1, primarySim.peakY * 1.1);
    ctx.strokeStyle = '#61e6c8'; ctx.lineWidth = 2;
    ctx.beginPath();
    samples.forEach((s, idx) => {
      const x = pad + (s.t / tMax) * plotW;
      const y = pad + plotH - (s.y / yMax) * plotH;
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  } else if (mode === 'euler') {
    function drawLine(accessor, color) {
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath();
      samples.forEach((s, idx) => {
        const x = pad + (s.t / tMax) * plotW;
        const y = pad + plotH - (accessor(s) / (Math.PI * 2)) * plotH;
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
    drawLine((s) => s.pitchAngle, '#61e6c8');
    drawLine((s) => Math.abs(s.rollAngle), '#f2b705');
    drawLine((s) => s.yawAngle % (Math.PI * 2), '#7aa5ff');
  } else if (mode === 'energy') {
    const maxE = primarySim.initialEnergy;
    function drawE(accessor, color) {
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath();
      samples.forEach((s, idx) => {
        const x = pad + (s.t / tMax) * plotW;
        const y = pad + plotH - (accessor(s) / maxE) * plotH;
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
    drawE((s) => s.E_pot, '#61e6c8');
    drawE((s) => s.E_kt, '#f2b705');
    drawE((s) => s.E_kr, '#7aa5ff');
  }

  ctx.restore();
}

// ----------------------------------------------------
// CHAOS DIVERGENCE INSPECTOR
// ----------------------------------------------------
function runChaosInspection() {
  if (!lastPrimarySim) return;
  const canvas = elements.chaosCanvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr, h = canvas.height / dpr;
  ctx.save(); ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#04080a'; ctx.fillRect(0, 0, w, h);

  const axis = elements.chaosAxis.value;
  const p1 = {
    v0: computeInitialVelocity(), omega0: Number(elements.omega.value), wobbleDeg: Number(elements.wobble.value),
    g: Number(elements.gravity.value), h: Number(elements.height.value), crosswind: Number(elements.crosswind.value),
    magnusCoeff: Number(elements.magnusCoeff.value), massG: Number(elements.mass.value), radiusMm: Number(elements.radius.value),
    thicknessMm: Number(elements.thickness.value), airDensity: Number(elements.airDensity.value),
    restitution: Number(elements.restitution.value), friction: Number(elements.friction.value), startFace: elements.startFace.value,
  };

  const p2 = { ...p1 };
  if (axis === 'v0') p2.v0 += 0.001;
  else if (axis === 'wobble') p2.wobbleDeg += 0.1;
  else if (axis === 'omega') p2.omega0 += 0.1;

  const sim1 = simulateTrajectory3D(p1);
  const sim2 = simulateTrajectory3D(p2);

  if (!sim1 || !sim2) { ctx.restore(); return; }

  const maxT = Math.max(sim1.t, sim2.t);
  const minLen = Math.min(sim1.samples.length, sim2.samples.length);

  ctx.strokeStyle = '#ff5d5d'; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < minLen; i++) {
    const diff = Math.abs(sim1.samples[i].theta - sim2.samples[i].theta);
    const x = (sim1.samples[i].t / maxT) * w;
    const y = h - Math.min(h, diff * 15);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  const match = sim1.landingFace === sim2.landingFace;
  elements.chaosReport.innerHTML = `
    <p class="note">Axis: <strong>${axis}</strong></p>
    <p class="note">Run A Outcome: <strong>${sim1.landingFace.toUpperCase()}</strong> | Run B Outcome: <strong>${sim2.landingFace.toUpperCase()}</strong></p>
    <p class="note" style="color: ${match ? 'var(--accent-cyan)' : 'var(--accent-red)'}">${match ? 'Divergence absorbed (Same Outcome)' : 'Bifurcated! Micro-perturbation flipped outcome.'}</p>
  `;
}

// ----------------------------------------------------
// TARGET CHALLENGE MODE
// ----------------------------------------------------
let challengeScore = 0, challengeStreak = 0, currentTargetGoal = null;

function generateChallenge() {
  const faces = ['HEADS', 'TAILS'];
  const targetFace = faces[Math.floor(Math.random() * faces.length)];
  const minT = 0.6 + Math.random() * 0.4;
  const maxT = minT + 0.15;

  currentTargetGoal = { face: targetFace, minT, maxT };
  elements.challengeTargetText.textContent = `Land ${targetFace} with Flight Time between ${minT.toFixed(2)}s and ${maxT.toFixed(2)}s!`;
  elements.challengeFeedback.textContent = 'Adjust launch parameters and click Launch 3D Simulation to attempt!';
}

function evaluateChallenge(sim) {
  if (!currentTargetGoal || !sim) return;

  const faceMatch = sim.landingFace.toUpperCase() === currentTargetGoal.face;
  const timeMatch = sim.t >= currentTargetGoal.minT && sim.t <= currentTargetGoal.maxT;

  if (faceMatch && timeMatch) {
    challengeScore += 100 + challengeStreak * 25;
    challengeStreak++;
    elements.challengeFeedback.textContent = `🎉 CHALLENGE PASSED! (+100 pts). Generating next goal...`;
    setTimeout(generateChallenge, 1500);
  } else {
    challengeStreak = 0;
    elements.challengeFeedback.textContent = `❌ Attempt Missed. (Target: ${currentTargetGoal.face} in ${currentTargetGoal.minT.toFixed(2)}-${currentTargetGoal.maxT.toFixed(2)}s. Got: ${sim.landingFace.toUpperCase()} in ${sim.t.toFixed(2)}s).`;
  }

  elements.challengeScore.textContent = challengeScore;
  elements.challengeStreak.textContent = challengeStreak;
}

// ----------------------------------------------------
// PNG SNAPSHOT EXPORTER
// ----------------------------------------------------
function exportPngSnapshot() {
  const canvas = elements.coin3DCanvas;
  if (!canvas) return;
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `coin-3d-workbench-snapshot-${Date.now()}.png`;
  link.click();
}

// ----------------------------------------------------
// PRIMARY PREDICTION CONTROLLER
// ----------------------------------------------------
function runPrediction() {
  const g = Number(elements.gravity.value);
  const h = Number(elements.height.value);
  const omega = Number(elements.omega.value);
  const wobble = Number(elements.wobble.value);
  const crosswind = Number(elements.crosswind.value);
  const magnusCoeff = Number(elements.magnusCoeff.value);
  const massG = Number(elements.mass.value);
  const radiusMm = Number(elements.radius.value);
  const thicknessMm = Number(elements.thickness.value);
  const airDensity = Number(elements.airDensity.value);
  const restitution = Number(elements.restitution.value);
  const friction = Number(elements.friction.value);
  const startFace = elements.startFace.value;
  const v0 = computeInitialVelocity();

  if (g <= 0) return;

  const sim = simulateTrajectory3D({
    v0, omega0: omega, wobbleDeg: wobble, g, h, crosswind, magnusCoeff, massG, radiusMm, thicknessMm,
    airDensity, restitution, friction, startFace,
  });

  if (!sim) return;

  if (elements.compareMode.checked && lastPrimarySim) {
    const deltaV0 = Number(elements.deltaV0.value);
    const deltaOmega = Number(elements.deltaOmega.value);
    const deltaWobble = Number(elements.deltaWobble.value);

    lastCompareSim = simulateTrajectory3D({
      v0: v0 + deltaV0, omega0: omega + deltaOmega, wobbleDeg: wobble + deltaWobble,
      g, h, crosswind, magnusCoeff, massG, radiusMm, thicknessMm,
      airDensity, restitution, friction, startFace,
    });

    if (lastCompareSim) {
      elements.outcomeCompare.textContent = lastCompareSim.landingFace.toUpperCase();
      elements.compareSummary.textContent = `Δt = ${(lastCompareSim.t - sim.t).toFixed(3)}s, Δrot = ${((lastCompareSim.theta - sim.theta) / (2 * Math.PI)).toFixed(2)}.`;
    }
  } else {
    lastCompareSim = null;
    elements.outcomeCompare.textContent = '—';
  }

  lastPrimarySim = sim;

  elements.outcome.textContent = sim.landingFace.toUpperCase();
  elements.hudOutcomeBadge.textContent = `OUTCOME: ${sim.landingFace.toUpperCase()}`;
  elements.hudStateBadge.textContent = sim.finalState === 'edge' ? 'EDGE SETTLE' : 'CLEAN LANDING';

  elements.timeFlight.textContent = `${sim.t.toFixed(3)}s`;
  elements.rotations.textContent = (sim.theta / (2 * Math.PI)).toFixed(2);
  elements.angleMod.textContent = `${sim.finalAngle.toFixed(2)} rad`;
  elements.peakHeight.textContent = `${sim.peakY.toFixed(2)}m`;
  elements.impactVelocity.textContent = `${sim.firstImpactVelocity.toFixed(2)}m/s`;
  elements.bounceCount.textContent = sim.bounces;

  const energyLossPct = (1.0 - sim.finalEnergy / sim.initialEnergy) * 100;
  elements.energyRetained.textContent = `${(100 - Math.max(0, energyLossPct)).toFixed(1)}%`;

  const dhmBias = computeDiaconisTheoreticalBias(wobble) * 100;
  elements.dhmBiasBadge.textContent = `DHM Same-Face Bias: ${dhmBias.toFixed(1)}%`;
  elements.landingStateBadge.textContent = sim.finalState === 'edge' ? 'EDGE SETTLE' : 'CLEAN LANDING';

  elements.interpretation.textContent =
    `Coin tossed from ${startFace.toUpperCase()} precessed with wobble α = ${wobble}°, completing ${(sim.theta / (2 * Math.PI)).toFixed(2)} flips to land ${sim.landingFace.toUpperCase()}.`;

  setPlaybackTime(0);
  renderer3D.renderCurrentFrame();
  drawMotionChart(sim);
  drawDiaconisBiasCurve();
  evaluateChallenge(sim);
}

// ----------------------------------------------------
// MONTE CARLO & HISTOGRAM
// ----------------------------------------------------
function runMonteCarlo() {
  if (runningMonteCarlo) return;
  const count = Math.max(2, Math.min(10, Number(elements.coinCount.value)));
  const trials = Math.max(500, Math.min(50000, Number(elements.trialCount.value)));
  const jV0 = Number(elements.jitterV0.value) / 100;
  const jOm = Number(elements.jitterOmega.value) / 100;
  const jW = Number(elements.jitterWobble.value) / 100;

  const g = Number(elements.gravity.value);
  const h = Number(elements.height.value);
  const omega = Number(elements.omega.value);
  const wobble = Number(elements.wobble.value);
  const crosswind = Number(elements.crosswind.value);
  const magnusCoeff = Number(elements.magnusCoeff.value);
  const massG = Number(elements.mass.value);
  const radiusMm = Number(elements.radius.value);
  const thicknessMm = Number(elements.thickness.value);
  const airDensity = Number(elements.airDensity.value);
  const restitution = Number(elements.restitution.value);
  const friction = Number(elements.friction.value);
  const v0 = computeInitialVelocity();

  runningMonteCarlo = true;
  elements.multiStatus.textContent = 'Running 3D Monte Carlo Trials...';
  const counts = new Map();
  const flightTimes = [];
  let t = 0; const chunk = 300;

  function chunkStep() {
    const end = Math.min(trials, t + chunk);
    for (; t < end; t++) {
      let pattern = '';
      for (let i = 0; i < count; i++) {
        const v_i = v0 * (1 + randn() * jV0);
        const om_i = omega * (1 + randn() * jOm);
        const w_i = Math.max(0, wobble * (1 + randn() * jW));

        const sim = simulateTrajectory3D({
          v0: v_i, omega0: om_i, wobbleDeg: w_i, g, h, crosswind, magnusCoeff, massG, radiusMm, thicknessMm,
          airDensity, restitution, friction, startFace: 'heads',
        });
        pattern += sim.landingFace === 'heads' ? 'H' : 'T';
        if (i === 0) flightTimes.push(sim.t);
      }
      counts.set(pattern, (counts.get(pattern) || 0) + 1);
    }

    elements.progressFill.style.width = `${(t / trials) * 100}%`;

    if (t < trials) {
      setTimeout(chunkStep, 0);
      return;
    }

    elements.multiStatus.textContent = `Completed ${trials} trials!`;
    const rows = [];
    counts.forEach((v, k) => {
      const ci = computeWilsonCI(v, trials);
      rows.push({ outcome: k, prob: v / trials, ciLower: ci.lower, ciUpper: ci.upper, classic: 1 / Math.pow(2, count) });
    });
    rows.sort((a, b) => b.prob - a.prob);

    elements.probTable.innerHTML = rows.map((r) => `
      <tr>
        <td><code>${r.outcome}</code></td>
        <td><strong>${(r.prob * 100).toFixed(2)}%</strong></td>
        <td>[${(r.ciLower * 100).toFixed(1)}%, ${(r.ciUpper * 100).toFixed(1)}%]</td>
        <td>${(r.classic * 100).toFixed(2)}%</td>
        <td style="color: ${r.prob >= r.classic ? 'var(--accent-cyan)' : 'var(--accent-red)'}">${((r.prob - r.classic) * 100).toFixed(2)}%</td>
      </tr>
    `).join('');

    drawFlightTimeHistogram(flightTimes);
    runningMonteCarlo = false;
  }
  chunkStep();
}

function drawFlightTimeHistogram(times) {
  const canvas = elements.histogramCanvas;
  const ctx = canvas.getContext('2d');
  if (!ctx || !times || !times.length) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr, h = canvas.height / dpr;
  ctx.save(); ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#04080a'; ctx.fillRect(0, 0, w, h);

  const numBins = 20;
  const minT = Math.min(...times);
  const maxT = Math.max(...times);
  const binWidth = (maxT - minT) / numBins || 1;
  const bins = new Array(numBins).fill(0);

  times.forEach((t) => {
    const bIdx = Math.min(numBins - 1, Math.floor((t - minT) / binWidth));
    bins[bIdx]++;
  });

  const maxBinCount = Math.max(...bins);
  const pad = 25;
  const plotW = w - pad * 2, plotH = h - pad * 2;

  const barW = plotW / numBins;
  ctx.fillStyle = '#61e6c8';
  bins.forEach((count, idx) => {
    const barH = (count / maxBinCount) * plotH;
    const x = pad + idx * barW;
    const y = pad + plotH - barH;
    ctx.fillRect(x, y, barW - 1, barH);
  });

  ctx.restore();
}

// ----------------------------------------------------
// TAB NAVIGATION & INITIALIZATION
// ----------------------------------------------------
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.dataset.tab;
      document.getElementById(tabId).classList.add('active');

      if (tabId === 'tabDiaconis') drawDiaconisBiasCurve();
      if (tabId === 'tabBasin') generateBasinMap();
      if (tabId === 'tabChaos') runChaosInspection();
    });
  });

  // Accordion Toggle
  elements.controlsHeader.addEventListener('click', () => {
    elements.controlsHeader.parentElement.classList.toggle('collapsed');
  });
}

function init() {
  renderer3D = new ThreeStage3D(elements.coin3DCanvas);
  setupCanvasAutoResize(elements.motionChart, () => drawMotionChart(lastPrimarySim));
  setupCanvasAutoResize(elements.diaconisCanvas, () => drawDiaconisBiasCurve());
  setupCanvasAutoResize(elements.basinCanvas, () => generateBasinMap());
  setupCanvasAutoResize(elements.chaosCanvas, () => runChaosInspection());
  setupCanvasAutoResize(elements.histogramCanvas, () => {});

  initTabs();

  // Presets
  elements.envPreset.addEventListener('change', () => {
    const p = PRESETS.env[elements.envPreset.value];
    if (p) { elements.gravity.value = p.gravity; elements.airDensity.value = p.airDensity; elements.height.value = p.height; }
    runPrediction();
  });

  elements.coinPreset.addEventListener('change', () => {
    const p = PRESETS.coin[elements.coinPreset.value];
    if (p) { elements.mass.value = p.mass; elements.radius.value = p.radius; elements.thickness.value = p.thickness; }
    runPrediction();
  });

  elements.metalMaterial.addEventListener('change', () => {
    const rho = PRESETS.metalDensity[elements.metalMaterial.value];
    if (rho) {
      const R = Number(elements.radius.value) / 10;
      const t_h = Number(elements.thickness.value) / 10;
      elements.mass.value = (Math.PI * R * R * t_h * rho).toFixed(2);
    }
    runPrediction();
  });

  elements.surfacePreset.addEventListener('change', () => {
    const p = PRESETS.surface[elements.surfacePreset.value];
    if (p) { elements.restitution.value = p.restitution; elements.friction.value = p.friction; }
    runPrediction();
  });

  elements.tossPreset.addEventListener('change', () => {
    const p = PRESETS.toss[elements.tossPreset.value];
    if (p) { elements.v0.value = p.v0; elements.omega.value = p.omega; elements.wobble.value = p.wobble; }
    runPrediction();
  });

  // Sound & Export
  elements.soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    elements.soundToggleBtn.textContent = soundEnabled ? '🔊 Sound FX: ON' : '🔇 Sound FX: OFF';
  });

  elements.exportPngSnapshot.addEventListener('click', exportPngSnapshot);

  // Camera Buttons
  elements.camOrbitBtn.addEventListener('click', () => { cameraMode = 'orbit'; renderer3D.renderCurrentFrame(); });
  elements.camFollowBtn.addEventListener('click', () => { cameraMode = 'follow'; renderer3D.renderCurrentFrame(); });
  elements.camTopBtn.addEventListener('click', () => { cameraMode = 'top'; renderer3D.renderCurrentFrame(); });
  elements.resetCamBtn.addEventListener('click', () => { cameraAngleX = 0.35; cameraAngleY = 0.45; cameraMode = 'orbit'; renderer3D.renderCurrentFrame(); });

  // Input Listeners
  document.querySelectorAll('input[name="vMode"]').forEach((r) => {
    r.addEventListener('change', () => {
      const isVel = getMode() === 'velocity';
      elements.v0.disabled = !isVel;
      elements.force.disabled = isVel;
      elements.impulseTime.disabled = isVel;
      runPrediction();
    });
  });

  document.querySelectorAll('.field-grid input, .field-grid select').forEach((i) => i.addEventListener('input', runPrediction));

  elements.compareMode.addEventListener('change', () => {
    elements.compareGrid.style.display = elements.compareMode.checked ? 'grid' : 'none';
    runPrediction();
  });

  elements.toggleGhostCoin.addEventListener('change', () => {
    if (renderer3D) renderer3D.renderCurrentFrame();
  });

  elements.playPauseBtn.addEventListener('click', togglePlayPause);
  elements.predict.addEventListener('click', runPrediction);
  elements.refreshDiaconisBtn.addEventListener('click', drawDiaconisBiasCurve);
  elements.generateHeatmap.addEventListener('click', generateBasinMap);
  elements.runMulti.addEventListener('click', runMonteCarlo);
  elements.runChaosBtn.addEventListener('click', runChaosInspection);
  elements.newChallengeBtn.addEventListener('click', generateChallenge);

  generateChallenge();
  runPrediction();
  setTimeout(generateBasinMap, 300);
}

init();
