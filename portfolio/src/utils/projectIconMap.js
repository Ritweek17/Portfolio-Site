import {
  ClearFilingMark,
  MeowMazeMark,
  RitweekPortfolioMark,
  AmazonCloneMark,
} from "../components/ui/ProjectIdentityIcons";

const PROJECT_MARKS = {
  clearfiling: ClearFilingMark,
  meowmaze: MeowMazeMark,
  "developer-portfolio": RitweekPortfolioMark,
  "amazon-clone": AmazonCloneMark,
};

export function getProjectIdentityMark(projectId) {
  return PROJECT_MARKS[projectId] || RitweekPortfolioMark;
}
