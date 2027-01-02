import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";
import {
  ENVIRONMENTS,
  applyLightingAndShading,
  applyPortraitPostPass,
  createBackdropTexture,
} from "./environments.js";
import { POSES, applyPoseToVrm } from "./poses.js";
import { DEFAULT_MOOD_RUBRICS, applyExpressionsToVrm } from "./expressions.js";

const PORTRAIT_WIDTH = 768;
const PORTRAIT_HEIGHT = 1024;
const CAMERA_FIELD_OF_VIEW = 32;

const AVATAR_CATALOG = {
  maya_stylized: {
    id: "maya_stylized",
    label: "Maya Lin — Stylized VRM 1.0",
    shortLabel: "Maya (Stylized VRM 1.0)",
    url: "./models/maya_stylized_vrm1.vrm",
    license: "VRM Public License 1.0 (pixiv sample)",
    cameraDistanceScale: 1.0,
    targetDrop: 0.09,
  },
  claire_realistic: {
    id: "claire_realistic",
    label: "Claire Mercer — Realistic ARKit-52",
    shortLabel: "Claire (Realistic MIT)",
    url: "./models/claire_realistic_vrm.vrm",
    license: "MIT License (Microsoft Rocketbox)",
    cameraDistanceScale: 1.06,
    targetDrop: 0.08,
  },
};

const QUICK_SCENARIOS = [
  {
    id: "happy_phase1",
    label: "Happy Selfie (Phase 1)",
    avatarId: "maya_stylized",
    shadingMode: "phase1_stylized",
    environmentId: "sunny_cafe",
    poseId: "casual_selfie",
    variationSeed: 1,
    rubrics: { happiness: 85, playfulness: 35, sadness: 0, anger: 0, fatigue: 0, worry: 0 },
  },
  {
    id: "warm_cafe_phase2",
    label: "Warm Cafe (Phase 2)",
    avatarId: "maya_stylized",
    shadingMode: "phase2_upgraded",
    environmentId: "sunny_cafe",
    poseId: "cozy_chin_rest",
    variationSeed: 2,
    rubrics: { happiness: 75, playfulness: 20, sadness: 0, anger: 0, fatigue: 0, worry: 0 },
  },
  {
    id: "tired_bedroom",
    label: "Tired Night Bedroom",
    avatarId: "maya_stylized",
    shadingMode: "phase2_upgraded",
    environmentId: "cozy_bedroom_night",
    poseId: "cozy_chin_rest",
    variationSeed: 3,
    rubrics: { happiness: 0, playfulness: 0, sadness: 45, anger: 0, fatigue: 80, worry: 25 },
  },
  {
    id: "annoyed_glare",
    label: "Annoyed Glare",
    avatarId: "maya_stylized",
    shadingMode: "phase2_upgraded",
    environmentId: "minimal_studio",
    poseId: "crossed_arms_glare",
    variationSeed: 1,
    rubrics: { happiness: 0, playfulness: 0, sadness: 0, anger: 78, fatigue: 10, worry: 0 },
  },
  {
    id: "playful_sunset",
    label: "Playful Sunset",
    avatarId: "maya_stylized",
    shadingMode: "phase2_upgraded",
    environmentId: "golden_hour_outdoors",
    poseId: "relaxed_wave",
    variationSeed: 4,
    rubrics: { happiness: 65, playfulness: 75, sadness: 0, anger: 0, fatigue: 0, worry: 0 },
  },
  {
    id: "realistic_arkit",
    label: "Realistic ARKit-52",
    avatarId: "claire_realistic",
    shadingMode: "phase2_upgraded",
    environmentId: "sunny_cafe",
    poseId: "casual_selfie",
    variationSeed: 2,
    rubrics: { happiness: 78, playfulness: 25, sadness: 0, anger: 0, fatigue: 0, worry: 0 },
  },
];

const state = {
  avatarId: "maya_stylized",
  customAvatarName: null,
  shadingMode: "phase2_upgraded",
  environmentId: "sunny_cafe",
  poseId: "casual_selfie",
  variationSeed: 1,
  rubrics: { ...DEFAULT_MOOD_RUBRICS },
  loadDuration: 0,
  lastCaptureDuration: 0,
  capturedPhotos: [],
};

