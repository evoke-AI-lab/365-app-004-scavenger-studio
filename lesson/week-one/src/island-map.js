import { local, english } from './hunt-language.js'
import island from '../art/play/build-island.webp'
import { $, btn, goTop, icon, on } from './dom.js'
import { islands } from './island-levels.js'
import { rounds } from './matching.js'
import { photo } from './build-art.js'

// Route coordinates are percentages of the same surface as the artwork.
// Change the route as well as the button sizes on a portrait screen.
const wide = [
  [
    [15, 66],
    [31, 57],
    [47, 68],
    [64, 59],
    [81, 64],
    [84, 36],
    [69, 29],
    [53, 38],
    [38, 27],
    [22, 36],
  ],
  [
    [18, 67],
    [15, 35],
    [32, 28],
    [39, 57],
    [51, 69],
    [56, 39],
    [69, 28],
    [84, 37],
    [80, 66],
    [64, 62],
  ],
  [
    [15, 35],
    [29, 28],
    [34, 57],
    [18, 67],
    [47, 69],
    [64, 58],
    [81, 67],
    [84, 36],
    [68, 28],
    [52, 39],
  ],
]
const tall = [
  [
    [19, 75],
    [50, 80],
    [81, 72],
    [66, 55],
    [34, 59],
    [17, 40],
    [48, 44],
    [81, 36],
    [67, 21],
    [34, 24],
  ],
  [
    [20, 77],
    [29, 60],
    [63, 63],
    [79, 78],
    [83, 45],
    [50, 46],
    [17, 41],
    [27, 23],
    [53, 27],
    [81, 21],
  ],
  [
    [17, 74],
    [48, 79],
    [82, 72],
    [77, 54],
    [43, 60],
    [17, 46],
    [48, 41],
    [81, 37],
    [62, 21],
    [27, 24],
  ],
]
const trails = [
  [0, false],
  [1, false],
  [0, true],
  [2, true],
  [1, true],
  [2, false],
  [0, true],
  [1, false],
  [2, true],
  [0, false],
]
const route = (set, n) => {
  const [path, flip] = trails[n]
  return set[path].map(([x, y]) => [flip ? 100 - x : x, y])
}

