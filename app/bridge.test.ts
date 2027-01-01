import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { huntText } from '@/lib/i18n'

describe('Bridge classroom', () => {
  it('uses the new brand on the toolbar, projection and printout', () => {
    for (const file of ['frame', 'board', 'records']) {
      const source = readFileSync('lesson/room/' + file + '.mjs', 'utf-8')
      expect(source.includes('alt="Open Starling 365"')).toBe(true)
      expect(source.includes('alt="DD365"')).toBe(false)
    }
    for (const variant of ['logo', 'reverse']) {
      const svg = readFileSync('lesson/room/' + variant + '.svg', 'utf8')
      expect(svg).toContain('viewBox="0 0 440 160"')
      expect(svg).toContain('aria-label="Open Starling 365"')
    }
  })

  it('renders the map, materials, result and replay in the selected language', () => {
    for (const [zh, en] of [
      ['小橋試車', 'Bridge crossing'], ['滑行小徑', 'Glide Trail'],
      ['紙筒', 'Tube'], ['雪條棍', 'Craft stick'], ['色紙', 'Paper'],
      ['瓦通紙', 'Cardboard'], ['比較試驗', 'Compare'], ['重播', 'Replay'],
      ['小車過橋了！', 'The car crossed!'],
    ]) {
      expect(huntText('zh-HK', zh)).toBe(zh)
      expect(huntText('en', zh)).toBe(en)
    }
  })
})
