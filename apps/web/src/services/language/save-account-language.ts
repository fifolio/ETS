import { account } from "@/lib/appwrite";
import { saveAccountPrefs } from "@/services/account/save-account-prefs";

/**
 * Saves the language on the account, so it is the same on every device.
 * Best effort: it never throws, because the language can be set again in Settings.
 */
export async function saveAccountLanguage(language: string): Promise<void> {
  try {
    const user = await account.get();
    await saveAccountPrefs(
      user.prefs as Parameters<typeof saveAccountPrefs>[0],
      { language },
    );
  } catch {
    // not worth stopping a sign-up for
  }
}