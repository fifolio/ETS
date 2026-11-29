"use client";

import { Price } from "@/components/billing/price";
import { useTopupAmount } from "@/hooks/use-topup-amount";
import { formatUsd } from "@/lib/topup/format-usd";
import { getPresetCents } from "@/lib/topup/get-preset-cents";
import { getTopupLimits } from "@/lib/topup/get-topup-limits";
import type { TopupPickerProps } from "@/types/topup";

import { TopupPresets } from "./topup-presets";
import { TimeSavedLine } from "../billing/time-saved-line";

export function TopupPicker({ config, onContinue }: TopupPickerProps) {
  const limits = getTopupLimits(config);
  const amount = useTopupAmount(limits);

  return (
    <div>
      <h2>
        <Price amountUsd={amount.cents / 100} />
      </h2>
      <p>{amount.credits} credits</p>
      <input
        type="range"
        aria-label="Top-up amount"
        min={limits.minCents}
        max={limits.maxCents}
        step={limits.stepCents}
        value={amount.cents}
        onChange={(event) => amount.setFromSlider(Number(event.target.value))}
      />
      <p>
        {formatUsd(limits.minCents)} to {formatUsd(limits.maxCents)} USD, in steps of{" "}
        {formatUsd(limits.stepCents)}. Rate: <Price amountUsd={1} /> = {config.credits_per_usd} credits,
        the same on every plan.
      </p>
      <TopupPresets
        presets={getPresetCents(limits)}
        selected={amount.cents}
        onPick={amount.setFromSlider}
      />
      <label>
        Or type an amount in dollars{" "}
        <input
          inputMode="decimal"
          value={amount.text}
          onChange={(event) => amount.setFromText(event.target.value)}
          onBlur={amount.commitText}
        />
      </label>
      {amount.error && <p role="alert">{amount.error}</p>}
      <p>
        You will pay <Price amountUsd={amount.cents / 100} /> for {amount.credits} credits.
      </p>
      <p>
        <TimeSavedLine credits={amount.credits} />
      </p>
      <button
        type="button"
        disabled={Boolean(amount.error)}
        onClick={() => onContinue(amount.cents)}
      >
        Continue to payment
      </button>
    </div>
  );
}
