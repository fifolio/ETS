import type { HoneypotFieldProps } from "@/types/help";
import { useTranslation } from "@/hooks/use-translation";

/** Hidden from people and screen readers: only bots fill it, and then the ticket is dropped. */
export function HoneypotField({ value, onChange }: HoneypotFieldProps) {
  const { t } = useTranslation();
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", height: 0, overflow: "hidden" }}>
      <label>
        {t("app.help.ticket.website")}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}