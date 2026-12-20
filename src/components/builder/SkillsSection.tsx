import { useFormContext, useWatch } from "react-hook-form";
import { Wrench } from "lucide-react";
import Input from "../ui/Input";
import FormSection from "./FormSection";
import { parseSkills, rules } from "../../utils/validation";
import type { ResumeFormValues } from "../../types/resume";

export default function SkillsSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ResumeFormValues>();
  const skills = parseSkills(useWatch({ control, name: "skills" }) ?? "");

  return (
    <FormSection icon={Wrench} title="Skills" description="Tools, languages and technologies you know.">
      <Input
        label="Skills"
        required
        placeholder="React, TypeScript, Tailwind CSS, Git"
        hint="Separate skills with commas. Add at least 3."
        error={errors.skills?.message}
        {...register("skills", rules.skills)}
      />

      {skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills preview">
          {skills.map((skill, i) => (
            <li
              key={`${skill}-${i}`}
              className="rounded-full bg-violet-100 dark:bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-700 dark:text-violet-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
    </FormSection>
  );
}
