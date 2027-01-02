/**
 * Maps Vestie Mood rubrics (0..100%) to continuous VRM preset expressions,
 * VRoid granular facial blendshapes, ARKit 52 morph targets, and head/gaze posture.
 */

export const DEFAULT_MOOD_RUBRICS = {
  happiness: 75,
  playfulness: 25,
  sadness: 0,
  anger: 0,
  fatigue: 0,
  worry: 0,
};

function clampUnit(value) {
  return Math.max(0, Math.min(1, value));
}

function normalizedRubric(rubrics, key) {
  const raw = Number(rubrics[key] ?? 0);
  return clampUnit(raw / 100);
}

/**
 * Computes continuous expression weights, granular blendshape targets, and posture nuance
 * directly from Vestie's 0..100% Mood rubrics.
 */
export function mapRubricsToExpressionState(rubrics) {
  const happiness = normalizedRubric(rubrics, "happiness");
  const playfulness = normalizedRubric(rubrics, "playfulness");
  const sadness = normalizedRubric(rubrics, "sadness");
  const anger = normalizedRubric(rubrics, "anger");
  const fatigue = normalizedRubric(rubrics, "fatigue");
  const worry = normalizedRubric(rubrics, "worry");

  const negativeTension = clampUnit(anger * 0.85 + sadness * 0.65 + worry * 0.55);
  const effectiveSmile = clampUnit((happiness * 0.85 + playfulness * 0.52) * (1 - negativeTension * 0.78));
  const softRelax = clampUnit(happiness * 0.2 + (1 - anger) * fatigue * 0.25);

  // Generic VRM 1.0 preset fallback (used for external BYO VRM models without granular Fcl_/ARKit morphs)
  const presets = {
    happy: clampUnit(effectiveSmile * 0.45),
    relaxed: clampUnit(softRelax * 0.35),
    sad: clampUnit(sadness * 0.78 + worry * 0.38 + fatigue * 0.16),
    angry: clampUnit(anger * 0.86),
    surprised: clampUnit(worry * 0.2 * (1 - fatigue)),
    blink: clampUnit(fatigue * 0.48 + sadness * 0.1),
    blinkLeft: 0,
    blinkRight: clampUnit(playfulness * 0.18 * (1 - anger) * (1 - fatigue)),
    aa: clampUnit(happiness * 0.14 + playfulness * 0.12) * (1 - anger),
    ih: clampUnit(effectiveSmile * 0.16),
    oh: clampUnit(worry * 0.1),
    ou: 0,
    ee: 0,
  };

  // Granular ARKit 52 blendshape weights for realistic humanoid models (e.g., Rocketbox)
  const arkitWeights = {
    AK_01_BrowDownLeft: clampUnit(anger * 0.88 + fatigue * 0.22),
    AK_02_BrowDownRight: clampUnit(anger * 0.88 + fatigue * 0.22),
    AK_03_BrowInnerUp: clampUnit(sadness * 0.75 + worry * 0.82 + fatigue * 0.16),
    AK_04_BrowOuterUpLeft: clampUnit(playfulness * 0.35 + happiness * 0.15),
    AK_05_BrowOuterUpRight: clampUnit(playfulness * 0.14 + happiness * 0.15),
    AK_07_CheekSquintLeft: clampUnit(effectiveSmile * 0.52),
    AK_08_CheekSquintRight: clampUnit(effectiveSmile * 0.48),
    AK_09_EyeBlinkLeft: clampUnit(fatigue * 0.44 + sadness * 0.12),
    AK_10_EyeBlinkRight: clampUnit(fatigue * 0.44 + sadness * 0.12),
    AK_19_EyeSquintLeft: clampUnit(anger * 0.45 + effectiveSmile * 0.24 + fatigue * 0.2),
    AK_20_EyeSquintRight: clampUnit(anger * 0.45 + effectiveSmile * 0.24 + fatigue * 0.2),
    AK_21_EyeWideLeft: clampUnit(worry * 0.25 * (1 - fatigue)),
    AK_22_EyeWideRight: clampUnit(worry * 0.25 * (1 - fatigue)),
    AK_25_JawOpen: clampUnit(happiness * 0.12 + playfulness * 0.1) * (1 - anger),
    AK_28_MouthDimpleLeft: clampUnit(playfulness * 0.45 + effectiveSmile * 0.24),
    AK_29_MouthDimpleRight: clampUnit(playfulness * 0.24 + effectiveSmile * 0.24),
    AK_30_MouthFrownLeft: clampUnit(sadness * 0.65 + anger * 0.55 + worry * 0.38 + fatigue * 0.18),
    AK_31_MouthFrownRight: clampUnit(sadness * 0.65 + anger * 0.55 + worry * 0.38 + fatigue * 0.18),
    AK_36_MouthPressLeft: clampUnit(anger * 0.58 + worry * 0.28),
    AK_37_MouthPressRight: clampUnit(anger * 0.58 + worry * 0.28),
    AK_44_MouthSmileLeft: clampUnit(effectiveSmile * 0.8 + playfulness * 0.18),
    AK_45_MouthSmileRight: clampUnit(effectiveSmile * 0.74),
    AK_50_NoseSneerLeft: clampUnit(anger * 0.34),
    AK_51_NoseSneerRight: clampUnit(anger * 0.34),
  };

  // Granular VRoid / pixiv facial muscles so warm smiles keep luminous open eyes
  // instead of squeezing eyes shut into pure ^_^ arcs.
  const vroidFineWeights = {
    "Face_Blendshape.Fcl_BRW_Joy": clampUnit(effectiveSmile * 0.55),
    "Face_Blendshape.Fcl_BRW_Fun": clampUnit(playfulness * 0.52 * (1 - anger)),
    "Face_Blendshape.Fcl_BRW_Angry": clampUnit(anger * 0.92),
    "Face_Blendshape.Fcl_BRW_Sorrow": clampUnit(sadness * 0.78 + worry * 0.68 + fatigue * 0.3),
    "Face_Blendshape.Fcl_EYE_Natural": clampUnit(effectiveSmile * 0.25 * (1 - fatigue)),
    "Face_Blendshape.Fcl_EYE_Fun": clampUnit(effectiveSmile * 0.22 * (1 - fatigue)),
    "Face_Blendshape.Fcl_EYE_Joy": clampUnit(Math.max(0, happiness - 0.78) * 0.65 * (1 - fatigue)),
    "Face_Blendshape.Fcl_EYE_Close": clampUnit(fatigue * 0.46 + sadness * 0.12),
    "Face_Blendshape.Fcl_EYE_Close_R": clampUnit(Math.max(0, playfulness - 0.62) * 0.48 * (1 - fatigue) * (1 - anger)),
    "Face_Blendshape.Fcl_EYE_Angry": clampUnit(anger * 0.96),
    "Face_Blendshape.Fcl_EYE_Sorrow": clampUnit(sadness * 0.52 + fatigue * 0.32),
    "Face_Blendshape.Fcl_MTH_Joy": clampUnit(happiness * 0.62 * (1 - negativeTension * 0.85)),
    "Face_Blendshape.Fcl_MTH_Fun": clampUnit(playfulness * 0.66 * (1 - negativeTension * 0.85)),
    "Face_Blendshape.Fcl_MTH_Up": clampUnit(effectiveSmile * 0.42),
    "Face_Blendshape.Fcl_MTH_Angry": clampUnit(anger * 0.98),
    "Face_Blendshape.Fcl_MTH_Sorrow": clampUnit(sadness * 0.55 + fatigue * 0.24),
    "Face_Blendshape.Fcl_MTH_Down": clampUnit(anger * 0.48 + sadness * 0.25),
    "Face_Blendshape.Fcl_MTH_A": clampUnit(Math.max(0, happiness - 0.55) * 0.28 * (1 - anger)),
  };

  // Coupled subtle head/shoulder posture & eye-gaze modifiers driven by live Mood
  const posture = {
    headPitch: fatigue * 0.11 + sadness * 0.06 + anger * 0.06 - happiness * 0.02,
    headRoll: playfulness * 0.08 + sadness * 0.05 - anger * 0.04,
    shoulderDrop: fatigue * 0.06 + sadness * 0.04,
    spinePitch: fatigue * 0.04 + sadness * 0.02 - anger * 0.02,
    gazeOffsetX: sadness * 0.05 + fatigue * 0.03,
    gazeOffsetY: -fatigue * 0.06 - sadness * 0.04 + anger * 0.03,
  };

  return { presets, arkitWeights, vroidFineWeights, posture };
}

