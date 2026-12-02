import type { PagerProps } from "@/types/pagination";
import { useTranslation } from "@/hooks/use-translation";

export function Pager({ page, totalPages, onPage }: PagerProps) {
  const { t } = useTranslation();
  return (
    <p>
      <button type="button" onClick={() => onPage(page - 1)} disabled={page <= 1}>
        {t("app.settings.pager.previous")}
      </button>{" "}
      <button type="button" onClick={() => onPage(page + 1)} disabled={page >= totalPages}>
        {t("app.settings.pager.next")}
      </button>
    </p>
  );
}