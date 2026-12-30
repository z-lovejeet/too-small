export const CARD_WIDTH_MM = 53.98
export const BAND_MM = 4
export const RINGS = {
  any: { trueMm: 38.1, drawnMm: 41.0 },
  round: { trueMm: 44.5, drawnMm: 48.5 },
  official: { trueMm: 31.7, drawnMm: 33.5 },
} as const
export const MIN_EYE_MM = 300
export const FOOD_SQUARE_MM = 12.7
export const SCAN_FLAG_MM = 50
export const SCALE = { min: 3.5, max: 8, initial: 6.2 }
export const DEMO_MM = {
 Coin:[17.91,17.91], 'Golf ball':[42.7,42.7], 'Small brick':[31.8,15.8],
 Crayon:[3.625*25.4,5/16*25.4], Grape:[19,19], 'Large block':[60,60],
} as const
