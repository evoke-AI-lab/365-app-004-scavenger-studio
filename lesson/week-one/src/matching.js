import { goods, missions } from './market.js'
import { adventures } from './island-levels.js'
import { clampPull, experiment, forecast } from './island-physics.js'

// A material card supplies one piece per pickup. Identical pieces can go in
// any order, so a count alone can't tell us which positions to restore.
export const site = (id, copy = 0) => id + '-' + copy

const workshop = [
  [
    '野餐籃',
    '小貓去野餐了！',
    [
      [9, '喝水'],
      [10, '擦手'],
      [13, '玩球'],
    ],
  ],
  [
    '小車',
    '小車出發了！',
    [
      [0, '做車身'],
      [1, '做車輪', 2],
      [3, '貼車窗'],
    ],
  ],
  [
    '小橋',
    '小車過橋了！',
    [
      [4, '做橋面'],
      [5, '做欄杆', 2],
      [12, '做橋柱', 2],
    ],
  ],
  [
    '小亭',
    '小熊沒有淋濕！',
    [
      [11, '擋雨'],
      [5, '支撐屋頂', 2],
      [14, '吸水'],
    ],
  ],
  [
    '蛋盒',
    '雞蛋安全送到了！',
    [
      [0, '裝雞蛋'],
      [10, '包雞蛋'],
      [6, '綁好盒子'],
    ],
  ],
  [
    '瞭望塔',
    '小貓看見小鳥了！',
    [
      [4, '做底座'],
      [12, '做塔身'],
      [15, '做小旗'],
    ],
  ],
  [
    '雨聲筒',
    '沙沙沙，像下雨了！',
    [
      [12, '做筒身'],
      [1, '放進筒內', 4],
      [3, '封好兩端', 2],
    ],
  ],
  [
    '球道',
    '小球滾進盒子了！',
    [
      [4, '做斜坡'],
      [10, '減慢球速'],
      [0, '接球'],
    ],
  ],
  [
    '舞台',
    '紙偶跳舞了！',
    [
      [0, '做舞台'],
      [5, '舉起紙偶', 2],
      [15, '做背景'],
    ],
  ],
  [
    '小船',
    '小船出海了！',
    [
      [8, '做兩邊的浮筒', 2],
      [2, '做桅杆和橫杆', 2],
      [11, '做船帆'],
    ],
  ],
  [
    '長臂夾',
    '按住藍色手柄，拖到碗上放手。',
    [
      [5, '做交叉夾臂', 2],
      [14, '做防滑夾墊', 2],
      [3, '包好手柄', 2],
    ],
  ],
].map(([object, success, materials], i) => {
  const parts = materials.map(([id, use, count = 1]) => ({
    id,
    use,
    name: goods[id][0],
    sites: Array.from({ length: count }, (_, copy) => site(id, copy)),
  }))
  return {
    code: missions[i].code,
    name: i ? missions[i].name : '小貓去野餐',
    instruction: i ? '把材料拖到' + object + '的虛線處。' : '把物件拖到籃裏的虛線處。',
    success,
    parts,
    sites: parts.flatMap((p) => p.sites),
  }
})

export const rounds = [...workshop, ...adventures]
export function newGame(index = 0) {
  return {
    layout: 3,
    index,
    matches: rounds.map(() => []),
    best: rounds.map(() => 0),
    trials: rounds.map(() => null),
    notes: rounds.map(()=>[]),
  }
}
const atIndex = (list, index, item) => list.map((v, i) => (i === index ? item : v))
const grade = (misses) => Math.max(1, 3 - misses)
export function changeLevel(game, index, rebuild = false) {
  if (!Number.isInteger(index) || !rounds[index]) return game
  if (!rebuild) return index === game.index ? game : { ...game, index }
  return { ...game, index, matches: atIndex(game.matches, index, []), trials: atIndex(game.trials, index, null) }
}

// A failed test retains the apparatus, so only the last component needs
// replacing. Rebuilding resets the current run and keeps the best award.
function mark(game, trial) {
  const { index, best, trials } = game
  const stars = trial.win ? grade(trial.misses) : 0
  const level=rounds[index]
  const tested=level.kind&&(!level.flight||trial.shot)
  const entry={id:trial.id,...(trial.shot?{shot:trial.shot.slice()}:{})}
  return {
    ...game,
    notes:tested?atIndex(game.notes,index,[...game.notes[index].slice(-5),entry]):game.notes,
    trials: atIndex(trials, index, trial),
    best: stars > best[index] ? atIndex(best, index, stars) : best,
  }
}
// Keep the structure in place when a child wants to compare materials
// after a successful attempt. A single-projectile lesson can fire again.
export function retest(game) {
  const { index, trials } = game
  const level = rounds[index],
    previous = trials[index]
  if (!level.choices || !previous?.win) return game
  const reload = level.flight && level.choices.length === 1
  return { ...game, trials: atIndex(trials, index, reload ? { id: previous.id, misses: 0, win: false } : null) }
}
export function tryPart(game, id, pull) {
  const { index, matches, trials } = game
  const level = rounds[index],
    prev = trials[index]
  if (!level?.choices?.includes(id) || matches[index].length !== level.sites.length || prev?.win) return game
  const misses = prev?.misses || 0
  if (level.flight && !pull) return mark(game, { id, misses, win: false })
  if (pull && (!level.flight || prev?.id !== id)) return game
  const shot = pull && clampPull(pull)
  const verdict = level.flight ? forecast(level, id, shot) : experiment(level, id)
  return mark(game, {
    id,
    misses: verdict.ok ? misses : Math.min(999, misses + 1),
    win: verdict.ok,
    ...(shot ? { shot } : {}),
  })
}
export function gripResult(game, win) {
  const { index, matches, trials } = game
  if (index !== 10 || matches[index].length !== rounds[index].sites.length) return game
  const last = trials[index]
  const misses = last?.win ? 0 : last?.misses || 0
  return mark(game, { win, misses: Math.min(999, misses + (win ? 0 : 1)) })
}

