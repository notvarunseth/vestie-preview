# Bundled Prototype 3D Sample Models — Provenance & Licenses

The sample `.vrm` files in this directory are texture-optimized redistributions of permissively licensed open 3D avatars used solely to evaluate universal VRM posing, expression mapping, and lighting in the standalone 3D Puppet Photo Studio prototype.

## `maya_stylized_vrm1.vrm`
- **Source:** `VRM1_Constraint_Twist_Sample.vrm` from `pixiv/three-vrm` / `vrm-c/vrm-specification` (`v1.0.1`)
- **Format:** VRM 1.0 (`VRMC_vrm` + `VRMC_springBone`), 54 humanoid bones, 18 VRM preset expressions, 57 granular facial blendshapes
- **Author & Copyright:** `(c) 2022 pixiv Inc.`
- **License:** [VRM Public License 1.0](https://vrm.dev/en/licenses/1.0/) (`avatarPermission: everyone`, `commercialUsage: corporation`, `modification: allowModificationRedistribution`, `allowRedistribution: true`, `creditNotation: unnecessary`)
- **Optimization Applied:** Downsized large non-facial textures (`Body_00`, `Body_00_nml`, `Tops_01`, `Thumbnail`) to reduce file size from 10.28 MB to 5.64 MB while keeping facial, eye, hair, and geometry buffers unchanged.

## `claire_realistic_vrm.vrm`
- **Source:** Microsoft Rocketbox Avatar Library (`Female_Adult_07`), VRM conversion archived via Shapeweld
- **Format:** VRM 0.x (`VRM`), 52 humanoid bones, 175 facial blendshapes including full ARKit 52 (`AK_01_*`–`AK_52_*`) and FACS Action Units
- **Author & Copyright:** `Copyright (c) 2020 Microsoft`
- **License:** [MIT License](https://github.com/microsoft/Microsoft-Rocketbox/blob/master/LICENSE.md)
- **Optimization Applied:** Downsized 2048px textures to 1024px to reduce file size from 11.89 MB to 6.37 MB while keeping all humanoid bones and ARKit 52 morph targets intact.
