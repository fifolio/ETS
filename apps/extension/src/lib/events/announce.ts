export function announce(name: string): void {
  window.dispatchEvent(new CustomEvent(name))
}