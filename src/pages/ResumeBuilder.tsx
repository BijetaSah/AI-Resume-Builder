import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { AlertCircle, ArrowLeft, Cloud, Eye, History, X } from "lucide-react";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import PersonalInfoSection from "../components/builder/PersonalInfoSection";
import SummarySection from "../components/builder/SummarySection";
import ExperienceSection from "../components/builder/ExperienceSection";
import EducationSection from "../components/builder/EducationSection";
import SkillsSection from "../components/builder/SkillsSection";
import useResumeAutosave from "../hooks/useResumeAutosave";
import { clearResumeDraft, loadResumeDraft, saveResumeDraft } from "../utils/resumeStorage";
import { defaultResumeValues, type ResumeFormValues } from "../types/resume";

const formatTime = (date: Date) =>
  date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

export default function ResumeBuilder() {
  // Read the saved draft once, before the form is created
  const [draft] = useState(loadResumeDraft);
  const [showRestored, setShowRestored] = useState(draft !== null);
  const navigate = useNavigate();

  const methods = useForm<ResumeFormValues>({
    defaultValues: draft?.data ?? defaultResumeValues,
    mode: "onTouched", // show an error once the user leaves a field, then update it as they type
  });
  const {
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = methods;

  const lastSavedAt = useResumeAutosave(methods, draft?.savedAt ?? null);
  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = (data: ResumeFormValues) => {
    // Save immediately (don't wait for the autosave delay), then show the resume
    saveResumeDraft(data);
    navigate("/preview");
  };

  const clearForm = () => {
    if (!window.confirm("Clear the form? This also deletes your saved draft.")) return;
    // Pass the empty values explicitly: reset() alone would go back to the restored draft
    reset(defaultResumeValues);
    clearResumeDraft();
    setShowRestored(false);
  };

  return (
    <Container className="py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 transition-colors hover:text-violet-600 dark:hover:text-violet-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Build your resume
          </h1>
          <p
            aria-live="polite"
            className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:text-sm"
          >
            <Cloud className="h-4 w-4" />
            {lastSavedAt ? `Draft saved · ${formatTime(lastSavedAt)}` : "Changes save automatically"}
          </p>
        </div>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Fill in your details below. Fields marked with <span className="text-rose-500">*</span> are
          required. Your progress is saved in this browser.
        </p>

        {showRestored && draft && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-xl border border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10 p-4 text-sm text-violet-800 dark:text-violet-300"
          >
            <History className="mt-0.5 h-5 w-5 shrink-0" />
            <p className="flex-1">
              We restored your draft from {formatTime(draft.savedAt)}. Pick up where you left off.
            </p>
            <button
              type="button"
              onClick={() => setShowRestored(false)}
              aria-label="Dismiss"
              className="rounded-md p-0.5 transition-colors hover:bg-violet-100 dark:hover:bg-violet-500/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {submitCount > 0 && hasErrors && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 p-4 text-sm text-rose-800 dark:text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p>Some fields need your attention. Please fix the highlighted errors below.</p>
          </div>
        )}

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-6">
            <PersonalInfoSection />
            <SummarySection />
            <ExperienceSection />
            <EducationSection />
            <SkillsSection />

            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 dark:border-slate-800 pt-6 sm:flex-row sm:justify-end">
              <Button type="button" variant="ghost" onClick={clearForm}>
                Clear form
              </Button>
              <Button type="submit" size="lg" loading={isSubmitting} leftIcon={<Eye className="h-5 w-5" />}>
                Save &amp; preview
              </Button>
            </div>
          </form>
        </FormProvider>
      </div>
    </Container>
  );
}
