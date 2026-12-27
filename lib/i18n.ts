// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的免費 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s free AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    leadIn: '課堂安排',
    clarify: '學生卡住時',
    exitCheck: '離堂前',
    planExtra: '按時長帶領、追問及評估',
    overlayTrial: '開啟疊圖實驗',
    notebookName: '我的練習',
    bookName: '插圖冊',
    practiceHint: '插圖冊與練習答案分開儲存。核對和解析不會傳給老師。',
    numberScope: '派題會帶入這組數值。筆畫、練習和答案不會傳送。',
    customActivity: '按題目所示的數值推算，只改一項數值再比較。',
    storyName: '紙偶故事',
    filmName: '剪接室電影',
    storySeparate: '故事和電影分開儲存。請返回相應的片場開啟作品。',
    alsoOpen: '還有另一份作品未儲存',
    evidenceFull: '證據欄空間不足。請先縮短原有文字。',
    useReading: '帶入這次觀察',
    quick: '回答',
    lab: '探究',
    labTitle: '我的探究',
    lessonPlan: '教師教案',
    planPrint: '預覽及下載教案',
    coaching: '帶領方法',
    tryLocal: '另開學生頁試做',
    openPrompt: '回到題目',
    drafts: '尚未儲存的回答',
    myTask: '老師的題目',
    otherStep: '切換題目',
    optional: '選填',
    moreEvidence: '補充做法和證據',
    returnFile: '請經老師指定的渠道交回這份 PDF。',
    checkProject: '請到「下載項目」查看最新的作品檔。若已取消，請重新儲存。',
    checkResponse: '請先在「下載項目」找到這份功課 PDF。取消了下載？請再試一次。',
    confirmed: '已找到作品檔',
    confirmPdf: '已找到這份 PDF',
    stillWorking: '尚未儲存',
    checked: '已確認保留這個版本。',
    returnNotice: '請將這份 PDF 交給老師。',
    noAuto: '離開前請儲存進度。下次按「開啟舊作」選取作品檔。',
    privateReturn: '只會下載這一題的回答。其他題目的草稿保留在本頁。',
    startHere: '開始試驗',
    labWrite: '記下發現',
    typeGame: '遊戲',
    typeStudio: '創作實驗',
    typeTool: '學習工具',
    typeLab: '探究實驗室',
    caseLabel: '題號',
    answersOnly: '作品和功課分開儲存。',
    checkEdit: '這份回答有新改動，請重新下載。',
    again: '稍後確認',
    reviewOnly: '這份功課只供閱讀比較。',
    privateSave: '作品檔留給自己，下次可在這裏繼續。',
    pendingHint: '尚有未儲存的內容。離開前請保留最新版本。',
    typedTask: '以下是舊作的題目，活動畫面維持不變。',
    outOfStep: '另一個題目',
    legacyPrompt: '舊作沒有題目。開啟後請核對目前題目。',
    assignmentNote: '學生頁會固定顯示這一步。投影轉頁不會替學生更改功課。',
    previewTitle: '列印預覽',
    printBack: '返回',
    saveHTML: '下載 HTML',
    noPrint: '未能開啟列印視窗。請直接下載 PDF。',
    printHint: '可直接下載圖像版 PDF。如需選取文字，請下載 HTML 或使用系統列印。',
    systemPrint: '系統列印',
    savePDF: '下載 PDF',
    pdfError: '未能建立 PDF。請下載 HTML，以瀏覽器開啟後列印。',
    moveHere: '轉至本頁',
    moveHint: '將投影移至本頁，保留步驟、計時及筆畫。',
    circleTopic: '預設課題 · 圓與直線（弦長）',
    presetScope: '按目前題號的原始設定派題。自訂數值、筆畫和學生答案會留在本頁。',
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '教案',
    send: '派題',
    review: '看功課',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「投影題目」在本頁投影。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '指定學生步驟',
    handout: '另存網頁版任務紙',
    print: '預覽任務紙與 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '本機版可另開學生頁試做，或下載任務紙。其他裝置請使用學校入口。',
    noState: '只分享活動、題號和步驟。學生不會看到這裏的作品或回答。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '先完成活動，再按「回答」寫下發現。下載功課 PDF 後，按老師指定的方法交回。',
    filesTitle: '我的作品與功課',
    work: '匯出作品',
    continue: '留給自己，下次繼續',
    save: '儲存進度',
    open: '開啟舊作',
    solo: '交給老師',
    card: '回答與交功課',
    cardHint: '看題目，寫下發現，下載功課 PDF。',
    fileHint: '作品檔可在這裏重新編輯，可能包含私人資料。功課 PDF 只收錄題目和回答。',
    noFile: '這個活動可下載書面回答。',
    tip: '本頁不會自動儲存或交功課。',
    safe: '請勿填寫姓名或個人資料。',
    a0: '我的回答',
    a1: '我怎樣試',
    a2: '我看到的證據',
    ph0: '我認為……因為……',
    ph1: '我試過……',
    ph2: '我看到……',
    openCard: '開啟之前的回答',
    downloadCard: '下載功課 PDF',
    printCard: '預覽',
    workCard: '請自行將原來的 PDF 交給老師。它不包含相片、錄音或可編輯的作品。',
    numberedCard: 'Safari 加上編號的副本（如 .dd365card-2）可直接開啟，毋須改名。',
    nothing: '請先寫下你的回答。',
    wrong: '請選取本活動下載的功課 PDF 或舊版回答檔。',
    replace: '取代這一題的回答？',
    replaceHint: '未儲存的文字將被取代。其他題目和作品不會改變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟回答。',
    reviewStudents: '比較學生的回答',
    unrecordedPrompt: '這份舊作沒有記錄題目。',
    restoreStepHint: '將開啟以下題目和回答。活動畫面維持不變。',
    reviewTitle: '比較學生的回答',
    collect: '開啟學生功課',
    moreCards: '再加入',
    how: '學生按「回答」下載功課 PDF，經學校原有渠道交回。可直接閱讀 PDF，或一次選取多份在這裏比較。',
    accepts: '可讀取本活動的原始功課 PDF 和舊版回答檔，最多 50 份。列印或轉存後的 PDF 只能閱讀。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '請核對活動和檔案。每次最多 50 份，請使用原始功課 PDF。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '回答',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '功課摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    leadIn: 'How to run it',
    clarify: 'If pupils get stuck',
    exitCheck: 'Before pupils leave',
    planExtra: 'Pacing, prompts and assessment',
    overlayTrial: 'Open overlay experiment',
    notebookName: 'My practice',
    bookName: 'Diagram book',
    practiceHint: 'Save diagram books and practice answers separately. Checking and explanations stay private.',
    numberScope: 'The task includes these values. Drawings, practice and answers stay private.',
    customActivity: 'Use the values on this question. Change one variable at a time.',
    storyName: 'Puppet story',
    filmName: 'Edited film',
    storySeparate: 'Save the story and edited film separately. Open each in the studio where you made it.',
    alsoOpen: 'Another project still needs saving',
    evidenceFull: 'Shorten your existing evidence to make room.',
    useReading: 'Include this observation',
    quick: 'Answer',
    lab: 'Explore',
    labTitle: 'My investigation',
    lessonPlan: 'Teaching plan',
    planPrint: 'Preview lesson plan',
    coaching: 'How to lead',
    tryLocal: 'Try in a student tab',
    openPrompt: 'Back to question',
    drafts: 'Unsaved responses',
    myTask: 'My task',
    otherStep: 'Change question',
    optional: 'Optional',
    moreEvidence: 'Add method and evidence',
    returnFile: 'Return this PDF through your usual school channel.',
    checkProject: 'Check Downloads for the latest project. Save again if you cancelled.',
    checkResponse: 'Find this PDF in Downloads. If you cancelled, try again.',
    confirmed: 'I found the file',
    confirmPdf: 'I found the PDF',
    stillWorking: 'Unsaved',
    checked: 'This copy is confirmed.',
    returnNotice: 'Now send the file to your teacher.',
    noAuto: 'Save before leaving. Use Open project next time.',
    privateReturn: 'Only this question is downloaded. Other drafts stay in the tab.',
    startHere: 'Try it',
    labWrite: 'Record a finding',
    typeGame: 'Game',
    typeStudio: 'Creative studio',
    typeTool: 'Learning tool',
    typeLab: 'Learning lab',
    caseLabel: 'Case',
    answersOnly: 'Project and response are saved separately.',
    checkEdit: 'The response changed. Download a new copy.',
    again: 'Later',
    reviewOnly: 'Review only.',
    privateSave: 'Keep the project file for your next visit.',
    pendingHint: 'Save your latest changes before leaving.',
    typedTask: 'Showing the prompt from a saved response. The activity stays as it was.',
    outOfStep: 'Different question',
    legacyPrompt: 'This old file has no question. Verify the current task after opening.',
    assignmentNote: 'Student tabs keep the assigned step when the board advances.',
    previewTitle: 'Print preview',
    printBack: 'Back',
    saveHTML: 'Save HTML',
    noPrint: 'Could not open a print dialog. Save the PDF instead.',
    printHint: 'The PDF is an image. For selectable text, save HTML or use system print.',
    systemPrint: 'Print',
    savePDF: 'Save PDF',
    pdfError: 'Could not create a PDF. Open the saved HTML in a browser to print it.',
    moveHere: 'Move here',
    moveHint: 'Move the board here with its step, timer and marks.',
    circleTopic: 'Preset · Circle and line (chord length)',
    presetScope: 'Assigns the original case. Custom values, drawing and responses stay here.',
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present to use this page.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save HTML sheet',
    print: 'Preview task sheet',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'Try a student tab or save a sheet here. Use the school site on other devices.',
    noState: 'Only the activity, case and step are shared. Work and responses stay private.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'Try the activity, then open Answer. Download your PDF and return it as instructed.',
    filesTitle: 'My work',
    work: 'Export work',
    continue: 'Continue later',
    save: 'Save progress',
    open: 'Open project',
    solo: 'For my teacher',
    card: 'My response',
    cardHint: 'Read the question, respond and save a PDF.',
    fileHint: 'Projects may contain private media. Response PDFs include only the question and your answers.',
    noFile: 'You can download a written response.',
    tip: 'No autosave or automatic submission.',
    safe: 'Leave out names and personal details.',
    a0: 'My answer',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'I think … because …',
    ph1: 'I tried …',
    ph2: 'I observed …',
    openCard: 'Open a response',
    downloadCard: 'Download PDF',
    printCard: 'Preview',
    workCard: 'Return the original PDF yourself. It contains no project, photos or voice recordings.',
    numberedCard: 'You can open numbered Safari copies such as .dd365card-2 without renaming them.',
    nothing: 'Write your answer first.',
    wrong: 'Choose a response PDF or legacy response from this activity.',
    replace: 'Replace this answer?',
    replaceHint: 'Unsaved text for this question will be replaced. Other tasks and projects stay intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response opened.',
    reviewStudents: 'Compare student responses',
    unrecordedPrompt: 'The original question was not recorded.',
    restoreStepHint: 'Open these answers with the following prompt. The activity itself stays in place.',
    reviewTitle: 'Compare responses',
    collect: 'Open student work',
    moreCards: 'Add more',
    how: 'Pupils download a PDF in Answer and return it through the usual school channel. Read the PDF or select several originals here to compare.',
    accepts:
      'Up to 50 original response PDFs or older responses from this activity. Reprinted PDFs are for reading only. Cleared when the tab closes.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check activity and original files. Up to 50 responses per session.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
