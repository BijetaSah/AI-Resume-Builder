import { ArrowRight, CheckCircle2, FileText, PlayCircle, Sparkles, Star, Wand2 } from "lucide-react";
import Button from "../ui/Button";

const highlights = ["ATS-friendly templates", "AI-written bullet points", "Export to PDF in one click"];

const avatars = [
  "from-amber-400 to-orange-500",
  "from-sky-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-rose-400 to-pink-500",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-violet-400/20 blur-3xl sm:left-1/4" />
        <div className="absolute top-20 right-0 h-80 w-80 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-24 lg:pb-32">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1 text-xs font-medium text-violet-700 shadow-sm backdrop-blur sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by AI
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Build a resume that{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              gets you hired
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            Create a polished, professional resume in minutes. Our AI writes impactful content,
            tailors it to every job, and makes sure it passes applicant tracking systems.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              rightIcon={
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
              }
            >
              Build My Resume
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              leftIcon={<PlayCircle className="h-5 w-5" />}
            >
              See How It Works
            </Button>
          </div>

          <ul className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>

          {/* Social proof */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <div className="flex -space-x-2">
              {avatars.map((gradient, i) => (
                <span
                  key={gradient}
                  className={`h-9 w-9 rounded-full bg-gradient-to-br ${gradient} ring-2 ring-white`}
                  style={{ zIndex: avatars.length - i }}
                />
              ))}
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center gap-0.5 sm:justify-start">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-0.5 text-sm text-slate-600">
                Loved by <span className="font-semibold text-slate-900">10,000+</span> job seekers
              </p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-4 -z-10 rotate-3 rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 opacity-20 blur-2xl" />

          {/* Resume mockup */}
          <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-violet-500/10 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-2/3 rounded-full bg-slate-800" />
                <div className="h-2.5 w-1/2 rounded-full bg-violet-300" />
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-11/12 rounded-full bg-slate-200" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
            </div>

            {[0, 1].map((block) => (
              <div key={block} className="mt-6">
                <div className="h-2.5 w-1/3 rounded-full bg-slate-700" />
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <div className="h-2 w-5/6 rounded-full bg-slate-200" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <div className="h-2 w-3/4 rounded-full bg-slate-200" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <div className="h-2 w-2/3 rounded-full bg-slate-200" />
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-6 flex flex-wrap gap-2">
              {["w-14", "w-20", "w-16", "w-12"].map((w) => (
                <span key={w} className={`h-5 ${w} rounded-full bg-violet-100`} />
              ))}
            </div>
          </div>

          {/* Floating: ATS score */}
          <div className="absolute -top-5 -right-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
            <div className="relative flex h-11 w-11 items-center justify-center">
              <svg viewBox="0 0 36 36" className="h-11 w-11 -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#ede9fe" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="url(#ats)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="97.4"
                  strokeDashoffset="5.8"
                />
                <defs>
                  <linearGradient id="ats" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#d946ef" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute text-xs font-bold text-slate-900">94</span>
            </div>
            <div>
              <p className="text-xs text-slate-500">ATS Score</p>
              <p className="text-sm font-semibold text-slate-900">Excellent</p>
            </div>
          </div>

          {/* Floating: AI suggestion */}
          <div className="absolute -bottom-6 -left-2 max-w-[15rem] rounded-xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:-left-8">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500">
                <Wand2 className="h-4 w-4 text-white" />
              </span>
              <p className="text-sm font-semibold text-slate-900">AI Suggestion</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              "Led a team of 6 to ship a feature that grew revenue by{" "}
              <span className="font-semibold text-violet-600">32%</span>"
            </p>
          </div>

          {/* Floating: template chip */}
          <div className="absolute top-1/2 -right-3 hidden items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-lg backdrop-blur sm:flex lg:-right-8">
            <FileText className="h-3.5 w-3.5 text-violet-600" />
            Modern template
          </div>
        </div>
      </div>
    </section>
  );
}
