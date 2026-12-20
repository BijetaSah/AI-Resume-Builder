import { Link } from "react-router";
import { Sparkles } from "lucide-react";
import Container from "../ui/Container";

const linkClass = "text-sm text-slate-600 dark:text-slate-400 transition-colors hover:text-violet-600 dark:hover:text-violet-400";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="print:hidden border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70">
      <Container className="flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span className="text-sm font-semibold text-slate-900 dark:text-white">AI Resume Builder</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/#features" className={linkClass}>
            Features
          </Link>
          <Link to="/builder" className={linkClass}>
            Build Resume
          </Link>
          {/* Replace with your repository URL */}
          <a href="#" className={linkClass}>
            GitHub
          </a>
        </nav>

        <p className="text-sm text-slate-500 dark:text-slate-400">© {year} AI Resume Builder</p>
      </Container>
    </footer>
  );
}
