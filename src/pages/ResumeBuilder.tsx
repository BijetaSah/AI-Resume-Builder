import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Link } from "react-router";
import { AlertCircle, ArrowLeft, CheckCircle2, Save } from "lucide-react";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import PersonalInfoSection from "../components/builder/PersonalInfoSection";
import SummarySection from "../components/builder/SummarySection";
import ExperienceSection from "../components/builder/ExperienceSection";
import EducationSection from "../components/builder/EducationSection";
import SkillsSection from "../components/builder/SkillsSection";
import { defaultResumeValues, type ResumeFormValues } from "../types/resume";

export default function ResumeBuilder() {
  const [saved, setSaved] = useState(false);

  const methods = useForm<ResumeFormValues>({
    defaultValues: defaultResumeValues,
    mode: "onTouched", // show an error once the user leaves a field, then update it as they type
  });
  const {
    handleSubmit,
    formState: { errors, isSubmitting, submitCount },
  } = methods;

  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = (data: ResumeFormValues) => {
    // The resume preview step will use this data. For now we confirm the form is valid.
    console.log("Resume data:", data);
    setSaved(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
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

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Build your resume
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Fill in your details below. Fields marked with <span className="text-rose-500">*</span> are
          required.
        </p>

        {saved && !hasErrors && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <p>Your details look good and have been saved.</p>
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
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  methods.reset();
                  setSaved(false);
                }}
              >
                Clear form
              </Button>
              <Button type="submit" size="lg" loading={isSubmitting} leftIcon={<Save className="h-5 w-5" />}>
                Save details
              </Button>
            </div>
          </form>
        </FormProvider>
      </div>
    </Container>
  );
}
