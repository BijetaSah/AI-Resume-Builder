export type ExperienceEntry = {
  role: string;
  company: string;
  startDate: string; // "YYYY-MM"
  endDate: string; // "YYYY-MM", empty when currentlyWorking
  currentlyWorking: boolean;
  description: string;
};

export type EducationEntry = {
  degree: string;
  institution: string;
  startYear: string;
  endYear: string;
};

export type ResumeFormValues = {
  personal: {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    portfolio: string;
  };
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: string; // comma separated
};

export const emptyExperience: ExperienceEntry = {
  role: "",
  company: "",
  startDate: "",
  endDate: "",
  currentlyWorking: false,
  description: "",
};

export const emptyEducation: EducationEntry = {
  degree: "",
  institution: "",
  startYear: "",
  endYear: "",
};

export const defaultResumeValues: ResumeFormValues = {
  personal: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
  },
  summary: "",
  experience: [emptyExperience],
  education: [emptyEducation],
  skills: "",
};
