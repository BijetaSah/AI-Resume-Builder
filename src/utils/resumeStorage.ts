import {
  defaultResumeValues,
  emptyEducation,
  emptyExperience,
  type ResumeFormValues,
} from "../types/resume";

const STORAGE_KEY = "resume-draft";
const VERSION = 1; // bump if the form shape changes in a way old drafts can't be merged

type StoredDraft = {
  version: number;
  savedAt: string; // ISO date
  data: ResumeFormValues;
};

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const str = (v: unknown) => (typeof v === "string" ? v : "");

/**
 * Rebuilds a draft from whatever is stored, field by field, so a corrupted or
 * outdated value can never crash the form. Unknown keys are dropped and missing
 * ones fall back to the defaults.
 */
function sanitize(raw: unknown): ResumeFormValues {
  const d = isObject(raw) ? raw : {};
  const personal = isObject(d.personal) ? d.personal : {};
  const experience = Array.isArray(d.experience) ? d.experience : defaultResumeValues.experience;
  const education = Array.isArray(d.education) ? d.education : [];

  return {
    personal: {
      fullName: str(personal.fullName),
      jobTitle: str(personal.jobTitle),
      email: str(personal.email),
      phone: str(personal.phone),
      location: str(personal.location),
      linkedin: str(personal.linkedin),
      portfolio: str(personal.portfolio),
    },
    summary: str(d.summary),
    experience: experience.map((e: unknown) => {
      const x = isObject(e) ? e : {};
      return {
        ...emptyExperience,
        role: str(x.role),
        company: str(x.company),
        startDate: str(x.startDate),
        endDate: str(x.endDate),
        currentlyWorking: x.currentlyWorking === true,
        description: str(x.description),
      };
    }),
    // At least one education entry is required by the form
    education: (education.length ? education : [emptyEducation]).map((e: unknown) => {
      const x = isObject(e) ? e : {};
      return {
        degree: str(x.degree),
        institution: str(x.institution),
        startYear: str(x.startYear),
        endYear: str(x.endYear),
      };
    }),
    skills: str(d.skills),
  };
}

export function loadResumeDraft(): { data: ResumeFormValues; savedAt: Date } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isObject(parsed) || parsed.version !== VERSION) return null;
    return { data: sanitize(parsed.data), savedAt: new Date(str(parsed.savedAt) || Date.now()) };
  } catch {
    return null; // invalid JSON or storage unavailable: start with an empty form
  }
}

/** Saves the draft and returns the save time, or null if saving failed or the form is empty */
export function saveResumeDraft(data: ResumeFormValues): Date | null {
  try {
    // Don't keep an empty form around (e.g. right after "Clear form")
    if (JSON.stringify(data) === JSON.stringify(defaultResumeValues)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    const savedAt = new Date();
    const draft: StoredDraft = { version: VERSION, savedAt: savedAt.toISOString(), data };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    return savedAt;
  } catch {
    return null; // storage full or unavailable
  }
}

export function clearResumeDraft() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
