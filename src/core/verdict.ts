export type Answer = 'yes' | 'no' | 'unsure'
export type Shape = 'round' | 'long' | 'bigger' | 'unsure'
export type Result = 'too_small' | 'bigger'
export type Step =
  | { kind: 'ask_shape' }
  | { kind: 'second_look'; ring: 'any' | 'round' }
  | { kind: 'result'; result: Result; unsure: boolean }

function small(answer: Answer): Step {
  return { kind: 'result', result: 'too_small', unsure: answer === 'unsure' }
}
const bigger: Step = { kind: 'result', result: 'bigger', unsure: false }
export function firstLook(a: Answer): Step {
  return a === 'no' ? { kind: 'ask_shape' } : small(a)
}
export function afterShape(s: Shape): Step {
  if (s === 'unsure') return small(s)
  if (s === 'bigger') return bigger
  return { kind: 'second_look', ring: s === 'round' ? 'round' : 'any' }
}
export function secondLook(a: Answer): Step {
  return a === 'no' ? bigger : small(a)
}
