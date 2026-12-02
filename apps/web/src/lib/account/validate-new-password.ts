import { MIN_PASSWORD_LENGTH } from "@/constants/password";
import type { MessageDescriptor } from "@/types/i18n";

/** Returns a message for the first problem found, or null when the change can be sent. */
export function validateNewPassword(
    oldPassword: string,
    newPassword: string,
    confirmation: string,
): MessageDescriptor | null {
    if (!oldPassword) {
        return { key: "app.settings.password.currentRequired" };
    }
    if (newPassword.length < MIN_PASSWORD_LENGTH) {
        return { key: "app.settings.password.minLength", params: { min: MIN_PASSWORD_LENGTH } };
    }
    if (newPassword !== confirmation) {
        return { key: "app.settings.password.mismatch" };
    }
    if (newPassword === oldPassword) {
        return { key: "app.settings.password.sameAsCurrent" };
    }
    return null;
}

export function validateResetPassword(password: string, confirmation: string): MessageDescriptor | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { key: "app.settings.password.resetMinLength", params: { min: MIN_PASSWORD_LENGTH } };
  }
  if (password !== confirmation) {
    return { key: "app.settings.password.resetMismatch" };
  }
  return null;
}