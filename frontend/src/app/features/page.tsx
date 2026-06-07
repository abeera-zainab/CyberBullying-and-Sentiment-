import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeaturesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Feature Engineering</h2>
        <p className="mt-1 text-sm text-slate-600">
          The notebook compares Bag of Words and TF‑IDF and reports vocabulary size and matrix shapes.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Bag of Words (CountVectorizer)</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Represents each document as word-frequency counts. Simple baseline, but common words can dominate.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>TF‑IDF (TfidfVectorizer)</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Weights words by importance across the corpus, highlighting discriminative terms useful for cyberbullying signals.
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Notebook-first outputs</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          If you want this page to show exact numbers, export them from the notebook into{" "}
          <code className="rounded bg-slate-100 px-1">outputs/metrics.json</code> or a dedicated JSON file.
        </CardContent>
      </Card>
    </div>
  );
}

