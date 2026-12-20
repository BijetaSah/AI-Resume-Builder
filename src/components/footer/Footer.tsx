import { Link } from "react-router";
import { Sparkles } from "lucide-react";
import Container from "../ui/Container";

const linkClass = "text-sm text-slate-600 transition-colors hover:text-violet-600";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <Container className="flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span className="text-sm font-semibold text-slate-900">AI Resume Builder</span>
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

        <p className="text-sm text-slate-500">© {year} AI Resume Builder</p>
      </Container>
    </footer>
  );
}
