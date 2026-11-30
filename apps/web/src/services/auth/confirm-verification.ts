import { account } from "@/lib/appwrite";
import { reportAccountEvent } from "@/services/notifications/report-account-event";
import type { ConfirmVerificationInput } from "@/types/auth/auth";

export async function confirmVerification({
    userId,
    secret,
}: ConfirmVerificationInput): Promise<void> {
    await account.updateEmailVerification({ userId, secret });
    void reportAccountEvent("email_verified");
}