const displayCanvas = document.getElementById("display-canvas");
displayCanvas.width = PORTRAIT_WIDTH;
displayCanvas.height = PORTRAIT_HEIGHT;

const statusBadge = document.getElementById("status-badge");
const metricsReadout = document.getElementById("metrics-readout");
const variationReadout = document.getElementById("variation-readout");
const galleryStrip = document.getElementById("gallery-strip");
const photoModal = document.getElementById("photo-modal");
const modalImage = document.getElementById("modal-image");
const modalCaption = document.getElementById("modal-caption");
const modalDownload = document.getElementById("modal-download");

// Offscreen WebGL renderer kept at exact 3:4 portrait dimensions so live view and JPEG snapshot match 1:1
const webglCanvas = document.createElement("canvas");
webglCanvas.width = PORTRAIT_WIDTH;
webglCanvas.height = PORTRAIT_HEIGHT;

const renderer = new THREE.WebGLRenderer({
  canvas: webglCanvas,
  antialias: true,
  alpha: false,
  preserveDrawingBuffer: true,
  powerPreference: "high-performance",
});
renderer.setSize(PORTRAIT_WIDTH, PORTRAIT_HEIGHT, false);
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  CAMERA_FIELD_OF_VIEW,
  PORTRAIT_WIDTH / PORTRAIT_HEIGHT,
  0.1,
  20
);
camera.position.set(0, 1.45, 1.05);

