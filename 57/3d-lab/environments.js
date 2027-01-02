import * as THREE from "three";

export const ENVIRONMENTS = {
  sunny_cafe: {
    id: "sunny_cafe",
    label: "Sunny Cafe",
    caption: "Warm morning window light & soft cafe bokeh",
    backdropPalette: {
      top: "#e8d2ad",
      middle: "#b6885c",
      bottom: "#4a3020",
      windowGlow: "rgba(255, 240, 208, 0.78)",
      bokehColors: [
        "rgba(255, 232, 185, 0.42)",
        "rgba(255, 206, 140, 0.3)",
        "rgba(255, 248, 230, 0.36)",
        "rgba(164, 110, 64, 0.24)",
      ],
    },
    lights: {
      keyColor: 0xffe9c8,
      keyPosition: [2.4, 2.3, 2.4],
      keyIntensityStylized: 1.05,
      keyIntensityUpgraded: 1.38,
      fillColor: 0xcfdff8,
      fillPosition: [-2.6, 1.3, 1.6],
      fillIntensityStylized: 0.48,
      fillIntensityUpgraded: 0.38,
      rimColor: 0xffc97a,
      rimPosition: [-1.5, 2.2, -2.4],
      rimIntensityStylized: 0.22,
      rimIntensityUpgraded: 1.15,
      hemisphereSky: 0xfff0d8,
      hemisphereGround: 0x6b4b36,
      hemisphereIntensityStylized: 0.78,
      hemisphereIntensityUpgraded: 0.52,
      roomWallColors: [0xe6cda6, 0xc09264, 0xf7e8ce, 0x5c3e2a, 0xb8cae8, 0xffc87a],
    },
    grade: {
      exposureStylized: 0.96,
      exposureUpgraded: 0.96,
      tint: "rgba(248, 198, 134, 0.09)",
      shadowTint: "rgba(48, 28, 16, 0.12)",
      vignetteStrength: 0.28,
      bloomStrength: 0.07,
      rimTintHex: 0xffcc80,
      shadeTintHex: 0xc48b78,
    },
  },
  cozy_bedroom_night: {
    id: "cozy_bedroom_night",
    label: "Cozy Bedroom — Night",
    caption: "Warm bedside lamp glow against indigo twilight",
    backdropPalette: {
      top: "#13172b",
      middle: "#21233e",
      bottom: "#171322",
      windowGlow: "rgba(255, 174, 94, 0.58)",
      bokehColors: [
        "rgba(255, 194, 118, 0.44)",
        "rgba(255, 158, 86, 0.3)",
        "rgba(122, 146, 224, 0.22)",
        "rgba(255, 222, 170, 0.34)",
      ],
    },
    lights: {
      keyColor: 0xffbe7a,
      keyPosition: [2.4, 1.5, 2.0],
      keyIntensityStylized: 0.95,
      keyIntensityUpgraded: 1.32,
      fillColor: 0x6c86d4,
      fillPosition: [-2.6, 1.9, 1.3],
      fillIntensityStylized: 0.45,
      fillIntensityUpgraded: 0.42,
      rimColor: 0xffaa55,
      rimPosition: [1.6, 2.0, -2.2],
      rimIntensityStylized: 0.28,
      rimIntensityUpgraded: 1.05,
      hemisphereSky: 0x6376b0,
      hemisphereGround: 0x38241e,
      hemisphereIntensityStylized: 0.65,
      hemisphereIntensityUpgraded: 0.42,
      roomWallColors: [0x262d4d, 0x181a2c, 0x343e66, 0x241816, 0xf2b068, 0x3e4f84],
    },
    grade: {
      exposureStylized: 0.9,
      exposureUpgraded: 0.92,
      tint: "rgba(255, 166, 94, 0.08)",
      shadowTint: "rgba(18, 24, 54, 0.18)",
      vignetteStrength: 0.4,
      bloomStrength: 0.08,
      rimTintHex: 0xffb266,
      shadeTintHex: 0x7c6f94,
    },
  },
  golden_hour_outdoors: {
    id: "golden_hour_outdoors",
    label: "Golden Hour Outdoors",
    caption: "Low late-afternoon sun, soft honey rim & warm sky",
    backdropPalette: {
      top: "#536490",
      middle: "#ce8666",
      bottom: "#583a35",
      windowGlow: "rgba(255, 206, 138, 0.84)",
      bokehColors: [
        "rgba(255, 222, 152, 0.45)",
        "rgba(255, 170, 110, 0.32)",
        "rgba(255, 240, 204, 0.36)",
        "rgba(156, 114, 128, 0.24)",
      ],
    },
    lights: {
      keyColor: 0xffcb92,
      keyPosition: [-2.4, 1.9, 2.2],
      keyIntensityStylized: 1.02,
      keyIntensityUpgraded: 1.36,
      fillColor: 0xb6c0eb,
      fillPosition: [2.5, 1.7, 1.6],
      fillIntensityStylized: 0.46,
      fillIntensityUpgraded: 0.38,
      rimColor: 0xffae52,
      rimPosition: [-1.2, 2.2, -2.4],
      rimIntensityStylized: 0.32,
      rimIntensityUpgraded: 1.3,
      hemisphereSky: 0xfad8b4,
      hemisphereGround: 0x624034,
      hemisphereIntensityStylized: 0.74,
      hemisphereIntensityUpgraded: 0.48,
      roomWallColors: [0xe8a870, 0xc8805e, 0x707da8, 0x54362e, 0xf2cf9c, 0xf5aa58],
    },
    grade: {
      exposureStylized: 0.94,
      exposureUpgraded: 0.95,
      tint: "rgba(255, 178, 110, 0.1)",
      shadowTint: "rgba(62, 38, 56, 0.11)",
      vignetteStrength: 0.3,
      bloomStrength: 0.08,
      rimTintHex: 0xffbe6b,
      shadeTintHex: 0xb87e76,
    },
  },
  minimal_studio: {
    id: "minimal_studio",
    label: "Minimal Studio",
    caption: "Neutral portrait backdrop with softbox three-point light",
    backdropPalette: {
      top: "#c4c0ba",
      middle: "#9b9690",
      bottom: "#67635f",
      windowGlow: "rgba(248, 245, 240, 0.48)",
      bokehColors: [
        "rgba(255, 255, 255, 0.14)",
        "rgba(218, 212, 204, 0.12)",
      ],
    },
    lights: {
      keyColor: 0xfff5ea,
      keyPosition: [2.2, 2.3, 2.4],
      keyIntensityStylized: 1.0,
      keyIntensityUpgraded: 1.28,
      fillColor: 0xd6e2f5,
      fillPosition: [-2.5, 1.5, 1.8],
      fillIntensityStylized: 0.48,
      fillIntensityUpgraded: 0.4,
      rimColor: 0xf4f7ff,
      rimPosition: [-1.5, 2.4, -2.3],
      rimIntensityStylized: 0.25,
      rimIntensityUpgraded: 0.95,
      hemisphereSky: 0xebe8e3,
      hemisphereGround: 0x696460,
      hemisphereIntensityStylized: 0.74,
      hemisphereIntensityUpgraded: 0.48,
      roomWallColors: [0xd9d5cf, 0xc4c0ba, 0xf2f0ec, 0x746f6a, 0xd8e0ec, 0xf0ece6],
    },
    grade: {
      exposureStylized: 0.94,
      exposureUpgraded: 0.93,
      tint: "rgba(240, 236, 232, 0.03)",
      shadowTint: "rgba(32, 34, 42, 0.1)",
      vignetteStrength: 0.26,
      bloomStrength: 0.04,
      rimTintHex: 0xeaf0ff,
      shadeTintHex: 0xa69492,
    },
  },
};

