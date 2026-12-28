// World-space rolling distances, measured on the surfaces in build-toys.js.
// The shutter and the ball run off the same clock as the landing sound.
export const ramp = {
  x: 100,
  y: 70,
  end: 344,
  flat: 158,
  clothEnd: 459,
  lip: 482,
  radius: 25,
  start: 74,
  inside: 183,
}
const { x, y, end, flat, clothEnd, lip, radius, start, inside } = ramp
const slope = Math.atan2(flat - y, end - x)
export const incline = (slope * 180) / Math.PI
const height = flat - radius
const startY = y + (start - x) * Math.tan(slope) - radius / Math.cos(slope)
// The wheel touches both surfaces when its centre reaches this point.
const transitionX = end + radius * Math.tan(slope / 2)
const distance = (transitionX - start) / Math.cos(slope)
const gravity = 675
const acceleration = (gravity * Math.sin(slope) * 5) / 7
const delay = 0.11
const down = Math.sqrt((2 * distance) / acceleration)
const entry = acceleration * down * Math.cos(slope)
const exit = 139
const brake = (2 * (clothEnd - transitionX)) / (entry + exit)
const across = (lip - clothEnd) / exit
const flight = Math.sqrt((2 * (inside - height)) / gravity)
const clothTime = delay + down
const leaveTime = clothTime + brake + across
const impact = leaveTime + flight
const cushion = 0.21
export const rollTime = { cloth: clothTime, leave: leaveTime, land: impact, end: impact + cushion }

export function rollAt(seconds) {
  const pose = (x, y, length) => ({ x, y, angle: length / radius })
  if (seconds <= delay) return pose(start, startY, 0)
  if (seconds < clothTime) {
    const d = 0.5 * acceleration * (seconds - delay) ** 2
    return pose(start + d * Math.cos(slope), startY + d * Math.sin(slope), d)
  }
  if (seconds < leaveTime) {
    const t = seconds - clothTime
    const travel =
      t < brake ? entry * t - ((0.5 * (entry - exit)) / brake) * t ** 2 : clothEnd - transitionX + exit * (t - brake)
    return pose(transitionX + travel, height, distance + travel)
  }
  // Once the ball leaves the lip the horizontal speed and spin are
  // constant. The soft lining absorbs the remaining motion inside the box.
  const t = Math.min(flight, seconds - leaveTime)
  const f = Math.min(1, Math.max(0, (seconds - impact) / cushion))
  const travel = exit * t + 7 * (2 * f - f * f)
  return pose(lip + travel, height + (gravity * t ** 2) / 2 - 10 * f * (1 - f), distance + lip - transitionX + travel)
}

// Four caps roll on the bottom of a closed tube. Over each half-cycle the
// slope varies sinusoidally. Integrate acceleration, stopping each cap at
// the end wall or at its neighbour. They do not spring apart when level.
export const halfTip = 0.8
export const shakerDuration = halfTip * 4
export const capRadius = 28
export const capX = (i) => -99 + 66 * i
const packed = (i, right) => (right ? 138 - 6 * capRadius : -138) + 2 * capRadius * i
const frequency = Math.PI / halfTip
export function tiltAt(t) {
  return 10 * Math.sin(frequency * t)
}
export function capAt(i, seconds) {
  const t = Math.min(seconds, shakerDuration)
  const beat = Math.min(3, Math.floor(t / halfTip))
  const local = t - beat * halfTip
  const right = beat % 2 === 0
  const origin = beat ? packed(i, !right) : capX(i)
  const stop = packed(i, right)
  const d = (790 * (frequency * local - Math.sin(frequency * local))) / (frequency * frequency)
  const pos = right ? Math.min(stop, origin + d) : Math.max(stop, origin - d)
  return { x: pos, angle: (pos - capX(i)) / capRadius }
}

// Bind sampled, deterministic poses to the browser's animation timeline.
// No JS per frame, including when a child replays a finished invention.
function motion(el, id, length, delay, pose) {
  const n = Math.ceil(length * 50)
  const frames = Array.from({ length: n + 1 }, (_, i) => ({ transform: pose((i / n) * length) }))
  el.animate(frames, { id, duration: length * 1000, delay, fill: 'both' })
}

export function runMotion(scene) {
  if (scene.dataset.build === 'L08') {
    motion(scene.querySelector('.mRollingBall'), 'mRollHome', rollTime.end, 320, (t) => {
      const ball = rollAt(t)
      return `translate(${ball.x}px, ${ball.y}px) rotate(${ball.angle}rad)`
    })
  }
  if (scene.dataset.build === 'L07') {
    motion(scene.querySelector('.mShaker'), 'mTilt', shakerDuration, 200, (t) => `rotate(${tiltAt(t)}deg)`)
    scene.querySelectorAll('.mRollingCaps').forEach((el, i) => {
      motion(el, 'mInside', shakerDuration, 200, (t) => `translateX(${capAt(i, t).x - capX(i)}px)`)
      motion(
        el.querySelector('.mRollingTop'),
        'mRattle',
        shakerDuration,
        200,
        (t) => `rotate(${capAt(i, t).angle}rad)`
      )
    })
  }
}

// Account for extra space on either side of an SVG in a wide window.
export function wheelTravel(scene) {
  const wheels = { L01: 22, L02: 44 }
  const r = wheels[scene.dataset.build]
  if (!r) return
  const width = scene.clientWidth
  const scale = Math.min(width / 620, scene.clientHeight / 260)
  if (scale > 0) {
    const travel = (1.01 * width) / scale
    scene.style.setProperty('--trolley-x', travel + 'px')
    scene.style.setProperty('--wheel-angle', travel / r + 'rad')
  }
}
