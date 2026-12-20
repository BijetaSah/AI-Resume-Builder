import { Download, Eye, LayoutTemplate, type LucideIcon, Wand2 } from "lucide-react";
import Container from "../ui/Container";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
};

const features: Feature[] = [
  {
    icon: Wand2,
    title: "AI Writing Help",
    description: "Get suggestions to improve your summary and rewrite bullet points more clearly.",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    icon: Eye,
    title: "Live Preview",
    description: "See your resume update in real time as you fill in each section.",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: LayoutTemplate,
    title: "Clean Templates",
    description: "Pick a simple, professional layout that is easy for recruiters to read.",
    gradient: "from-sky-500 to-indigo-500",
  },
  {
    icon: Download,
    title: "PDF Download",
    description: "Download your finished resume as a PDF, ready to send with applications.",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-violet-100 dark:bg-violet-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-violet-700 dark:text-violet-300 uppercase sm:text-sm">
            Features
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need to{" "}
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">
              build your resume
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            A simple set of tools to write, preview and download your resume in one place.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description, gradient }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 dark:hover:border-violet-500/40 hover:shadow-lg"
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br ${gradient} shadow-md transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className="h-5 w-5 text-white" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
