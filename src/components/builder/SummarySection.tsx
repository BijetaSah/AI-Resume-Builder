import { useFormContext, useWatch } from "react-hook-form";
import { FileText } from "lucide-react";
import Textarea from "../ui/Textarea";
import AiWriteButton from "../ui/AiWriteButton";
import FormSection from "./FormSection";
import { rules, SUMMARY_MAX, SUMMARY_MIN } from "../../utils/validation";
import type { ResumeFormValues } from "../../types/resume";

export default function SummarySection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ResumeFormValues>();
  const summary = useWatch({ control, name: "summary" }) ?? "";

  return (
    <FormSection
      icon={FileText}
      title="Professional Summary"
      description="A short introduction about you and your goals."
    >
      <Textarea
        label="Summary"
        required
        rows={5}
        maxLength={SUMMARY_MAX}
        count={summary.trim().length}
        placeholder="Frontend developer with 2 years of experience building responsive web apps using React and TypeScript..."
        hint={`At least ${SUMMARY_MIN} characters.`}
        error={errors.summary?.message}
        action={<AiWriteButton />}
        {...register("summary", rules.summary)}
      />
    </FormSection>
  );
}
