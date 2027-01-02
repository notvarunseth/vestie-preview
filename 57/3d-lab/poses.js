/**
 * Universal VRM normalized humanoid pose library and procedural candid selfie jitter.
 * Authored in VRM 1.0 normalized space (+Y up, +Z facing camera, +X character left),
 * automatically mirrored onto VRM 0.x normalized rigs so one pose library retargets both specs.
 */

export const POSES = {
  casual_selfie: {
    id: "casual_selfie",
    label: "Casual Selfie",
    description: "One arm extended toward phone lens, relaxed shoulder tilt",
    camera: {
      offsetX: 0.08,
      offsetY: 0.05,
      distance: 1.24,
      targetOffsetX: 0.0,
      targetOffsetY: -0.05,
      roll: 0.03,
    },
    bones: {
      hips: [0.0, 0.22, 0.02],
      spine: [-0.02, 0.05, -0.02],
      chest: [-0.02, 0.04, -0.02],
      neck: [0.0, -0.1, 0.04],
      head: [0.03, -0.16, 0.08],
      leftShoulder: [0.0, 0.0, -0.05],
      leftUpperArm: [0.06, -0.12, -1.26],
      leftLowerArm: [0.0, -0.34, -0.12],
      leftHand: [0.0, 0.0, -0.08],
      // Right arm reaches forward & slightly up as if holding the phone just off-frame
      rightShoulder: [0.0, 0.14, 0.1],
      rightUpperArm: [-0.22, 1.08, 0.62],
      rightLowerArm: [0.0, 0.42, 0.12],
      rightHand: [0.1, 0.0, -0.15],
      leftUpperLeg: [-0.04, 0.04, -0.03],
      rightUpperLeg: [0.02, -0.04, 0.04],
    },
    leftHandCurl: 0.32,
    rightHandCurl: 0.42,
  },
  cozy_chin_rest: {
    id: "cozy_chin_rest",
    label: "Cozy Lean",
    description: "Relaxed seated posture, gentle head tilt & warm close framing",
    camera: {
      offsetX: -0.07,
      offsetY: 0.04,
      distance: 1.18,
      targetOffsetX: 0.0,
      targetOffsetY: -0.04,
      roll: -0.028,
    },
    bones: {
      hips: [0.0, -0.2, -0.02],
      spine: [-0.02, -0.05, 0.02],
      chest: [-0.02, -0.04, 0.02],
      neck: [0.0, 0.08, -0.04],
      head: [0.02, 0.16, -0.11],
      leftShoulder: [0.0, -0.06, -0.05],
      leftUpperArm: [0.08, -0.24, -1.22],
      leftLowerArm: [0.0, -0.58, -0.12],
      leftHand: [0.06, 0.0, 0.04],
      rightShoulder: [0.0, 0.06, 0.05],
      rightUpperArm: [0.08, 0.28, 1.22],
      rightLowerArm: [0.0, 0.54, 0.12],
      rightHand: [0.06, 0.0, -0.04],
      leftUpperLeg: [-0.05, 0.03, -0.02],
      rightUpperLeg: [-0.05, -0.03, 0.02],
    },
    leftHandCurl: 0.38,
    rightHandCurl: 0.38,
  },
  crossed_arms_glare: {
    id: "crossed_arms_glare",
    label: "Arms Folded",
    description: "Squared shoulders, poised stance, sharp direct eye contact",
    camera: {
      offsetX: 0.04,
      offsetY: -0.01,
      distance: 1.26,
      targetOffsetX: 0.0,
      targetOffsetY: -0.05,
      roll: 0.0,
    },
    bones: {
      hips: [0.0, 0.24, 0.01],
      spine: [-0.02, 0.04, 0.0],
      chest: [-0.02, 0.04, 0.0],
      neck: [0.03, -0.1, -0.02],
      head: [0.08, -0.18, -0.04],
      leftShoulder: [0.0, -0.06, -0.05],
      leftUpperArm: [0.14, -0.32, -1.16],
      leftLowerArm: [0.14, -1.36, -0.04],
      leftHand: [0.0, -0.14, 0.12],
      rightShoulder: [0.0, 0.06, 0.05],
      rightUpperArm: [0.06, 0.34, 1.18],
      rightLowerArm: [-0.14, 1.32, 0.14],
      rightHand: [0.0, 0.14, -0.12],
      leftUpperLeg: [0.0, 0.05, -0.04],
      rightUpperLeg: [0.0, -0.05, 0.04],
    },
    leftHandCurl: 0.72,
    rightHandCurl: 0.72,
  },
  relaxed_wave: {
    id: "relaxed_wave",
    label: "Candid Wave",
    description: "Friendly raised hand waving beside shoulder with upbeat lean",
    camera: {
      offsetX: -0.06,
      offsetY: 0.04,
      distance: 1.32,
      targetOffsetX: 0.04,
      targetOffsetY: -0.05,
      roll: -0.025,
    },
    bones: {
      hips: [0.0, -0.18, -0.02],
      spine: [-0.02, -0.04, 0.02],
      chest: [-0.02, -0.04, 0.02],
      neck: [0.0, 0.06, 0.04],
      head: [0.02, 0.12, 0.09],
      // Left upper arm stays angled close to torso while forearm bends cleanly upward into a visible wave
      leftShoulder: [0.0, -0.1, 0.06],
      leftUpperArm: [-0.18, -0.62, -0.64],
      leftLowerArm: [0.05, -0.25, 1.88],
      leftHand: [-0.15, -0.45, -0.12],
      rightShoulder: [0.0, 0.04, 0.05],
      rightUpperArm: [0.06, 0.14, 1.26],
      rightLowerArm: [0.0, 0.28, 0.1],
      rightHand: [0.0, 0.0, 0.06],
      leftUpperLeg: [-0.03, 0.04, -0.03],
      rightUpperLeg: [0.02, -0.04, 0.03],
    },
    leftHandCurl: 0.12,
    rightHandCurl: 0.34,
  },
  over_shoulder_glance: {
    id: "over_shoulder_glance",
    label: "Side Glance",
    description: "Three-quarter turn looking back warmly over the shoulder",
    camera: {
      offsetX: 0.14,
      offsetY: 0.04,
      distance: 1.22,
      targetOffsetX: -0.02,
      targetOffsetY: -0.04,
      roll: 0.024,
    },
    bones: {
      hips: [0.0, -0.62, 0.02],
      spine: [-0.02, 0.12, -0.02],
      chest: [-0.02, 0.14, -0.02],
      neck: [0.0, 0.24, 0.03],
      head: [0.02, 0.32, 0.08],
      leftShoulder: [0.0, 0.04, -0.05],
      leftUpperArm: [0.06, -0.12, -1.26],
      leftLowerArm: [0.0, -0.32, -0.1],
      leftHand: [0.0, 0.0, -0.08],
      rightShoulder: [0.0, 0.04, 0.06],
      rightUpperArm: [0.08, 0.18, 1.24],
      rightLowerArm: [0.0, 0.34, 0.12],
      rightHand: [0.0, 0.0, 0.08],
      leftUpperLeg: [0.02, 0.04, -0.02],
      rightUpperLeg: [-0.02, -0.04, 0.02],
    },
    leftHandCurl: 0.32,
    rightHandCurl: 0.32,
  },
};

