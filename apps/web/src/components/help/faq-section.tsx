import { FAQ_ITEMS } from "@/lib/help/faq-items";
import { useTranslation } from "@/hooks/use-translation";

export function FaqSection() {
  const { t } = useTranslation();
  return (
    <section>
      <h2>{t("app.help.faqTitle")}</h2>
      {FAQ_ITEMS.map(({ question, answer }) => (
        <details key={question}>
          <summary>{t(question)}</summary>
          <p>{t(answer)}</p>
        </details>
      ))}
    </section>
  );
}