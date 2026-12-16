import { profileData, buildMailtoHref } from "../data/profile";
import { primaryNavItems, secondarySectionAnchors } from "../data/navigation";
import { projectsData } from "../data/projects";
import {
  experienceData,
  openSourceContributionsData,
  leadershipData,
  journeyTimelineData,
} from "../data/experience";
import { educationData } from "../data/education";
import {
  skillCategories,
  skillLevelMeta,
} from "../data/skills";
import { certificationsData } from "../data/certifications";
import { codingProfilesData } from "../data/codingProfiles";
import { socialLinksData } from "../data/social";
import { expressionPresets } from "../data/expressions";

/**
 * Portfolio Data Service Abstraction
 *
 * Resolves verified local data cleanly and prepares an async-friendly boundary
 * for future Node.js + Express + MongoDB integration.
 */
export const portfolioService = {
  getProfile: () => profileData,
  getMailtoHref: (overrides) => buildMailtoHref(overrides),
  getNavigation: () => ({
    primary: primaryNavItems,
    secondary: secondarySectionAnchors,
  }),
  getProjects: () => projectsData,
  getFeaturedProjects: () => projectsData.filter((project) => project.featured),
  getExperience: () => experienceData,
  getOpenSourceContributions: () => openSourceContributionsData,
  getLeadership: () => leadershipData,
  getJourney: () => journeyTimelineData,
  getEducation: () => educationData,
  getSkills: () => ({
    categories: skillCategories,
    levelMeta: skillLevelMeta,
  }),
  getCertifications: () => certificationsData,
  getCodingProfiles: () => codingProfilesData,
  getSocialLinks: () => socialLinksData,
  getFooterSocialLinks: () => socialLinksData.filter((item) => item.showInFooter),
  getExpressionPresets: () => expressionPresets,
};
