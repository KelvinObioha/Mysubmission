import { Card } from "@/components/atoms/Card";

interface StatCardProps {
  label: string;
  value: string;
  helper?: string;
}

export function StatCard({ label, value, helper }: StatCardProps) {
  return (
    <Card className="flex flex-col gap-1">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <span className="text-2xl font-bold text-slate-900">{value}</span>
      {helper && <span className="text-xs text-slate-500">{helper}</span>}
    </Card>
  );
}