function seededUnit(seedState) {
  seedState.value = (seedState.value * 1664525 + 1013904223) >>> 0;
  return seedState.value / 4294967296;
}

/**
 * Generates a soft-focus photographic portrait backdrop texture on an offscreen canvas.
 */
export function createBackdropTexture(environmentId, variationSeed = 1) {
  const environment = ENVIRONMENTS[environmentId] || ENVIRONMENTS.sunny_cafe;
  const palette = environment.backdropPalette;
  const width = 768;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const canvasContext = canvas.getContext("2d");

  const verticalGradient = canvasContext.createLinearGradient(0, 0, 0, height);
  verticalGradient.addColorStop(0, palette.top);
  verticalGradient.addColorStop(0.55, palette.middle);
  verticalGradient.addColorStop(1, palette.bottom);
  canvasContext.fillStyle = verticalGradient;
  canvasContext.fillRect(0, 0, width, height);

  const generatorState = { value: (variationSeed * 2654435761 + environmentId.length * 997) >>> 0 };

  if (environmentId === "sunny_cafe") {
    const windowGlow = canvasContext.createRadialGradient(
      width * 0.18,
      height * 0.2,
      20,
      width * 0.18,
      height * 0.22,
      width * 0.72
    );
    windowGlow.addColorStop(0, palette.windowGlow);
    windowGlow.addColorStop(0.55, "rgba(255, 224, 175, 0.24)");
    windowGlow.addColorStop(1, "rgba(255, 224, 175, 0)");
    canvasContext.fillStyle = windowGlow;
    canvasContext.fillRect(0, 0, width, height);

    canvasContext.save();
    canvasContext.filter = "blur(24px)";
    canvasContext.fillStyle = "rgba(78, 48, 28, 0.45)";
    canvasContext.fillRect(width * 0.56, height * 0.08, width * 0.44, height * 0.62);
    canvasContext.fillStyle = "rgba(56, 34, 18, 0.55)";
    canvasContext.fillRect(0, height * 0.74, width, height * 0.26);
    canvasContext.fillStyle = "rgba(255, 226, 168, 0.52)";
    canvasContext.beginPath();
    canvasContext.arc(width * 0.74, height * 0.22, 46, 0, Math.PI * 2);
    canvasContext.arc(width * 0.89, height * 0.29, 32, 0, Math.PI * 2);
    canvasContext.fill();
    canvasContext.restore();
  } else if (environmentId === "cozy_bedroom_night") {
    const lampGlow = canvasContext.createRadialGradient(
      width * 0.84,
      height * 0.46,
      14,
      width * 0.84,
      height * 0.46,
      width * 0.68
    );
    lampGlow.addColorStop(0, palette.windowGlow);
    lampGlow.addColorStop(0.45, "rgba(226, 128, 68, 0.22)");
    lampGlow.addColorStop(1, "rgba(22, 20, 40, 0)");
    canvasContext.fillStyle = lampGlow;
    canvasContext.fillRect(0, 0, width, height);

    canvasContext.save();
    canvasContext.filter = "blur(26px)";
    canvasContext.fillStyle = "rgba(78, 108, 192, 0.28)";
    canvasContext.fillRect(width * 0.06, height * 0.1, width * 0.3, height * 0.42);
    canvasContext.fillStyle = "rgba(16, 12, 28, 0.66)";
    canvasContext.fillRect(0, height * 0.72, width, height * 0.28);
    canvasContext.restore();
  } else if (environmentId === "golden_hour_outdoors") {
    const sunGlow = canvasContext.createRadialGradient(
      width * 0.22,
      height * 0.26,
      20,
      width * 0.22,
      height * 0.26,
      width * 0.78
    );
    sunGlow.addColorStop(0, palette.windowGlow);
    sunGlow.addColorStop(0.42, "rgba(255, 174, 112, 0.34)");
    sunGlow.addColorStop(1, "rgba(255, 174, 112, 0)");
    canvasContext.fillStyle = sunGlow;
    canvasContext.fillRect(0, 0, width, height);

    canvasContext.save();
    canvasContext.filter = "blur(28px)";
    canvasContext.fillStyle = "rgba(58, 44, 38, 0.48)";
    canvasContext.fillRect(0, height * 0.68, width, height * 0.32);
    canvasContext.fillStyle = "rgba(92, 74, 52, 0.34)";
    canvasContext.beginPath();
    canvasContext.arc(width * 0.86, height * 0.56, 170, 0, Math.PI * 2);
    canvasContext.arc(width * 0.1, height * 0.66, 140, 0, Math.PI * 2);
    canvasContext.fill();
    canvasContext.restore();
  } else {
    const studioSpot = canvasContext.createRadialGradient(
      width * 0.5,
      height * 0.38,
      40,
      width * 0.5,
      height * 0.42,
      width * 0.75
    );
    studioSpot.addColorStop(0, palette.windowGlow);
    studioSpot.addColorStop(1, "rgba(100, 96, 92, 0)");
    canvasContext.fillStyle = studioSpot;
    canvasContext.fillRect(0, 0, width, height);
  }

  const orbCount = environmentId === "minimal_studio" ? 4 : 20;
  for (let index = 0; index < orbCount; index += 1) {
    const centerX = seededUnit(generatorState) * width;
    const centerY = seededUnit(generatorState) * height * 0.85;
    const radius = 14 + seededUnit(generatorState) * (environmentId === "cozy_bedroom_night" ? 34 : 54);
    const color = palette.bokehColors[index % palette.bokehColors.length];
    const orbGradient = canvasContext.createRadialGradient(centerX, centerY, radius * 0.15, centerX, centerY, radius);
    orbGradient.addColorStop(0, color);
    orbGradient.addColorStop(0.75, color);
    orbGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    canvasContext.fillStyle = orbGradient;
    canvasContext.beginPath();
    canvasContext.arc(centerX, centerY, radius, 0, Math.PI * 2);
    canvasContext.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a lightweight PMREM environment map whose spherical bounce colors match the active room.
 */
export function buildEnvironmentMap(renderer, environmentId) {
  const environment = ENVIRONMENTS[environmentId] || ENVIRONMENTS.sunny_cafe;
  const wallColors = environment.lights.roomWallColors;

  const boxScene = new THREE.Scene();
  const roomGeometry = new THREE.BoxGeometry(10, 10, 10);
  const roomMaterials = wallColors.map(
    (hexColor) =>
      new THREE.MeshBasicMaterial({
        color: hexColor,
        side: THREE.BackSide,
      })
  );
  const roomMesh = new THREE.Mesh(roomGeometry, roomMaterials);
  boxScene.add(roomMesh);

  const keyPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 3.2),
    new THREE.MeshBasicMaterial({ color: environment.lights.keyColor, side: THREE.DoubleSide })
  );
  keyPanel.position.set(2.8, 2.6, 3.2);
  keyPanel.lookAt(0, 0, 0);
  boxScene.add(keyPanel);

  const rimPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 2.4),
    new THREE.MeshBasicMaterial({ color: environment.lights.rimColor, side: THREE.DoubleSide })
  );
  rimPanel.position.set(-2.2, 2.4, -3.4);
  rimPanel.lookAt(0, 0, 0);
  boxScene.add(rimPanel);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileCubemapShader();
  const renderTarget = pmremGenerator.fromScene(boxScene, 0.04);

  roomGeometry.dispose();
  roomMaterials.forEach((material) => material.dispose());
  keyPanel.geometry.dispose();
  keyPanel.material.dispose();
  rimPanel.geometry.dispose();
  rimPanel.material.dispose();
  pmremGenerator.dispose();

  return renderTarget;
}

