import { paints, setting } from './build-art.js'
import { labPaint } from './island-art.js'
import { experiment, forecast } from './island-physics.js'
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

export function describeLab(level, row, run, test = false) {
  const ready = row.length === level.sites.length
  const id = run?.id
  const [paint, motion, place = 'L02'] = level.flight ? [launcher, launchMotion, 'L06'] : benches[level.kind]
  const result = run ? (level.flight ? run.shot && forecast(level, id, run.shot) : experiment(level, id)) : null
  const phase = !ready ? 'build' : !run ? 'choose' : test ? 'test' : run.win ? 'won' : level.flight ? 'aim' : 'retry'
  const label = {
    build: level.instruction,
    choose: level.select,
    aim: result?.why || '向左下拉，綠點亮起便放手。',
    retry: result?.why,
    test: level.goal,
    won: level.code === 'L100' ? '第 100 關成功了！' : cheers[level.kind],
  }[phase]
  const art = paint({ level, row, ready, id })
  return {
    phase,
    label,
    result,
    scene: `<button type="button" class="mBuild mLab ${phase === 'won' ? 'working' : ''}" data-build="${level.code}" data-kind="${level.kind}" data-phase="${phase}" aria-label="${label}${phase === 'won' ? '再看一次' : ''}">
    ${setting(place)}<svg aria-hidden="true" class="mToy" viewBox="0 0 720 360" stroke-linejoin="round" stroke-linecap="round">${paints}${labPaint}${art}</svg>
    </button>`,
    play: () => (level.flight ? motion(level, run, result) : motion(level, result)),
  }
}

// Keep a single clock for drawing, contact effects and ending the test.
// Changing levels, opening a file or undoing a placement disposes of it.
export function operateLab(lab, level, run, scene, note, sounds, reduced, shoot, done) {
  if (lab.phase === 'aim') return aimLauncher(scene, level, run, sounds, shoot, note)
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
