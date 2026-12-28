import { part, photo, pin, shadow, circle, stick, repeat, clip, kraft } from './build-art.js'
import {
  rect,
  move,
  line,
  box,
  dot,
  beam,
  plank,
  fix,
  socket,
  projectile,
  platform,
  pan,
  floorArt,
  arrow,
} from './island-art.js'
import {
  sling,
  ammo,
  limit,
  clampPull,
  guidePull,
  field,
  forecast,
  flightGravity,
  hurdleWidth,
  tileSpacing,
} from './island-physics.js'

const pct = (t) => limit(t, 0, 1)
const { x: cx, y: cy, ground } = sling
const cords = (x, y) => `M${cx - 32} ${cy}L${x} ${y}L${cx + 32} ${cy}`
const tones = ['#157069', '#e59628', '#b23e3c', '#336a97', '#7e5280', '#138b81']

function obstacle(level) {
  const { wall } = field(level)
  const { roof, barrier, wind } = level
  const post = (y, h) => `${kraft(wall - hurdleWidth / 2, y, hurdleWidth, h)}
    ${repeat(Math.floor(h / 20), (i) => `<path d="M${wall - 12} ${y + 12 + i * 20}l24 -10v10l-24 10Z" fill="#99522f"/>`)}`
  const sign = wind
    ? `<g class="mWindFlag" transform="translate(216 33) scale(${Math.sign(wind)} 1)">
    ${repeat(Math.abs(wind) > 120 ? 2 : 1, (i) => arrow(-39 * i, 0))}
  </g>`
    : ''
  return `${sign}${barrier ? post(320 - barrier, barrier) + beam(wall - 17, 320 - barrier, 34, 10) : ''}
    ${roof ? post(-30, roof + 30) + beam(wall - 17, roof - 10, 34, 10) : ''}`
}

function destination(ctx) {
  const { row, level } = ctx
  const { kind, x, count, width, strong, height } = level
  const { edge, base, top } = field(level)
  const bottom = height ? platform(edge, base, kind === 'catch' ? width : 754 - edge) : ''
  const glow = `<g class="mReach" opacity="0">
    <path d="${rect(edge - 8, top - 9, kind === 'catch' ? width + 16 : kind === 'cups' ? 76 : 38, base - top + 11)}" fill="#d1ff8b" fill-opacity=".54" stroke="#007c59" stroke-width="5"/>
  </g>`
  if (kind === 'catch') {
    const cup = pan(x, top - 6, width, 74)
    // A window in the paper cup keeps the caught object visible.
    const window = `${circle(x, base - 30, 24)}`
    const front = `M${edge} ${top}q${width / 2} 15 ${width} 0v68h-${width}Z`
    return {
      back: bottom + glow + part(row, 9, rect(edge, top, width, 68), cup),
      front: row.includes('9-0')
        ? clip('mCatchLip', front + window, cup) +
          `<circle cx="${x}" cy="${base - 30}" r="24" fill="#ffffff20" stroke="#ffecda" stroke-width="4"/>
         <path d="M${x - 17} ${base - 35}q1 -7 9 -10" stroke="white" opacity=".85" stroke-width="4" fill="none"/>`
        : '',
    }
  }
  if (kind === 'domino') {
    return {
      back:
        bottom +
        glow +
        repeat(
          count,
          (i) => `<g transform="${move(x + 13 + i * tileSpacing, base)}">
      <g class="mTile${i}">
        ${stick(-17, -86, 19, 88)}
        ${box(-13, -84, 13, 84, tones[i % tones.length])}${line(-9, -78, -9, -5, '#ffffff70', 2)}
        ${dot(-6, -62, 4, '#ffed9d')}
        ${strong ? pin(-7, -16, 6) : ''}
      </g></g>`
        ),
      front: '',
    }
  }
  return {
    back:
      bottom +
      glow +
      repeat(
        2,
        (i) => `<g transform="${move(x + 29, base - i * 59)}">
    <g class="mCup${i}">${part(
      row,
      9,
      rect(-29, -59, 58, 59),
      `<g transform="rotate(180)">${photo(9, -31, -2, 62, 63)}</g>
    ${strong ? fix(0, -22) : line(-21, -16, 21, -16, '#b13f63', 3)}`,
      i
    )}</g></g>`
      ),
    front: '',
  }
}

