// Metadata-only expression presets prepared for the future 3D GLB facial rig.
// Selecting a preset updates application state cleanly without faking 2D distortions.
export const expressionPresets = [
  {
    id: "neutral",
    label: "Neutral",
    tone: "slate",
    rigKey: "expression_neutral",
    note: "Calm, natural resting studio posture",
  },
  {
    id: "smile",
    label: "Smile",
    tone: "emerald",
    rigKey: "expression_smile",
    note: "Warm, approachable resting smile",
  },
  {
    id: "confident",
    label: "Confident",
    tone: "blue",
    rigKey: "expression_confident",
    note: "Poised gaze & subtle brow lift",
  },
  {
    id: "curious",
    label: "Curious",
    tone: "indigo",
    rigKey: "expression_curious",
    note: "Slight head tilt & attentive eyes",
  },
  {
    id: "friendly",
    label: "Friendly",
    tone: "sage",
    rigKey: "expression_friendly",
    note: "Open, welcoming expression",
  },
];
