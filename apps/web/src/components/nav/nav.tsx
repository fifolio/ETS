"use client";

import { useAuthStore } from "@/stores/auth/auth-store";
import { useOnboardingStore } from "@/stores/onboarding/onboarding-store";

import { LoggedInLinks } from "./logged-in-links";
import { LoggedOutLinks } from "./logged-out-links";
import { NavBrand } from "./nav-brand";
import { SettingUpLinks } from "./setting-up-links";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";

export function Nav() {
    const user = useAuthStore((state) => state.user);
    const loading = useAuthStore((state) => state.loading);
    const setupComplete = useOnboardingStore((state) => state.status?.complete ?? false);

    if (loading) {
        return (
            <nav>
                <NavBrand />
            </nav>
        );
    }
    if (!user) {
        return (
            <nav>
                <NavBrand /> | <LoggedOutLinks /> <LanguageSwitcher />
            </nav>
        );
    }
    return (
        <nav>
            <NavBrand /> | {setupComplete ? <LoggedInLinks name={user.name} /> : <SettingUpLinks name={user.name} />}{" "}
            <NotificationBell />
        </nav>
    );
}