export function launcher(ctx) {
  const { row, level, id } = ctx
  const { back, front } = destination(ctx)
  const band = `<path class="mElastic" d="${cords(cx, cy)}" stroke="#5f301b" stroke-width="10" fill="none"/>
    <path class="mElastic" d="${cords(cx, cy)}" stroke="#fcb23f" stroke-width="5" fill="none"/>`
  const frame = repeat(2, (i) => {
    const x = cx + (i ? 32 : -32)
    return `<g transform="translate(${x} ${cy})">
      ${part(row, 5, rect(-14, 14, 28, 79), stick(-15, -12, 30, 116), i)}
      ${fix(0, 0)}${pin(0, 89, 5)}</g>`
  })
  const missile = id == null ? '' : projectile(id, 0, 0, ammo[id].radius)
  return `${floorArt}${obstacle(level)}${back}
    ${shadow(cx, 322, 100, 10)}${plank(86, 300, 158, 20)}${frame}
    ${level.kind === 'domino' ? part(row, 26, rect(cx - 31, cy - 10, 62, 20), band) : row.includes('5-0') && row.includes('5-1') ? band : ''}
    <g class="mTrail" opacity="0">${repeat(24, () => dot(0, 0, 4.7, 'currentColor'))}</g>
    <g class="mLastTrail" opacity="0">${repeat(16, () => dot(0, 0, 3.8, '#644530'))}</g>
    <g class="mLoadBall" transform="${move(cx, cy)}">
      ${socket(ctx, circle(0, 0, 28), missile)}
    </g>
    ${front}
    <g class="mPullHint" opacity="0">
     <circle cx="${cx}" cy="${cy}" r="28" stroke="#fffdc7" stroke-width="4" fill="none"/>
     <g class="mGuideArrow">${arrow(97, 256, 150)}</g>
    </g>`
}

// The upper cup tumbles along the ledge. The lower cup tips over its
// left edge, with gravity taking over once its centre clears the lip.
function scatter(level, dt, put) {
  const { base } = field(level)
  for (let i = 0; i < 2; i++) {
    const u = pct(dt / (i ? 0.72 : 0.9))
    const spin = (i ? 1 : -1) * pct(dt / 0.53) * 90
    const dx = (i ? Math.min(117, 646 - level.x) : -166) * (2 * u - u * u)
    const fall = i ? dt : Math.max(0, dt - 0.12)
    const tilt = (Math.abs(spin) * Math.PI) / 180
    const below = 29 * (Math.cos(tilt) + Math.sin(tilt))
    const surface = i || dx > -37 ? base : ground
    const initial = base - i * 59 - 29
    const y = Math.min(surface - below, initial - (i ? 112 : 36) * fall + 490 * fall * fall)
    put('.mCup' + i, move(dx, y - initial) + ` rotate(${spin} 0 -29)`)
  }
}

