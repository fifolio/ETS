import type { TicketReceiptViewProps } from "@/types/help";
import { useTranslation } from "@/hooks/use-translation";

export function TicketReceiptView({ receipt, loggedIn, onAnother }: TicketReceiptViewProps) {
  const { t } = useTranslation();
  return (
    <div role="status">
      <h3>{t("app.help.ticket.received")}</h3>
      <p>
        {t("app.help.ticket.reference")} <strong>{receipt.reference}</strong>.
      </p>
      {receipt.email && <p>{t("app.help.ticket.replyNotice", { email: receipt.email })}</p>}
      <p>
        {t(loggedIn ? "app.help.ticket.followNotice" : "app.help.ticket.emailNotice")}
      </p>
      <button type="button" onClick={onAnother}>
        {t("app.help.ticket.sendAnother")}
      </button>
    </div>
  );
}