import {
  Download,
  LayoutTemplate,
  type LucideIcon,
  ScanSearch,
  ShieldCheck,
  Target,
  Wand2,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  glow: string;
};

const features: Feature[] = [
  {
    icon: Wand2,
    title: "AI Content Writer",
    description:
      "Turn rough notes into sharp, results-driven bullet points. Our AI suggests strong action verbs and measurable impact.",
    gradient: "from-indigo-500 to-violet-500",
    glow: "group-hover:shadow-indigo-500/20",
  },
  {
    icon: ScanSearch,
    title: "ATS Optimization",
    description:
      "Get a real-time ATS score and fix formatting or keyword gaps so your resume reaches a human recruiter.",
    gradient: "from-violet-500 to-fuchsia-500",
    glow: "group-hover:shadow-violet-500/20",
  },
  {
    icon: Target,
    title: "Job-Tailored Resumes",
    description:
      "Paste a job description and instantly tailor your resume to match the skills and keywords employers want.",
    gradient: "from-fuchsia-500 to-pink-500",
    glow: "group-hover:shadow-fuchsia-500/20",
  },
  {
    icon: LayoutTemplate,
    title: "Professional Templates",
    description:
      "Choose from modern, recruiter-approved templates designed for every industry and experience level.",
    gradient: "from-sky-500 to-indigo-500",
    glow: "group-hover:shadow-sky-500/20",
  },
  {
    icon: Download,
    title: "One-Click Export",
    description:
      "Download a pixel-perfect PDF or share a live link. Your formatting stays flawless everywhere.",
    gradient: "from-emerald-500 to-teal-500",
    glow: "group-hover:shadow-emerald-500/20",
  },
  {
    icon: ShieldCheck,
    title: "Private & Secure",
    description:
      "Your data is encrypted and never shared. You stay in full control of your personal information.",
    gradient: "from-amber-500 to-orange-500",
    glow: "group-hover:shadow-amber-500/20",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold tracking-wide text-violet-700 uppercase sm:text-sm">
            Features
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              stand out
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Powerful AI tools that take the guesswork out of resume writing, so you can focus on
            landing interviews.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description, gradient, glow }) => (
            <div
              key={title}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl sm:p-8 ${glow}`}
            >
              {/* Hover wash */}
              <div
                aria-hidden
                className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${gradient} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
              />

              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
              >
                <Icon className="h-6 w-6 text-white" strokeWidth={2} />
              </span>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
