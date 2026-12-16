/**
 * Vibrant yet tasteful circular identity fills for Hero radial menus & expression nodes.
 * Provides solid or luminous gradient circular backgrounds paired with crisp white icons
 * and soft colored glows so items stand out vividly in both Daylight and Nighttime.
 */
export const TONE_STYLES = {
  amber: {
    surface: "linear-gradient(135deg, #D97706 0%, #F59E0B 100%)",
    border: "rgba(253, 224, 71, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(245, 158, 11, 0.42)",
    accent: "#F59E0B",
  },
  dustyBlue: {
    surface: "linear-gradient(135deg, #4B6783 0%, #708CA8 100%)",
    border: "rgba(191, 214, 236, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(112, 140, 168, 0.44)",
    accent: "#708CA8",
  },
  sage: {
    surface: "linear-gradient(135deg, #566A5A 0%, #89978B 100%)",
    border: "rgba(212, 224, 214, 0.52)",
    ink: "#FFFFFF",
    glow: "rgba(137, 151, 139, 0.42)",
    accent: "#89978B",
  },
  teal: {
    surface: "linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)",
    border: "rgba(153, 246, 228, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(20, 184, 166, 0.42)",
    accent: "#14B8A6",
  },
  violet: {
    surface: "linear-gradient(135deg, #6D28D9 0%, #8B5CF6 100%)",
    border: "rgba(221, 214, 254, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(139, 92, 246, 0.44)",
    accent: "#8B5CF6",
  },
  emerald: {
    surface: "linear-gradient(135deg, #047857 0%, #10B981 100%)",
    border: "rgba(167, 243, 208, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(16, 185, 129, 0.42)",
    accent: "#10B981",
  },
  blue: {
    surface: "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)",
    border: "rgba(191, 219, 254, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(59, 130, 246, 0.44)",
    accent: "#3B82F6",
  },
  linkedin: {
    surface: "linear-gradient(135deg, #0A66C2 0%, #0284C7 100%)",
    border: "rgba(186, 230, 253, 0.6)",
    ink: "#FFFFFF",
    glow: "rgba(10, 102, 194, 0.48)",
    accent: "#0A66C2",
  },
  instagram: {
    surface: "linear-gradient(135deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)",
    border: "rgba(251, 207, 232, 0.6)",
    ink: "#FFFFFF",
    glow: "rgba(221, 42, 123, 0.46)",
    accent: "#DD2A7B",
  },
  codolio: {
    surface: "linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)",
    border: "rgba(165, 243, 252, 0.6)",
    ink: "#FFFFFF",
    glow: "rgba(6, 182, 212, 0.44)",
    accent: "#06B6D4",
  },
  github: {
    surface: "linear-gradient(135deg, #1E293B 0%, #0F172A 100%)",
    border: "rgba(203, 213, 225, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(100, 116, 139, 0.42)",
    accent: "#475569",
  },
  indigo: {
    surface: "linear-gradient(135deg, #4338CA 0%, #6366F1 100%)",
    border: "rgba(199, 210, 254, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(99, 102, 241, 0.44)",
    accent: "#6366F1",
  },
  rose: {
    surface: "linear-gradient(135deg, #BE123C 0%, #F43F5E 100%)",
    border: "rgba(254, 205, 211, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(244, 63, 94, 0.44)",
    accent: "#F43F5E",
  },
  coral: {
    surface: "linear-gradient(135deg, #EA580C 0%, #FB7185 100%)",
    border: "rgba(254, 215, 170, 0.58)",
    ink: "#FFFFFF",
    glow: "rgba(249, 115, 22, 0.44)",
    accent: "#F97316",
  },
  bronze: {
    surface: "linear-gradient(135deg, #92400E 0%, #D97706 100%)",
    border: "rgba(253, 230, 138, 0.55)",
    ink: "#FFFFFF",
    glow: "rgba(217, 119, 6, 0.42)",
    accent: "#D97706",
  },
  slate: {
    surface: "linear-gradient(135deg, #334155 0%, #475569 100%)",
    border: "rgba(203, 213, 225, 0.52)",
    ink: "#FFFFFF",
    glow: "rgba(100, 116, 139, 0.4)",
    accent: "#64748B",
  },
};

export function getToneStyle(tone = "slate") {
  return TONE_STYLES[tone] || TONE_STYLES.slate;
}
