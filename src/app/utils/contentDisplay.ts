/** Draft markers stay in content.ts for you; never show raw TODO lines on the site. */
export function isDraftMarker(value: string | undefined | null): boolean {
  if (!value) return true;
  return /TODO:/i.test(value.trim());
}

export function displayText(value: string, fallback = ""): string {
  if (isDraftMarker(value)) return fallback;
  return value;
}