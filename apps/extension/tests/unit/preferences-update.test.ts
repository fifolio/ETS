import { beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("~lib/messaging/send-to-background", () => ({ sendToBackground: vi.fn() }))
vi.mock("~lib/events/announce", () => ({ announce: vi.fn() }))

import { PREFERENCES_CHANGED_EVENT } from "~constants/page-events"
import { announce } from "~lib/events/announce"
import { sendToBackground } from "~lib/messaging/send-to-background"
import { useLocaleStore } from "~stores/locale/locale-store"
import { usePreferencesStore } from "~stores/preferences/preferences-store"

const send = vi.mocked(sendToBackground)

beforeEach(() => {
  vi.clearAllMocks()
  usePreferencesStore.setState({ autoEvaluate: false, theme: "light", direction: "ltr" })
  useLocaleStore.setState({ language: "en" })
})

describe("preferences update", () => {
  it("applies a change at once and keeps what the API confirms", async () => {
    send.mockResolvedValue({
      ok: true,
      data: { language: "en", direction: "ltr", theme: "light", autoEvaluate: true }
    })
    const pending = usePreferencesStore.getState().update({ autoEvaluate: true })
    expect(usePreferencesStore.getState().autoEvaluate).toBe(true) // before the answer arrives
    expect(await pending).toBe(true)
    expect(announce).toHaveBeenCalledWith(PREFERENCES_CHANGED_EVENT)
  })

  it("puts everything back when saving fails", async () => {
    send.mockResolvedValue({ ok: false, error: "unreachable" })
    const pending = usePreferencesStore.getState().update({ theme: "dark", language: "ar" })
    expect(usePreferencesStore.getState().theme).toBe("dark")
    expect(usePreferencesStore.getState().direction).toBe("rtl")
    expect(await pending).toBe(false)
    expect(usePreferencesStore.getState().theme).toBe("light")
    expect(usePreferencesStore.getState().direction).toBe("ltr")
    expect(useLocaleStore.getState().language).toBe("en")
    expect(announce).not.toHaveBeenCalled()
  })

  it("applies a language choice locally before authentication", () => {
    usePreferencesStore.getState().setLanguageLocally("ar")

    expect(useLocaleStore.getState().language).toBe("ar")
    expect(usePreferencesStore.getState().direction).toBe("rtl")
    expect(send).not.toHaveBeenCalled()
  })
})