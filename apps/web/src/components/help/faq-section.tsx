import { FAQ_ITEMS } from "@/lib/help/faq-items";

export function FaqSection() {
  return (
    <section>
      <h2>Common questions</h2>
      {FAQ_ITEMS.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}