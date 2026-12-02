import { describe, expect, it } from "vitest";

import { en } from "@/i18n/messages/en";
import { fr } from "@/i18n/messages/fr";
import { describeNotificationMessage } from "@/lib/notifications/describe-notification-message";
import { translate } from "@/lib/i18n/translate";
import type { TranslateFunction } from "@/types/i18n";

const frenchTranslate: TranslateFunction = (key, params) => translate(key, params, "fr", fr, en);
const englishTranslate: TranslateFunction = (key, params) => translate(key, params, "en", en, en);

describe("describeNotificationMessage", () => {
  it("translates a notification and preserves its formatted details", () => {
    const message = describeNotificationMessage(
      "payment_confirmed",
      "Payment of $5.00 confirmed: 40 credits added.",
      frenchTranslate,
    );

    expect(message).toBe("Paiement de $5.00 confirmé : 40 crédits ajoutés.");
  });

  it("extracts values containing punctuation without treating them as template syntax", () => {
    const message = describeNotificationMessage(
      "evaluation_completed",
      "Evaluated R&D: Engineer (L2): smash. 1 credit used.",
      frenchTranslate,
    );

    expect(message).toBe(
      "Offre évaluée : R&D: Engineer (L2) — À postuler. 1 crédit utilisé.",
    );
  });

  it("translates reason and refund details too", () => {
    expect(describeNotificationMessage(
      "payment_not_applied",
      "A payment could not be applied (the amount was lower than expected). If you were charged, contact support.",
      frenchTranslate,
    )).toBe(
      "Un paiement n'a pas pu être appliqué (le montant était inférieur au montant attendu). Si vous avez été débité, contactez l'assistance.",
    );
    expect(describeNotificationMessage(
      "refund_processed",
      "A refund of $5.00 was processed. 10 unused credits were removed.",
      frenchTranslate,
    )).toBe("Un remboursement de $5.00 a été effectué. 10 crédits inutilisés ont été retirés.");
  });

  it("uses localized copy for unknown or mismatched notification content", () => {
    expect(describeNotificationMessage("unknown", "English text", frenchTranslate)).toBe("Vous avez une nouvelle notification.");
    expect(describeNotificationMessage("cv_uploaded", "Unexpected text", frenchTranslate)).toBe("Vous avez une nouvelle notification.");
  });

  it("still formats messages in English", () => {
    expect(describeNotificationMessage("credits_low", "You have 2 credits left.", englishTranslate)).toBe(
      "You have 2 credits left.",
    );
  });
});
