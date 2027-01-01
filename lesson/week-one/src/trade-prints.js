import publication from '../../release.json' with { type: 'json' }
import objects from '../art/play/objects.webp'
import { photoOf, pad, brush, cover, box, fitText, wrap, face } from './local-studio.js'
import { audit, goods, stock, info, inventionCode } from './market.js'
import { pngFile, dl } from './dom.js'
export const kit = []
const photos = new Map(),
  rows = [0, 329, 633, 968, 1254]
export const kitReady = photoOf(objects).then((src) => {
  for (let i = 0; i < 16; i++) {
    const col = i % 4,
      row = Math.floor(i / 4),
      x = [0, 329, 620, 934, 1254],
      y = rows[row],
      c = pad(320)
    const g = brush(c)
    g.fillStyle = '#f8f2ea'
    g.fillRect(0, 0, 320, 320)
    g.drawImage(src, x[col] + 2, y + 2, x[col + 1] - x[col] - 4, rows[row + 1] - y - 4, 0, 0, 320, 320)
    kit.push(c.toDataURL('image/jpeg', 0.925))
  }
})
export function imageOf(x) {
  return x.photo || kit[x.sample]
}
export function forget() {
  photos.clear()
}
async function printPhoto(g, url, x, y, w, h, fit = true, r = 20) {
  if (!photos.has(url)) photos.set(url, await photoOf(url))
  const im = photos.get(url)
  g.save()
  box(g, x, y, w, h, r, '#f4ede1')
  g.clip()
  if (fit) {
    const s = Math.min(w / im.naturalWidth, h / im.naturalHeight),
      a = im.naturalWidth * s,
      b = im.naturalHeight * s
    g.drawImage(im, x + (w - a) / 2, y + (h - b) / 2, a, b)
  } else cover(g, im, x, y, w, h)
  g.restore()
}
const ink = '#173d44',
  forest = '#086759',
  gold = '#ffd36b',
  brick = '#b03b26',
  white = '#fffdf6'
