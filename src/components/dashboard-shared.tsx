import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { cn } from "@/lib/utils";

export function StatCard({ title, value, icon, accent = "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400" }: {
  title: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  accent?: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className={cn("rounded-xl p-3", accent)}>{icon}</div>
        <div>
          <p className="text-sm text-stone-500 dark:text-stone-400">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function BarChart({ data, label }: { data: { date?: string; name?: string; count: number }[]; label?: string }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <Card>
      <CardContent className="p-5">
        {label && <h3 className="mb-4 font-semibold">{label}</h3>}
        <div className="flex h-44 items-end gap-2">
          {data.map((d, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-xs font-medium text-stone-500">{d.count}</span>
              <div
                className="w-full rounded-t-md bg-orange-500 transition-all hover:bg-orange-600"
                style={{ height: `${Math.max(4, (d.count / max) * 140)}px` }}
                title={`${d.date || d.name}: ${d.count}`}
              />
              <span className="w-full truncate text-center text-[10px] text-stone-400" title={d.date || d.name}>
                {(d.date || d.name || "").slice(0, 12)}
              </span>
            </div>
          ))}
          {!data.length && <p className="text-sm text-stone-400">No data yet</p>}
        </div>
      </CardContent>
    </Card>
  );
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-300",
  approved: "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-300",
  accepted: "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-300",
  rejected: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-300",
  cancelled: "bg-stone-200 text-stone-700 border-stone-300 dark:bg-stone-800 dark:text-stone-300",
  inactive: "bg-stone-200 text-stone-700 border-stone-300 dark:bg-stone-800 dark:text-stone-300",
  completed: "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-300",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge className={cn("capitalize", STATUS_STYLES[status] || "")}>{status}</Badge>;
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-stone-300 p-10 text-center dark:border-stone-700">
      <p className="font-semibold">{title}</p>
      {description && <p className="mt-1 text-sm text-stone-500">{description}</p>}
    </div>
  );
}
