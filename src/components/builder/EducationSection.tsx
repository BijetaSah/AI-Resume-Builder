import { useFieldArray, useFormContext } from "react-hook-form";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import FormSection from "./FormSection";
import { endYearRule, rules } from "../../utils/validation";
import { emptyEducation, type ResumeFormValues } from "../../types/resume";

export default function EducationSection() {
  const {
    control,
    register,
    trigger,
    getFieldState,
    formState: { errors },
  } = useFormContext<ResumeFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "education" });

  return (
    <FormSection
      icon={GraduationCap}
      title="Education"
      description="Your degrees, most recent first."
      action={
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => append(emptyEducation)}
        >
          Add education
        </Button>
      }
    >
      <div className="space-y-6">
        {fields.map((field, index) => {
          const e = errors.education?.[index];
          const endYearPath = `education.${index}.endYear` as const;

          return (
            <div key={field.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Education {index + 1}</h3>
                {/* At least one education entry is required */}
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-50 dark:hover:bg-rose-500/10 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Degree"
                  required
                  placeholder="B.Tech in Computer Science"
                  error={e?.degree?.message}
                  {...register(`education.${index}.degree`, rules.degree)}
                />
                <Input
                  label="Institution"
                  required
                  placeholder="ABC University"
                  error={e?.institution?.message}
                  {...register(`education.${index}.institution`, rules.institution)}
                />
                <Input
                  label="Start year"
                  type="number"
                  inputMode="numeric"
                  required
                  placeholder="2020"
                  error={e?.startYear?.message}
                  {...register(`education.${index}.startYear`, {
                    ...rules.startYear,
                    onChange: () => getFieldState(endYearPath).isTouched && trigger(endYearPath),
                  })}
                />
                <Input
                  label="End year (or expected)"
                  type="number"
                  inputMode="numeric"
                  required
                  placeholder="2024"
                  error={e?.endYear?.message}
                  {...register(endYearPath, endYearRule(index))}
                />
              </div>
            </div>
          );
        })}
      </div>
    </FormSection>
  );
}
