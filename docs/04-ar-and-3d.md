# 04 — AR and 3D

## Stack

ViroReact (`@reactvision/react-viro` 3.2.3) over Google ARCore, Android only. No Unity, no WebView.
Built in M7 (2026-12-10); choices and deviations are in `docs/decisions.md` → "M7 AR Scanner and AR
View". All Viro code is in `src/features/ar/viro/` and loads only when AR opens. ViroReact's usage
ping is switched off (manifest and JS). Viro ships ARM libraries only: x86 devices get the 3D viewer.
Nothing in AR uses the network.

## Scene

```
ViroARSceneNavigator                          (src/features/ar/viro/OrganARView.tsx)
└─ ViroARScene (onTrackingUpdated)
   ├─ ViroAmbientLight  AR_AMBIENT_INTENSITY (100)
   ├─ ViroSpotLight     AR_SPOT_INTENSITY (60), direction [0,-1,-0.2], castsShadow
   ├─ card mode:  ViroARImageMarker target "card_<organ>" or "card_<organ>_<view>"   ← ARCore Augmented Images
   │   └─ organ model
   └─ table mode: ViroNode at the centre-ray hit point, facing the camera
       └─ organ model
organ model = ViroQuad shadow receiver + ViroNode (position + tilt) ⊃ ViroNode (yaw + scale) ⊃
              Viro3DObject (GLB), one empty ViroNode per visible label (projected to the RN LabelOverlay)
```

Rules:
- One anchor per session. Changing tool, labels or selected part must not re-anchor the model.
- Normalize scale on load: fit the model's bounding box to ~0.18 m (table) or 0.13 m (80 mm card)
  on its longest axis, then apply user scale on top. This is what keeps the UI independent of model geometry. In AR the box
  and node origins come from `src/features/ar/modelMeta.json` (`scripts/build-model-meta.mjs`).
- Cap user scale to 0.5×–3× of the normalized size; cap rotation to the Y axis for `rotate`
  (free-axis rotation confuses this age group).
- On a card the model leans back 70° so its front faces the pupil looking down at the card; on a
  table it stands upright. Viro's PBR lights are in lumens-like units: more than about 100 ambient
  plus 60 spot washes the colours out. Both are in `arModel.ts` (docs/decisions.md → "AR card view fix").
- An organ may have several models (`views`, e.g. male and female). A card opens its own view; on a
  table and in the 3D viewer a switch picks it.
- Card first, table as a fallback (owner, 2026-12-10). Printed cards: `docs/ar-cards/`, made by
  `scripts/build-ar-cards.mjs`; each card image is also the tracked target
  (`assets/ar-cards/card_<organ>.png`, 80 mm wide). Make a card only from a final model.

## Tracking states

`onTrackingUpdated` → `cameraTrackingFromViro` → `scanReducer` → the five states in
`docs/02-screens.md` §6:

| Viro / ARCore | UI state |
|---|---|
| `TRACKING_NORMAL`, no card in view / no surface under the reticle | searching |
| card fully tracked / surface hit under the reticle | found (card mode: placed at once) |
| `TRACKING_LIMITED` + `EXCESSIVE_MOTION`; card out of full tracking for 0.9 s | lost |
| `TRACKING_LIMITED` + `INSUFFICIENT_FEATURES` or `INSUFFICIENT_LIGHT` | dark — "Too dark to track…" |
| ARCore unsupported / unknown, no Viro libraries (x86), or no tracking within 20 s | unsupported — offer the 3D viewer |

Check ARCore availability at AR entry (not at app start), then the camera permission, and route to
the 3D viewer when either is missing. AR must never be a hard requirement for any lesson, quiz or
badge except the AR badges.

## Part labels

Each organ's parts are declared in `data/content.json` with an optional `node` — the mesh or
empty-node name inside the GLB that the label attaches to. Resolve labels by looking up node
names at load time; if a node is missing, skip that label rather than guessing a position.
This means a replaced model only needs its nodes named, with no UI change.

Required node names per organ are listed in `content.json`. If a supplied model has different
names, add a rename map in `src/features/ar/nodeAliases.ts` — never hardcode coordinates.

## The 3D viewer (non-AR)

Same node/label logic without a camera, rendered with `react-native-filament` (decided in M6 and
kept in M7). The transform, label and control code in `src/features/ar/` is shared with AR.

## Model pipeline

Expected assets, all optimized for mid-range Android:

```
assets/models/heart.glb
assets/models/lungs.glb
assets/models/digestive-system.glb
assets/models/brain.glb
assets/models/kidneys.glb
assets/models/skeleton.glb
```

Budget per model: ≤ 40k triangles, one 1024² base-color texture (2048² only for the skeleton),
Draco or meshopt compression, ≤ 3 MB on disk. Generated (e.g. Tripo) or licensed models are both
fine; the prototype's three.js shapes are **not** shippable.

Before adding a model: name its part nodes, bake it to a Y-up, meters-scale, origin-at-centroid
GLB, run `node scripts/build-model-meta.mjs`, and confirm it loads in ViroReact on a physical
device. When it is final, render its AR card (`scripts/build-ar-cards.mjs`) and add it to `AR_CARDS`. Models are bundled in the APK —
verify the total APK size stays reasonable; if not, move to on-demand asset packs and keep a
"downloading" state that never blocks the lessons.

## Anatomical accuracy

Models and copy are subject to academic validation. Keep every model swappable and never
duplicate anatomical text into component code — it lives in `content.json` only.
