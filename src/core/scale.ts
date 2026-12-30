import { BAND_MM, CARD_WIDTH_MM, RINGS, SCALE } from './constants'

export interface Scale {
  pxPerMm: number
  dpr: number
  screenMin: number
  savedAt: string
}
export function pxPerMmFromCard(cardWidthPx: number) {
  return cardWidthPx / CARD_WIDTH_MM
}
export function isScaleValid(s: Scale, dpr: number, screenMin: number) {
  return (
    !!s &&
    s.dpr === dpr &&
    s.screenMin === screenMin &&
    Number.isFinite(Date.parse(s.savedAt)) &&
    Number.isFinite(s.pxPerMm) &&
    s.pxPerMm >= SCALE.min &&
    s.pxPerMm <= SCALE.max
  )
}
export function ringPx(kind: keyof typeof RINGS, pxPerMm: number) {
  const inner = RINGS[kind].drawnMm * pxPerMm
  const band = BAND_MM * pxPerMm
  return { inner, band, outer: inner + 2 * band }
}
