
import type { Metadata } from "next";
import type { MessageKey } from "@/types/i18n";

const siteUrl = "https://github.com/fifolio/ETS"; // later add canonical URL
const authorName = "Firas Dabbabi";
const authorUrl = "https://github.com/fifolio";

export function getSiteMetadata(t: (key: MessageKey) => string): Metadata {
  const siteName = "ETS";
  const siteTitle = t("app.home.title");
  const siteDescription = t("app.home.siteDescription");

  return {
    metadataBase: new URL(siteUrl),

    title: {
      default: siteTitle,
      template: `%s | ${siteName}`,
    },

    description: siteDescription,

    applicationName: siteName,
    authors: [{ name: authorName, url: authorUrl }],
    creator: authorName,
    category: "career",

    keywords: [
      t("app.metadata.keyword.antiAts"),
      t("app.metadata.keyword.jobSearch"),
      t("app.metadata.keyword.cvMatching"),
      t("app.metadata.keyword.resumeMatching"),
      t("app.metadata.keyword.applicantTracking"),
      t("app.metadata.keyword.aiJobSearch"),
      t("app.metadata.keyword.largeLanguageModels"),
      t("app.metadata.keyword.openSource"),
      t("app.metadata.keyword.browserExtension"),
    ],

    openGraph: {
      title: siteTitle,
      description: siteDescription,
      siteName,
      type: "website",
    },
  };
}
