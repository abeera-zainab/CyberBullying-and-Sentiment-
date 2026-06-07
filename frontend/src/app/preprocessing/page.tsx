import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  { title: "Raw text", desc: "Original social media text containing URLs, mentions, emojis, punctuation, and casing noise." },
  { title: "Lowercasing", desc: "Standardizes tokens so 'Hate' and 'hate' become the same feature." },
  { title: "Stopword removal", desc: "Removes common words that add little meaning (e.g., 'the', 'is')." },
  { title: "Lemmatization", desc: "Converts words to dictionary form (e.g., 'running' → 'run')." },
  { title: "Clean text", desc: "Final cleaned tokens used for vectorization (BoW / TF‑IDF) and modeling." },
];

export default function PreprocessingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Data Preprocessing</h2>
        <p className="mt-1 text-sm text-slate-600">
          The notebook performs the full cleaning pipeline and can export before/after examples for this page.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((s) => (
          <Card key={s.title}>
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600">{s.desc}</CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Note</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          For a fully dynamic visualization, export a JSON file from the notebook (e.g.{" "}
          <code className="rounded bg-slate-100 px-1">outputs/preprocessing_examples.json</code>) and render it here.
        </CardContent>
      </Card>
    </div>
  );
}

