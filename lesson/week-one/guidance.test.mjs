import assert from 'node:assert/strict'
import test from 'node:test'
import { rounds } from './src/matching.js'
import { forecast } from './src/island-physics.js'
import { describeLab } from './src/island-play.js'
import * as market from './src/market.js'
import * as guide from '../room/tour-steps.mjs'

test('the opening map has its own tutorial before the level underneath it', () => {
  const map = 'dialog.mIsland.mWithDesk[open]'
  const board = { querySelector: s => s === map || s === '.mMapHead' }
  const track = guide.chooseTrack(board)
  assert.equal(track.id, 'island')
  assert.equal(track.steps[0][0][1], '.mIsland[open] .mStop.isHere')
  assert.equal(guide.chooseTrack({querySelector: () => null}).id, 'build')
  assert.equal(guide.chooseTrack({querySelector: s => s === '.mMapHead'}).id, 'invention')
})

test('only the nonmodal opening map lets the guide continue', () => {
  const dialog = (...names) => ({matches: s => names.includes(s)})
  const island = 'dialog.mIsland.mWithDesk[open]'
  assert.equal(guide.blocksTutorial(dialog(island)), false)
  assert.equal(guide.blocksTutorial(dialog(island, ':modal')), true)
  assert.equal(guide.blocksTutorial(dialog()), true)
  assert.equal([dialog(island), dialog(':modal')].some(guide.blocksTutorial), true)
})

test('a short shot at the pull limit suggests another material instead of an impossible pull', () => {
  for (const n of [40, 70, 75, 79, 90, 99]) {
    const shot = forecast(rounds[n - 1], 16, [114, 84])
    assert.equal(shot.ok, false)
    assert.match(shot.why, /拉盡.+小球/)
  }
  assert.match(forecast(rounds[74], 16, [60, 40]).why, /多拉/)
  assert.doesNotMatch(forecast(rounds[96], 13, [113, 83]).why, /向下拉/)
})

test('landing behind the target differs from hitting the front edge', () => {
  const l = rounds[79]
  for (const dy of [56, 59]) {
    const shot = forecast(l, 1, [105, dy])
    assert.equal(shot.impact, 'later')
    assert.match(shot.why, /飛過.+向上/)
  }
  assert.ok(forecast(l, 1, [105, 53]).ok)
  assert.match(forecast(rounds[39], 16, [113, 82]).why, /台邊/)
})

test('each apparatus exposes visual clues to assistive technology', () => {
  for (const level of rounds.slice(11)) {
    const lab = describeLab(level, level.sites)
    assert.match(lab.scene, /aria-description="[^"]*\d[^"]*"/, level.code)
    assert.doesNotMatch(lab.scene, /undefined|NaN/, level.code)
  }
})

test('map labels use teaching routes without changing saved project identifiers', () => {
  const { missions, task, inventionCode } = market
  assert.equal(inventionCode(missions[0]), 'SHOW')
  for (let i = 1; i <= 11; i++) {
    const m = task(i)
    assert.equal(inventionCode(m), i === 11 ? 'LAB' : 'I' + m.code.slice(1))
    assert.equal(m.code, 'L' + String(i + 1).padStart(2, '0'))
  }
})

test('every invention has its own trial example and the slow track changes one variable', () => {
  const options = market.missions.slice(1)
  assert.equal(new Set(options.map(m => m.example)).size, 11)
  assert.ok(options.every(m => m.example?.length && (m.code === 'L02' || !m.example.includes('車輪'))))
  assert.match(market.missions[7].test, /第二次.+墊/)
})

test('editing text alone keeps a completed physical test, changing a linked quantity invalidates it', () => {
  const s = market.basket(1)
  s.items.push(market.fromKit(s, 1))
  const linked = market.connect(s, 1, s.items[0].id, '圓形')
  linked.mission.proof.status = 1
  const item = linked.items[0]
  assert.equal(market.changeObject(linked, item.id, { ...item, name: '輪子' }).mission.proof.status, 1)
  assert.equal(market.changeObject(linked, item.id, { count: 1 }).mission.proof.status, 0)
})

test('an overshoot that hits a later tile tips only the contacted part of the row', () => {
  const level = rounds[79]
  const run = { id: 1, shot: [105, 56], win: false }
  const lab = describeLab(level, level.sites, run, true)
  assert.equal(lab.result.ok, false)
  assert.equal(lab.result.tile, 1)
  const action = lab.play()
  const frames = new Map()
  action.draw(action.duration, (sel, transform) => frames.set(sel, transform), () => {})
  assert.equal(frames.has('.mTile0'), false)
  assert.equal(frames.get('.mTile1'), 'rotate(69)')
  assert.equal(frames.get('.mTile4'), 'rotate(90)')
  assert.equal(action.cues.length, 5)
})


for (const [index, id, shot, selector, key, start] of [
  [80, 1, [105, 56], '.mTile1', 'transform', 'rotate(0)'],
  [80, 1, [105, 53], '.mTile0', 'transform', 'rotate(0)'],
  [17, 13, [44, 83], '.mCup0', 'transform', 'translate(0 0) rotate(0 0 -29)'],
  [16, 25, null, '.mHighMark', 'opacity', 0],
  [65, 15, null, '.mWake', 'opacity', 0],
  [65, 15, null, '.mSplash', 'opacity', 0],
]) {
  test('rewinding the timeline restores L' + index + ' ' + selector + ' before contact', () => {
    const level = rounds[index - 1]
    const action = describeLab(level, level.sites, { id, shot }, true).play()
    let current = start
    function attr(s, name, value) {
      if (s === selector && name === key) current = value
    }
    const show = time => action.draw(time, (s, value) => attr(s, 'transform', value), attr)
    const time = selector === '.mSplash' ? action.cues.find(([, effect]) => effect === 'water')[0] + 0.1 : action.duration
    show(time)
    const after = current
    assert.notEqual(after, start)
    show(0)
    assert.equal(current, start)
    show(time)
    assert.equal(current, after)
  })
}
