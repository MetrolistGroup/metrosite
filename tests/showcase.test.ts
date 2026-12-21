import { expect, test } from 'bun:test'
import { readdirSync } from 'node:fs'
import { SHOWCASE_VIEWS, screenshotPath } from '../src/content/showcase'

test('each gallery view has a full capture and a thumbnail for every device', () => {
  const available = readdirSync(new URL('../src/assets/kmp/', import.meta.url)).map(file => `/src/assets/kmp/${file}`)
  for (const { key: view } of SHOWCASE_VIEWS) {
    for (const device of ['ios', 'android', 'desktop'] as const) {
      expect(available).toContain(screenshotPath(device, view))
      expect(available).toContain(screenshotPath(device, view, true))
    }
  }
})
