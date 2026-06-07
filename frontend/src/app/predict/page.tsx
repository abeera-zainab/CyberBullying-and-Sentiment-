"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { predict, type PredictResult } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PredictPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const badge = useMemo(() => {
    if (!result) return null;
    return result.cyberbullying
      ? { label: "Cyberbullying Detected", cls: "bg-red-50 text-red-700 border-red-200" }
      : { label: "Not Detected", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" };
  }, [result]);

  async function onSubmit() {
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      const r = await predict(text);
      setResult(r);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Live Prediction</h2>
        <p className="mt-1 text-sm text-slate-600">
          Enter text to get a cyberbullying prediction, confidence score, and VADER sentiment result.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Input</CardTitle>
          <CardDescription>Report-style results (not a chat UI)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='Example: "You are stupid and useless"'
          />
          <div className="flex items-center gap-3">
            <Button onClick={onSubmit} disabled={loading || text.trim().length === 0}>
              {loading ? "Running..." : "Analyze"}
            </Button>
            {error ? <span className="text-sm text-red-700">{error}</span> : null}
          </div>
        </CardContent>
      </Card>

      {result ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Detection</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {badge ? (
                  <div className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${badge.cls}`}>
                    {badge.label}
                  </div>
                ) : null}
                <div className="text-sm text-slate-600">
                  Confidence reflects the model’s probability for the predicted class.
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Confidence</CardTitle>
              </CardHeader>
              <CardContent className="text-3xl font-semibold text-slate-900">
                {result.confidence.toFixed(1)}%
              </CardContent>
            </Card>
            <Card className="md:col-span-3">
              <CardHeader>
                <CardTitle>Sentiment (VADER)</CardTitle>
                <CardDescription>Positive / Neutral / Negative</CardDescription>
              </CardHeader>
              <CardContent className="text-lg font-semibold text-slate-900">
                {result.sentiment}
              </CardContent>
            </Card>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}