const controls = new OrbitControls(camera, displayCanvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = true;
controls.minDistance = 0.45;
controls.maxDistance = 3.2;
controls.target.set(0, 1.35, 0);

const keyLight = new THREE.DirectionalLight(0xfff0d8, 2.0);
const fillLight = new THREE.DirectionalLight(0xdce8ff, 0.8);
const rimLight = new THREE.DirectionalLight(0xffd599, 1.4);
const hemisphereLight = new THREE.HemisphereLight(0xfff6e8, 0x6f4f38, 0.8);
scene.add(keyLight, fillLight, rimLight, hemisphereLight);

const lookAtTarget = new THREE.Object3D();
scene.add(lookAtTarget);

const studioContext = {
  renderer,
  scene,
  lights: { keyLight, fillLight, rimLight, hemisphereLight },
  environmentTarget: null,
  backdropTexture: null,
};

const gltfLoader = new GLTFLoader();
gltfLoader.register((parser) => new VRMLoaderPlugin(parser));

let activeVrm = null;
let loadedAvatarUrl = null;
let activeExpressionState = null;
let needsCompositeFrame = true;
let userHasOrbited = false;

controls.addEventListener("start", () => {
  userHasOrbited = true;
});

function setStatus(message, isBusy = false) {
  statusBadge.textContent = message;
  statusBadge.dataset.busy = isBusy ? "true" : "false";
}

function updateMetricsDisplay() {
  const modelMeta = AVATAR_CATALOG[state.avatarId];
  const modelLabel = state.customAvatarName || (modelMeta ? modelMeta.shortLabel : state.avatarId);
  const captureNote =
    state.lastCaptureDuration > 0 ? ` · Snapshot ${Math.round(state.lastCaptureDuration)} ms` : "";
  metricsReadout.textContent = `${modelLabel} · Load ${Math.round(state.loadDuration)} ms${captureNote}`;
  variationReadout.textContent = `Seed #${state.variationSeed}`;
}

function refreshBackdrop() {
  if (studioContext.backdropTexture) {
    studioContext.backdropTexture.dispose();
  }
  studioContext.backdropTexture = createBackdropTexture(state.environmentId, state.variationSeed);
  scene.background = studioContext.backdropTexture;
}

function framePortraitCamera(pose, variation, posture) {
  if (!activeVrm) {
    return;
  }
  activeVrm.scene.updateMatrixWorld(true);

  const headBone =
    activeVrm.humanoid?.getRawBoneNode("head") ||
    activeVrm.humanoid?.getNormalizedBoneNode("head");
  const headPosition = new THREE.Vector3(0, 1.44, 0);
  if (headBone) {
    headBone.getWorldPosition(headPosition);
  }

  const avatarConfig = AVATAR_CATALOG[state.avatarId] || {
    cameraDistanceScale: 1.0,
    targetDrop: 0.08,
  };

  const targetX = headPosition.x + pose.camera.targetOffsetX;
  const targetY = headPosition.y + pose.camera.targetOffsetY - avatarConfig.targetDrop * 0.45;
  const targetZ = headPosition.z;

  const distance =
    (pose.camera.distance + variation.cameraDistanceDelta) * avatarConfig.cameraDistanceScale;
  const cameraX = targetX + pose.camera.offsetX + variation.cameraOffsetX;
  const cameraY = headPosition.y + pose.camera.offsetY + variation.cameraOffsetY;
  const cameraZ = targetZ + distance;

  const rollAngle = pose.camera.roll + variation.cameraRollDelta;
  camera.up.set(Math.sin(rollAngle), Math.cos(rollAngle), 0).normalize();
  camera.position.set(cameraX, cameraY, cameraZ);
  controls.target.set(targetX, targetY, targetZ);
  camera.lookAt(controls.target);
  controls.update();

  // Direct eye gaze cleanly at camera lens with subtle mood/variation nuance
  lookAtTarget.position.set(
    cameraX + variation.gazeOffsetX + posture.gazeOffsetX,
    cameraY + variation.gazeOffsetY + posture.gazeOffsetY,
    cameraZ
  );
  if (activeVrm.lookAt) {
    activeVrm.lookAt.target = lookAtTarget;
  }
  userHasOrbited = false;
}

function applyFrontHairDrape(vrm) {
  if (!vrm?.springBoneManager?.joints) {
    return;
  }
  const headBone = vrm.humanoid?.getRawBoneNode("head");
  const headWorld = new THREE.Vector3(0, 1.45, 0);
  if (headBone) {
    headBone.getWorldPosition(headWorld);
  }
  const jointWorld = new THREE.Vector3();
  vrm.springBoneManager.joints.forEach((joint) => {
    const boneName = (joint.bone?.name || "").toLowerCase();
    if (!boneName.includes("hair")) {
      return;
    }
    joint.bone.getWorldPosition(jointWorld);
    const horizontalOffset = Math.abs(jointWorld.x - headWorld.x);
    const isLongSideStrand =
      horizontalOffset >= 0.045 && jointWorld.z > headWorld.z - 0.03;
    if (isLongSideStrand) {
      joint.settings.gravityDir.set(0, -0.82, 0.58).normalize();
      joint.settings.gravityPower = Math.max(joint.settings.gravityPower || 0.2, 0.65);
    }
  });
}

function settlePuppetAndRender(reframeCamera = true) {
  if (!activeVrm) {
    return;
  }
  activeExpressionState = applyExpressionsToVrm(activeVrm, state.rubrics);
  const { pose, variation } = applyPoseToVrm(
    activeVrm,
    state.poseId,
    state.variationSeed,
    activeExpressionState.posture
  );

  activeVrm.scene.updateMatrixWorld(true);
  applyFrontHairDrape(activeVrm);

  // Settle spring bones (hair and clothes) gently into the posed gravity direction
  for (let step = 0; step < 40; step += 1) {
    activeVrm.update(1 / 60);
  }

  // Re-apply granular expressions after vrm.update so fine ARKit/VRoid morphs remain exact
  applyExpressionsToVrm(activeVrm, state.rubrics);

  if (reframeCamera || !userHasOrbited) {
    framePortraitCamera(pose, variation, activeExpressionState.posture);
  }

  // Update lookAt once camera target is finalized
  activeVrm.update(1 / 60);
  applyExpressionsToVrm(activeVrm, state.rubrics);
  applyLightingAndShading(studioContext, activeVrm, state.shadingMode, state.environmentId);
  refreshBackdrop();

  renderFrame();
}

function renderFrame() {
  renderer.render(scene, camera);
  applyPortraitPostPass(webglCanvas, displayCanvas, state.shadingMode, state.environmentId);
  needsCompositeFrame = false;
}

async function loadAvatarFromUrl(url, avatarId, customName = null) {
  if (loadedAvatarUrl === url && activeVrm) {
    state.avatarId = avatarId;
    state.customAvatarName = customName;
    settlePuppetAndRender(true);
    updateMetricsDisplay();
    return;
  }

  setStatus("Loading 3D puppet...", true);
  const loadStart = performance.now();

  const gltf = await new Promise((resolve, reject) => {
    gltfLoader.load(url, resolve, undefined, reject);
  });

  if (activeVrm) {
    scene.remove(activeVrm.scene);
    VRMUtils.deepDispose(activeVrm.scene);
    activeVrm = null;
  }

  const vrm = gltf.userData.vrm;
  if (!vrm) {
    throw new Error("Loaded file does not contain valid VRM metadata.");
  }

  VRMUtils.removeUnnecessaryVertices(gltf.scene);
  VRMUtils.combineSkeletons(gltf.scene);
  VRMUtils.rotateVRM0(vrm);

  vrm.scene.traverse((object) => {
    object.frustumCulled = false;
  });

  scene.add(vrm.scene);
  activeVrm = vrm;
  loadedAvatarUrl = url;
  state.avatarId = avatarId;
  state.customAvatarName = customName;
  state.loadDuration = performance.now() - loadStart;

  settlePuppetAndRender(true);
  updateMetricsDisplay();
  setStatus("Ready");
}

function captureSnapshot(label = null) {
  const captureStart = performance.now();
  if (activeVrm) {
    activeVrm.update(1 / 120);
    applyExpressionsToVrm(activeVrm, state.rubrics);
  }
  renderFrame();
  const dataUrl = displayCanvas.toDataURL("image/jpeg", 0.92);
  state.lastCaptureDuration = performance.now() - captureStart;
  updateMetricsDisplay();

  const poseLabel = POSES[state.poseId]?.label || state.poseId;
  const environmentLabel = ENVIRONMENTS[state.environmentId]?.label || state.environmentId;
  const phaseLabel = state.shadingMode === "phase2_upgraded" ? "Phase 2 PBR" : "Phase 1 Stylized";
  const caption = label || `${phaseLabel} · ${poseLabel} · ${environmentLabel} (Seed #${state.variationSeed})`;

  const entry = {
    id: `photo-${Date.now()}-${state.capturedPhotos.length + 1}`,
    dataUrl,
    caption,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
  state.capturedPhotos.unshift(entry);
  if (state.capturedPhotos.length > 12) {
    state.capturedPhotos.pop();
  }
  renderGallery();
  return dataUrl;
}

function renderGallery() {
  galleryStrip.innerHTML = "";
  if (state.capturedPhotos.length === 0) {
    const emptyNote = document.createElement("p");
    emptyNote.className = "gallery-empty";
    emptyNote.textContent = "Snapshots appear here — click Take Photo to capture a 768x1024 portrait JPEG.";
    galleryStrip.appendChild(emptyNote);
    return;
  }

  state.capturedPhotos.forEach((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-thumb";
    button.title = entry.caption;

    const previewImage = document.createElement("img");
    previewImage.src = entry.dataUrl;
    previewImage.alt = entry.caption;

    const metaSpan = document.createElement("span");
    metaSpan.textContent = entry.caption;

    button.appendChild(previewImage);
    button.appendChild(metaSpan);
    button.addEventListener("click", () => openPhotoModal(entry));
    galleryStrip.appendChild(button);
  });
}

function openPhotoModal(entry) {
  modalImage.src = entry.dataUrl;
  modalCaption.textContent = entry.caption;
  modalDownload.href = entry.dataUrl;
  modalDownload.download = `${entry.id}.jpg`;
  photoModal.hidden = false;
}

function syncControlsToState() {
  document.querySelectorAll("[data-avatar-id]").forEach((button) => {
    button.classList.toggle("active", button.dataset.avatarId === state.avatarId);
  });
  document.querySelectorAll("[data-shading-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.shadingMode === state.shadingMode);
  });
  document.querySelectorAll("[data-environment-id]").forEach((button) => {
    button.classList.toggle("active", button.dataset.environmentId === state.environmentId);
  });
  document.querySelectorAll("[data-pose-id]").forEach((button) => {
    button.classList.toggle("active", button.dataset.poseId === state.poseId);
  });

  Object.entries(state.rubrics).forEach(([rubricKey, rubricValue]) => {
    const input = document.getElementById(`rubric-${rubricKey}`);
    const readout = document.getElementById(`rubric-${rubricKey}-value`);
    if (input) {
      input.value = String(rubricValue);
    }
    if (readout) {
      readout.textContent = `${rubricValue}%`;
    }
  });
  updateMetricsDisplay();
}

async function applyStudioState(nextState) {
  if (nextState.shadingMode) {
    state.shadingMode = nextState.shadingMode;
  }
  if (nextState.environmentId && ENVIRONMENTS[nextState.environmentId]) {
    state.environmentId = nextState.environmentId;
  }
  if (nextState.poseId && POSES[nextState.poseId]) {
    state.poseId = nextState.poseId;
  }
  if (typeof nextState.variationSeed === "number") {
    state.variationSeed = nextState.variationSeed;
  }
  if (nextState.rubrics) {
    state.rubrics = { ...state.rubrics, ...nextState.rubrics };
  }

  const targetAvatarId = nextState.avatarId || state.avatarId;
  const avatarEntry = AVATAR_CATALOG[targetAvatarId];

  if (avatarEntry && (targetAvatarId !== state.avatarId || !activeVrm)) {
    await loadAvatarFromUrl(avatarEntry.url, targetAvatarId, null);
  } else {
    settlePuppetAndRender(true);
  }
  syncControlsToState();
}

function buildInteractiveControls() {
  const quickPresetBar = document.getElementById("quick-presets");
  QUICK_SCENARIOS.forEach((scenario) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "preset-chip";
    button.textContent = scenario.label;
    button.addEventListener("click", () => {
      applyStudioState(scenario).catch((error) => {
        setStatus(`Error: ${error.message}`);
      });
    });
    quickPresetBar.appendChild(button);
  });

  const avatarPicker = document.getElementById("avatar-picker");
  Object.values(AVATAR_CATALOG).forEach((avatar) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "segment-button";
    button.dataset.avatarId = avatar.id;
    button.textContent = avatar.shortLabel;
    button.title = `${avatar.label} — ${avatar.license}`;
    button.addEventListener("click", () => {
      loadAvatarFromUrl(avatar.url, avatar.id, null)
        .then(syncControlsToState)
        .catch((error) => setStatus(`Error: ${error.message}`));
    });
    avatarPicker.appendChild(button);
  });

  document.querySelectorAll("[data-shading-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.shadingMode = button.dataset.shadingMode;
      syncControlsToState();
      settlePuppetAndRender(false);
    });
  });

  const environmentGrid = document.getElementById("environment-grid");
  Object.values(ENVIRONMENTS).forEach((environment) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card";
    button.dataset.environmentId = environment.id;
    button.innerHTML = `<span class="choice-title">${environment.label}</span><span class="choice-sub">${environment.caption}</span>`;
    button.addEventListener("click", () => {
      state.environmentId = environment.id;
      syncControlsToState();
      settlePuppetAndRender(false);
    });
    environmentGrid.appendChild(button);
  });

  const poseGrid = document.getElementById("pose-grid");
  Object.values(POSES).forEach((pose) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pill-button";
    button.dataset.poseId = pose.id;
    button.textContent = pose.label;
    button.title = pose.description;
    button.addEventListener("click", () => {
      state.poseId = pose.id;
      syncControlsToState();
      settlePuppetAndRender(true);
    });
    poseGrid.appendChild(button);
  });

  Object.keys(DEFAULT_MOOD_RUBRICS).forEach((rubricKey) => {
    const input = document.getElementById(`rubric-${rubricKey}`);
    if (!input) {
      return;
    }
    input.addEventListener("input", () => {
      state.rubrics[rubricKey] = Number(input.value);
      const readout = document.getElementById(`rubric-${rubricKey}-value`);
      if (readout) {
        readout.textContent = `${state.rubrics[rubricKey]}%`;
      }
      settlePuppetAndRender(false);
    });
  });

  document.getElementById("new-variation-button").addEventListener("click", () => {
    state.variationSeed += 1;
    syncControlsToState();
    settlePuppetAndRender(true);
  });

  document.getElementById("reset-framing-button").addEventListener("click", () => {
    settlePuppetAndRender(true);
  });

  document.getElementById("take-photo-button").addEventListener("click", () => {
    captureSnapshot();
  });

  const uploadInput = document.getElementById("vrm-upload-input");
  uploadInput.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const blobUrl = URL.createObjectURL(file);
    loadAvatarFromUrl(blobUrl, "custom", file.name)
      .then(syncControlsToState)
      .catch((error) => setStatus(`Invalid VRM: ${error.message}`));
  });

  // Drag-and-drop custom VRM support directly onto the portrait stage
  const stageCard = document.getElementById("stage-card");
  stageCard.addEventListener("dragover", (event) => {
    event.preventDefault();
    stageCard.classList.add("drag-over");
  });
  stageCard.addEventListener("dragleave", () => {
    stageCard.classList.remove("drag-over");
  });
  stageCard.addEventListener("drop", (event) => {
    event.preventDefault();
    stageCard.classList.remove("drag-over");
    const file = event.dataTransfer?.files?.[0];
    if (!file) {
      return;
    }
    const blobUrl = URL.createObjectURL(file);
    loadAvatarFromUrl(blobUrl, "custom", file.name)
      .then(syncControlsToState)
      .catch((error) => setStatus(`Invalid VRM: ${error.message}`));
  });

  document.getElementById("modal-close").addEventListener("click", () => {
    photoModal.hidden = true;
  });
  photoModal.addEventListener("click", (event) => {
    if (event.target === photoModal) {
      photoModal.hidden = true;
    }
  });
}

