import { clip, corrugated, kraft, part, photo, pin, repeat, shadow, stick, tape } from './build-art.js'
import {
  homeX,
  armLength,
  closeAngle,
  leverPose,
  radius,
  restY,
  floor,
  bowlX,
  rim,
  carryY,
  limitX,
  dropPath,
} from './grip-motion.js'

const translate = (x, y) => `translate(${x} ${y})`

// Draw one continuous lever. Mirror the entire lever, including its handle
// and its foam pad, so the two opposite ends can never move independently.
function lever(row, i, turn) {
  const wood = part(
    row,
    5,
    'M-17 -44H17V94H-17Z',
    `
    ${stick(-20, -112, 40, 249)}
    <path d="M-15 -43H15V-25H-15Z" fill="url(#mShade)"/>`,
    i
  )
  const grip = part(
    row,
    3,
    'M-21 -44V-94Q-21 -108 0 -108T21 -94V-44Z',
    `
    ${clip('mRubber' + i, 'M-21 -44V-94Q-21 -108 0 -108T21 -94V-44Z', tape(-21, -108, 42, 64))}
    <path d="M-19 -46H19M-20 -52H20" fill="none" stroke="#1c6c9d" stroke-width="3"/>
    <path d="M-14 -94V-53" stroke="#e4f7ff" stroke-opacity=".74" stroke-width="3"/>`,
    i
  )
  // The bevelled pads have parallel, upright faces at contact. They press
  // the sides of the ball instead of squeezing it down through a V.
  const pad = part(
    row,
    14,
    `M${radius} 86H71Q77 86 77 92V129Q77 135 71 135H${radius}Z`,
    `
    <path d="M33 86H73L79 92V134H33Z" fill="#77221b"/>
    ${photo(14, 30, 84, 50, 52)}
    <path d="M33 90V131" stroke="#b4393d" stroke-width="3"/>
    <path d="M37 88V127" stroke="#ffbbb3" stroke-width="2" opacity=".83"/>`,
    i
  )
  return `<g transform="scale(${i ? -1 : 1} 1)">
    <g class="mLever" transform="rotate(${-turn})">
      <g transform="rotate(${-closeAngle})">${wood}${grip}</g>
      ${pad}
    </g>
  </g>`
}

function springTransform({ springX, springY }) {
  return `translate(0 ${springY}) scale(${springX / 26} 1)`
}

function mechanism(row) {
  const pose = leverPose(0)
  const coil = 'M-26 0h4l3 -6 6 12 6 -12 6 12 6 -12 6 12 6 -12 4 6H26'
  return `<g class="mTongs" transform="${translate(homeX, restY - armLength)}">
    <g aria-hidden="true">
      <path d="M0 -280V-9" stroke="#785130" stroke-width="6"/>
      <path d="M-1 -280V-9" stroke="#efd8b8" stroke-width="3.5" stroke-dasharray="3 2"/>
      <circle cy="-20" r="6.5" stroke="#8c5e23" stroke-width="4" fill="none"/>
    </g>
    ${lever(row, 0, pose.turn)}${lever(row, 1, pose.turn)}
    <g class="mSpring" transform="${springTransform(pose)}">
      <path d="${coil}" stroke="#544331" fill="none" stroke-width="4.4"/>
      <path d="${coil}" transform="translate(0 -1)" stroke="#deddd8" fill="none" stroke-width="2.3"/>
      ${pin(-26, 0, 3.7)}${pin(26, 0, 3.7)}
    </g>
    <circle r="19" fill="#4b371f" opacity=".5"/>
    <circle r="17" stroke="#895414" stroke-width="2" fill="#e3b153"/>
    ${pin(0, 0, 11.8)}
  </g>`
}

function gripGuide() {
  return `<g class="mSqueezeCue" fill="none" stroke-linejoin="round">
    ${repeat(
      2,
      (i) => `<g transform="scale(${i ? -1 : 1} 1)">
      <path d="M-124 -64H-89L-102 -78M-89 -64L-102 -50" stroke="#fffef3" stroke-width="15"/>
      <path d="M-124 -64H-89L-102 -78M-89 -64L-102 -50" stroke="#096d60" stroke-width="8"/>
    </g>`
    )}
  </g>`
}

