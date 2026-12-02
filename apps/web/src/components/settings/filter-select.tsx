import type { FilterSelectProps } from "@/types/history-filters";
import { useTranslation } from "@/hooks/use-translation";

export function FilterSelect<T extends string>({ label, value, options, onChange }: FilterSelectProps<T>) {
  const { t } = useTranslation();
  return (
    <label>
      {t(label)}{" "}
      <select value={value} onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {t(option.label)}
          </option>
        ))}
      </select>
    </label>
  );
}