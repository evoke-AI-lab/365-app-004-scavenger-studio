import { goods } from './market.js'

// Ten visits to the same neighbourhood. The route is open for classroom
// practice, so a teacher can also send a link to any individual stop.
export const islands = [
  '小貓工房',
  '海邊樂園',
  '滑行小徑',
  '小船碼頭',
  '天秤果園',
  '雨水花園',
  '山谷工場',
  '飛行山頂',
  '燈塔快遞',
  '星光嘉年華',
]

export const materials = [
  ...goods.map(([name]) => name),
  '紙團',
  '小砝碼',
  '中砝碼',
  '大砝碼',
  '小帆',
  '中帆',
  '大帆',
  '軟墊',
  '彈力墊',
  '硬彈墊',
  '橡筋',
]

// An apparatus has up to three construction materials. After it is
// assembled the tray changes to choices that all fit the same socket.
const apparatus = {
  catch: [
    [5, 2],
    [9, 1],
  ],
  domino: [
    [5, 2],
    [26, 1],
  ],
  cups: [
    [5, 2],
    [9, 2],
  ],
  ball: [
    [4, 1],
    [12, 2],
    [13, 1],
  ],
  car: [
    [0, 1],
    [1, 2],
    [4, 1],
  ],
  sail: [
    [8, 2],
    [2, 1],
  ],
  float: [
    [8, 2],
    [4, 1],
  ],
  scale: [
    [12, 1],
    [5, 1],
    [9, 2],
  ],
  lift: [
    [1, 1],
    [6, 1],
    [9, 1],
  ],
  bridge: [
    [12, 2],
    [5, 2],
  ],
  rain: [
    [5, 2],
    [9, 1],
  ],
  bounce: [
    [12, 2],
    [13, 1],
  ],
}
const goals = {
  catch: '把物件送進杯裏。',
  domino: '推倒整排木牌。',
  cups: '把紙杯碰下來。',
  car: '讓小車停在綠線內。',
  ball: '讓小球停在綠線內。',
  sail: '讓小船停在綠色碼頭。',
  float: '讓船上的綠線貼着水面。',
  scale: '讓天秤兩邊一樣高。',
  lift: '把小熊升到綠色窗台。',
  bridge: '讓小車安全過橋。',
  rain: '把水接到綠線。',
  bounce: '讓小球彈到綠色高度。',
}
const choiceHint = {
  catch: '選一件，拖到彈帶上。',
  domino: '選一件，拖到彈帶上。',
  cups: '選一件，拖到彈帶上。',
  ball: '選一塊墊，讓球停在綠線內。',
  car: '選一塊墊，讓車停在綠線內。',
  sail: '選一面帆，讓船停在綠色碼頭。',
  float: '加上砝碼，讓綠線貼着水面。',
  scale: '加上砝碼，讓天秤平衡。',
  lift: '加上砝碼，讓小熊到窗台。',
  bridge: '選一塊橋面，讓小車過河。',
  rain: '選一片屋頂，把水接到綠線。',
  bounce: '選一塊墊，讓球彈到綠色高度。',
}

const shot = (name, kind, x, height = 0, extra = {}) => ({
  name,
  kind,
  x,
  height,
  flight: true,
  choices: [13, 1, 16],
  width: 112,
  wind: 0,
  barrier: 0,
  roof: 0,
  count: 3,
  strong: false,
  ...extra,
})
const cup = (name, x, h, extra) => shot(name, 'catch', x, h, extra)
const topple = (name, x, h, extra) => shot(name, 'domino', x, h, extra)
const stack = (name, x, h, extra) => shot(name, 'cups', x, h, extra)
const roll = (name, kind, rise, zone, choices) => ({ name, kind, rise, zone, choices: choices || [11, 10, 14] })
const sail = (name, wind, zone, load = 1) => ({ name, kind: 'sail', wind, zone, load, choices: [20, 21, 22] })
const float = (name, load, draft) => ({ name, kind: 'float', load, draft, choices: [17, 18, 19] })
const scale = (name, load, left, right) => ({ name, kind: 'scale', load, left, right, choices: [17, 18, 19] })
const lift = (name, load, rise) => ({ name, kind: 'lift', load, rise, choices: [17, 18, 19] })
const bridge = (name, span, load) => ({ name, kind: 'bridge', span, load, choices: [15, 4, 5] })
const rain = (name, drops, volume) => ({ name, kind: 'rain', drops, volume, choices: [11, 10, 14] })
const bounce = (name, rise, zone) => ({ name, kind: 'bounce', rise, zone, choices: [23, 24, 25] })