const FINGER_GROUPS = [
  ["Index", 0.95],
  ["Middle", 1.05],
  ["Ring", 1.12],
  ["Little", 1.2],
];

function createSeededGenerator(seed) {
  let state = (Math.floor(seed) * 1664525 + 1013904223) >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function signedRange(random, amplitude) {
  return (random() * 2 - 1) * amplitude;
}

/**
 * Computes reproducible candid selfie framing and micro-pose variation from a variation seed.
 */
export function computeProceduralVariation(variationSeed) {
  if (!variationSeed || variationSeed <= 1) {
    return {
      cameraOffsetX: 0,
      cameraOffsetY: 0,
      cameraDistanceDelta: 0,
      cameraRollDelta: 0,
      headPitchDelta: 0,
      headYawDelta: 0,
      headRollDelta: 0,
      torsoYawDelta: 0,
      armAngleDelta: 0,
      gazeOffsetX: 0,
      gazeOffsetY: 0,
    };
  }
  const random = createSeededGenerator(variationSeed * 7919 + 17);
  return {
    cameraOffsetX: signedRange(random, 0.18),
    cameraOffsetY: signedRange(random, 0.06),
    cameraDistanceDelta: signedRange(random, 0.09),
    cameraRollDelta: signedRange(random, 0.045),
    headPitchDelta: signedRange(random, 0.045),
    headYawDelta: signedRange(random, 0.14),
    headRollDelta: signedRange(random, 0.09),
    torsoYawDelta: signedRange(random, 0.1),
    armAngleDelta: signedRange(random, 0.12),
    gazeOffsetX: signedRange(random, 0.07),
    gazeOffsetY: signedRange(random, 0.03),
  };
}

function applyHandCurl(humanoid, sidePrefix, curlAmount, versionAxisSign) {
  const directionSign = (sidePrefix === "left" ? -1 : 1) * versionAxisSign;
  FINGER_GROUPS.forEach(([fingerName, multiplier]) => {
    const amount = curlAmount * multiplier;
    const proximal = humanoid.getNormalizedBoneNode(`${sidePrefix}${fingerName}Proximal`);
    const intermediate = humanoid.getNormalizedBoneNode(`${sidePrefix}${fingerName}Intermediate`);
    const distal = humanoid.getNormalizedBoneNode(`${sidePrefix}${fingerName}Distal`);
    if (proximal) {
      proximal.rotation.set(0, 0, directionSign * amount * 0.72);
    }
    if (intermediate) {
      intermediate.rotation.set(0, 0, directionSign * amount * 0.85);
    }
    if (distal) {
      distal.rotation.set(0, 0, directionSign * amount * 0.55);
    }
  });

  const thumbProximal = humanoid.getNormalizedBoneNode(`${sidePrefix}ThumbProximal`);
  const thumbDistal = humanoid.getNormalizedBoneNode(`${sidePrefix}ThumbDistal`);
  if (thumbProximal) {
    thumbProximal.rotation.set(
      versionAxisSign * 0.18 * curlAmount,
      directionSign * -0.32 * curlAmount,
      0
    );
  }
  if (thumbDistal) {
    thumbDistal.rotation.set(
      versionAxisSign * 0.12 * curlAmount,
      directionSign * -0.25 * curlAmount,
      0
    );
  }
}

/**
 * Applies a universal normalized VRM pose combined with mood head posture and procedural jitter.
 */
export function applyPoseToVrm(vrm, poseId, variationSeed = 1, moodPosture = null) {
  if (!vrm || !vrm.humanoid) {
    return {
      pose: POSES.casual_selfie,
      variation: computeProceduralVariation(variationSeed),
    };
  }

  const pose = POSES[poseId] || POSES.casual_selfie;
  const variation = computeProceduralVariation(variationSeed);
  const posture = moodPosture || { headPitch: 0, headRoll: 0, shoulderDrop: 0, spinePitch: 0 };

  // VRM 0.x normalized rigs face -Z (before rotateVRM0 flips the root 180 deg around Y),
  // so X and Z bone rotations mirror sign relative to VRM 1.0 (+Z forward).
  const versionAxisSign = vrm.meta?.metaVersion === "0" ? -1 : 1;

  vrm.humanoid.resetNormalizedPose();

  Object.entries(pose.bones).forEach(([boneName, angles]) => {
    const boneNode = vrm.humanoid.getNormalizedBoneNode(boneName);
    if (!boneNode) {
      return;
    }
    let rotationX = angles[0];
    let rotationY = angles[1];
    let rotationZ = angles[2];

    if (boneName === "hips" || boneName === "spine") {
      rotationY += variation.torsoYawDelta * 0.5;
    }
    if (boneName === "spine" || boneName === "chest") {
      rotationX += posture.spinePitch * 0.35;
    }
    if (boneName === "head") {
      rotationX += variation.headPitchDelta + posture.headPitch;
      rotationY += variation.headYawDelta;
      rotationZ += variation.headRollDelta + posture.headRoll;
    }
    if (boneName === "leftShoulder") {
      rotationZ -= posture.shoulderDrop;
    }
    if (boneName === "rightShoulder") {
      rotationZ += posture.shoulderDrop;
    }
    if (boneName === "leftUpperArm") {
      rotationY += variation.armAngleDelta * 0.4;
      rotationZ += variation.armAngleDelta * 0.2;
    }
    if (boneName === "rightUpperArm") {
      rotationY -= variation.armAngleDelta * 0.4;
      rotationZ -= variation.armAngleDelta * 0.2;
    }

    boneNode.rotation.set(
      rotationX * versionAxisSign,
      rotationY,
      rotationZ * versionAxisSign
    );
  });

  applyHandCurl(vrm.humanoid, "left", pose.leftHandCurl, versionAxisSign);
  applyHandCurl(vrm.humanoid, "right", pose.rightHandCurl, versionAxisSign);

  return { pose, variation };
}
