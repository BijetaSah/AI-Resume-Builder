import type { RegisterOptions } from "react-hook-form";
import type { ResumeFormValues } from "../types/resume";

/* Limits for descriptive fields, shared by the rules and the character counters */
export const SUMMARY_MIN = 50;
export const SUMMARY_MAX = 600;
export const DESCRIPTION_MIN = 30;
export const DESCRIPTION_MAX = 1000;

const CURRENT_YEAR = new Date().getFullYear();

/* Patterns. \p{L} matches letters from any language, so names like "José" or "Zoë" pass. */
const LETTERS_ONLY = /^[\p{L}\s.'-]+$/u; // names, cities
const TITLE_TEXT = /^[\p{L}\s.,&/()+#'-]+$/u; // job titles, degrees: allows "C#", "R&D", "B.Tech" but no digits
const LOCATION_TEXT = /^[\p{L}\s.,'-]+$/u;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS = /^\+?[\d\s()-]+$/;
const URL = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

/** Rejects values that are only whitespace, which `required` alone lets through */
const notBlank = (label: string) => (value: string) => value.trim().length > 0 || `${label} is required`;

const minTrimmed = (min: number, label: string) => (value: string) =>
  value.trim().length >= min || `${label} must be at least ${min} characters (currently ${value.trim().length})`;

export const rules = {
  fullName: {
    required: "Full name is required",
    validate: {
      notBlank: notBlank("Full name"),
      lettersOnly: (v: string) =>
        LETTERS_ONLY.test(v.trim()) || "Name can only contain letters, spaces, hyphens and apostrophes",
      min: minTrimmed(2, "Name"),
    },
    maxLength: { value: 60, message: "Name must be 60 characters or fewer" },
  },

  jobTitle: {
    required: "Job title is required",
    validate: {
      notBlank: notBlank("Job title"),
      noNumbers: (v: string) => TITLE_TEXT.test(v.trim()) || "Job title cannot contain numbers",
      min: minTrimmed(2, "Job title"),
    },
    maxLength: { value: 60, message: "Job title must be 60 characters or fewer" },
  },

  email: {
    required: "Email is required",
    pattern: { value: EMAIL, message: "Enter a valid email address, e.g. name@example.com" },
  },

  phone: {
    required: "Phone number is required",
    validate: {
      chars: (v: string) =>
        PHONE_CHARS.test(v.trim()) || "Phone number can only contain digits, spaces, +, - and brackets",
      length: (v: string) => {
        const digits = v.replace(/\D/g, "").length;
        return (digits >= 7 && digits <= 15) || "Phone number must have between 7 and 15 digits";
      },
    },
  },

  location: {
    required: "Location is required",
    validate: {
      notBlank: notBlank("Location"),
      lettersOnly: (v: string) => LOCATION_TEXT.test(v.trim()) || "Location cannot contain numbers",
    },
  },

  optionalUrl: {
    validate: (v: string) => !v.trim() || URL.test(v.trim()) || "Enter a valid URL, e.g. linkedin.com/in/your-name",
  },

  summary: {
    required: "Professional summary is required",
    validate: minTrimmed(SUMMARY_MIN, "Summary"),
    maxLength: { value: SUMMARY_MAX, message: `Summary must be ${SUMMARY_MAX} characters or fewer` },
  },

  role: {
    required: "Role is required",
    validate: {
      notBlank: notBlank("Role"),
      noNumbers: (v: string) => TITLE_TEXT.test(v.trim()) || "Role cannot contain numbers",
    },
  },

  company: {
    required: "Company is required",
    validate: { notBlank: notBlank("Company"), min: minTrimmed(2, "Company name") },
  },

  startDate: {
    required: "Start date is required",
    validate: (v: string) => v <= currentMonth() || "Start date cannot be in the future",
  },

  description: {
    required: "Description is required",
    validate: minTrimmed(DESCRIPTION_MIN, "Description"),
    maxLength: { value: DESCRIPTION_MAX, message: `Description must be ${DESCRIPTION_MAX} characters or fewer` },
  },

  degree: {
    required: "Degree is required",
    validate: {
      notBlank: notBlank("Degree"),
      noNumbers: (v: string) => TITLE_TEXT.test(v.trim()) || "Degree cannot contain numbers",
    },
  },

  institution: {
    required: "Institution is required",
    validate: { notBlank: notBlank("Institution"), min: minTrimmed(2, "Institution name") },
  },

  startYear: {
    required: "Start year is required",
    min: { value: 1950, message: "Enter a year after 1950" },
    max: { value: CURRENT_YEAR, message: `Start year cannot be after ${CURRENT_YEAR}` },
  },

  skills: {
    required: "Add at least 3 skills",
    validate: {
      count: (v: string) => parseSkills(v).length >= 3 || "Add at least 3 skills, separated by commas",
      length: (v: string) =>
        parseSkills(v).every((s) => s.length <= 30) || "Each skill must be 30 characters or fewer",
    },
  },
} satisfies Record<string, RegisterOptions>;

/*
 * Rules that compare two fields read the latest form values at validation time
 * (react-hook-form passes them as the second argument), so they stay correct
 * when the other field changes.
 */
export const endYearRule = (index: number) => ({
  required: "End year is required",
  max: { value: CURRENT_YEAR + 8, message: `End year cannot be after ${CURRENT_YEAR + 8}` },
  validate: (v: string, values: ResumeFormValues) => {
    const start = values.education[index]?.startYear;
    return !start || Number(v) >= Number(start) || "End year cannot be before start year";
  },
});

export const endDateRule = (index: number) => ({
  validate: (v: string, values: ResumeFormValues) => {
    const entry = values.experience[index];
    if (!entry || entry.currentlyWorking) return true;
    if (!v) return "End date is required (or tick 'I currently work here')";
    if (v > currentMonth()) return "End date cannot be in the future";
    // "YYYY-MM" strings compare correctly as text
    return !entry.startDate || v >= entry.startDate || "End date cannot be before start date";
  },
});

/** Current month as "YYYY-MM", the format of <input type="month"> */
export const currentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

export const parseSkills = (value: string) =>
  value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
