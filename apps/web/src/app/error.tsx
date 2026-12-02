"use client";

import { useEffect } from "react";

import { ErrorMessage } from "@/components/error/error-message";
import type { ErrorPageProps } from "@/types/error-page";

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorMessage
      titleKey="error.generic.title"
      messageKey="error.generic.message"
      reference={error.digest}
      onRetry={reset}
    />
  );
}