/**
 * Applies environment lighting and Phase 1 (Stylized) vs Phase 2 (Upgraded PBR) material tuning.
 */
export function applyLightingAndShading(studioContext, vrm, shadingMode, environmentId) {
  const environment = ENVIRONMENTS[environmentId] || ENVIRONMENTS.sunny_cafe;
  const lightSpec = environment.lights;
  const isUpgraded = shadingMode === "phase2_upgraded";

  const { renderer, scene, lights } = studioContext;

  renderer.toneMapping = isUpgraded ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  renderer.toneMappingExposure = isUpgraded
    ? environment.grade.exposureUpgraded
    : environment.grade.exposureStylized;

  lights.keyLight.color.setHex(lightSpec.keyColor);
  lights.keyLight.position.set(...lightSpec.keyPosition);
  lights.keyLight.intensity = isUpgraded
    ? lightSpec.keyIntensityUpgraded
    : lightSpec.keyIntensityStylized;

  lights.fillLight.color.setHex(lightSpec.fillColor);
  lights.fillLight.position.set(...lightSpec.fillPosition);
  lights.fillLight.intensity = isUpgraded
    ? lightSpec.fillIntensityUpgraded
    : lightSpec.fillIntensityStylized;

  lights.rimLight.color.setHex(lightSpec.rimColor);
  lights.rimLight.position.set(...lightSpec.rimPosition);
  lights.rimLight.intensity = isUpgraded
    ? lightSpec.rimIntensityUpgraded
    : lightSpec.rimIntensityStylized;

  lights.hemisphereLight.color.setHex(lightSpec.hemisphereSky);
  lights.hemisphereLight.groundColor.setHex(lightSpec.hemisphereGround);
  lights.hemisphereLight.intensity = isUpgraded
    ? lightSpec.hemisphereIntensityUpgraded
    : lightSpec.hemisphereIntensityStylized;

  if (studioContext.environmentTarget) {
    studioContext.environmentTarget.dispose();
  }
  studioContext.environmentTarget = buildEnvironmentMap(renderer, environmentId);
  scene.environment = isUpgraded ? studioContext.environmentTarget.texture : null;

  if (!vrm) {
    return;
  }

  const rimColor = new THREE.Color(environment.grade.rimTintHex);
  const warmShadeTint = new THREE.Color(environment.grade.shadeTintHex);

  vrm.scene.traverse((node) => {
    if (!node.isMesh || !node.material) {
      return;
    }
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    materials.forEach((material) => {
      const materialName = (material.name || "").toLowerCase();
      const isEyeOrLash =
        materialName.includes("eye") ||
        materialName.includes("brow") ||
        materialName.includes("mouth") ||
        materialName.includes("highlight");
      const isHair = materialName.includes("hair");
      const isSkin = materialName.includes("face") || materialName.includes("body") || materialName.includes("skin");

      if (material.isMToonMaterial) {
        if (!material.userData.originalMToon) {
          material.userData.originalMToon = {
            shadingToonyFactor: material.shadingToonyFactor,
            shadingShiftFactor: material.shadingShiftFactor,
            parametricRimColorFactor: material.parametricRimColorFactor
              ? material.parametricRimColorFactor.clone()
              : new THREE.Color(0x000000),
            parametricRimFresnelPowerFactor: material.parametricRimFresnelPowerFactor,
            parametricRimLiftFactor: material.parametricRimLiftFactor,
            shadeColorFactor: material.shadeColorFactor ? material.shadeColorFactor.clone() : null,
            giEqualizationFactor: material.giEqualizationFactor,
          };
        }
        const original = material.userData.originalMToon;

        if (!isUpgraded) {
          // Phase 1: crisp, clean animated/stylized MToon look
          material.shadingToonyFactor = Math.max(original.shadingToonyFactor ?? 0.88, 0.82);
          material.shadingShiftFactor = isEyeOrLash ? -0.88 : Math.min(original.shadingShiftFactor ?? -0.1, -0.18);
          if (material.parametricRimColorFactor) {
            material.parametricRimColorFactor.copy(original.parametricRimColorFactor);
          }
          material.parametricRimFresnelPowerFactor = original.parametricRimFresnelPowerFactor;
          material.parametricRimLiftFactor = original.parametricRimLiftFactor;
          if (material.shadeColorFactor && original.shadeColorFactor) {
            material.shadeColorFactor.copy(original.shadeColorFactor);
          }
          material.giEqualizationFactor = 0.88;
        } else {
          // Phase 2: sculpted soft-wrap lighting, richer warm cheek/cloth shading, tight silhouette rim light
          material.shadingToonyFactor = isEyeOrLash ? 0.72 : 0.22;
          material.shadingShiftFactor = isEyeOrLash ? -0.82 : isSkin ? 0.04 : 0.14;
          if (material.parametricRimColorFactor) {
            if (isEyeOrLash) {
              material.parametricRimColorFactor.setHex(0x000000);
            } else {
              material.parametricRimColorFactor.copy(rimColor).multiplyScalar(isHair ? 0.34 : 0.18);
            }
          }
          material.parametricRimFresnelPowerFactor = isHair ? 5.6 : 6.4;
          material.parametricRimLiftFactor = isHair ? 0.025 : 0.01;
          if (material.shadeColorFactor && original.shadeColorFactor && !isEyeOrLash) {
            material.shadeColorFactor.copy(original.shadeColorFactor).lerp(warmShadeTint, isSkin ? 0.42 : 0.28);
          }
          material.giEqualizationFactor = 0.36;
        }
        material.needsUpdate = true;
      } else if (material.isMeshStandardMaterial || material.isMeshPhysicalMaterial) {
        if (!material.userData.originalPbr) {
          material.userData.originalPbr = {
            roughness: material.roughness,
            metalness: material.metalness,
            envMapIntensity: material.envMapIntensity ?? 1.0,
          };
        }
        const original = material.userData.originalPbr;
        if (!isUpgraded) {
          material.roughness = Math.min(0.95, Math.max(original.roughness, 0.78));
          material.metalness = Math.min(original.metalness, 0.05);
          material.envMapIntensity = 0.25;
        } else {
          material.roughness = isEyeOrLash ? 0.16 : isSkin ? 0.62 : Math.max(0.38, original.roughness * 0.88);
          material.metalness = original.metalness;
          material.envMapIntensity = isEyeOrLash ? 1.25 : 0.72;
        }
        material.needsUpdate = true;
      }
    });
  });
}

