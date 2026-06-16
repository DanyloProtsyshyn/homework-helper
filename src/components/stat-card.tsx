import type { LucideIcon } from "lucide-react";

export function StatCard({ label, value, icon: Icon }: { label: string; value: string | number; icon: LucideIcon }) {
  return (
    <div className="panel">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
          <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-md bg-mint/10 text-mint">
          <Icon size={21} />
        </span>
      </div>
    </div>
  );
}
