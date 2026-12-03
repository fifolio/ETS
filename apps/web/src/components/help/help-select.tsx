import type { HelpSelectProps } from "@/types/help";
import { useTranslation } from "@/hooks/use-translation";

export function HelpSelect({ label, value, options, placeholder, onChange }: HelpSelectProps) {
  const { t } = useTranslation();
  return (
    <label>
      {t(label)}{" "}
      <select value={value} onChange={(event) => onChange(event.target.value)} required>
        {placeholder && <option value="">{t(placeholder)}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label_key ? t(option.label_key) : option.label}
          </option>
        ))}
      </select>
    </label>
  );
}