// Sample a single time axis for the expanding pouch, the flight and the
// target's reaction. Each domino must reach its neighbour before it moves.
export function launchMotion(level, run, result) {
  const { points, seconds, impact, ok, vx, vy } = result
  const { base, top, edge } = field(level)
  const { id, shot } = run
  const { radius } = ammo[id]
  const last = points.at(-1)
  const start = 0.116
  const hit = start + seconds
  const first = result.tile ?? 0
  const chain = level.kind === 'domino' && (ok || result.tips)
  const remaining = level.count - first
  const duration = hit + (chain ? 0.128 * remaining + 0.55 : ok && level.kind === 'cups' ? 1.03 : 0.75)
  const cues = [
    [0, 'releaseBand'],
    [hit, chain ? 5 : ok ? 9 : id],
  ]
  if (chain) for (let i = 1; i < remaining; i++) cues.push([hit + i * 0.128, 5])
  if (ok && level.kind === 'cups') cues.push([hit + 0.47, 9], [hit + 0.67, 9])
  return {
    duration,
    cues,
    draw(t, put, attr) {
      const a = Math.sin((Math.PI / 2) * pct(t / start))
      const pullX = cx - shot[0] * (1 - a),
        pullY = cy + shot[1] * (1 - a)
      attr('.mElastic', 'd', cords(pullX, pullY))
      const pos = points[Math.min(points.length - 1, Math.round(Math.max(0, t - start) * 120))]
      let x = t < start ? pullX : pos.x,
        y = t < start ? pullY : pos.y
      const dt = Math.max(0, t - hit)
      if (dt > 0) {
        if (ok && level.kind === 'catch') {
          x = last.x + (level.x - last.x) * pct(dt / 0.22)
          y = Math.min(base - radius - 5, top + Math.max(60, vy) * dt + (flightGravity * dt ** 2) / 2)
        } else {
          // A glancing hit rebounds away from the target. Let the ball
          // clear a raised platform's lip before it falls below its top.
          const above = impact === 'later' || (impact === 'shelf' && last.x > level.x && level.kind !== 'catch')
          const obstacle = !above && ['target', 'soft', 'edge', 'shelf'].includes(impact)
          const far = level.kind === 'catch' && last.x > level.x
          const sign = above || far || ['ground', 'roof'].includes(impact) ? 1 : -1
          const stopX = obstacle
            ? far
              ? level.x + level.width / 2 + radius + 16
              : edge - radius - 23
            : last.x + (sign * Math.min(Math.abs(vx) * 0.24, 125)) / 4
          const progress = pct(dt / 0.34)
          x = last.x + (stopX - last.x) * (2 * progress - progress * progress)
          const blocked =
            obstacle && level.height > 0 && x > edge - radius && (!far || x < level.x + level.width / 2 + radius)
          // After an overshoot the ball stays on the platform. A weak
          // shot can settle on a tile instead of travelling through it.
          const floor = impact === 'later' && !chain ? top : above || (blocked && last.y <= base - radius) ? base : ground
          const drop = vy < 0 && impact === 'roof' ? -vy * 0.27 : -Math.min(96, Math.abs(vy) * 0.19)
          const h = Math.max(0, floor - radius - last.y)
          const land = (Math.sqrt(drop ** 2 + 2 * flightGravity * h) - drop) / flightGravity
          const fly = Math.min(land, dt)
          y = Math.min(floor - radius, last.y + drop * fly + (flightGravity * fly ** 2) / 2)
          if (dt > land) y -= Math.sin(pct((dt - land) / 0.17) * Math.PI) * Math.min(6, h * 0.08)
        }
      }
      // The comparison slider can move backwards across the impact.
      // At dt = 0, put the targets back in their starting positions.
      if (chain)
        for (let i = first; i < level.count; i++) {
          const u = pct((dt - (i - first) * 0.128) / 0.315)
          const angle = (i === level.count - 1 ? 90 : i === level.count - 2 ? 79 : 69) * u ** 1.6
          put('.mTile' + i, `rotate(${angle})`)
        }
      if (ok && level.kind === 'cups') scatter(level, dt, put)
      if (impact === 'soft' || (impact === 'later' && !chain)) {
        const wiggle = 6 * Math.sin(21 * dt) * Math.exp(-5 * dt)
        if (level.kind === 'domino') put('.mTile' + first, `rotate(${wiggle})`)
        else put('.mCup1', `rotate(${wiggle})`)
      }
      put('.mLoadBall', move(x, y) + ` rotate(${Math.max(0, Math.min(t, hit + 0.38) - start) * 460})`)
    },
  }
}

// The trial and its aiming guide use the same trajectory. The small
// allowance is expressed in screen pixels for little fingers on phones.
function trace(root, selector, points) {
  const dots = root.querySelectorAll(selector + ' circle')
  dots.forEach((dot, i) => {
    const p = points[Math.round(((i + 1) * (points.length - 1)) / dots.length)]
    dot.setAttribute('cx', p.x)
    dot.setAttribute('cy', p.y)
  })
  root.querySelector(selector).setAttribute('opacity', selector === '.mTrail' ? 1 : 0.44)
}

