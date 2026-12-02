import type { Metadata } from "next";

import { HelpPageContent } from "@/components/help/help-page-content";
import { getInitialI18n } from "@/i18n/get-initial-i18n";
import { en } from "@/i18n/messages/en";
import { translate } from "@/lib/i18n/translate";

export async function generateMetadata(): Promise<Metadata> {
  const initial = await getInitialI18n();
  return {
    title: translate("app.home.helpTitle", undefined, initial.language, initial.messages, en),
  };
}

export default function HelpPage() {
  return <HelpPageContent />;
}