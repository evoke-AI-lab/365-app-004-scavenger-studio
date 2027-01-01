import { local } from './hunt-language.js'
import { paints, setting } from './build-art.js'
import { labPaint } from './island-art.js'
import { experiment, forecast, sling } from './island-physics.js'
import {
  race,
  raceMotion,
  trampoline,
  bounceMotion,
  balance,
  scaleMotion,
  crane,
  liftMotion,
} from './island-machines.js'
import {
  voyage,
  voyageMotion,
  buoyancy,
  floatMotion,
  crossing,
  bridgeMotion,
  shower,
  showerMotion,
} from './island-water.js'
import { launcher, launchMotion, aimLauncher } from './island-launch.js'

const benches = {
  ball: [race, raceMotion],
  car: [race, raceMotion],
  bounce: [trampoline, bounceMotion],
  lift: [crane, liftMotion],
  scale: [balance, scaleMotion],
  rain: [shower, showerMotion, 'L04'],
  float: [buoyancy, floatMotion, 'L10'],
  sail: [voyage, voyageMotion, 'L10'],
  bridge: [crossing, bridgeMotion, 'L03'],
}
const cheers = {
  ball: '小球停好了！',
  car: '小車停好了！',
  bounce: '剛好彈到綠線！',
  lift: '小熊到站了！',
  scale: '天秤平衡了！',
  rain: '水剛好到綠線！',
  float: '船上的綠線貼着水面了！',
  sail: '小船到達碼頭了！',
  bridge: '小車過橋了！',
  catch: '入杯了！',
  domino: '木牌全倒了！',
  cups: '紙杯倒下了！',
}

// Supply the same clues as the marks, arrows and loads on the drawing.
function clues(level) {
  const { kind, load, rise, zone, wind } = level
  if (level.flight) {
    const breeze = wind ? '風向' + (wind > 0 ? '右' : '左') + (Math.abs(wind) > 120 ? '，風較強。' : '。') : ''
    const obstacle = level.barrier ? '途中有矮牆。' : level.roof ? '上方有障礙。' : ''
    const ledge = level.height ? '高台高 ' + level.height + ' 格。' : ''
    return '目標在右方 ' + (level.x - sling.x) + ' 格。' + ledge + breeze + obstacle
  }
  switch (kind) {
    case 'ball':
    case 'car': return '斜坡高 ' + rise + ' 格，綠線在坡底前方 ' + (zone - 266) + ' 格。'
    case 'bounce': return '落下高度 ' + rise + ' 格，綠線高 ' + zone + ' 格。'
    case 'rain': return '下雨 ' + level.drops + ' 滴，綠線是 ' + level.volume + ' 滴。'
    case 'bridge': return local('河寬 {span} 格，小車有 {load} 箱貨物。', {span:level.span,load})
    case 'sail': return '風力 ' + wind + ' 級，船上有 ' + load + ' 箱，碼頭在前方 ' + (zone - 127) + ' 格。'
    case 'float': return '船上有 ' + load + ' 箱，綠線在船底上方 ' + level.draft + ' 格。'
    case 'scale': return '左邊砝碼有 ' + load + ' 點，離支點 ' + level.left + ' 格。右邊離支點 ' + level.right + ' 格。'
    case 'lift': return '小熊重量為 ' + load + ' 單位，窗台高 ' + rise + ' 格。'
  }
}

export function describeLab(level, row, run, test = false) {
  const ready = row.length === level.sites.length
  const id = run?.id
  const [paint, motion, place = 'L02'] = level.flight ? [launcher, launchMotion, 'L06'] : benches[level.kind]
  const result = run ? (level.flight ? run.shot && forecast(level, id, run.shot) : experiment(level, id)) : null
  const phase = !ready ? 'build' : !run ? 'choose' : test ? 'test' : run.win ? 'won' : level.flight ? 'aim' : 'retry'
  const label = local({
    build: level.instruction,
    choose: level.select,
    aim: result?.why || '向左下拉，綠點亮起便放手。',
    retry: result?.why,
    test: level.goal,
    won: level.code === 'L100' ? '第 100 關成功了！' : cheers[level.kind],
  }[phase])
  const art = paint({ level, row, ready, id })
  const controls = phase === 'aim' ? '方向鍵調節方向和力度。空白鍵或 Enter 發射。Esc 取消。' : ''
  return {
    phase,
    label,
    result,
    scene: `<button type="button" class="mBuild mLab ${phase === 'won' ? 'working' : ''}" data-build="${level.code}" data-kind="${level.kind}" data-phase="${phase}" aria-description="${clues(level) + controls}" aria-label="${label}${phase === 'won' ? local('再看一次') : ''}">
    ${setting(place)}<svg aria-hidden="true" class="mToy" viewBox="0 0 720 360" stroke-linejoin="round" stroke-linecap="round">${paints}${labPaint}${art}</svg>
    </button>`,
    play: () => (level.flight ? motion(level, run, result) : motion(level, result)),
  }
}

// Keep a single clock for drawing, contact effects and ending the test.
// Changing levels, opening a file or undoing a placement disposes of it.
export function operateLab(lab, level, run, scene, note, sounds, reduced, shoot, done, keyboard = false) {
  if (lab.phase === 'aim') return aimLauncher(scene, level, run, sounds, shoot, note, keyboard)
  if (!lab.result) return
  const nodes = new Map()
  const attr = (sel, key, value) => {
    if (!nodes.has(sel)) nodes.set(sel, scene.querySelectorAll(sel))
    for (const el of nodes.get(sel)) el.setAttribute(key, value)
  }
  const put = (sel, v) => attr(sel, 'transform', v)
  const { duration, cues, draw } = lab.play()
  if (lab.phase !== 'test') {
    draw(duration, put, attr)
    return
  }
  let frame,
    cue = 0,
    ended = false
  const start = performance.now()
  draw(0, put, attr)
  function finish() {
    if (ended) return
    ended = true
    cancelAnimationFrame(frame)
    if (scene.isConnected) done()
  }
  function tick(now) {
    if (!scene.isConnected) return
    const elapsed = Math.min(duration, Math.max(0, (now - start) / 1000))
    const t = reduced ? duration : elapsed
    while (!reduced && cue < cues.length && t >= cues[cue][0]) {
      const effect = cues[cue++][1]
      if (typeof effect === 'number') sounds.play(effect)
      else sounds.play(null, effect)
    }
    draw(t, put, attr)
    if (elapsed >= (reduced ? 0.24 : duration)) {
      finish()
    } else frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
  return {
    dispose() {
      ended = true
      cancelAnimationFrame(frame)
    },
    interrupt: finish,
  }
}
