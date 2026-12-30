import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from '../../src/App'

test('the opening page shows only the name as text', () => {
  const page = renderToStaticMarkup(<App />)
  expect(page.replace(/<[^>]*>/g, '')).toBe('Too Small?')
})
