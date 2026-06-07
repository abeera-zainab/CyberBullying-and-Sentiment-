"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartGrid } from "@/components/charts/chart-grid";

export default function EvaluationPage() {
  const [charts, setCharts] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiGet<{ charts: string[] }>("/api/charts")
      .then((d) =>
        setCharts(
          (d.charts || []).filter((c) =>
            [
              "confusion_matrix_lr.png",
              "confusion_matrix_nb.png",
              "confusion_matrix_rf.png",
              "model_comparison.png",
              "class_distribution.png",
            ].includes(c)
          )
        )
      )
      .catch((e) => setError(String(e)));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Evaluation</h2>
        <p className="mt-1 text-sm text-slate-600">
          Confusion matrices and model comparison exported by the notebook.
        </p>
      </div>

      {error ? (
        <Card>
          <CardHeader>
            <CardTitle>Evaluation outputs not available</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">{error}</CardContent>
        </Card>
      ) : null}

      {charts.length ? <ChartGrid charts={charts} cols={2} /> : null}
    </div>
  );
}