export function grabber(row, ready) {
  const bowl = photo(9, 39, 307, 224, 77)
  return `${shadow(bowlX, 380, 135, 11)}
    ${kraft(rim, floor, 660, 63)}
    ${corrugated(rim, floor + 8, 660, 18)}
    <path d="M256 319H904" stroke-width="3.5" stroke="#f9dfaf"/>
    <path d="M256 319V381H916V319Z" fill="url(#mShade)" opacity=".7"/>
    ${bowl}
    <ellipse cx="${bowlX}" cy="${floor}" rx="105" ry="12" fill="#9b614d"/>
    <ellipse class="mBowlRim" cx="${bowlX}" cy="${floor}" rx="106" ry="13" fill="none" stroke="#ffefd8" stroke-width="5"/>
    <g class="mPaperShadow" transform="${translate(homeX, floor)}">${shadow(0, 0, 55, 8)}</g>
    <g class="mPaperBall" transform="${translate(homeX, restY)}">
      ${photo('paper', -38, -35, 76, 70)}
    </g>
    ${clip('mBowlFront', 'M38 318Q151 342 264 318V390H38Z', bowl)}
    <path d="M45 318Q151 344 257 318" fill="none" stroke-width="4" stroke="#fff1db"/>
    ${mechanism(row)}
    ${
      ready
        ? `<g class="mGuides" transform="${translate(homeX, restY - armLength)}">${gripGuide()}</g>
      <g class="mAimBowl" transform="translate(151 264)" fill="none" stroke-linecap="round">
        <path d="M0 -24V20L-18 2M0 20L18 2" stroke="#fffdf3" stroke-width="17"/>
        <path d="M0 -24V20L-18 2M0 20L18 2" stroke="#096d60" stroke-width="9"/>
      </g>
      <g class="mInBowl" transform="translate(151 264)">
        <circle r="27" fill="#08755f" stroke="#ffffed" stroke-width="5"/>
        <path d="M-14 0L-5 9L15 -11" stroke="white" stroke-width="7" fill="none"/>
      </g>`
        : ''
    }
  `
}

