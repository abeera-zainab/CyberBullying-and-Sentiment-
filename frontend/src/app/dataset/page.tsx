"use client";

import { useEffect, useMemo, useState } from "react";
import { apiGet } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DatasetStats = {
  rows?: number;
  columns?: string[];
  class_counts?: Record<string, number>;
  missing_values?: Record<string, number>;
};

export default function DatasetPage() {
  const [stats, setStats] = useState<DatasetStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiGet<DatasetStats>("/api/dataset/stats")
      .then(setStats)
      .catch((e) => setError(String(e)));
  }, []);

  const classRows = useMemo(() => {
    const cc = stats?.class_counts || {};
    return Object.entries(cc).map(([k, v]) => ({ label: k, count: v }));
  }, [stats]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Dataset</h2>
        <p className="mt-1 text-sm text-slate-600">
          This page reads notebook-exported dataset statistics from the backend.
        </p>
      </div>

      {error ? (
        <Card>
          <CardHeader>
            <CardTitle>Backend not ready</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            {error}
            <div className="mt-3">
              Run the notebook to export <code className="rounded bg-slate-100 px-1">outputs/dataset_stats.json</code>.
            </div>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Records</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold text-slate-900">
            {stats?.rows?.toLocaleString?.() ?? "—"}
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Columns</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-700">
            {(stats?.columns || []).length ? (
              <div className="flex flex-wrap gap-2">
                {stats!.columns!.map((c) => (
                  <span key={c} className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs">
                    {c}
                  </span>
                ))}
              </div>
            ) : (
              "—"
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Class distribution (oh_label)</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-700">
          {classRows.length ? (
            <ul className="space-y-2">
              {classRows.map((r) => (
                <li key={r.label} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                  <span className="font-medium text-slate-900">{r.label}</span>
                  <span className="text-slate-600">{r.count.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          ) : (
            "—"
          )}
        </CardContent>
      </Card>
    </div>
  );
}

