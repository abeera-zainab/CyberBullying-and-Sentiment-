import Link from "next/link";
import { cn } from "@/lib/cn";

const links = [
  { href: "/", label: "Home" },
  { href: "/dataset", label: "Dataset" },
  { href: "/eda", label: "EDA" },
  { href: "/preprocessing", label: "Preprocessing" },
  { href: "/features", label: "Feature Engineering" },
  { href: "/models", label: "Models" },
  { href: "/evaluation", label: "Evaluation" },
  { href: "/predict", label: "Live Prediction" },
  { href: "/ml-glossary", label: "About ML" },
];

export function SiteNav({ className }: { className?: string }) {
  return (
    <header className={cn("border-b border-slate-200 bg-white/80 backdrop-blur", className)}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-teal to-ink-900" />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900">Research Portal</div>
            <div className="text-xs text-slate-500">Cyberbullying & Sentiment</div>
          </div>
        </Link>
        <nav className="hidden gap-4 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-slate-700 hover:text-slate-900"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/predict"
          className="rounded-lg bg-ink-900 px-3 py-2 text-sm font-medium text-white hover:bg-ink-800"
        >
          Try Prediction
        </Link>
      </div>
    </header>
  );
}

