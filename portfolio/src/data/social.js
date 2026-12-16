import { profileData, buildMailtoHref } from "./profile";

// Single source of truth for verified social and contact channels.
export const socialLinksData = [
  {
    id: "github",
    name: "GitHub",
    handle: "@Ritweek17",
    url: "https://github.com/Ritweek17",
    iconKey: "github",
    showInFooter: true,
    showInSocialRadial: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "in/ritweek17",
    url: "https://www.linkedin.com/in/ritweek17/",
    iconKey: "linkedin",
    showInFooter: true,
    showInSocialRadial: true,
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@ritweek_17",
    url: "https://www.instagram.com/ritweek_17/",
    iconKey: "instagram",
    showInFooter: true,
    showInSocialRadial: true,
  },
  {
    id: "email",
    name: "Email",
    handle: profileData.contact.email,
    url: buildMailtoHref(),
    iconKey: "email",
    showInFooter: false,
    showInSocialRadial: false,
  },
];
