"use client";

import { Badge } from "@/components/atoms/Badge";
import { ThresholdFilter } from "@/components/molecules/ThresholdFilter";
import { YearSelector } from "@/components/molecules/YearSelector";
import { SalesYear } from "@/types/sales";

interface DashboardHeaderProps {
  selectedYear: SalesYear;
  onSelectYear: (year: SalesYear) => void;
  thresholdInput: string;
  onThresholdChange: (value: string) => void;
  onThresholdClear: () => void;
}

export function DashboardHeader({
  selectedYear,
  onSelectYear,
  thresholdInput,
  onThresholdChange,
  onThresholdClear,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Retail Sales Dashboard
          </h1>
          <Badge tone="emerald">2022 – 2024</Badge>
        </div>
        <p className="text-sm text-slate-600">
          Annual sales performance inspired by Kaggle retail datasets, built with Atomic Design.
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-600">Sales Year</span>
          <YearSelector selectedYear={selectedYear} onSelectYear={onSelectYear} />
        </div>
        <ThresholdFilter
          value={thresholdInput}
          onChange={onThresholdChange}
          onClear={onThresholdClear}
        />
      </div>
    </header>
  );
}
