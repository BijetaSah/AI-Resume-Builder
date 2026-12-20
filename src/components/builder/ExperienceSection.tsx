import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { Briefcase, Plus, Trash2 } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import AiWriteButton from "../ui/AiWriteButton";
import FormSection from "./FormSection";
import { currentMonth, DESCRIPTION_MAX, DESCRIPTION_MIN, endDateRule, rules } from "../../utils/validation";
import { emptyExperience, type ResumeFormValues } from "../../types/resume";

export default function ExperienceSection() {
  const { control } = useFormContext<ResumeFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "experience" });

  return (
    <FormSection
      icon={Briefcase}
      title="Work Experience"
      description="Jobs and internships, most recent first. Leave empty if you're a fresher."
      action={
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => append(emptyExperience)}
        >
          Add experience
        </Button>
      }
    >
      {fields.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          No experience added.
        </p>
      ) : (
        <div className="space-y-6">
          {fields.map((field, index) => (
            <ExperienceItem key={field.id} index={index} onRemove={() => remove(index)} />
          ))}
        </div>
      )}
    </FormSection>
  );
}

function ExperienceItem({ index, onRemove }: { index: number; onRemove: () => void }) {
  const {
    register,
    control,
    trigger,
    getFieldState,
    formState: { errors },
  } = useFormContext<ResumeFormValues>();

  const currentlyWorking = useWatch({ control, name: `experience.${index}.currentlyWorking` });
  const description = useWatch({ control, name: `experience.${index}.description` }) ?? "";
  const e = errors.experience?.[index];
  const endDatePath = `experience.${index}.endDate` as const;

  // Re-check the end date when the fields it depends on change, once the user has touched it
  const revalidateEndDate = () => {
    if (getFieldState(endDatePath).isTouched) trigger(endDatePath);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Experience {index + 1}</h3>
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-50 dark:hover:bg-rose-500/10 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Role"
          required
          placeholder="Frontend Developer Intern"
          error={e?.role?.message}
          {...register(`experience.${index}.role`, rules.role)}
        />
        <Input
          label="Company"
          required
          placeholder="Acme Inc."
          error={e?.company?.message}
          {...register(`experience.${index}.company`, rules.company)}
        />
        <Input
          label="Start date"
          type="month"
          required
          max={currentMonth()}
          error={e?.startDate?.message}
          {...register(`experience.${index}.startDate`, { ...rules.startDate, onChange: revalidateEndDate })}
        />
        {currentlyWorking ? (
          <Input label="End date" value="Present" readOnly disabled />
        ) : (
          <Input
            label="End date"
            type="month"
            required
            max={currentMonth()}
            error={e?.endDate?.message}
            {...register(endDatePath, endDateRule(index))}
          />
        )}

        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300 sm:col-span-2">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 accent-violet-600"
            {...register(`experience.${index}.currentlyWorking`, { onChange: revalidateEndDate })}
          />
          I currently work here
        </label>

        <Textarea
          label="Description"
          required
          className="sm:col-span-2"
          maxLength={DESCRIPTION_MAX}
          count={description.trim().length}
          placeholder="Built reusable UI components with React and Tailwind CSS, improving page load time..."
          hint={`At least ${DESCRIPTION_MIN} characters. Describe what you did and the impact.`}
          error={e?.description?.message}
          action={<AiWriteButton />}
          {...register(`experience.${index}.description`, rules.description)}
        />
      </div>
    </div>
  );
}
