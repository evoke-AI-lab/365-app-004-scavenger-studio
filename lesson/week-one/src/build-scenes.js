import { deliveryCar } from './delivery-car.js'
import { picnic, bridge, shelter, tower, boat } from './build-outdoors.js'
import { parcel, shaker, ramp, theatre } from './build-toys.js'
import { grabber } from './grabber.js'
import { paints, setting } from './build-art.js'

const scenes = {
  L01: picnic,
  L02: deliveryCar,
  L03: bridge,
  L04: shelter,
  L05: parcel,
  L06: tower,
  L07: shaker,
  L08: ramp,
  L09: theatre,
  L10: boat,
  L11: grabber,
}

// Each tracing is a separate drop target. A completed scene can run again.
// The background can extend past the viewBox on wider screens.
export function buildScene({ code, instruction, success, sites }, row) {
  const ready = row.length === sites.length
  const picture = scenes[code](row, ready)
  const tongs = code === 'L11'
  const view = tongs ? '0 0 620 392' : code === 'L10' ? '0 0 620 310' : '0 0 620 260'
  return `<button type="button" class="mBuild${ready ? ' working' : ''}" data-build="${code}"
    aria-label="${ready ? success + (tongs ? '' : '再看一次') : instruction}">
    ${setting(code)}
    ${
      code === 'L02'
        ? picture
        : `<svg class="mToy" viewBox="${view}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
            ${paints}${picture}
          </svg>`
    }
  </button>`
}

// Highlighting, preview and release all use the same material or choice socket.
export const traceFor = (id) => `[data-outline="${id}"],[data-accept~="${id}"]`

// One shared context for geometry queries only. Nothing is drawn or read back.
let pen

// Measure once per pickup. Convert each tracing into viewport coordinates,
// including the SVG's letterboxing and any translated or mirrored groups.
// No layout reads are needed while the child moves the pointer.
export function placementTest(scene, id, margin) {
  if (!pen) {
    pen = document.createElement('canvas').getContext('2d')
    pen.lineJoin = 'round'
  }
  const selector = traceFor(id)
  const parts = []
  for (const el of Array.from(scene.querySelectorAll('[data-outline], [data-footprint]')).reverse()) {
    const target = el.matches(selector) ? el : null
    // Only the carried material owns the whole outline. Other materials
    // see the physical rim, leaving the opening free for nested pieces.
    const shape = (!target && el.dataset.footprint) || el.getAttribute('d')
    const path = new Path2D()
    path.addPath(new Path2D(shape), el.getScreenCTM())
    parts.push({ target, path })
  }
  // At an overlap, an exact match takes priority over any other piece,
  // including one already fitted. Keep drawing order within each group.
  const exactOrder = [...parts.filter((part) => part.target), ...parts.filter((part) => !part.target)]
  return (x, y) => {
    const exact = exactOrder.find(({ path }) => pen.isPointInPath(path, x, y, 'evenodd'))
    if (exact) return exact.target
    if (margin <= 0) return null
    // Small touch allowances overlap on a phone, especially between the
    // four bottle caps. Respect the nearest edge, including a filled one.
    pen.lineWidth = margin * 2
    const near = parts.filter(({ path }) => pen.isPointInStroke(path, x, y))
    if (near.length === 0) return null
    if (near.length > 1) {
      for (let radius = 1; radius < margin; radius++) {
        pen.lineWidth = radius * 2
        const hit = near.find(({ path }) => pen.isPointInStroke(path, x, y))
        if (hit) return hit.target
      }
    }
    return near[0].target
  }
}
