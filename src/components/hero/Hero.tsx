import { ArrowRight, CheckCircle2, Sparkles, Wand2 } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { useNavigate } from "react-router";

const highlights = ["Simple step-by-step editor", "AI writing suggestions", "Download as PDF"];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-violet-400/20 blur-3xl sm:left-1/4 dark:bg-violet-600/20" />
        <div className="absolute top-20 right-0 h-80 w-80 rounded-full bg-fuchsia-400/20 blur-3xl dark:bg-fuchsia-600/15" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/15" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-40 dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <Container className="grid items-center gap-12 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-2 lg:gap-16 lg:pt-24 lg:pb-32">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 dark:border-violet-500/30 bg-white/80 dark:bg-slate-900/80 px-3 py-1 text-xs font-medium text-violet-700 dark:text-violet-300 shadow-sm backdrop-blur sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by AI
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Build your resume{" "}
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">
              with AI
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg lg:mx-0">
            Fill in your details, let AI help you polish your summary and bullet points, and
            download a clean, professional resume.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => navigate("/builder")}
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
              onClick={() =>
                document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Features
            </Button>
          </div>

          <ul className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-4 -z-10 rotate-3 rounded-3xl bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500 opacity-20 blur-2xl" />

          {/* Resume mockup */}
          <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl shadow-violet-500/10 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 shrink-0 rounded-full bg-linear-to-br from-indigo-500 to-fuchsia-500" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-2/3 rounded-full bg-slate-800 dark:bg-slate-200" />
                <div className="h-2.5 w-1/2 rounded-full bg-violet-300 dark:bg-violet-400/60" />
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-11/12 rounded-full bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200 dark:bg-slate-700" />
            </div>

            {[0, 1].map((block) => (
              <div key={block} className="mt-6">
                <div className="h-2.5 w-1/3 rounded-full bg-slate-700 dark:bg-slate-300" />
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <div className="h-2 w-5/6 rounded-full bg-slate-200 dark:bg-slate-700" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <div className="h-2 w-3/4 rounded-full bg-slate-200 dark:bg-slate-700" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <div className="h-2 w-2/3 rounded-full bg-slate-200 dark:bg-slate-700" />
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-6 flex flex-wrap gap-2">
              {["w-14", "w-20", "w-16", "w-12"].map((w) => (
                <span key={w} className={`h-5 ${w} rounded-full bg-violet-100 dark:bg-violet-500/15`} />
              ))}
            </div>
          </div>

          {/* Floating: AI suggestion */}
          <div className="absolute -bottom-6 left-4 max-w-[15rem] rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-4 shadow-xl backdrop-blur sm:left-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 to-fuchsia-500">
                <Wand2 className="h-4 w-4 text-white" />
              </span>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">AI Suggestion</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              "Built a responsive dashboard using{" "}
              <span className="font-semibold text-violet-600 dark:text-violet-400">React and TypeScript</span>"
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