// These are physical set-ups, not answer keys. In particular the flag,
// the height of a ledge, the number of drops and the lever arms can
// change the result of an otherwise identical choice. See island-physics.
const visits = [
  // 11 starts with the free-hand grabber from the first edition.
  [
    cup('第一球', 436, 0, { width: 150, choices: [13] }),
    cup('紙團入杯', 500, 12, { width: 142, choices: [16] }),
    topple('木牌接力', 401, 0, { choices: [13], count: 3 }),
    roll('草地停球', 'ball', 104, 489, [14, 10]),
    bounce('小球跳高', 173, 98),
    stack('紙杯雙塔', 490, 0, { choices: [13, 1] }),
    scale('兩邊一樣', 2, 164, 164),
    sail('海邊試航', 2, 360),
    cup('飛上小丘', 526, 48, { width: 133, choices: [13, 16] }),
  ],
  [
    roll('慢慢停下', 'car', 92, 397),
    roll('滾過草地', 'ball', 91, 556),
    bounce('跳上樹枝', 214, 58),
    roll('小車泊位', 'car', 116, 482),
    topple('過矮牆', 445, 0, { barrier: 56, count: 4 }),
    roll('直達終點', 'ball', 127, 432),
    bridge('小橋試車', 234, 1),
    lift('窗邊的小熊', 1, 96),
    stack('坡上紙杯', 536, 33, { barrier: 66 }),
    roll('山坡急停', 'car', 113, 594),
  ],
  [
    float('一箱貨物', 1, 38),
    sail('微風碼頭', 1, 298),
    cup('海灣送球', 476, 16, { wind: 95 }),
    sail('小船順風', 3, 360, 2),
    float('加載小船', 2, 50),
    rain('海邊雨棚', 4, 4),
    topple('海風木牌', 426, 30, { count: 4, wind: -95 }),
    float('兩岸貨船', 3, 50),
    sail('快到燈塔', 2, 488, 1),
    stack('逆風送貨', 555, 27, { wind: -105, barrier: 54 }),
  ],
  [
    scale('一籃果子', 1, 158, 158),
    lift('升上樹屋', 1, 144),
    scale('近和遠', 2, 90, 180),
    bounce('摘星小球', 206, 163),
    topple('果園圍欄', 410, 39, { count: 5, barrier: 82 }),
    scale('長臂天秤', 1, 177, 59),
    lift('半山小站', 2, 58),
    roll('斜路送果', 'car', 101, 558),
    scale('木箱大比拼', 3, 108, 162),
    cup('越過果樹', 592, 35, { barrier: 114, width: 108 }),
  ],
  [
    rain('接滿一杯', 5, 5),
    rain('小花喝水', 5, 3),
    bounce('跳過水滴', 186, 49),
    bridge('小溪送貨', 294, 2),
    cup('穿過花架', 501, 0, { roof: 114, width: 103 }),
    rain('屋簷滴水', 6, 2),
    float('花盆小船', 1, 26),
    sail('雨後微風', 2, 305, 2),
    rain('花園水庫', 6, 4),
    stack('雲上紙杯', 595, 84, { wind: 84, barrier: 98, strong: true }),
  ],
  [
    bridge('山谷短橋', 218, 2),
    lift('升降小屋', 0.5, 96),
    roll('峽谷快車', 'car', 127, 417),
    topple('重木牌', 481, 17, { strong: true, count: 4 }),
    bridge('長橋大考驗', 384, 3),
    scale('短臂吊重', 2, 153, 102),
    lift('半山運貨', 1.5, 96),
    bounce('山頂小球', 224, 122),
    bridge('深谷載貨', 344, 1),
    cup('峽谷飛球', 607, 62, { barrier: 129, wind: -52, width: 94 }),
  ],
  [
    cup('近岸低飛', 409, 0, { roof: 127, width: 104 }),
    stack('山頂金字塔', 570, 77, { barrier: 125 }),
    topple('五塊木牌', 439, 42, { wind: 93, count: 5 }),
    cup('山洞送球', 571, 14, { roof: 103, barrier: 44, width: 107 }),
    stack('高台強風', 507, 98, { wind: -164, strong: true }),
    cup('高空小杯', 486, 106, { barrier: 157, width: 94 }),
    topple('穿越隧道', 489, 0, { count: 4, roof: 119, strong: true }),
    cup('山谷側風', 584, 75, { wind: 156, barrier: 138, width: 92 }),
    stack('遠方紙杯', 620, 15, { wind: -150, barrier: 99 }),
    topple('風中接力', 450, 63, { wind: -135, barrier: 133, count: 5, strong: true }),
  ],
  [
    sail('大風靠岸', 3, 298, 1),
    roll('碼頭滑道', 'ball', 118, 597),
    float('燈塔補給', 2, 62),
    lift('碼頭吊籃', 1.25, 119),
    stack('臨海高台', 586, 55, { wind: 125, roof: 88, strong: true }),
    rain('儲水小站', 7, 3),
    bridge('燈塔吊橋', 397, 2),
    bounce('跳到燈頂', 235, 186),
    scale('燈塔平衡', 3, 65, 195),
    cup('最後一班船', 615, 54, { wind: -185, width: 99, barrier: 91 }),
  ],
  [
    rain('星光噴泉', 7, 5),
    scale('星夜天秤', 3, 128, 192),
    sail('星光碼頭', 3, 469, 2),
    bridge('嘉年華車隊', 408, 3),
    lift('月亮升降機', 0.75, 128),
    roll('煙花快車', 'car', 121, 503),
    topple('連環亮燈', 398, 73, { count: 6, strong: true, wind: 115, barrier: 143 }),
    cup('穿越星門', 563, 25, { width: 90, barrier: 63, roof: 91, wind: 75 }),
    stack('最高的紙杯', 607, 103, { strong: true, wind: -88, barrier: 137 }),
    topple('百關大巡遊', 415, 47, { count: 6, strong: true, wind: -152, barrier: 117 }),
  ],
]

export const adventures = visits.flat().map((level, i) => {
  const number = i + 12
  const spec = apparatus[level.kind]
  const parts = spec.map(([id, n]) => ({
    id,
    name: materials[id],
    use: '組裝' + level.name,
    sites: Array.from({ length: n }, (_, j) => id + '-' + j),
  }))
  const choices = level.choices.slice()
  // Avoid signalling the answer with the position of the card.
  if (number % 2) choices.reverse()
  choices.push(...choices.splice(0, Math.floor(number / 3) % choices.length))
  const goal = goals[level.kind]
  const select = choices.length === 1 ? '把' + materials[choices[0]] + '拖到橡筋上。' : choiceHint[level.kind]
  return {
    ...level,
    choices,
    parts,
    sites: parts.flatMap((p) => p.sites),
    code: 'L' + number,
    instruction: '按虛線組裝。' + goal,
    goal,
    select,
  }
})