function road(points, portrait = false) {
  let d = 'M' + points[0].join(' ')
  points.slice(1).forEach(([x, y], i) => {
    const [px, py] = points[i]
    const vertical = Math.abs(y - py) > Math.abs(x - px)
    const mid = (px + x) / 2
    const bend = mid + (mid >= 50 ? 9 : -9)
    d += vertical ? `Q${bend} ${(y + py) / 2} ${x} ${y}` : `C${mid} ${py} ${mid} ${y} ${x} ${y}`
  })
  return `<svg aria-hidden="true" class="mRoad ${portrait ? 'isTall' : 'isWide'}" viewBox="0 0 100 100" preserveAspectRatio="none">
  ${['#80532983', '#ffe9b2', '#c1814c'].map((c, i) => `<path fill="none" stroke="${c}" stroke-width="${[21, 17, 3][i]}" ${i === 2 ? 'stroke-dasharray="5 8"' : ''} stroke-linecap="round" vector-effect="non-scaling-stroke" d="${d}"/>`).join('')}
  </svg>`
}
export const badges = (n) =>
  `<span class="mRating" aria-label="${local('{n} 顆星', {n})}">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'lit' : ''}">${icon('Star', 21)}</i>`).join('')}</span>`
export function mapButton(index) {
  return `<button type="button" class="mOpenMap" aria-label="${local('關卡地圖，共 100 關')}" title="${local('關卡地圖')}" data-w="mMap" aria-haspopup="dialog">${icon('Map', 22)}<b>${local('第 {n} 關', {n:index + 1})}</b></button>`
}
export function showIsland(game, choose, syncAddress) {
  let chapter = Math.floor(game.index / 10)
  if (document.querySelector('.mIsland[open]')) return
  const d = document.createElement('dialog')
  d.className = 'mIsland'
  const underneath = $('#mMain')
  const leave = () => {
    d.close()
    // A dialog close event is queued. The next key press or tap can arrive
    // before it runs, so release the board as soon as the map closes.
    if (d.classList.contains('mWithDesk')) underneath.inert = false
  }
  const surface = document.querySelector('[data-dd365-work]')
  const languageChanged = () => draw(chapter)
  surface?.addEventListener('hunt-language', languageChanged)
  d.style.setProperty('--island', 'url("' + island + '")')
  const total = game.best.reduce((s, v) => s + v, 0)
  const passed = game.best.filter(Boolean).length
  function draw(n, focus) {
    d.lang = english() ? 'en' : 'zh-HK'
    d.setAttribute('aria-label', local('百關發明之旅'))
    chapter = (n + islands.length) % islands.length
    const offset = chapter * 10
    const horizon = route(wide, chapter)
    const upright = route(tall, chapter)
    const firstPage = Math.min(6, Math.max(0, chapter - 1))
    const page = rounds.slice(offset, offset + 10)
    const next = page.findIndex((_, i) => !game.best[offset + i])
    const current = game.index >= offset && game.index < offset + 10 ? game.index - offset : Math.max(0, next)
    const stations = page.map(({ name }, i) => {
      const j = offset + i,
        earned = game.best[j]
      return `<button type="button" data-w="mVisit" data-v="${j}" class="mStop ${earned ? 'isDone' : ''} ${current === i ? 'isHere' : ''}"
      aria-label="${[local('第 {n} 關',{n:j+1}),local(name),local('{n} 顆星',{n:earned})].join(english()?', ':'，')}" title="${local(name)}" ${game.index === j ? 'aria-current="step"' : ''}
      style="--x:${horizon[i][0]}%;--y:${horizon[i][1]}%;--px:${upright[i][0]}%;--py:${upright[i][1]}%">
      ${current === i ? `<svg aria-hidden="true" class="mMapCat" viewBox="0 0 100 85">${photo('kitten', 7, 0, 86, 110)}</svg>` : ''}
      <span class="mToken">${j + 1}</span>${badges(earned)}</button>`
    })
    d.innerHTML = `<div class="mJourney" data-chapter="${chapter + 1}">
      <div class="mMapHeader">
        <div class="mCount" aria-label="${local('已過 {n} 關，共 100 關，獲得 {total} 顆星',{n:passed,total})}">
          <span>${icon('Star', 24)}<strong>${total}</strong><small>/ 300</small></span>
          <span>${icon('CircleCheck', 21)}${passed} / 100</span>
        </div>
        <label class="mChapter"><small>${local('第 {n} 章',{n:chapter+1})}</small><strong>${local(islands[chapter])}</strong>${icon('ChevronDown', 21)}
        <select aria-label="${local('選擇章節')}">${islands.map((label, i) => `<option value="${i}" ${chapter === i ? 'selected' : ''}>${local('第 {n} 章',{n:i+1})}　${local(label)}（${10 * i + 1}–${10 * i + 10}）</option>`).join('')}</select></label>
        ${btn('mCloseMap', local('返回遊戲'), 'X', 'only')}
      </div>
      <div class="mTrails">${road(horizon)}${road(upright, true)}${stations.join('')}</div>
      <div class="mMapFooter">
        ${btn('mChapterPrev', local('上一章'), 'ChevronLeft', 'only')}
        <div class="mChapterList">${islands.map((label, i) => `<button type="button" data-w="mPage" data-v="${i}" class="${chapter === i ? 'active' : ''} ${i < firstPage || i >= firstPage + 4 ? 'far' : ''}" aria-pressed="${chapter === i}" aria-label="${[local('第 {n} 章',{n:i+1}),local(label),local('第 {n} 至 {end} 關',{n:10*i+1,end:10*i+10})].join(english()?', ':'，')}">${i + 1}</button>`).join('')}</div>
        ${btn('mChapterNext', local('下一章'), 'ChevronRight', 'only')}
      </div>
    </div>`
    if (focus) $(focus, d)?.focus({ preventScroll: true })
  }
  on(
    {
      mVisit: (v) => {
        leave()
        choose(+v)
      },
      mPage: (v) => draw(+v, '.mChapterList .active'),
      mChapterPrev: () => draw(chapter - 1, '[data-w=mChapterPrev]'),
      mChapterNext: () => draw(chapter + 1, '[data-w=mChapterNext]'),
      mCloseMap: leave,
    },
    d
  )
  d.addEventListener('change', (e) => {
    if (e.target.matches('select')) draw(+e.target.value, '.mChapter select')
  })
  let start
  d.addEventListener('pointerdown', (e) => {
    if (e.isPrimary && e.target.closest('.mTrails')) start = { x: e.clientX, y: e.clientY, id: e.pointerId }
  })
  d.addEventListener('pointercancel', () => {
    start = null
  })
  d.addEventListener('pointerup', (e) => {
    if (start?.id !== e.pointerId) return
    const dx = e.clientX - start.x,
      dy = e.clientY - start.y
    start = null
    if (Math.abs(dx) > Math.max(52, Math.abs(dy) * 1.5)) draw(chapter + Math.sign(-dx), '.mStop.isHere')
  })
  d.addEventListener('keydown', (e) => {
    if (e.target.matches('select')) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      draw(chapter + (e.key === 'ArrowLeft' ? -1 : 1), '.mStop.isHere')
    }
  })
  // The level can change before the dialog's close event is delivered.
  // Share the board's throttled URL writer so we always use the current level.
  d.addEventListener('close', () => {
    surface?.removeEventListener('hunt-language', languageChanged)
    d.remove()
    syncAddress()
  }, { once: true })
  draw(chapter)
  document.body.append(d)
  const header=document.querySelector('#app > header.mast')
  if(header&&document.querySelector('dd365-desk')){
    // Keep the real DD365 toolbar available on the opening map. Block only
    // the game behind it. A teacher can open Plan or a pupil can open work.
    // Scrolling to the source footer can move the bar above the viewport.
    // Restore it before opening the map locks page scrolling.
    goTop()
    underneath.inert=true
    d.classList.add('mWithDesk')
    const resize=()=>d.style.setProperty('--m-bar',Math.max(0,header.getBoundingClientRect().bottom)+'px')
    const observer=new ResizeObserver(resize)
    observer.observe(header)
    // A rotation can change the safe area above the bar without changing
    // the bar's own height. The remaining game area changes in either case.
    observer.observe(underneath)
    d.addEventListener('close', () => {
      observer.disconnect()
      if (document.querySelector('.mIsland[open]')) return
      underneath.inert = false
      // While the board was inert WebKit could not restore focus on its own.
      if (document.activeElement === document.body)
        $('.mOpenMap', underneath)?.focus({ preventScroll: true })
    }, { once: true })
    d.addEventListener('keydown',e=>{if(e.key==='Escape')leave()})
    d.show()
    resize()
    $('.mStop.isHere',d)?.focus({preventScroll:true})
  }else d.showModal()
  syncAddress()
  $('.mStop.isHere', d).focus({ preventScroll: true })
}
