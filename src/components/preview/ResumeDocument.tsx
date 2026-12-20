import type { ReactNode } from "react";
import { Globe, Link2, Mail, MapPin, Phone } from "lucide-react";
import type { ResumeFormValues } from "../../types/resume";
import { displayUrl, formatMonth, toBullets, toHref } from "../../utils/format";
import { parseSkills } from "../../utils/validation";

/*
 * The resume "paper". It stays white with dark text in both themes, like a real
 * document, and is what gets printed / saved as PDF.
 */
export default function ResumeDocument({ data }: { data: ResumeFormValues }) {
  const { personal, summary } = data;
  const skills = parseSkills(data.skills);
  const experience = data.experience.filter((e) => e.role.trim() || e.company.trim());
  const education = data.education.filter((e) => e.degree.trim() || e.institution.trim());

  const contacts: { icon: typeof Mail; label: string; href?: string }[] = [
    personal.email && { icon: Mail, label: personal.email, href: `mailto:${personal.email}` },
    personal.phone && { icon: Phone, label: personal.phone, href: `tel:${personal.phone.replace(/[^\d+]/g, "")}` },
    personal.location && { icon: MapPin, label: personal.location },
    personal.linkedin && { icon: Link2, label: displayUrl(personal.linkedin), href: toHref(personal.linkedin) },
    personal.portfolio && { icon: Globe, label: displayUrl(personal.portfolio), href: toHref(personal.portfolio) },
  ].filter((c): c is { icon: typeof Mail; label: string; href?: string } => Boolean(c));

  return (
    <article className="mx-auto w-full max-w-[210mm] bg-white px-6 py-8 text-slate-800 shadow-xl ring-1 ring-slate-200 sm:px-12 sm:py-12 dark:ring-slate-700 print:max-w-none print:px-0 print:py-0 print:shadow-none print:ring-0">
      {/* Header */}
      <header className="border-b-2 border-violet-600 pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {personal.fullName || "Your Name"}
        </h1>
        {personal.jobTitle && <p className="mt-1 text-lg font-medium text-violet-700">{personal.jobTitle}</p>}

        {contacts.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-600">
            {contacts.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex min-w-0 items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 shrink-0 text-violet-600" />
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer" className="truncate hover:text-violet-700 hover:underline">
                    {label}
                  </a>
                ) : (
                  <span className="truncate">{label}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </header>

      {summary.trim() && (
        <Section title="Summary">
          <p className="text-sm leading-relaxed whitespace-pre-line">{summary.trim()}</p>
        </Section>
      )}

      {experience.length > 0 && (
        <Section title="Experience">
          <div className="space-y-5">
            {experience.map((job, i) => {
              const bullets = toBullets(job.description);
              const end = job.currentlyWorking ? "Present" : job.endDate && formatMonth(job.endDate);
              return (
                <div key={i} className="break-inside-avoid">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-semibold text-slate-900">
                      {job.role}
                      {job.company && <span className="font-normal text-slate-600"> · {job.company}</span>}
                    </h3>
                    {job.startDate && (
                      <p className="shrink-0 text-xs font-medium text-slate-500">
                        {formatMonth(job.startDate)}
                        {end && ` – ${end}`}
                      </p>
                    )}
                  </div>
                  {bullets.length > 1 ? (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-violet-500">
                      {bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    bullets[0] && <p className="mt-2 text-sm leading-relaxed">{bullets[0]}</p>
                  )}
                </div>
              );
            })}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education">
          <div className="space-y-3">
            {education.map((ed, i) => (
              <div
                key={i}
                className="flex break-inside-avoid flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div>
                  <h3 className="font-semibold text-slate-900">{ed.degree}</h3>
                  {ed.institution && <p className="text-sm text-slate-600">{ed.institution}</p>}
                </div>
                {(ed.startYear || ed.endYear) && (
                  <p className="shrink-0 text-xs font-medium text-slate-500">
                    {[ed.startYear, ed.endYear].filter(Boolean).join(" – ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Skills">
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <li key={`${skill}-${i}`} className="rounded-md bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-800 print:border print:border-violet-200">
                {skill}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="mb-3 text-xs font-bold tracking-[0.15em] text-violet-700 uppercase">{title}</h2>
      {children}
    </section>
  );
}
