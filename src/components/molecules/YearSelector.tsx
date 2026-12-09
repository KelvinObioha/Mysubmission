"use client";

import { Button } from "@/components/atoms/Button";
import { SalesYear } from "@/types/sales";

interface YearSelectorProps {
  selectedYear: SalesYear;
  onSelectYear: (year: SalesYear) => void;
}

const YEARS: SalesYear[] = [2024, 2023, 2022];

export function YearSelector({ selectedYear, onSelectYear }: YearSelectorProps) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Select sales year">
      {YEARS.map((year) => (
        <Button
          key={year}
          active={selectedYear === year}
          onClick={() => onSelectYear(year)}
        >
          {year}
        </Button>
      ))}
    </div>
  );
}
