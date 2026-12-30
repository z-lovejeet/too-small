// The sight line touches a ball tangentially before reaching the screen.
export function apparentMm(trueMm: number, eyeMm: number) {
  const r = trueMm / 2
  return 2 * eyeMm * Math.tan(Math.asin(r / (eyeMm - r)))
}
