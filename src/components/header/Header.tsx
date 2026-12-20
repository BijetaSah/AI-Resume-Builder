import { useEffect, useState } from "react";
import { ArrowRight, LogIn, Menu, Sparkles, X } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import ThemeToggle from "../ui/ThemeToggle";
import { Link, useNavigate } from "react-router";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Close the mobile menu when the viewport grows past the sm breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 print:hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl">
      <Container className="flex h-14 items-center justify-between sm:h-16">
        {/* Brand */}
        <Link to="/" className="group flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 sm:h-9 sm:w-9">
            <Sparkles className="h-4 w-4 text-white sm:h-5 sm:w-5" strokeWidth={2.25} />
          </span>
          <span className="truncate text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
            AI{" "}
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">
              Resume
            </span>{" "}
            Builder
          </span>
        </Link>

        {/* Desktop / tablet actions */}
        <div className="hidden items-center gap-3 sm:flex">
          <ThemeToggle />
          <Button variant="ghost" leftIcon={<LogIn className="h-4 w-4" />}>
            Sign in
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate("/builder")}
            rightIcon={
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            }
          >
            Get Started
          </Button>
        </div>

        {/* Mobile: theme toggle + menu toggle */}
        <div className="flex items-center gap-1 sm:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 dark:text-slate-300 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-all duration-300 ease-out sm:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <Container className="flex flex-col gap-2 border-t border-slate-200/70 dark:border-slate-800/70 py-4">
            <Button
              variant="outline"
              fullWidth
              leftIcon={<LogIn className="h-4 w-4" />}
              onClick={() => setOpen(false)}
            >
              Sign in
            </Button>
            <Button
              variant="primary"
              fullWidth
              rightIcon={
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              }
              onClick={() => {
                setOpen(false);
                navigate("/builder");
              }}
            >
              Get Started
            </Button>
          </Container>
        </div>
      </div>
    </header>
  );
}
