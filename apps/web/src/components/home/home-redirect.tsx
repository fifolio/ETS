"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuthStore } from "@/stores/auth/auth-store";

/** Signed-in users don't need the landing page: their home is the dashboard. */
export function HomeRedirect() {
    const router = useRouter();
    const user = useAuthStore((state) => state.user);
    const loading = useAuthStore((state) => state.loading);

    useEffect(() => {
        if (!loading && user) {
            router.replace("/dash");
        }
    }, [loading, user, router]);

    return null;
}
