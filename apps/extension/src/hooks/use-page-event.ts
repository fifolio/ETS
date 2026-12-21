import { useEffect, useRef } from "react"

/** Runs `handler` whenever another ETS script announces `name`. */
export function usePageEvent(name: string, handler: () => void): void {
  const latest = useRef(handler)
  latest.current = handler

  useEffect(() => {
    const listener = () => latest.current()
    window.addEventListener(name, listener)
    return () => window.removeEventListener(name, listener)
  }, [name])
}