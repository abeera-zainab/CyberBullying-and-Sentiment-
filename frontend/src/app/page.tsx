import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 md:grid-cols-2 md:p-10">
        <div className="space-y-4">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
            University Research Dashboard
          </div>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Cyberbullying Detection & Sentiment Analysis
          </h1>
          <p className="text-pretty text-slate-600">
            A notebook-driven NLP research platform that combines EDA, feature engineering, model evaluation,
            and real-time prediction—presented as a professional analytics portal.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/eda">
              <Button variant="secondary">Explore EDA</Button>
            </Link>
            <Link href="/predict">
              <Button>Live Prediction</Button>
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/20 via-white to-ink-900/10" />
          <div className="relative p-8">
            <div className="text-sm font-medium text-slate-700">Notebook-generated insights</div>
            <div className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              EDA • Models • Evaluation
            </div>
            <div className="mt-3 text-sm text-slate-600">
              Run <code className="rounded bg-slate-100 px-1">cyber_bullying.ipynb</code> to export charts into{" "}
              <code className="rounded bg-slate-100 px-1">outputs/</code>.
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {["Class Distribution", "Word Cloud", "Confusion Matrix"].map((t) => (
                <div key={t} className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-xs text-slate-700">
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Objective</CardTitle>
            <CardDescription>Identify harmful language at scale</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Detect cyberbullying content using classical NLP features (BoW/TF‑IDF) and supervised ML models.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Methodology</CardTitle>
            <CardDescription>Notebook is the ML source of truth</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            The notebook performs dataset download, EDA, cleaning, training, evaluation, and exports charts/models
            used by the backend and frontend.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Outputs</CardTitle>
            <CardDescription>Reproducible artifacts</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Charts saved to <code className="rounded bg-slate-100 px-1">outputs/</code> and the best model saved to{" "}
            <code className="rounded bg-slate-100 px-1">saved_models/</code>.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

