import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Brand } from '../../src/ui/Brand'

test('the name reads correctly without styling', () => {
  expect(renderToStaticMarkup(<Brand />).replace(/<[^>]*>/g, '')).toBe('Too Small?')
})