/**
 * Composites a subtle photographic portrait pass onto the captured snapshot canvas.
 */
export function applyPortraitPostPass(sourceCanvas, targetCanvas, shadingMode, environmentId) {
  const environment = ENVIRONMENTS[environmentId] || ENVIRONMENTS.sunny_cafe;
  const grade = environment.grade;
  const isUpgraded = shadingMode === "phase2_upgraded";

  const width = targetCanvas.width;
  const height = targetCanvas.height;
  const targetContext = targetCanvas.getContext("2d");

  targetContext.clearRect(0, 0, width, height);
  targetContext.drawImage(sourceCanvas, 0, 0, width, height);

  if (isUpgraded) {
    // Gentle highlight halation pass without washing out facial features
    const bloomCanvas = document.createElement("canvas");
    bloomCanvas.width = Math.round(width / 4);
    bloomCanvas.height = Math.round(height / 4);
    const bloomContext = bloomCanvas.getContext("2d");
    bloomContext.filter = "blur(10px) brightness(0.96) contrast(1.22)";
    bloomContext.drawImage(sourceCanvas, 0, 0, bloomCanvas.width, bloomCanvas.height);

    targetContext.save();
    targetContext.globalCompositeOperation = "screen";
    targetContext.globalAlpha = grade.bloomStrength;
    targetContext.drawImage(bloomCanvas, 0, 0, width, height);
    targetContext.restore();

    // Subtle filmic split tone (warm highlights, gentle depth in shadows)
    targetContext.save();
    targetContext.globalCompositeOperation = "soft-light";
    targetContext.fillStyle = grade.tint;
    targetContext.fillRect(0, 0, width, height);
    targetContext.restore();
  }

  const vignetteStrength = isUpgraded ? grade.vignetteStrength : grade.vignetteStrength * 0.42;
  const vignetteGradient = targetContext.createRadialGradient(
    width * 0.5,
    height * 0.42,
    width * 0.3,
    width * 0.5,
    height * 0.5,
    width * 0.85
  );
  vignetteGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
  vignetteGradient.addColorStop(1, `rgba(12, 10, 18, ${vignetteStrength.toFixed(3)})`);
  targetContext.fillStyle = vignetteGradient;
  targetContext.fillRect(0, 0, width, height);
}
