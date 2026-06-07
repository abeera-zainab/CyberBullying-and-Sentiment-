import { API_BASE } from "@/lib/api";

export function ChartGrid({
  charts,
  cols = 2,
}: {
  charts: string[];
  cols?: 1 | 2 | 3;
}) {
  const grid =
    cols === 1 ? "grid-cols-1" : cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <div className={`grid gap-4 ${grid}`}>
      {charts.map((name) => (
        <figure key={name} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <img
            src={`${API_BASE}/api/charts/${encodeURIComponent(name)}`}
            alt={name}
            className="h-auto w-full"
          />
          <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600">
            {name}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

