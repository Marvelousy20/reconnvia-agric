"use client";

import { Field, Input } from "@/components/ui/field";

export function TableFilter({
  value,
  onChange,
  label = "Filter",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  return (
    <div className="max-w-sm">
      <Field label={label} htmlFor="admin-filter">
        <Input
          id="admin-filter"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </Field>
    </div>
  );
}
