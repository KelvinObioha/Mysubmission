"use client";

import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";

interface ThresholdFilterProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export function ThresholdFilter({ value, onChange, onClear }: ThresholdFilterProps) {
  return (
    <div className="flex items-end gap-2">
      <Input
        id="sales-threshold"
        type="number"
        min={0}
        step={1000}
        label="Min Sales Threshold ($)"
        placeholder="e.g. 50000"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-44"
      />
      {value !== "" && Number(value) > 0 && (
        <Button variant="outline" onClick={onClear}>
          Reset
        </Button>
      )}
    </div>
  );
}
