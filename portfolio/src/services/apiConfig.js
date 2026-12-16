/**
 * Future Backend API Configuration (Phase 1 Placeholder)
 *
 * In later phases, a separate Node.js + Express + MongoDB Atlas backend
 * will serve dynamic portfolio content. No API calls are executed in Phase 1.
 */
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || "",
  endpoints: {
    profile: "/api/v1/profile",
    projects: "/api/v1/projects",
    skills: "/api/v1/skills",
    certifications: "/api/v1/certifications",
    codingProfiles: "/api/v1/coding-profiles",
    social: "/api/v1/social",
    contact: "/api/v1/contact",
  },
  isRemoteEnabled: Boolean(import.meta.env.VITE_API_BASE_URL),
};
