
export interface StudentProfile {
  id?: string;
  fullName?: string;
  age?: number;
  currentLevel: "after_10th" | "after_12th" | "after_graduation";
  boardOrUniversity?: string;
  stream?: "science" | "commerce" | "arts" | "vocational" | "other";
  marksPercentage?: number;
  grades?: string;
  notableSubjects?: string[];
  homeCountry: string;
  homeCity?: string;
  targetCountries: string[];
  preferredStudyLevel?: "diploma" | "bachelor" | "master" | "phd" | "certificate";
  interests: string[];
  preferredLanguages?: string[];
  annualBudgetTuition?: number;
  annualBudgetLiving?: number;
  totalBudget?: number;
  currencyCode?: string;
  mustWorkPartTime?: boolean;
  familyPreferences?: string;
}

export interface GuidanceAdvice {
  tip: string;
  suggestions: {
    interests: string[];
    targetCountries: string[];
  };
}

export interface CourseProgramSuggestion {
  name: string;
  level: string;
  difficulty: "easy" | "medium" | "hard";
  idealStudent: string;
  futureDemand: "low" | "medium" | "high" | "very_high";
  notes: string;
}

export interface CourseCluster {
  clusterName: string;
  field: string;
  programs: CourseProgramSuggestion[];
}

export interface InstitutionMatch {
  programName: string;
  institutionName: string;
  city: string;
  country: string;
  requiredMarksPercentage: number | null;
  requiredExams: string[];
  annualTuitionFee: number | null;
  estimatedAnnualLivingCost: number | null;
  currencyCode: string;
  mainIntakes: string[];
  fitNotes: string;
  // New specific details
  specificPartTimeJobs: string[];
  localCurrency: string;
  accommodationOptions: {
    name: string;
    type: "hostel" | "apartment" | "dormitory";
    approxCost: string;
  }[];
  surroundingAtmosphere: string;
  hasOnlineOption: boolean;
}

export interface CountryMatch {
  country: string;
  overallFitScore: number;
  institutions: InstitutionMatch[];
}

export interface FundingOption {
  name: string;
  providerCountry: string;
  providerType: "government" | "university" | "ngo" | "private";
  eligibilitySummary: string;
  benefitType: string[];
  maxAmount: number | null;
  currencyCode: string | null;
  applicationNotes: string;
}

export interface JobOutcome {
  country: string;
  field: string;
  entryLevelJobTitles: string[];
  industries: string[];
  salaryInfo: {
    currencyCode: string | null;
    entryLevelSalaryMin: number | null;
    entryLevelSalaryMax: number | null;
    midCareerSalaryMin: number | null;
    midCareerSalaryMax: number | null;
    demandLevel: "low" | "medium" | "high" | "very_high";
  };
  portabilityNote: string;
}

export interface SearchSource {
  title: string;
  uri: string;
}

export interface AdvisorResponse {
  studentProfile: StudentProfile;
  courseClusters: CourseCluster[];
  countryMatches: CountryMatch[];
  fundingOptions: FundingOption[];
  jobOutcomes: JobOutcome[];
  nextSteps: string[];
  sources: SearchSource[];
}
