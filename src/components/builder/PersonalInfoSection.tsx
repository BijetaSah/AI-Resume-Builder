import { useFormContext } from "react-hook-form";
import { User } from "lucide-react";
import Input from "../ui/Input";
import FormSection from "./FormSection";
import { rules } from "../../utils/validation";
import type { ResumeFormValues } from "../../types/resume";

export default function PersonalInfoSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ResumeFormValues>();
  const e = errors.personal;

  return (
    <FormSection icon={User} title="Personal Information" description="How recruiters will contact you.">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Full name"
          required
          placeholder="Jane Doe"
          autoComplete="name"
          error={e?.fullName?.message}
          {...register("personal.fullName", rules.fullName)}
        />
        <Input
          label="Job title"
          required
          placeholder="Frontend Developer"
          autoComplete="organization-title"
          error={e?.jobTitle?.message}
          {...register("personal.jobTitle", rules.jobTitle)}
        />
        <Input
          label="Email"
          type="email"
          required
          placeholder="jane@example.com"
          autoComplete="email"
          error={e?.email?.message}
          {...register("personal.email", rules.email)}
        />
        <Input
          label="Phone"
          type="tel"
          required
          placeholder="+91 98765 43210"
          autoComplete="tel"
          error={e?.phone?.message}
          {...register("personal.phone", rules.phone)}
        />
        <Input
          label="Location"
          required
          placeholder="Bengaluru, India"
          autoComplete="address-level2"
          error={e?.location?.message}
          {...register("personal.location", rules.location)}
        />
        <Input
          label="LinkedIn"
          placeholder="linkedin.com/in/jane-doe"
          hint="Optional"
          error={e?.linkedin?.message}
          {...register("personal.linkedin", rules.optionalUrl)}
        />
        <Input
          label="Portfolio / GitHub"
          placeholder="github.com/jane-doe"
          hint="Optional"
          className="sm:col-span-2"
          error={e?.portfolio?.message}
          {...register("personal.portfolio", rules.optionalUrl)}
        />
      </div>
    </FormSection>
  );
}
