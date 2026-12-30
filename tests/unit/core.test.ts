import { expect, test } from 'vitest'
import { apparentMm } from '../../src/core/optics'
import { isScaleValid, pxPerMmFromCard, ringPx } from '../../src/core/scale'
import {
  afterShape,
  firstLook,
  secondLook,
  type Step,
} from '../../src/core/verdict'

test.each([
  [298, 5.521],
  [326, 6.039],
  [350, 6.484],
] as const)('card %i px', (px, scale) => {
  expect(Math.abs(pxPerMmFromCard(px) - scale)).toBeLessThanOrEqual(0.001)
})
test('scale follows the display', () => {
  const s = {
    pxPerMm: 6.0393,
    dpr: 3,
    screenMin: 393,
    savedAt: new Date().toISOString(),
  }
  expect(isScaleValid(s, 3, 393)).toBe(true)
  expect(isScaleValid(s, 2, 393)).toBe(false)
  expect(isScaleValid(s, 3, 375)).toBe(false)
  expect(isScaleValid({ ...s, pxPerMm: NaN }, 3, 393)).toBe(false)
})
test('the band is outside the opening', () => {
  const any = ringPx('any', 6.0393),
    round = ringPx('round', 6.0393)
  for (const [actual, expected] of [
    [any.inner, 247.6],
    [any.band, 24.2],
    [any.outer, 295.9],
    [round.inner, 292.9],
    [round.outer, 341.2],
  ] as const)
    expect(Math.abs(actual - expected)).toBeLessThanOrEqual(0.1)
})
test.each([
  [44.5, 48.2, 48.5],
  [38.1, 40.8, 41],
  [42.7, 46.1, 48.5],
] as const)('apparent width %f', (d, width, limit) => {
  const projected = apparentMm(d, 300)
  expect(Math.abs(projected - width)).toBeLessThanOrEqual(0.1)
  expect(projected).toBeLessThan(limit)
  if (d === 42.7) expect(projected).toBeGreaterThan(44.5)
})
const small = { kind: 'result', result: 'too_small', unsure: false }
const unsure = { ...small, unsure: true }
const bigger = { ...small, result: 'bigger' }
test('first look, shape and second look', () => {
  expect(firstLook('yes')).toEqual(small)
  expect(firstLook('unsure')).toEqual(unsure)
  expect(firstLook('no')).toEqual({ kind: 'ask_shape' })
  expect(afterShape('round')).toEqual({ kind: 'second_look', ring: 'round' })
  expect(afterShape('long')).toEqual({ kind: 'second_look', ring: 'any' })
  expect(afterShape('bigger')).toEqual(bigger)
  expect(afterShape('unsure')).toEqual(unsure)
  expect(secondLook('yes')).toEqual(small)
  expect(secondLook('no')).toEqual(bigger)
  expect(secondLook('unsure')).toEqual(unsure)
})
const answers = ['yes', 'no', 'unsure'] as const
function paths(step: Step, path: string[]): { path: string[]; step: Step }[] {
  if (step.kind === 'result') return [{ path, step }]
  if (step.kind === 'ask_shape')
    return (['round', 'long', 'bigger', 'unsure'] as const).flatMap((a) =>
      paths(afterShape(a), [...path, a]),
    )
  return answers.flatMap((a) => paths(secondLook(a), [...path, a]))
}
test('every unsure path ends in too small', () => {
  for (const a of answers)
    for (const p of paths(firstLook(a), [a]))
      if (p.path.includes('unsure')) expect(p.step).toEqual(unsure)
})
test('bigger always takes at least two answers', () => {
  for (const a of answers)
    for (const p of paths(firstLook(a), [a]))
      if (p.step.kind === 'result' && p.step.result === 'bigger')
        expect(p.path.length).toBeGreaterThanOrEqual(2)
})