export function readGame(value) {
  const { index, matches } = value
  const legacy = value.layout == null || value.layout === 2
  if (
    !Number.isInteger(index) ||
    !rounds[index] ||
    !Array.isArray(matches) ||
    !(legacy
      ? [workshop.length, rounds.length].includes(matches.length)
      : value.layout === 3 && matches.length === rounds.length) ||
    index >= matches.length
  )
    throw Error('組裝任務有誤')
  const restored = matches.map((row, i) => {
    const { sites, parts, code } = rounds[i]
    if (!Array.isArray(row) || row.length > sites.length) throw Error('組裝紀錄有誤')
    // The two old pegs on the rigid arm became the two pads on the tongs.
    // Retain the left/right placements as well as older whole-card saves.
    if (code === 'L11')
      row = row.map((key) => (key === 7 ? 14 : key === '7-0' ? '14-0' : key === '7-1' ? '14-1' : key))
    if (rounds[i].kind === 'domino') row = row.map((key) => (key === '6-0' ? '26-0' : key))
    // In the previous layout one bottle completed the entire hull.
    if (code === 'L10' && value.layout == null && row.includes('8-0') && !row.includes('8-1'))
      row = row.flatMap((key) => (key === '8-0' ? ['8-0', '8-1'] : [key]))
    // Old work files stored a numeric ID for each completed material, even
    // when one drag installed several pieces. Restore all of those pieces.
    const keys = row.every(Number.isInteger)
      ? row.flatMap((id) => parts.find((p) => p.id === id)?.sites ?? [id])
      : row
    if (new Set(keys).size !== keys.length || !keys.every((key) => sites.includes(key))) throw Error('組裝紀錄有誤')
    return keys
  })
  const saved = newGame(index)
  // The last six attempts in each experiment store inputs, never claimed results.
  // Existing workbooks without a comparison history still load.
  if(value.notes!==undefined){
    if(!Array.isArray(value.notes)||value.notes.length!==rounds.length)throw Error('比較紀錄有誤')
    saved.notes=value.notes.map((list,i)=>{
      const level=rounds[i]
      if(!Array.isArray(list)||list.length>6)throw Error('比較次數有誤')
      return list.map(row=>{
        if(!level.choices?.includes(row?.id)||Object.keys(row).length!==(level.flight?2:1))throw Error('比較材料有誤')
        if(!level.flight)return {id:row.id}
        const shot=row.shot
        if(!Array.isArray(shot)||shot.length!==2||!shot.every(Number.isFinite)||!clampPull(shot).every((n,j)=>n===shot[j]))throw Error('比較路線有誤')
        return {id:row.id,shot:shot.slice()}
      })
    })
  }
  if (!legacy) {
    if (![value.trials, value.best].every((a) => Array.isArray(a) && a.length === rounds.length))
      throw Error('旅程紀錄有誤')
    saved.best = value.best.map((n) => {
      if (!Number.isInteger(n) || n < 0 || n > 3) throw Error('星星紀錄有誤')
      return n
    })
  }
  restored.forEach((row, i) => {
    saved.matches[i] = row
    const level = rounds[i]
    const complete = row.length === level.sites.length
    if (legacy) {
      if (complete && i < 10) saved.best[i] = 3
      return
    }
    const run = value.trials[i]
    if (run === null) return
    if (
      !run ||
      !complete ||
      i < 10 ||
      !Number.isInteger(run.misses) ||
      run.misses < 0 ||
      run.misses > 999 ||
      typeof run.win !== 'boolean'
    )
      throw Error('試驗紀錄有誤')
    const { id, misses, win, shot } = run
    if (i === 10) {
      saved.trials[i] = { win, misses }
      return
    }
    if (!level.choices.includes(id)) throw Error('材料紀錄有誤')
    if (
      shot !== undefined &&
      (!level.flight ||
        !Array.isArray(shot) ||
        shot.length !== 2 ||
        !shot.every(Number.isFinite) ||
        !clampPull(shot).every((n, j) => n === shot[j]))
    )
      throw Error('發射紀錄有誤')
    const ok = level.flight ? !!shot && forecast(level, id, shot).ok : experiment(level, id).ok
    if (ok !== win) throw Error('結果紀錄有誤')
    saved.trials[i] = { id, misses, win, ...(shot ? { shot: shot.slice() } : {}) }
  })
  return saved
}

export function place(game, piece) {
  const { index, matches } = game
  if (matches[index].includes(piece) || !rounds[index].sites.includes(piece)) return game
  const row = [...matches[index], piece]
  const award = index < 10 && row.length === rounds[index].sites.length
  return { ...game, matches: atIndex(matches, index, row), best: award ? atIndex(game.best, index, 3) : game.best }
}