import publication from '../lesson/release.json' with { type: 'json' }

// id identifies saved work. day is the public number on the calendar.
export const dd365Lessons = {
  main: {
    id: '004',
    day: publication.day,
    view: 'main',
    slug: 'scavenger-studio',
    area: 'express',
    subject: { 'zh-HK': '生活與語文', en: 'Everyday objects' },
    team: 3,
    doIt: {
      'zh-HK': '把紙杯、小毛巾和小球放進野餐籃。逐一說明它們的用途。',
      en: 'Pack a cup, a towel and a ball. Tell your partner what each is for.',
    },
    explain: {
      'zh-HK': '用小球代替紙杯，還能盛水嗎？說出原因。',
      en: 'Could the ball hold water in place of the cup? Why?',
    },
    expect: { 'zh-HK': '用物件的一個特點解釋它的用途。', en: 'Explain a use with one property of an object.' },
    limit: {
      'zh-HK': '可直接輕按物件和位置，或拖放。學生可口頭回答。',
      en: 'Use tap then place, or drag. Accept an oral answer.',
    },
    title: { 'zh-HK': '收買佬！', en: 'Show and Tell Hunt' },
    ask: { 'zh-HK': '小貓口渴了，應帶哪一件物件？', en: 'Kitten is thirsty. Which object could help?' },
    start: '#L01',
    dark: false,
    accent: '#156256',
    feature: false,
    type: 'game',
    code: 'L01',
    topic: { 'zh-HK': '小貓的野餐籃', en: 'A picnic for Kitten' },
    coach: [
      {
        'zh-HK': '小組輪流扮演小貓、選物者和說明者。只說需要，暫不說出物件。',
        en: 'Take turns as kitten, picker and speaker. Describe a need without naming the object.',
      },
      {
        'zh-HK': '先讓同伴猜，再拖放。問「哪一部分令它能盛水？」',
        en: 'Have a partner guess before dragging. Ask which part can hold water.',
      },
      {
        'zh-HK': '示範「我選……，因為……」。換一種需要，聽學生能否提出新理由。',
        en: 'Model “I chose … because …”. Change the need and listen for a new reason.',
      },
    ],
    choices: {
      L02: {
        code: 'L02',
        start: '#L02',
        topic: { 'zh-HK': '送貨小車', en: 'Workshop 2' },
        ask: { 'zh-HK': '製作「送貨小車」時，紙巾盒有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到小車的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L03: {
        code: 'L03',
        start: '#L03',
        topic: { 'zh-HK': '跨河小橋', en: 'Workshop 3' },
        ask: { 'zh-HK': '製作「跨河小橋」時，瓦通紙有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到小橋的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L04: {
        code: 'L04',
        start: '#L04',
        topic: { 'zh-HK': '小熊避雨亭', en: 'Workshop 4' },
        ask: { 'zh-HK': '製作「小熊避雨亭」時，膠片有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到小亭的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L05: {
        code: 'L05',
        start: '#L05',
        topic: { 'zh-HK': '護蛋速遞', en: 'Workshop 5' },
        ask: { 'zh-HK': '製作「護蛋速遞」時，紙巾盒有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到蛋盒的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L06: {
        code: 'L06',
        start: '#L06',
        topic: { 'zh-HK': '瞭望塔', en: 'Workshop 6' },
        ask: { 'zh-HK': '製作「瞭望塔」時，瓦通紙有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到瞭望塔的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L07: {
        code: 'L07',
        start: '#L07',
        topic: { 'zh-HK': '雨聲樂器', en: 'Workshop 7' },
        ask: { 'zh-HK': '製作「雨聲樂器」時，紙筒有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到雨聲筒的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L08: {
        code: 'L08',
        start: '#L08',
        topic: { 'zh-HK': '慢速球道', en: 'Workshop 8' },
        ask: { 'zh-HK': '製作「慢速球道」時，瓦通紙有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到球道的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L09: {
        code: 'L09',
        start: '#L09',
        topic: { 'zh-HK': '迷你劇場', en: 'Workshop 9' },
        ask: { 'zh-HK': '製作「迷你劇場」時，紙巾盒有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到舞台的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L10: {
        code: 'L10',
        start: '#L10',
        topic: { 'zh-HK': '載貨小船', en: 'Workshop 10' },
        ask: { 'zh-HK': '製作「載貨小船」時，空膠樽有甚麼用途？', en: 'What could the first part do in this model?' },
        doIt: {
          'zh-HK': '把材料拖到小船的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L11: {
        code: 'L11',
        start: '#L11',
        topic: { 'zh-HK': '長臂夾夾樂', en: 'Workshop 11' },
        ask: {
          'zh-HK': '製作「長臂夾夾樂」時，雪條棍有甚麼用途？',
          en: 'What could the first part do in this model?',
        },
        doIt: {
          'zh-HK': '把材料拖到長臂夾的虛線處。完成後，請同伴指出其中一件材料的位置。',
          en: 'Place each piece on the matching outline and point out one part to your partner.',
        },
        explain: {
          'zh-HK': '如果少了一件材料，哪個功能會受影響？',
          en: 'If one part were missing, what would stop working?',
        },
        expect: {
          'zh-HK': '指出一件材料，說明位置和功能的關係。',
          en: 'Explain how a part’s position helps it work.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '組裝時每人解釋一件材料為何要放在這裏。',
            en: 'Each pupil explains why one part belongs in its place.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L12: {
        code: 'L12',
        start: '#L12',
        topic: { 'zh-HK': '第一球', en: 'Workshop 12' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。把小球拖到橡筋上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L13: {
        code: 'L13',
        start: '#L13',
        topic: { 'zh-HK': '紙團入杯', en: 'Workshop 13' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。把紙團拖到橡筋上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L14: {
        code: 'L14',
        start: '#L14',
        topic: { 'zh-HK': '木牌接力', en: 'Workshop 14' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。把小球拖到橡筋上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L15: {
        code: 'L15',
        start: '#L15',
        topic: { 'zh-HK': '草地停球', en: 'Workshop 15' },
        ask: { 'zh-HK': '用哪種墊能讓小球停在綠線內？', en: 'Which pad will stop the ball in the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球停在綠線內。選一塊墊，讓球停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L16: {
        code: 'L16',
        start: '#L16',
        topic: { 'zh-HK': '小球跳高', en: 'Workshop 16' },
        ask: { 'zh-HK': '哪種墊能讓球彈到指定高度？', en: 'Which pad will send the ball to the target height?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球彈到綠色高度。選一塊墊，讓球彈到綠色高度。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L17: {
        code: 'L17',
        start: '#L17',
        topic: { 'zh-HK': '紙杯雙塔', en: 'Workshop 17' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L18: {
        code: 'L18',
        start: '#L18',
        topic: { 'zh-HK': '兩邊一樣', en: 'Workshop 18' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L19: {
        code: 'L19',
        start: '#L19',
        topic: { 'zh-HK': '海邊試航', en: 'Workshop 19' },
        ask: { 'zh-HK': '哪一面帆能讓船停在碼頭？', en: 'Which sail will stop the boat at the dock?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小船停在綠色碼頭。選一面帆，讓船停在綠色碼頭。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L20: {
        code: 'L20',
        start: '#L20',
        topic: { 'zh-HK': '飛上小丘', en: 'Workshop 20' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L21: {
        code: 'L21',
        start: '#L21',
        topic: { 'zh-HK': '慢慢停下', en: 'Workshop 21' },
        ask: { 'zh-HK': '用哪種墊能讓小車停在綠線內？', en: 'Which pad will stop the car inside the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小車停在綠線內。選一塊墊，讓車停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L22: {
        code: 'L22',
        start: '#L22',
        topic: { 'zh-HK': '滾過草地', en: 'Workshop 22' },
        ask: { 'zh-HK': '用哪種墊能讓小球停在綠線內？', en: 'Which pad will stop the ball in the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球停在綠線內。選一塊墊，讓球停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L23: {
        code: 'L23',
        start: '#L23',
        topic: { 'zh-HK': '跳上樹枝', en: 'Workshop 23' },
        ask: { 'zh-HK': '哪種墊能讓球彈到指定高度？', en: 'Which pad will send the ball to the target height?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球彈到綠色高度。選一塊墊，讓球彈到綠色高度。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L24: {
        code: 'L24',
        start: '#L24',
        topic: { 'zh-HK': '小車泊位', en: 'Workshop 24' },
        ask: { 'zh-HK': '用哪種墊能讓小車停在綠線內？', en: 'Which pad will stop the car inside the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小車停在綠線內。選一塊墊，讓車停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L25: {
        code: 'L25',
        start: '#L25',
        topic: { 'zh-HK': '過矮牆', en: 'Workshop 25' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L26: {
        code: 'L26',
        start: '#L26',
        topic: { 'zh-HK': '直達終點', en: 'Workshop 26' },
        ask: { 'zh-HK': '用哪種墊能讓小球停在綠線內？', en: 'Which pad will stop the ball in the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球停在綠線內。選一塊墊，讓球停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L27: {
        code: 'L27',
        start: '#L27',
        topic: { 'zh-HK': '小橋試車', en: 'Bridge crossing' },
        ask: {
          'zh-HK': '哪一種橋面能承托小車？先說出你的理由。',
          en: 'Which deck will support the car? Predict and give a reason.',
        },
        doIt: {
          'zh-HK': '裝好支柱，先選色紙試車。只換一塊橋面再試，留意形狀和車輪。',
          en: 'Build the supports. Try paper first. Change just the deck and watch its shape and the wheels.',
        },
        explain: {
          'zh-HK': '兩次試車有何不同？用橋面的變化解釋結果。',
          en: 'What changed between runs? Explain with what you saw on the deck.',
        },
        expect: {
          'zh-HK': '說出改變的一項材料和兩次可見的結果。',
          en: 'Name the changed material and two visible results.',
        },
        coach: [
          {
            'zh-HK': '展示兩種橋面。先投票，請學生用手勢模擬橋面受力後的形狀。',
            en: 'Show the decks. Vote first. Ask pupils to mime how each deck might bend.',
          },
          {
            'zh-HK': '一人操作，一人留意車輪和橋面。保持支柱不變，換一種材料再試。',
            en: 'One builds and the other watches the wheels and deck. Keep the supports fixed and change the material.',
          },
          {
            'zh-HK': '請兩組用不同結果作證。追問橋面彎曲和能否通車有甚麼關係。',
            en: 'Invite two groups to compare outcomes. How did the bend affect the crossing?',
          },
        ],
        limit: {
          'zh-HK': '這是課堂模型。保持支柱和車輛不變，讓學生根據試車結果解釋。',
          en: 'Keep the supports and car fixed. Interpret these trials as a classroom model.',
        },
      },
      L28: {
        code: 'L28',
        start: '#L28',
        topic: { 'zh-HK': '窗邊的小熊', en: 'Workshop 28' },
        ask: { 'zh-HK': '哪個砝碼可以把小熊送到窗台？', en: 'Which weight could lift the bear to the window?' },
        doIt: {
          'zh-HK': '按虛線組裝。把小熊升到綠色窗台。加上砝碼，讓小熊到窗台。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L29: {
        code: 'L29',
        start: '#L29',
        topic: { 'zh-HK': '坡上紙杯', en: 'Workshop 29' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L30: {
        code: 'L30',
        start: '#L30',
        topic: { 'zh-HK': '山坡急停', en: 'Workshop 30' },
        ask: { 'zh-HK': '用哪種墊能讓小車停在綠線內？', en: 'Which pad will stop the car inside the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小車停在綠線內。選一塊墊，讓車停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L31: {
        code: 'L31',
        start: '#L31',
        topic: { 'zh-HK': '一箱貨物', en: 'Workshop 31' },
        ask: {
          'zh-HK': '增加載重，水面相對船身會怎樣改變？',
          en: 'How does the waterline change when you add weight?',
        },
        doIt: {
          'zh-HK': '按虛線組裝。讓船上的綠線貼着水面。加上砝碼，讓綠線貼着水面。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L32: {
        code: 'L32',
        start: '#L32',
        topic: { 'zh-HK': '微風碼頭', en: 'Workshop 32' },
        ask: { 'zh-HK': '哪一面帆能讓船停在碼頭？', en: 'Which sail will stop the boat at the dock?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小船停在綠色碼頭。選一面帆，讓船停在綠色碼頭。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L33: {
        code: 'L33',
        start: '#L33',
        topic: { 'zh-HK': '海灣送球', en: 'Workshop 33' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L34: {
        code: 'L34',
        start: '#L34',
        topic: { 'zh-HK': '小船順風', en: 'Workshop 34' },
        ask: { 'zh-HK': '哪一面帆能讓船停在碼頭？', en: 'Which sail will stop the boat at the dock?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小船停在綠色碼頭。選一面帆，讓船停在綠色碼頭。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L35: {
        code: 'L35',
        start: '#L35',
        topic: { 'zh-HK': '加載小船', en: 'Workshop 35' },
        ask: {
          'zh-HK': '增加載重，水面相對船身會怎樣改變？',
          en: 'How does the waterline change when you add weight?',
        },
        doIt: {
          'zh-HK': '按虛線組裝。讓船上的綠線貼着水面。加上砝碼，讓綠線貼着水面。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L36: {
        code: 'L36',
        start: '#L36',
        topic: { 'zh-HK': '海邊雨棚', en: 'Workshop 36' },
        ask: { 'zh-HK': '哪個屋頂能收集剛好足夠的雨水？', en: 'Which roof will collect just enough rain?' },
        doIt: {
          'zh-HK': '按虛線組裝。把水接到綠線。選一片屋頂，把水接到綠線。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L37: {
        code: 'L37',
        start: '#L37',
        topic: { 'zh-HK': '海風木牌', en: 'Workshop 37' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L38: {
        code: 'L38',
        start: '#L38',
        topic: { 'zh-HK': '兩岸貨船', en: 'Workshop 38' },
        ask: {
          'zh-HK': '增加載重，水面相對船身會怎樣改變？',
          en: 'How does the waterline change when you add weight?',
        },
        doIt: {
          'zh-HK': '按虛線組裝。讓船上的綠線貼着水面。加上砝碼，讓綠線貼着水面。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L39: {
        code: 'L39',
        start: '#L39',
        topic: { 'zh-HK': '快到燈塔', en: 'Workshop 39' },
        ask: { 'zh-HK': '哪一面帆能讓船停在碼頭？', en: 'Which sail will stop the boat at the dock?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小船停在綠色碼頭。選一面帆，讓船停在綠色碼頭。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L40: {
        code: 'L40',
        start: '#L40',
        topic: { 'zh-HK': '逆風送貨', en: 'Workshop 40' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L41: {
        code: 'L41',
        start: '#L41',
        topic: { 'zh-HK': '一籃果子', en: 'Workshop 41' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L42: {
        code: 'L42',
        start: '#L42',
        topic: { 'zh-HK': '升上樹屋', en: 'Workshop 42' },
        ask: { 'zh-HK': '哪個砝碼可以把小熊送到窗台？', en: 'Which weight could lift the bear to the window?' },
        doIt: {
          'zh-HK': '按虛線組裝。把小熊升到綠色窗台。加上砝碼，讓小熊到窗台。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L43: {
        code: 'L43',
        start: '#L43',
        topic: { 'zh-HK': '近和遠', en: 'Workshop 43' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L44: {
        code: 'L44',
        start: '#L44',
        topic: { 'zh-HK': '摘星小球', en: 'Workshop 44' },
        ask: { 'zh-HK': '哪種墊能讓球彈到指定高度？', en: 'Which pad will send the ball to the target height?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球彈到綠色高度。選一塊墊，讓球彈到綠色高度。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L45: {
        code: 'L45',
        start: '#L45',
        topic: { 'zh-HK': '果園圍欄', en: 'Workshop 45' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L46: {
        code: 'L46',
        start: '#L46',
        topic: { 'zh-HK': '長臂天秤', en: 'Workshop 46' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L47: {
        code: 'L47',
        start: '#L47',
        topic: { 'zh-HK': '半山小站', en: 'Workshop 47' },
        ask: { 'zh-HK': '哪個砝碼可以把小熊送到窗台？', en: 'Which weight could lift the bear to the window?' },
        doIt: {
          'zh-HK': '按虛線組裝。把小熊升到綠色窗台。加上砝碼，讓小熊到窗台。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L48: {
        code: 'L48',
        start: '#L48',
        topic: { 'zh-HK': '斜路送果', en: 'Workshop 48' },
        ask: { 'zh-HK': '用哪種墊能讓小車停在綠線內？', en: 'Which pad will stop the car inside the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小車停在綠線內。選一塊墊，讓車停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L49: {
        code: 'L49',
        start: '#L49',
        topic: { 'zh-HK': '木箱大比拼', en: 'Workshop 49' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L50: {
        code: 'L50',
        start: '#L50',
        topic: { 'zh-HK': '越過果樹', en: 'Workshop 50' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L51: {
        code: 'L51',
        start: '#L51',
        topic: { 'zh-HK': '接滿一杯', en: 'Workshop 51' },
        ask: { 'zh-HK': '哪個屋頂能收集剛好足夠的雨水？', en: 'Which roof will collect just enough rain?' },
        doIt: {
          'zh-HK': '按虛線組裝。把水接到綠線。選一片屋頂，把水接到綠線。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L52: {
        code: 'L52',
        start: '#L52',
        topic: { 'zh-HK': '小花喝水', en: 'Workshop 52' },
        ask: { 'zh-HK': '哪個屋頂能收集剛好足夠的雨水？', en: 'Which roof will collect just enough rain?' },
        doIt: {
          'zh-HK': '按虛線組裝。把水接到綠線。選一片屋頂，把水接到綠線。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L53: {
        code: 'L53',
        start: '#L53',
        topic: { 'zh-HK': '跳過水滴', en: 'Workshop 53' },
        ask: { 'zh-HK': '哪種墊能讓球彈到指定高度？', en: 'Which pad will send the ball to the target height?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球彈到綠色高度。選一塊墊，讓球彈到綠色高度。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L54: {
        code: 'L54',
        start: '#L54',
        topic: { 'zh-HK': '小溪送貨', en: 'Bridge crossing' },
        ask: {
          'zh-HK': '哪一種橋面能承托小車？先說出你的理由。',
          en: 'Which deck will support the car? Predict and give a reason.',
        },
        doIt: {
          'zh-HK': '裝好支柱，先選色紙試車。只換一塊橋面再試，留意形狀和車輪。',
          en: 'Build the supports. Try paper first. Change just the deck and watch its shape and the wheels.',
        },
        explain: {
          'zh-HK': '兩次試車有何不同？用橋面的變化解釋結果。',
          en: 'What changed between runs? Explain with what you saw on the deck.',
        },
        expect: {
          'zh-HK': '說出改變的一項材料和兩次可見的結果。',
          en: 'Name the changed material and two visible results.',
        },
        coach: [
          {
            'zh-HK': '展示兩種橋面。先投票，請學生用手勢模擬橋面受力後的形狀。',
            en: 'Show the decks. Vote first. Ask pupils to mime how each deck might bend.',
          },
          {
            'zh-HK': '一人操作，一人留意車輪和橋面。保持支柱不變，換一種材料再試。',
            en: 'One builds and the other watches the wheels and deck. Keep the supports fixed and change the material.',
          },
          {
            'zh-HK': '請兩組用不同結果作證。追問橋面彎曲和能否通車有甚麼關係。',
            en: 'Invite two groups to compare outcomes. How did the bend affect the crossing?',
          },
        ],
        limit: {
          'zh-HK': '這是課堂模型。保持支柱和車輛不變，讓學生根據試車結果解釋。',
          en: 'Keep the supports and car fixed. Interpret these trials as a classroom model.',
        },
      },
      L55: {
        code: 'L55',
        start: '#L55',
        topic: { 'zh-HK': '穿過花架', en: 'Workshop 55' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L56: {
        code: 'L56',
        start: '#L56',
        topic: { 'zh-HK': '屋簷滴水', en: 'Workshop 56' },
        ask: { 'zh-HK': '哪個屋頂能收集剛好足夠的雨水？', en: 'Which roof will collect just enough rain?' },
        doIt: {
          'zh-HK': '按虛線組裝。把水接到綠線。選一片屋頂，把水接到綠線。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L57: {
        code: 'L57',
        start: '#L57',
        topic: { 'zh-HK': '花盆小船', en: 'Workshop 57' },
        ask: {
          'zh-HK': '增加載重，水面相對船身會怎樣改變？',
          en: 'How does the waterline change when you add weight?',
        },
        doIt: {
          'zh-HK': '按虛線組裝。讓船上的綠線貼着水面。加上砝碼，讓綠線貼着水面。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L58: {
        code: 'L58',
        start: '#L58',
        topic: { 'zh-HK': '雨後微風', en: 'Workshop 58' },
        ask: { 'zh-HK': '哪一面帆能讓船停在碼頭？', en: 'Which sail will stop the boat at the dock?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小船停在綠色碼頭。選一面帆，讓船停在綠色碼頭。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L59: {
        code: 'L59',
        start: '#L59',
        topic: { 'zh-HK': '花園水庫', en: 'Workshop 59' },
        ask: { 'zh-HK': '哪個屋頂能收集剛好足夠的雨水？', en: 'Which roof will collect just enough rain?' },
        doIt: {
          'zh-HK': '按虛線組裝。把水接到綠線。選一片屋頂，把水接到綠線。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L60: {
        code: 'L60',
        start: '#L60',
        topic: { 'zh-HK': '雲上紙杯', en: 'Workshop 60' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L61: {
        code: 'L61',
        start: '#L61',
        topic: { 'zh-HK': '山谷短橋', en: 'Bridge crossing' },
        ask: {
          'zh-HK': '哪一種橋面能承托小車？先說出你的理由。',
          en: 'Which deck will support the car? Predict and give a reason.',
        },
        doIt: {
          'zh-HK': '裝好支柱，先選色紙試車。只換一塊橋面再試，留意形狀和車輪。',
          en: 'Build the supports. Try paper first. Change just the deck and watch its shape and the wheels.',
        },
        explain: {
          'zh-HK': '兩次試車有何不同？用橋面的變化解釋結果。',
          en: 'What changed between runs? Explain with what you saw on the deck.',
        },
        expect: {
          'zh-HK': '說出改變的一項材料和兩次可見的結果。',
          en: 'Name the changed material and two visible results.',
        },
        coach: [
          {
            'zh-HK': '展示兩種橋面。先投票，請學生用手勢模擬橋面受力後的形狀。',
            en: 'Show the decks. Vote first. Ask pupils to mime how each deck might bend.',
          },
          {
            'zh-HK': '一人操作，一人留意車輪和橋面。保持支柱不變，換一種材料再試。',
            en: 'One builds and the other watches the wheels and deck. Keep the supports fixed and change the material.',
          },
          {
            'zh-HK': '請兩組用不同結果作證。追問橋面彎曲和能否通車有甚麼關係。',
            en: 'Invite two groups to compare outcomes. How did the bend affect the crossing?',
          },
        ],
        limit: {
          'zh-HK': '這是課堂模型。保持支柱和車輛不變，讓學生根據試車結果解釋。',
          en: 'Keep the supports and car fixed. Interpret these trials as a classroom model.',
        },
      },
      L62: {
        code: 'L62',
        start: '#L62',
        topic: { 'zh-HK': '升降小屋', en: 'Workshop 62' },
        ask: { 'zh-HK': '哪個砝碼可以把小熊送到窗台？', en: 'Which weight could lift the bear to the window?' },
        doIt: {
          'zh-HK': '按虛線組裝。把小熊升到綠色窗台。加上砝碼，讓小熊到窗台。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L63: {
        code: 'L63',
        start: '#L63',
        topic: { 'zh-HK': '峽谷快車', en: 'Workshop 63' },
        ask: { 'zh-HK': '用哪種墊能讓小車停在綠線內？', en: 'Which pad will stop the car inside the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小車停在綠線內。選一塊墊，讓車停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L64: {
        code: 'L64',
        start: '#L64',
        topic: { 'zh-HK': '重木牌', en: 'Workshop 64' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L65: {
        code: 'L65',
        start: '#L65',
        topic: { 'zh-HK': '長橋大考驗', en: 'Bridge crossing' },
        ask: {
          'zh-HK': '哪一種橋面能承托小車？先說出你的理由。',
          en: 'Which deck will support the car? Predict and give a reason.',
        },
        doIt: {
          'zh-HK': '裝好支柱，先選色紙試車。只換一塊橋面再試，留意形狀和車輪。',
          en: 'Build the supports. Try paper first. Change just the deck and watch its shape and the wheels.',
        },
        explain: {
          'zh-HK': '兩次試車有何不同？用橋面的變化解釋結果。',
          en: 'What changed between runs? Explain with what you saw on the deck.',
        },
        expect: {
          'zh-HK': '說出改變的一項材料和兩次可見的結果。',
          en: 'Name the changed material and two visible results.',
        },
        coach: [
          {
            'zh-HK': '展示兩種橋面。先投票，請學生用手勢模擬橋面受力後的形狀。',
            en: 'Show the decks. Vote first. Ask pupils to mime how each deck might bend.',
          },
          {
            'zh-HK': '一人操作，一人留意車輪和橋面。保持支柱不變，換一種材料再試。',
            en: 'One builds and the other watches the wheels and deck. Keep the supports fixed and change the material.',
          },
          {
            'zh-HK': '請兩組用不同結果作證。追問橋面彎曲和能否通車有甚麼關係。',
            en: 'Invite two groups to compare outcomes. How did the bend affect the crossing?',
          },
        ],
        limit: {
          'zh-HK': '這是課堂模型。保持支柱和車輛不變，讓學生根據試車結果解釋。',
          en: 'Keep the supports and car fixed. Interpret these trials as a classroom model.',
        },
      },
      L66: {
        code: 'L66',
        start: '#L66',
        topic: { 'zh-HK': '短臂吊重', en: 'Workshop 66' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L67: {
        code: 'L67',
        start: '#L67',
        topic: { 'zh-HK': '半山運貨', en: 'Workshop 67' },
        ask: { 'zh-HK': '哪個砝碼可以把小熊送到窗台？', en: 'Which weight could lift the bear to the window?' },
        doIt: {
          'zh-HK': '按虛線組裝。把小熊升到綠色窗台。加上砝碼，讓小熊到窗台。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L68: {
        code: 'L68',
        start: '#L68',
        topic: { 'zh-HK': '山頂小球', en: 'Workshop 68' },
        ask: { 'zh-HK': '哪種墊能讓球彈到指定高度？', en: 'Which pad will send the ball to the target height?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球彈到綠色高度。選一塊墊，讓球彈到綠色高度。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L69: {
        code: 'L69',
        start: '#L69',
        topic: { 'zh-HK': '深谷載貨', en: 'Bridge crossing' },
        ask: {
          'zh-HK': '哪一種橋面能承托小車？先說出你的理由。',
          en: 'Which deck will support the car? Predict and give a reason.',
        },
        doIt: {
          'zh-HK': '裝好支柱，先選色紙試車。只換一塊橋面再試，留意形狀和車輪。',
          en: 'Build the supports. Try paper first. Change just the deck and watch its shape and the wheels.',
        },
        explain: {
          'zh-HK': '兩次試車有何不同？用橋面的變化解釋結果。',
          en: 'What changed between runs? Explain with what you saw on the deck.',
        },
        expect: {
          'zh-HK': '說出改變的一項材料和兩次可見的結果。',
          en: 'Name the changed material and two visible results.',
        },
        coach: [
          {
            'zh-HK': '展示兩種橋面。先投票，請學生用手勢模擬橋面受力後的形狀。',
            en: 'Show the decks. Vote first. Ask pupils to mime how each deck might bend.',
          },
          {
            'zh-HK': '一人操作，一人留意車輪和橋面。保持支柱不變，換一種材料再試。',
            en: 'One builds and the other watches the wheels and deck. Keep the supports fixed and change the material.',
          },
          {
            'zh-HK': '請兩組用不同結果作證。追問橋面彎曲和能否通車有甚麼關係。',
            en: 'Invite two groups to compare outcomes. How did the bend affect the crossing?',
          },
        ],
        limit: {
          'zh-HK': '這是課堂模型。保持支柱和車輛不變，讓學生根據試車結果解釋。',
          en: 'Keep the supports and car fixed. Interpret these trials as a classroom model.',
        },
      },
      L70: {
        code: 'L70',
        start: '#L70',
        topic: { 'zh-HK': '峽谷飛球', en: 'Workshop 70' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L71: {
        code: 'L71',
        start: '#L71',
        topic: { 'zh-HK': '近岸低飛', en: 'Workshop 71' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L72: {
        code: 'L72',
        start: '#L72',
        topic: { 'zh-HK': '山頂金字塔', en: 'Workshop 72' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L73: {
        code: 'L73',
        start: '#L73',
        topic: { 'zh-HK': '五塊木牌', en: 'Workshop 73' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L74: {
        code: 'L74',
        start: '#L74',
        topic: { 'zh-HK': '山洞送球', en: 'Workshop 74' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L75: {
        code: 'L75',
        start: '#L75',
        topic: { 'zh-HK': '高台強風', en: 'Workshop 75' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L76: {
        code: 'L76',
        start: '#L76',
        topic: { 'zh-HK': '高空小杯', en: 'Workshop 76' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L77: {
        code: 'L77',
        start: '#L77',
        topic: { 'zh-HK': '穿越隧道', en: 'Workshop 77' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L78: {
        code: 'L78',
        start: '#L78',
        topic: { 'zh-HK': '山谷側風', en: 'Workshop 78' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L79: {
        code: 'L79',
        start: '#L79',
        topic: { 'zh-HK': '遠方紙杯', en: 'Workshop 79' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L80: {
        code: 'L80',
        start: '#L80',
        topic: { 'zh-HK': '風中接力', en: 'Workshop 80' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L81: {
        code: 'L81',
        start: '#L81',
        topic: { 'zh-HK': '大風靠岸', en: 'Workshop 81' },
        ask: { 'zh-HK': '哪一面帆能讓船停在碼頭？', en: 'Which sail will stop the boat at the dock?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小船停在綠色碼頭。選一面帆，讓船停在綠色碼頭。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L82: {
        code: 'L82',
        start: '#L82',
        topic: { 'zh-HK': '碼頭滑道', en: 'Workshop 82' },
        ask: { 'zh-HK': '用哪種墊能讓小球停在綠線內？', en: 'Which pad will stop the ball in the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球停在綠線內。選一塊墊，讓球停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L83: {
        code: 'L83',
        start: '#L83',
        topic: { 'zh-HK': '燈塔補給', en: 'Workshop 83' },
        ask: {
          'zh-HK': '增加載重，水面相對船身會怎樣改變？',
          en: 'How does the waterline change when you add weight?',
        },
        doIt: {
          'zh-HK': '按虛線組裝。讓船上的綠線貼着水面。加上砝碼，讓綠線貼着水面。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L84: {
        code: 'L84',
        start: '#L84',
        topic: { 'zh-HK': '碼頭吊籃', en: 'Workshop 84' },
        ask: { 'zh-HK': '哪個砝碼可以把小熊送到窗台？', en: 'Which weight could lift the bear to the window?' },
        doIt: {
          'zh-HK': '按虛線組裝。把小熊升到綠色窗台。加上砝碼，讓小熊到窗台。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L85: {
        code: 'L85',
        start: '#L85',
        topic: { 'zh-HK': '臨海高台', en: 'Workshop 85' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L86: {
        code: 'L86',
        start: '#L86',
        topic: { 'zh-HK': '儲水小站', en: 'Workshop 86' },
        ask: { 'zh-HK': '哪個屋頂能收集剛好足夠的雨水？', en: 'Which roof will collect just enough rain?' },
        doIt: {
          'zh-HK': '按虛線組裝。把水接到綠線。選一片屋頂，把水接到綠線。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L87: {
        code: 'L87',
        start: '#L87',
        topic: { 'zh-HK': '燈塔吊橋', en: 'Bridge crossing' },
        ask: {
          'zh-HK': '哪一種橋面能承托小車？先說出你的理由。',
          en: 'Which deck will support the car? Predict and give a reason.',
        },
        doIt: {
          'zh-HK': '裝好支柱，先選色紙試車。只換一塊橋面再試，留意形狀和車輪。',
          en: 'Build the supports. Try paper first. Change just the deck and watch its shape and the wheels.',
        },
        explain: {
          'zh-HK': '兩次試車有何不同？用橋面的變化解釋結果。',
          en: 'What changed between runs? Explain with what you saw on the deck.',
        },
        expect: {
          'zh-HK': '說出改變的一項材料和兩次可見的結果。',
          en: 'Name the changed material and two visible results.',
        },
        coach: [
          {
            'zh-HK': '展示兩種橋面。先投票，請學生用手勢模擬橋面受力後的形狀。',
            en: 'Show the decks. Vote first. Ask pupils to mime how each deck might bend.',
          },
          {
            'zh-HK': '一人操作，一人留意車輪和橋面。保持支柱不變，換一種材料再試。',
            en: 'One builds and the other watches the wheels and deck. Keep the supports fixed and change the material.',
          },
          {
            'zh-HK': '請兩組用不同結果作證。追問橋面彎曲和能否通車有甚麼關係。',
            en: 'Invite two groups to compare outcomes. How did the bend affect the crossing?',
          },
        ],
        limit: {
          'zh-HK': '這是課堂模型。保持支柱和車輛不變，讓學生根據試車結果解釋。',
          en: 'Keep the supports and car fixed. Interpret these trials as a classroom model.',
        },
      },
      L88: {
        code: 'L88',
        start: '#L88',
        topic: { 'zh-HK': '跳到燈頂', en: 'Workshop 88' },
        ask: { 'zh-HK': '哪種墊能讓球彈到指定高度？', en: 'Which pad will send the ball to the target height?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小球彈到綠色高度。選一塊墊，讓球彈到綠色高度。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L89: {
        code: 'L89',
        start: '#L89',
        topic: { 'zh-HK': '燈塔平衡', en: 'Workshop 89' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L90: {
        code: 'L90',
        start: '#L90',
        topic: { 'zh-HK': '最後一班船', en: 'Workshop 90' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L91: {
        code: 'L91',
        start: '#L91',
        topic: { 'zh-HK': '星光噴泉', en: 'Workshop 91' },
        ask: { 'zh-HK': '哪個屋頂能收集剛好足夠的雨水？', en: 'Which roof will collect just enough rain?' },
        doIt: {
          'zh-HK': '按虛線組裝。把水接到綠線。選一片屋頂，把水接到綠線。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L92: {
        code: 'L92',
        start: '#L92',
        topic: { 'zh-HK': '星夜天秤', en: 'Workshop 92' },
        ask: { 'zh-HK': '哪個砝碼能讓天秤平衡？', en: 'Which weight could balance the scale?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓天秤兩邊一樣高。加上砝碼，讓天秤平衡。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L93: {
        code: 'L93',
        start: '#L93',
        topic: { 'zh-HK': '星光碼頭', en: 'Workshop 93' },
        ask: { 'zh-HK': '哪一面帆能讓船停在碼頭？', en: 'Which sail will stop the boat at the dock?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小船停在綠色碼頭。選一面帆，讓船停在綠色碼頭。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L94: {
        code: 'L94',
        start: '#L94',
        topic: { 'zh-HK': '嘉年華車隊', en: 'Bridge crossing' },
        ask: {
          'zh-HK': '哪一種橋面能承托小車？先說出你的理由。',
          en: 'Which deck will support the car? Predict and give a reason.',
        },
        doIt: {
          'zh-HK': '裝好支柱，先選色紙試車。只換一塊橋面再試，留意形狀和車輪。',
          en: 'Build the supports. Try paper first. Change just the deck and watch its shape and the wheels.',
        },
        explain: {
          'zh-HK': '兩次試車有何不同？用橋面的變化解釋結果。',
          en: 'What changed between runs? Explain with what you saw on the deck.',
        },
        expect: {
          'zh-HK': '說出改變的一項材料和兩次可見的結果。',
          en: 'Name the changed material and two visible results.',
        },
        coach: [
          {
            'zh-HK': '展示兩種橋面。先投票，請學生用手勢模擬橋面受力後的形狀。',
            en: 'Show the decks. Vote first. Ask pupils to mime how each deck might bend.',
          },
          {
            'zh-HK': '一人操作，一人留意車輪和橋面。保持支柱不變，換一種材料再試。',
            en: 'One builds and the other watches the wheels and deck. Keep the supports fixed and change the material.',
          },
          {
            'zh-HK': '請兩組用不同結果作證。追問橋面彎曲和能否通車有甚麼關係。',
            en: 'Invite two groups to compare outcomes. How did the bend affect the crossing?',
          },
        ],
        limit: {
          'zh-HK': '這是課堂模型。保持支柱和車輛不變，讓學生根據試車結果解釋。',
          en: 'Keep the supports and car fixed. Interpret these trials as a classroom model.',
        },
      },
      L95: {
        code: 'L95',
        start: '#L95',
        topic: { 'zh-HK': '月亮升降機', en: 'Workshop 95' },
        ask: { 'zh-HK': '哪個砝碼可以把小熊送到窗台？', en: 'Which weight could lift the bear to the window?' },
        doIt: {
          'zh-HK': '按虛線組裝。把小熊升到綠色窗台。加上砝碼，讓小熊到窗台。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L96: {
        code: 'L96',
        start: '#L96',
        topic: { 'zh-HK': '煙花快車', en: 'Workshop 96' },
        ask: { 'zh-HK': '用哪種墊能讓小車停在綠線內？', en: 'Which pad will stop the car inside the target?' },
        doIt: {
          'zh-HK': '按虛線組裝。讓小車停在綠線內。選一塊墊，讓車停在綠線內。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L97: {
        code: 'L97',
        start: '#L97',
        topic: { 'zh-HK': '連環亮燈', en: 'Workshop 97' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L98: {
        code: 'L98',
        start: '#L98',
        topic: { 'zh-HK': '穿越星門', en: 'Workshop 98' },
        ask: { 'zh-HK': '哪個方向可以把物件送進杯中？', en: 'Which direction will send the object into the cup?' },
        doIt: {
          'zh-HK': '按虛線組裝。把物件送進杯裏。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L99: {
        code: 'L99',
        start: '#L99',
        topic: { 'zh-HK': '最高的紙杯', en: 'Workshop 99' },
        ask: { 'zh-HK': '改變發射方向，哪個紙杯會先倒下？', en: 'Which cup falls first if you change direction?' },
        doIt: {
          'zh-HK': '按虛線組裝。把紙杯碰下來。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      L100: {
        code: 'L100',
        start: '#L100',
        topic: { 'zh-HK': '百關大巡遊', en: 'Workshop 100' },
        ask: { 'zh-HK': '怎樣讓最後一塊木牌倒下？', en: 'How could you topple the last domino?' },
        doIt: {
          'zh-HK': '按虛線組裝。推倒整排木牌。選一件，拖到彈帶上。',
          en: 'Build on the outlines. Test a choice, change just one thing and try again.',
        },
        explain: {
          'zh-HK': '你改了甚麼？哪個畫面可以證明你的判斷？',
          en: 'What did you change? What did you see that supports your idea?',
        },
        expect: {
          'zh-HK': '對照兩次嘗試，說明選擇和結果的關係。',
          en: 'Compare two runs and connect one choice to its effect.',
        },
        coach: [
          {
            'zh-HK': '一人預測，一人操作，一人觀察。先指出目標位置。',
            en: 'Assign a predictor, a builder and an observer. Point to the target.',
          },
          {
            'zh-HK': '先記下一個可見結果。交換角色，只改一項再試。',
            en: 'Record one visible outcome. Rotate roles and change one thing.',
          },
          {
            'zh-HK': '請另一組依照說明重做，檢查能否得到同樣結果。',
            en: 'Can another group reproduce the outcome using this explanation?',
          },
        ],
        limit: {
          'zh-HK': '按關卡編號可重選。鼓勵學生指出觀察到的證據。',
          en: 'Use the level number to revisit a task. Ask for observable evidence.',
        },
      },
      I02: {
        code: 'I02',
        start: '#I02',
        topic: { 'zh-HK': '送貨小車', en: 'Design 02' },
        ask: {
          'zh-HK': '製作一輛小車，把一塊擦膠運送到另一張桌子。',
          en: 'What functions does this invention need?',
        },
        doIt: {
          'zh-HK': '為「送貨小車」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I03: {
        code: 'I03',
        start: '#I03',
        topic: { 'zh-HK': '跨河小橋', en: 'Design 03' },
        ask: { 'zh-HK': '讓玩具車駛過一條寬 15 厘米的河。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「跨河小橋」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I04: {
        code: 'I04',
        start: '#I04',
        topic: { 'zh-HK': '小熊避雨亭', en: 'Design 04' },
        ask: { 'zh-HK': '下雨了，請為紙熊建一間能擋雨的小屋。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「小熊避雨亭」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I05: {
        code: 'I05',
        start: '#I05',
        topic: { 'zh-HK': '護蛋速遞', en: 'Design 05' },
        ask: { 'zh-HK': '將一隻容易變形的泥膠蛋送到鄰組。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「護蛋速遞」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I06: {
        code: 'I06',
        start: '#I06',
        topic: { 'zh-HK': '瞭望塔', en: 'Design 06' },
        ask: { 'zh-HK': '建一座能承托小玩偶的塔。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「瞭望塔」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I07: {
        code: 'I07',
        start: '#I07',
        topic: { 'zh-HK': '雨聲樂器', en: 'Design 07' },
        ask: { 'zh-HK': '用雙手模仿大雨和微雨的聲音。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「雨聲樂器」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I08: {
        code: 'I08',
        start: '#I08',
        topic: { 'zh-HK': '慢速球道', en: 'Design 08' },
        ask: { 'zh-HK': '讓一個大球慢慢滾動，最後停在指定位置。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「慢速球道」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I09: {
        code: 'I09',
        start: '#I09',
        topic: { 'zh-HK': '迷你劇場', en: 'Design 09' },
        ask: { 'zh-HK': '在桌面上為同學演一幕會動的紙偶戲。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「迷你劇場」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I10: {
        code: 'I10',
        start: '#I10',
        topic: { 'zh-HK': '載貨小船', en: 'Design 10' },
        ask: { 'zh-HK': '用一艘小船把三塊積木運到對岸。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「載貨小船」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      I11: {
        code: 'I11',
        start: '#I11',
        topic: { 'zh-HK': '長臂夾夾樂', en: 'Design 11' },
        ask: { 'zh-HK': '留在原位，試着夾起桌面遠處的紙團。', en: 'What functions does this invention need?' },
        doIt: {
          'zh-HK': '為「長臂夾夾樂」選材料。把物件連到功能分支，再移除一件試試。',
          en: 'Link the materials to their functions and try removing one.',
        },
        explain: {
          'zh-HK': '哪項功能受影響？請指出另一種合適的材料。',
          en: 'Which function changed? Suggest a substitute.',
        },
        expect: {
          'zh-HK': '畫出材料與功能的關係，解釋設計選擇。',
          en: 'Map each part to a function and justify a choice.',
        },
        coach: [
          { 'zh-HK': '先讀任務，圈出限制條件。', en: 'Identify the constraints in the brief.' },
          {
            'zh-HK': '讓操作員配對，另一位同學提出反例。',
            en: 'One pupil connects parts, the other challenges a choice.',
          },
          {
            'zh-HK': '請同伴接手測試，記錄一個需要改良的細節。',
            en: 'Have another team test it and record a detail to improve.',
          },
        ],
        limit: {
          'zh-HK': '先選用內置材料，以模型討論設計。',
          en: 'Start with built-in materials and discuss the model.',
        },
      },
      SHOW: {
        code: 'SHOW',
        start: '#SHOW',
        topic: { 'zh-HK': '收集與介紹', en: 'Show and tell' },
        ask: { 'zh-HK': '哪一件物件有兩種用途？', en: 'What object has two possible uses?' },
        doIt: {
          'zh-HK': '用現有材料或拍下一件物件，說出它的特點。讓同伴猜用途。',
          en: 'Choose an existing item or photograph an object. Describe its properties and ask a partner to guess the use.',
        },
        explain: {
          'zh-HK': '同伴提出的新用途可行嗎？用物件的一項特性解釋。',
          en: 'Would your partner’s idea work? Explain using one property.',
        },
        expect: { 'zh-HK': '用特性和用途完整介紹一件物件。', en: 'Introduce an object by its property and purpose.' },
        coach: [
          { 'zh-HK': '只拍物件，可選內置材料。', en: 'Use objects only or supplied items.' },
          { 'zh-HK': '先描述，邀請同伴猜用途。', en: 'Describe first and invite a guess.' },
          { 'zh-HK': '留意學生能否把特性與用途連起來。', en: 'Listen for a clear link between property and use.' },
        ],
        limit: {
          'zh-HK': '不拍攝人物、名牌、住址或其他個人資料。',
          en: 'Keep people and identifying details out of photos.',
        },
      },
      LAB: {
        code: 'LAB',
        start: '#LAB',
        topic: { 'zh-HK': '發明圖', en: 'Invention map' },
        ask: { 'zh-HK': '要解決一個生活難題，需要哪些功能？', en: 'What functions would solve an everyday problem?' },
        doIt: {
          'zh-HK': '畫出兩條功能分支，連接材料，暫時移除一件再測試。',
          en: 'Add two branches, connect materials and test what happens with one removed.',
        },
        explain: {
          'zh-HK': '缺少哪件材料會令發明失效？可用甚麼代替？',
          en: 'Which part is essential? Suggest a substitute.',
        },
        expect: { 'zh-HK': '用兩條功能分支說明材料的必要性。', en: 'Justify material choices with two branches.' },
        coach: [
          { 'zh-HK': '先說需要，不限定成品。', en: 'Start with a need.' },
          { 'zh-HK': '同伴輪流提出材料和反例。', en: 'Take turns proposing parts and alternatives.' },
          { 'zh-HK': '讓另一組指出缺少的功能。', en: 'Ask another team to spot a missing function.' },
        ],
        limit: {
          'zh-HK': '可直接選用材料庫。相片和語音只留在作品檔。',
          en: 'Use the item library. Media stays in the project.',
        },
      },
    },
    facilitation: {
      byCode: {
        L01: 'object',
        L02: 'object',
        L03: 'object',
        L04: 'object',
        L05: 'object',
        L06: 'object',
        L07: 'object',
        L08: 'object',
        L09: 'object',
        L10: 'object',
        L11: 'object',
        L12: 'trial',
        L13: 'trial',
        L14: 'trial',
        L15: 'trial',
        L16: 'trial',
        L17: 'trial',
        L18: 'trial',
        L19: 'trial',
        L20: 'trial',
        L21: 'trial',
        L22: 'trial',
        L23: 'trial',
        L24: 'trial',
        L25: 'trial',
        L26: 'trial',
        L27: 'bridge',
        L28: 'trial',
        L29: 'trial',
        L30: 'trial',
        L31: 'trial',
        L32: 'trial',
        L33: 'trial',
        L34: 'trial',
        L35: 'trial',
        L36: 'trial',
        L37: 'trial',
        L38: 'trial',
        L39: 'trial',
        L40: 'trial',
        L41: 'trial',
        L42: 'trial',
        L43: 'trial',
        L44: 'trial',
        L45: 'trial',
        L46: 'trial',
        L47: 'trial',
        L48: 'trial',
        L49: 'trial',
        L50: 'trial',
        L51: 'trial',
        L52: 'trial',
        L53: 'trial',
        L54: 'bridge',
        L55: 'trial',
        L56: 'trial',
        L57: 'trial',
        L58: 'trial',
        L59: 'trial',
        L60: 'trial',
        L61: 'bridge',
        L62: 'trial',
        L63: 'trial',
        L64: 'trial',
        L65: 'bridge',
        L66: 'trial',
        L67: 'trial',
        L68: 'trial',
        L69: 'bridge',
        L70: 'trial',
        L71: 'trial',
        L72: 'trial',
        L73: 'trial',
        L74: 'trial',
        L75: 'trial',
        L76: 'trial',
        L77: 'trial',
        L78: 'trial',
        L79: 'trial',
        L80: 'trial',
        L81: 'trial',
        L82: 'trial',
        L83: 'trial',
        L84: 'trial',
        L85: 'trial',
        L86: 'trial',
        L87: 'bridge',
        L88: 'trial',
        L89: 'trial',
        L90: 'trial',
        L91: 'trial',
        L92: 'trial',
        L93: 'trial',
        L94: 'bridge',
        L95: 'trial',
        L96: 'trial',
        L97: 'trial',
        L98: 'trial',
        L99: 'trial',
        L100: 'trial',
        I02: 'map',
        I03: 'map',
        I04: 'map',
        I05: 'map',
        I06: 'map',
        I07: 'map',
        I08: 'map',
        I09: 'map',
        I10: 'map',
        I11: 'map',
        SHOW: 'object',
        LAB: 'map',
      },
      library: {
        object: {
          '5': {
            'zh-HK': '只選一件內置物件，讓同伴先聽特點再猜用途。',
            en: 'Use one supplied object. Describe a property before asking the class to guess a use.',
          },
          '10': {
            'zh-HK': '一人提出需要，另一人選物，說明理由後交換角色。全程可用內置圖像。',
            en: 'One names a need, the other chooses an object and explains. Swap roles. Supplied images suffice.',
          },
          '20': {
            'zh-HK': '先用內置物件完成一輪，再換一個生活情境。兩組交換物件，試說何時不適用。',
            en: 'Complete one round, change the context and swap objects. Give a situation where the same object would not work.',
          },
          probe: {
            'zh-HK': '若只說「它有用」，請學生指着物件說明哪一部分有用，換掉它有何影響。',
            en: 'If a pupil just says it works, ask which part helps and what happens if it is replaced.',
          },
          exit: {
            'zh-HK': '請學生以「我選＿＿，因為它能＿＿」介紹一件物件，再提出一個替代方案。',
            en: 'Ask for an object, a reason for choosing it and a possible alternative.',
          },
        },
        trial: {
          '5': {
            'zh-HK': '教師操作一次，先請學生指出目標位置，再觀察結果。',
            en: 'Run one demonstration. Ask pupils to point to the target before seeing the outcome.',
          },
          '10': {
            'zh-HK': '同伴輪流操作。第二次只改一項選擇，觀察結果有沒有接近目標。',
            en: 'Take turns. Change just one choice and check whether the second trial is closer to the goal.',
          },
          '20': {
            'zh-HK': '同一組先後試兩種做法，記下改動和結果。讓另一組預測第三次會怎樣，再試一次。',
            en: 'Record two attempts with a single change. Ask another group to predict the next outcome and test it.',
          },
          probe: {
            'zh-HK': '若學生反覆碰運氣，暫停遊戲，請他先指出上次結果與目標的差距。',
            en: 'Pause repeated guessing. Ask how the last result differed from the target.',
          },
          exit: {
            'zh-HK': '說出「我改了＿＿，結果＿＿」。讓同伴根據觀察提出下一次的選擇。',
            en: 'State one change and its result. Ask a partner to use that observation to choose the next trial.',
          },
        },
        bridge: {
          '5': {
            'zh-HK': '先在投影畫面放好支柱，讓全班猜哪塊橋面能通車，再進行兩次試車。',
            en: 'Prepare the supports on screen. Vote before testing two decks.',
          },
          '10': {
            'zh-HK': '一人建橋，一人觀察。每次只改橋面，在兩次試車的同一刻暫停比較。',
            en: 'One builds, the other observes. Change only the deck and pause both runs at the same instant.',
          },
          '20': {
            'zh-HK': '先以色紙和雪條棍各試一次。將兩段重播停在車輪到達橋中央的一刻，換人再用第三種材料驗證推測。',
            en: 'Try paper and a wooden stick. Pause both runs as the wheels reach mid-span. Swap roles and test a third material.',
          },
          probe: {
            'zh-HK': '若只憑顏色猜強弱，追問「兩次試車有甚麼沒變？車輪到達橋中央時，橋面有甚麼不同？」',
            en: 'If colour is used as proof, ask what stayed fixed and how the two decks looked at mid-span.',
          },
          exit: {
            'zh-HK': '學生指出一項固定條件、一項改動及畫面中的一個差異。只就這個模型下結論。',
            en: 'Ask for one control, one change and one visible difference. Limit the conclusion to this model.',
          },
        },
        map: {
          '5': {
            'zh-HK': '從一項需要開始，讓全班指出一個功能和一件能提供這個功能的材料。',
            en: 'Start with one need. Match one function to a material.',
          },
          '10': {
            'zh-HK': '用內置材料連接兩個功能。一人說明設計，另一人挑出可替代的材料。',
            en: 'Connect two functions using supplied materials. One explains, the other proposes a substitute.',
          },
          '20': {
            'zh-HK': '小組分別設計和測試。交換發明圖，移除一項材料，說明影響，再測試替代方案。',
            en: 'Swap invention maps. Remove a material, explain what changed and try a substitute.',
          },
          probe: {
            'zh-HK': '列出許多物件仍未能解決問題時，問「哪一項需要還沒有相應的功能？」',
            en: 'If a long list fails to solve the problem, ask which need still lacks a function.',
          },
          exit: {
            'zh-HK': '請小組沿一條連線，說明材料、功能和需要之間的關係。',
            en: 'Trace one link from material to function to need.',
          },
        },
      },
    },
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '物件、工作檔與合併',
    en: 'Items, projects and groups',
  },
}