// Smooth interactive animation loop for OrbitControls dragging & subtle idle breathing
const frameClock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const frameStep = Math.min(frameClock.getDelta(), 0.05);
  const didOrbitMove = controls.update();
  if (activeVrm && (didOrbitMove || needsCompositeFrame)) {
    activeVrm.update(frameStep);
    applyExpressionsToVrm(activeVrm, state.rubrics);
    renderFrame();
  }
}

// Programmatic verification hook for automated snapshot capture and diagnostics
window.__VESTIE_STUDIO__ = {
  applyState: applyStudioState,
  capturePhotoDataUrl: (label) => captureSnapshot(label),
  getDiagnostics: () => {
    const bones = [];
    const expressions = [];
    let morphTargetCount = 0;
    let triangleCount = 0;

    if (activeVrm) {
      if (activeVrm.humanoid) {
        Object.keys(activeVrm.humanoid.humanBones).forEach((boneName) => bones.push(boneName));
      }
      if (activeVrm.expressionManager) {
        activeVrm.expressionManager.expressions.forEach((expression) =>
          expressions.push(expression.expressionName)
        );
      }
      activeVrm.scene.traverse((node) => {
        if (node.isMesh && node.geometry) {
          const indexAttribute = node.geometry.index;
          const positionAttribute = node.geometry.attributes?.position;
          if (indexAttribute) {
            triangleCount += indexAttribute.count / 3;
          } else if (positionAttribute) {
            triangleCount += positionAttribute.count / 3;
          }
          if (node.morphTargetDictionary) {
            morphTargetCount += Object.keys(node.morphTargetDictionary).length;
          }
        }
      });
    }

    return {
      ready: Boolean(activeVrm),
      avatarId: state.avatarId,
      shadingMode: state.shadingMode,
      environmentId: state.environmentId,
      poseId: state.poseId,
      variationSeed: state.variationSeed,
      loadDuration: Math.round(state.loadDuration),
      lastCaptureDuration: Math.round(state.lastCaptureDuration),
      boneCount: bones.length,
      expressionPresets: expressions,
      morphTargetCount,
      triangleCount: Math.round(triangleCount),
    };
  },
};

buildInteractiveControls();
renderGallery();
syncControlsToState();
animate();

applyStudioState(QUICK_SCENARIOS[0]).catch((error) => {
  setStatus(`Failed to load puppet: ${error.message}`);
});
