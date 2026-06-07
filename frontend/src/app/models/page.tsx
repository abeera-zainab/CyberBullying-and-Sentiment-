"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Metrics = {
  best_model: string;
  table: Array<{
    "Model Name"?: string;
    Accuracy?: number;
    Precision?: number;
    Recall?: number;
    "F1 Score"?: number;
    [k: string]: unknown;
  }>;
};

export default function ModelsPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiGet<Metrics>("/api/metrics")
      .then(setMetrics)
      .catch((e) => setError(String(e)));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Models</h2>
        <p className="mt-1 text-sm text-slate-600">
          Performance metrics exported by the notebook.
        </p>
      </div>

      {error ? (
        <Card>
          <CardHeader>
            <CardTitle>Metrics not available</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">{error}</CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Best model</CardTitle>
          <CardDescription>Selected by the notebook’s evaluation logic</CardDescription>
        </CardHeader>
        <CardContent className="text-lg font-semibold text-slate-900">
          {metrics?.best_model ?? "—"}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {(metrics?.table || []).map((row, idx) => (
          <Card key={idx}>
            <CardHeader>
              <CardTitle>{(row["Model Name"] as string) ?? `Model ${idx + 1}`}</CardTitle>
              <CardDescription>Accuracy / Precision / Recall / F1</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Accuracy</span>
                <span className="font-medium text-slate-900">{formatNum(row.Accuracy)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Precision</span>
                <span className="font-medium text-slate-900">{formatNum(row.Precision)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Recall</span>
                <span className="font-medium text-slate-900">{formatNum(row.Recall)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">F1</span>
                <span className="font-medium text-slate-900">{formatNum((row["F1 Score"] as number) ?? undefined)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function formatNum(v: number | undefined) {
  if (typeof v !== "number") return "—";
  return v.toFixed(3);
}

