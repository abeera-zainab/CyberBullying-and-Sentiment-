import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/nav/site-nav";

export const metadata: Metadata = {
  title: "Cyberbullying Research Portal",
  description: "Notebook-driven cyberbullying detection and sentiment analysis dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <div>Final Year Project • Research Dashboard</div>
            <div className="text-slate-500">
              Notebook-first ML • FastAPI • Next.js
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

