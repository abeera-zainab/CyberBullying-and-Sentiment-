import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const items: Array<{ term: string; desc: string }> = [
  { term: "NLP", desc: "A field of AI that helps computers understand and work with human language." },
  { term: "Tokenization", desc: "Splitting text into smaller pieces (tokens), usually words." },
  { term: "Stopwords", desc: "Very common words (like 'the', 'is') that often add little meaning for modeling." },
  { term: "Lemmatization", desc: "Converting words to their dictionary base form (e.g., 'running' → 'run')." },
  { term: "Bag of Words", desc: "Represents text by counting how often each word appears, ignoring word order." },
  { term: "TF‑IDF", desc: "Weights words by importance: frequent in a text but not frequent across all texts." },
  { term: "Accuracy", desc: "How often the model is correct overall." },
  { term: "Precision", desc: "When the model says 'bullying', how often it is correct." },
  { term: "Recall", desc: "Out of all real bullying texts, how many the model catches." },
  { term: "F1 Score", desc: "A balanced score combining precision and recall." },
  { term: "Logistic Regression", desc: "A strong linear classifier for high‑dimensional text features." },
  { term: "Naive Bayes", desc: "A fast probabilistic classifier often effective for text classification." },
  { term: "Random Forest", desc: "An ensemble of decision trees that can capture non‑linear patterns." }
];

export default function MlGlossaryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">About Machine Learning</h2>
        <p className="mt-1 text-sm text-slate-600">
          Student-friendly explanations used in the research portal.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((it) => (
          <Card key={it.term}>
            <CardHeader>
              <CardTitle>{it.term}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600">{it.desc}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