function label(g, text, x, y, w, size = 34, color = ink, align = 'left', weight = 710) {
  g.fillStyle = color
  fitText(g, text, w, size, weight)
  g.textBaseline = 'middle'
  g.textAlign = align
  g.fillText(text, x, y, w)
}
function dotted(g, x, y, w, h) {
  g.fillStyle = '#143d3e0d'
  for (let u = 17; u < w; u += 21) for (let v = 17; v < h; v += 21) g.fillRect(x + u, y + v, 2, 2)
}
function tail(g, w, h) {
  g.strokeStyle = '#0b413c3d'
  g.lineWidth = 2
  g.beginPath()
  g.moveTo(53, h - 93)
  g.lineTo(w - 53, h - 93)
  g.stroke()
  label(g, 'Open Starling 365    /    '+publication.day+'     收買佬！', 55, h - 50, w * 0.5, 27, forest)
  label(g, 'SHOW  &  TELL', w - 57, h - 50, w * 0.27, 24, forest, 'right', 770)
}
export async function objectCard(q) {
  const c = pad(1080, 1350),
    g = brush(c)
  box(g, 0, 0, c.width, c.height, 0, '#fff5de')
  dotted(g, 0, 0, 1080, 1350)
  box(g, 45, 44, 990, 110, 55, forest)
  label(g, q.call, 540, 100, 918, 42, white, 'center')
  box(g, 48, 196, 984, 741, 31, white)
  await printPhoto(g, imageOf(q), 69, 217, 942, 699)
  g.save()
  g.translate(532, 197)
  g.rotate(-0.053)
  box(g, -117, -18, 234, 51, 4, '#ffc438d4')
  g.restore()
  label(g, q.name, 63, 1022, 808, 85)
  box(g, 875, 962, 144, 99, 32, gold)
  label(g, '× ' + q.count, 947, 1013, 103, 50, ink, 'center')
  g.fillStyle = forest
  wrap(g, q.note || '你猜我會怎樣使用它？', 65, 1110, 954, 128, 42, 650, face, 1.25)
  tail(g, 1080, 1350)
  return c
}
function arrow(g, x, y, x2, y2) {
  g.beginPath()
  g.lineWidth = 5
  g.lineJoin = 'round'
  g.lineCap = 'round'
  g.strokeStyle = forest
  g.moveTo(x, y)
  g.bezierCurveTo(x, (y + y2) / 2, x2, (y + y2) / 2, x2, y2 + 3)
  g.stroke()
  g.beginPath()
  g.moveTo(x2 - 9, y2 + 12)
  g.lineTo(x2, y2 + 1)
  g.lineTo(x2 + 9, y2 + 12)
  g.stroke()
}
export const resultNames = ['等緊試', '試過得', '想再改']
export async function mapCard(s) {
  const m = s.mission,
    a = audit(s),
    n = m.roles.length,
    max = Math.max(...m.roles.map((r) => r.links.length), 1)
  const col = n === 2 ? 600 : n === 3 ? 510 : 454
  const w = col * n + 90,
    proof = m.proof,
    links = 284,
    body = 513 + links * max,
    h = body + (proof.photo ? 342 : 286)
  const c = pad(w, h),
    g = brush(c)
  box(g, 0, 0, w, h, 0, '#fff7e3')
  dotted(g, 0, 0, w, h)
  label(g, inventionCode(m) + '   /   發明圖', 45, 60, 268, 28, forest)
  box(g, w / 2 - 320, 32, 640, 120, 54, gold, ink, 3)
  label(g, m.name, w / 2, 93, 578, 54, ink, 'center')
  label(
    g,
    proof.status ? resultNames[proof.status] : a.ready ? '齊料，等你驗證' : '構思中',
    w - 45,
    60,
    275,
    28,
    a.ready ? forest : brick,
    'right',
  )
  label(g, m.code === 'L12' ? '怎樣利用身邊的物件實現構思？' : info(s).ask, w / 2, 196, w - 120, 31, ink, 'center', 550)
  for (const [i, r] of m.roles.entries()) {
    const x = 45 + i * col + 10,
      mid = x + col / 2 - 10,
      b = col - 20
    arrow(g, mid, 326, w / 2 + (i - (n - 1) / 2) * 97, 232)
    box(g, x, 328, b, 88, 27, forest)
    label(g, r.name || r.hint, mid, 372, b - 33, 36, white, 'center')
    arrow(g, mid, 490, mid, 474)
    label(g, '可 以', mid, 456, 200, 26, forest, 'center')
    arrow(g, mid, 438, mid, 420)
    if (!r.links.length) {
      box(g, x, 505, b, 251, 20, '#fbf0d7', '#c3b8a0', 2)
      label(g, '還可以用甚麼？', mid, 626, b - 40, 34, brick, 'center')
    }
    for (const [j, l] of r.links.entries()) {
      const item = stock(s, l.item),
        y = 494 + links * j,
        short = a.short.find((u) => u.id === l.item)
      box(g, x, y, b, 264, 25, white, short ? brick : '#d8d9c8', 2)
      await printPhoto(g, imageOf(item), x + 16, y + 16, 132, 132)
      label(g, item.name, x + 165, y + 59, b - 190, 35)
      label(g, '× ' + l.n + (short ? '　數量不足' : ''), x + 165, y + 111, b - 185, 29, short ? brick : forest)
      g.fillStyle = l.why ? ink : brick
      wrap(g, l.why ? '因為' + l.why : '為何選用它？', x + 23, y + 158, b - 44, 91, 28, 540)
    }
  }
  box(g, 50, body, w - 100, proof.photo ? 217 : 161, 26, '#e3efe3')
  if (proof.photo) await printPhoto(g, proof.photo, 68, body + 14, 215, 187)
  const x = proof.photo ? 308 : 85
  label(
    g,
    !proof.status && (proof.note || proof.photo) ? '筆記 · 待再試' : resultNames[proof.status],
    x,
    body + 42,
    265,
    31,
    forest,
  )
  g.fillStyle = ink
  wrap(g, proof.note || info(s).test, x, body + 73, w - x - 90, proof.photo ? 125 : 72, 30, 560)
  tail(g, w, h)
  return c
}
export async function savePicture(c, name) {
  dl('OpenStarling-收買佬-' + name + '.png', await pngFile(c))
}
