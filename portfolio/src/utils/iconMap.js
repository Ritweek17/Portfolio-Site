import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaCode,
  FaEnvelope,
  FaTerminal,
  FaBrain,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  SiLeetcode,
  SiCodechef,
  SiCodeforces,
  SiHackerrank,
  SiGeeksforgeeks,
} from "react-icons/si";

const iconRegistry = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  x: FaXTwitter,
  code: FaCode,
  email: FaEnvelope,
  phone: FaPhoneAlt,
  leetcode: SiLeetcode,
  codechef: SiCodechef,
  codeforces: SiCodeforces,
  hackerrank: SiHackerrank,
  geeksforgeeks: SiGeeksforgeeks,
  codolio: FaCode,
  atcoder: FaTerminal,
  interviewbit: FaBrain,
};

export function getBrandIcon(iconKey) {
  return iconRegistry[iconKey] || FaCode;
}
