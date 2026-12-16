/**
 * Fallback directional attention vectors (normalized x, y in [-1, 1])
 * coordinated with Hero arrow destinations relative to the avatar eye center.
 */
export const DEFAULT_TARGET_VECTORS = {
  about: { x: -0.78, y: -0.82 },
  experience: { x: -0.94, y: 0.44 },
  expressions: { x: -0.96, y: 0.84 },
  projects: { x: 0.78, y: -0.82 },
  socials: { x: 0.94, y: 0.44 },
  contact: { x: 0.96, y: 0.84 },
};
