import { expect, test } from 'vitest'
import { claims } from '../../src/core/claims'

test('every claim has a source', () => {
  for (let i = 1; i <= 13; i++) {
    const claim = claims[('E' + i) as keyof typeof claims]
    expect(claim.text).toBeTruthy()
    expect(claim.url).not.toMatch(/\s/)
    expect(new URL(claim.url).protocol).toBe('https:')
  }
})
test('language files avoid assurances', () => {
  const languages = import.meta.glob('../../src/i18n/**/*.ts', { eager: true })
  expect(Object.keys(languages).length).toBeGreaterThan(0)
  for (const lang of Object.values(languages)) {
    expect(
      JSON.stringify(lang)
        .replaceAll('never says that something is safe', '')
        .replaceAll('Product Safety', ''),
    ).not.toMatch(/safe|certified|guarantee|100%|\bOK\b|\bpassed\b/i)
  }
})