// The short example only raises the paper and puts it back. A child can
// take over at any point, even before the first example frame has run.
export function controlGrabber(scene, message, sounds, demo, reduced, onResult) {
  const get = (s) => scene.querySelector(s)
  const svg = get('.mToy')
  const arms = get('.mTongs')
  const levers = [...scene.querySelectorAll('.mLever')]
  const spring = get('.mSpring')
  const paper = get('.mPaperBall')
  const shade = get('.mPaperShadow')
  const guides = get('.mGuides')
  const listeners = new AbortController()
  const initial = scene.getAttribute('aria-label')
  let x = homeX,
    y = restY,
    pressure = 0
  let frame,
    hand,
    target,
    pickup = homeX
  const state = () => scene.dataset.grip
  const note = (text) => {
    if (message.textContent === text) return
    message.textContent = text
    scene.setAttribute('aria-label', text)
  }

  function draw(pressed, cx, cy, ballX = cx, ballY = cy) {
    // Both tips are fixed to the sticks. The ball shares the grip's centre
    // only while held. On release the paper follows its own trajectory.
    x = cx
    y = cy
    pressure = pressed
    const pose = leverPose(pressed)
    arms.setAttribute('transform', translate(x, y - armLength))
    for (const lever of levers) lever.setAttribute('transform', `rotate(${-pose.turn})`)
    spring.setAttribute('transform', springTransform(pose))
    paper.setAttribute('transform', translate(ballX, ballY))
    shade.setAttribute('transform', translate(ballX, floor))
    shade.setAttribute('opacity', ballX < rim ? 0 : 0.34 + (0.66 * (ballY - carryY)) / (restY - carryY))
    guides.setAttribute('transform', translate(x, y - armLength))
  }

  function animate(seconds, step, done) {
    cancelAnimationFrame(frame)
    const start = performance.now()
    function tick(now) {
      if (!scene.isConnected) return
      const t = Math.max(0, Math.min(seconds, (now - start) / 1000))
      step(t)
      if (t < seconds) frame = requestAnimationFrame(tick)
      else done()
    }
    frame = requestAnimationFrame(tick)
  }
  const ease = (t) => t * t * (3 - 2 * t)

  function rest(at, label = initial) {
    cancelAnimationFrame(frame)
    pickup = at
    scene.dataset.grip = 'ready'
    scene.setAttribute('aria-pressed', 'false')
    scene.removeAttribute('data-over')
    draw(0, at, restY)
    note(label)
  }

  function example() {
    scene.dataset.grip = 'demo'
    let clicked = false
    animate(
      1.68,
      (t) => {
        const ramp = (start, length) => ease(Math.max(0, Math.min(1, (t - start) / length)))
        const pinch = ramp(0.3, 0.22) - ramp(1.45, 0.22)
        const lift = ramp(0.52, 0.33) - ramp(1.12, 0.33)
        draw(pinch, homeX, restY - lift * 46)
        if (!clicked && pinch === 1) {
          sounds.play(7)
          clicked = true
        }
      },
      () => rest(homeX)
    )
  }

  function carry() {
    if (state() !== 'held') scene.dataset.grip = 'held'
    const over = target < rim
    scene.toggleAttribute('data-over', over)
    draw(1, target, carryY)
    note(over ? '放手，讓紙團落入碗裏。' : '把紙團移到碗上。')
  }

  function release() {
    scene.dataset.grip = 'falling'
    scene.removeAttribute('data-over')
    scene.setAttribute('aria-pressed', 'false')
    const path = dropPath(x, y)
    const startX = x,
      startY = y,
      startGrip = pressure
    let landed = false
    sounds.play(5)
    note('放手了！')
    const settle = path.inBowl ? 0 : 0.19
    animate(
      Math.max(0.13, path.end) + settle,
      (t) => {
        const ball = path.at(t)
        const open = ease(Math.min(1, t / 0.12))
        const back = settle ? ease(Math.max(0, Math.min(1, (t - path.end) / settle))) : 0
        draw(startGrip * (1 - open), startX, startY + back * (restY - startY), ball.x, ball.y)
        if (!landed && t >= path.land) {
          sounds.play(path.inBowl ? 9 : 15)
          landed = true
        }
      },
      () => {
        onResult?.(path.inBowl)
        if (!path.inBowl) return rest(startX, '再夾一次，拖到碗上才放手。')
        scene.dataset.grip = 'won'
        note('紙團入碗了！輕按再夾一次。')
      }
    )
  }

  function grasp(input) {
    if (hand || !['ready', 'demo'].includes(state())) return
    sounds.unlock()
    hand = input
    target = pickup = x
    scene.dataset.grip = 'closing'
    scene.setAttribute('aria-pressed', 'true')
    note('夾實紙團，拖到碗上。')
    const from = pressure,
      fromY = y
    const close = (1 - from) * (reduced ? 0.035 : 0.105)
    const lift = reduced ? 0.05 : 0.14
    let contacted = false
    animate(
      close + lift,
      (t) => {
        if (t < close) return draw(from + (1 - from) * ease(t / close), pickup, fromY)
        if (!contacted) {
          contacted = true
          sounds.play(7)
        }
        const u = ease((t - close) / lift)
        draw(1, pickup + (target - pickup) * u, fromY + (carryY - fromY) * u)
      },
      () => {
        carry()
        // A brisk flick can finish before the pads meet. Complete just that
        // gesture at its release point, never a pre-recorded trip to the bowl.
        if (!hand) release()
      }
    )
  }

  function letGo() {
    hand = null
    if (state() === 'held' || (state() === 'closing' && Math.abs(x - target) < 2)) release()
  }

  function interrupt() {
    const id = hand?.id
    hand = null
    if (id != null && scene.hasPointerCapture(id)) scene.releasePointerCapture(id)
    if (state() !== 'won') rest(pickup)
  }

  const listen = (node, kind, fn) => node.addEventListener(kind, fn, { signal: listeners.signal })
  const point = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse())
  listen(scene, 'pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || hand || !['ready', 'demo', 'won'].includes(state())) return
    e.preventDefault()
    if (state() === 'won') return rest(homeX)
    const p = point(e)
    if (Math.abs(p.x - x) > 134 || p.y < y - 235 || p.y > floor + 25) return
    try {
      scene.setPointerCapture(e.pointerId)
    } catch {}
    grasp({ id: e.pointerId, offset: x - p.x, origin: p.x })
  })
  function move(e) {
    if (hand?.id !== e.pointerId) return
    // The outer arrows extend a little beyond each handle. A drag that
    // starts there can still reach the bowl without running out of screen.
    const p = point(e)
    const reach = Math.max(0, hand.offset - 62)
    const correction = reach * Math.min(1, Math.max(0, (hand.origin - p.x) / 145))
    target = limitX(p.x + hand.offset - correction)
    if (state() === 'held') carry()
  }
  listen(window, 'pointermove', (e) => {
    if (hand?.id !== e.pointerId) return
    move(e)
    if (e.pointerType === 'mouse' && !(e.buttons & 1)) letGo()
  })
  listen(window, 'pointerup', (e) => {
    if (hand?.id !== e.pointerId) return
    move(e)
    letGo()
  })
  listen(window, 'pointercancel', (e) => {
    if (hand?.id === e.pointerId) interrupt()
  })
  listen(scene, 'lostpointercapture', (e) => {
    if (hand?.id === e.pointerId && !e.buttons) letGo()
  })
  listen(scene, 'contextmenu', (e) => e.preventDefault())
  scene.setAttribute('aria-description', '按輸入鍵夾起，用左右方向鍵移動，再按輸入鍵放手。')
  listen(scene, 'click', (e) => {
    if (e.detail || e.pointerType || hand?.id != null) return
    if (state() === 'won') rest(homeX)
    else if (hand) letGo()
    else grasp({ keyboard: true })
  })
  // A touch or prevented mouse down need not move focus to the scene.
  // Cancel the active grip even if focus stayed on the last control.
  listen(window, 'keydown', (e) => {
    if (e.key === 'Escape' && hand) interrupt()
  })
  listen(scene, 'keydown', (e) => {
    if (!hand?.keyboard || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    e.stopPropagation()
    target = limitX(target + (e.key === 'ArrowLeft' ? -45 : 45))
    if (state() === 'held') carry()
  })
  listen(scene, 'blur', () => {
    if (hand?.keyboard) interrupt()
  })
  rest(homeX)
  if (demo && !reduced) example()
  return {
    interrupt,
    dispose() {
      cancelAnimationFrame(frame)
      listeners.abort()
    },
  }
}