export function aimLauncher(scene, level, run, sounds, shoot, note, keyboard = false) {
  const svg = scene.querySelector('.mToy')
  const get = (cls) => scene.querySelector(cls)
  const controller = new AbortController()
  const listen = (node, name, fn) => node.addEventListener(name, fn, { signal: controller.signal })
  const point = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse())
  let hand = null,
    pull = [0, 0],
    frame,
    active = false
  const ready = run.shot ? forecast(level, run.id, run.shot) : null
  const initial = () => ready ? ready.why : keyboard ? '方向鍵瞄準，空白鍵發射。' : '向左下拉，綠點亮起便放手。'
  if (ready) trace(scene, '.mLastTrail', ready.points)
  function draw() {
    const [dx, dy] = pull
    const x = cx - dx,
      y = cy + dy
    const shot = forecast(level, run.id, pull)
    get('.mLoadBall').setAttribute('transform', move(x, y))
    scene.querySelectorAll('.mElastic').forEach((p) => p.setAttribute('d', cords(x, y)))
    get('.mTrail').style.color = shot.ok ? '#008864' : '#fffbed'
    get('.mReach').setAttribute('opacity', shot.ok ? 1 : 0)
    get('.mPullHint').setAttribute('opacity', 0)
    trace(scene, '.mTrail', shot.points)
    scene.toggleAttribute('data-hit', shot.ok)
    const hit = keyboard ? '對準了，按空白鍵發射！' : '對準了，放手！'
    note(shot.ok ? hit : dx < 27 ? '向左拉遠一點。' : shot.why)
  }
  function reset() {
    active = false
    cancelAnimationFrame(frame)
    const pointer = hand?.id
    hand = null
    if (pointer != null && scene.hasPointerCapture(pointer)) scene.releasePointerCapture(pointer)
    pull = [0, 0]
    get('.mLoadBall').setAttribute('transform', move(cx, cy))
    scene.querySelectorAll('.mElastic').forEach((p) => p.setAttribute('d', cords(cx, cy)))
    get('.mTrail').setAttribute('opacity', 0)
    get('.mReach').setAttribute('opacity', 0)
    get('.mPullHint').setAttribute('opacity', 1)
    scene.removeAttribute('data-hit')
    scene.removeAttribute('data-aiming')
    note(initial())
  }
  function update() {
    pull = guidePull(level, run.id, hand.input, hand.tolerance, pull)
    draw()
  }
  function moveTo(e) {
    const p = point(e)
    hand.input = [hand.x - p.x, p.y - hand.y]
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
  }
  function release() {
    cancelAnimationFrame(frame)
    if (hand) update()
    if (pull[0] < 14) return reset()
    hand = null
    active = false
    scene.removeAttribute('data-aiming')
    shoot(pull.slice())
  }
  function start() {
    active = true
    sounds.unlock()
    scene.setAttribute('data-aiming', '')
  }
  listen(scene, 'pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || hand) return
    const p = point(e)
    const size = Math.max(37, Math.min(60, 24 / svg.getScreenCTM().a))
    if (Math.hypot(p.x - cx, p.y - cy) > size) return
    e.preventDefault()
    keyboard = false
    if (active) reset()
    start()
    const touch = e.pointerType === 'touch'
    const tolerance = Math.min(touch ? 10 : 4, (touch ? 5 : 2) / svg.getScreenCTM().a)
    hand = { id: e.pointerId, x: p.x, y: p.y, tolerance, input: [0, 0] }
    try {
      scene.setPointerCapture(e.pointerId)
    } catch {}
  })
  listen(window, 'pointermove', (e) => {
    if (hand?.id !== e.pointerId) return
    moveTo(e)
    if (e.pointerType === 'mouse' && !(e.buttons & 1)) release()
  })
  listen(window, 'pointerup', (e) => {
    if (hand?.id !== e.pointerId) return
    moveTo(e)
    release()
  })
  listen(window, 'pointercancel', (e) => {
    if (hand?.id === e.pointerId) reset()
  })
  listen(scene, 'lostpointercapture', (e) => {
    if (hand?.id === e.pointerId && !e.buttons) reset()
  })
  listen(scene, 'contextmenu', (e) => e.preventDefault())
  listen(window, 'keydown', (e) => {
    if (e.key === 'Escape' && active) reset()
  })
  listen(scene, 'blur', () => {
    if (active && !hand) reset()
  })
  listen(scene, 'keydown', (e) => {
    if (hand || get('.mSocket.chosen')) return
    const arrows = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }
    if (!Object.hasOwn(arrows, e.key)) return
    e.preventDefault()
    e.stopPropagation()
    keyboard = true
    if (!active) {
      start()
      pull = [60, 47]
    }
    pull = clampPull(arrows[e.key].map((n, i) => pull[i] + n * (e.shiftKey ? 1 : 3)))
    draw()
  })
  listen(scene, 'click', (e) => {
    if (e.detail || e.pointerType || hand || get('.mSocket.chosen')) return
    if (active) return release()
    keyboard = true
    start()
    pull = [60, 47]
    draw()
  })
  reset()
  return {
    interrupt: () => {
      if (active) reset()
    },
    dispose: () => {
      cancelAnimationFrame(frame)
      controller.abort()
    },
  }
}
