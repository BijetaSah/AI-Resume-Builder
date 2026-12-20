import { Sparkles } from "lucide-react";

const links = [
  { label: "Features", href: "#features" },
  { label: "GitHub", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500">
            <Sparkles className="h-4 w-4 text-white" />
          </span>
          <span className="text-sm font-semibold text-slate-900">AI Resume Builder</span>
        </a>

        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-slate-600 transition-colors hover:text-violet-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-slate-500">© {year} AI Resume Builder</p>
      </div>
    </footer>
  );
}