/**
 * Applies computed expression weights to a loaded VRM avatar, supporting granular VRoid muscles,
 * full ARKit 52 blendshapes, and standard VRM 1.0 preset expressions for third-party uploads.
 */
export function applyExpressionsToVrm(vrm, rubrics) {
  const state = mapRubricsToExpressionState(rubrics);
  if (!vrm) {
    return state;
  }

  let hasArkitMorphs = false;
  let hasVroidFineMorphs = false;
  vrm.scene.traverse((node) => {
    if (!node.isMesh || !node.morphTargetDictionary || !node.morphTargetInfluences) {
      return;
    }
    if ("AK_44_MouthSmileLeft" in node.morphTargetDictionary) {
      hasArkitMorphs = true;
    }
    if ("Face_Blendshape.Fcl_MTH_Joy" in node.morphTargetDictionary) {
      hasVroidFineMorphs = true;
    }
  });

  if (vrm.expressionManager) {
    const manager = vrm.expressionManager;
    const allPresetNames = [
      "happy",
      "angry",
      "sad",
      "relaxed",
      "surprised",
      "blink",
      "blinkLeft",
      "blinkRight",
      "aa",
      "ih",
      "ou",
      "ee",
      "oh",
      "neutral",
    ];
    allPresetNames.forEach((expressionName) => {
      if (manager.getExpression(expressionName)) {
        const rawWeight = state.presets[expressionName] ?? 0;
        // Let granular muscle morphs drive full fidelity on ARKit-52 and VRoid rigs without coarse preset interference
        const scaledWeight = hasArkitMorphs || hasVroidFineMorphs ? 0 : rawWeight;
        manager.setValue(expressionName, scaledWeight);
      }
    });
    manager.update();
  }

  vrm.scene.traverse((node) => {
    if (!node.isMesh || !node.morphTargetDictionary || !node.morphTargetInfluences) {
      return;
    }
    const dictionary = node.morphTargetDictionary;
    const influences = node.morphTargetInfluences;

    if (hasArkitMorphs) {
      Object.keys(dictionary).forEach((morphName) => {
        if (morphName.startsWith("AK_")) {
          const morphIndex = dictionary[morphName];
          influences[morphIndex] = state.arkitWeights[morphName] ?? 0;
        }
      });
    } else if (hasVroidFineMorphs) {
      Object.keys(dictionary).forEach((morphName) => {
        if (morphName.startsWith("Face_Blendshape.Fcl_")) {
          const morphIndex = dictionary[morphName];
          influences[morphIndex] = state.vroidFineWeights[morphName] ?? 0;
        }
      });
    }
  });

  return state;
}
