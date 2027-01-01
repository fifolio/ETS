import "./globals.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getSiteMetadata } from "@/lib/metadata";
import { AuthInitializer } from "@/components/auth/auth-initializer";
import { SiteFooter } from "@/components/footer/site-footer";
import { Nav } from "@/components/nav/nav";
import { OnboardingInitializer } from "@/components/onboarding/onboarding-initializer";
import { FeedbackInitializer } from "@/components/feedback/feedback-initializer";
import { AppearanceApplier } from "@/components/appearance/appearance-applier";
import { I18nProvider } from "@/components/i18n/i18n-provider";
import { en } from "@/i18n/messages/en";
import { DEFAULT_LANGUAGE } from "@/lib/i18n/constants";
import { getInitialI18n } from "@/i18n/get-initial-i18n";
import { translate } from "@/lib/i18n/translate";
import type { MessageKey } from "@/types/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const initial = await getInitialI18n();
  const t = (key: MessageKey) =>
    translate(key, undefined, initial.language, initial.messages, en);
  return getSiteMetadata(t);
}

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AuthInitializer />
      <AppearanceApplier />
      <OnboardingInitializer />
      <FeedbackInitializer />
      <Nav />
      <hr />
      {children}
      <hr />
      <SiteFooter />
    </>
  );
}

async function LocalizedApp({ children }: { children: React.ReactNode }) {
  const i18n = await getInitialI18n();
  return (
    <I18nProvider
      initialLanguage={i18n.language}
      initialMessages={i18n.messages}
    >
      <AppShell>{children}</AppShell>
    </I18nProvider>
  );
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={DEFAULT_LANGUAGE} dir="ltr" suppressHydrationWarning>
      <body>
        <Suspense
          fallback={
            <I18nProvider
              initialLanguage={DEFAULT_LANGUAGE}
              initialMessages={en}
            >
              <AppShell>{children}</AppShell>
            </I18nProvider>
          }
        >
          <LocalizedApp>{children}</LocalizedApp>
        </Suspense>
      </body>
    </html>
  );
}
