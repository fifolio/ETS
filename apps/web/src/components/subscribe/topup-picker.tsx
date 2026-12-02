"use client";

import { Price } from "@/components/billing/price";
import { useTopupAmount } from "@/hooks/use-topup-amount";
import { useTranslation } from "@/hooks/use-translation";
import { useUserCurrency } from "@/hooks/use-user-currency";
import { describePrice } from "@/lib/currency/describe-price";
import { formatUsd } from "@/lib/topup/format-usd";
import { getPresetCents } from "@/lib/topup/get-preset-cents";
import { getTopupLimits } from "@/lib/topup/get-topup-limits";
import type { TopupPickerProps } from "@/types/topup";

import { TopupPresets } from "./topup-presets";
import { TimeSavedLine } from "../billing/time-saved-line";
import { LocalizedText } from "../i18n/localized-text";
import { resolveUserMessage } from "@/lib/i18n/resolve-user-message";

export function TopupPicker({ config, onContinue }: TopupPickerProps) {
  const { t } = useTranslation();
  const currency = useUserCurrency();
  const limits = getTopupLimits(config);
  const amount = useTopupAmount(limits);

  return (
    <div>
      <h2>
        <Price amountUsd={amount.cents / 100} />
      </h2>
      <p>{amount.credits} {t("app.common.credits")}</p>
      <input
        type="range"
        aria-label={t("app.topup.amountLabel")}
        min={limits.minCents}
        max={limits.maxCents}
        step={limits.stepCents}
        value={amount.cents}
        onChange={(event) => amount.setFromSlider(Number(event.target.value))}
      />
      <p>
        {t("app.topup.rateExplanation", {
          min: formatUsd(limits.minCents),
          max: formatUsd(limits.maxCents),
          step: formatUsd(limits.stepCents),
          price: resolveUserMessage(describePrice(1, currency).main, t),
          credits: config.credits_per_usd,
        })}
      </p>
      <TopupPresets
        presets={getPresetCents(limits)}
        selected={amount.cents}
        onPick={amount.setFromSlider}
      />
      <label>
        {t("app.topup.amountInput")}{" "}
        <input
          inputMode="decimal"
          value={amount.text}
          onChange={(event) => amount.setFromText(event.target.value)}
          onBlur={amount.commitText}
        />
      </label>
      {amount.error && <p role="alert"><LocalizedText message={amount.error} /></p>}
      <p>
        {t("app.topup.youWillPayPrefix")} <Price amountUsd={amount.cents / 100} />{" "}
        {t("app.topup.youWillPaySuffix", { credits: amount.credits })}
      </p>
      <p>
        <TimeSavedLine credits={amount.credits} />
      </p>
      <button
        type="button"
        disabled={Boolean(amount.error)}
        onClick={() => onContinue(amount.cents)}
      >
        {t("app.topup.continue")}
      </button>
    </div>
  );
}
