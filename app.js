'use strict';

// ─── Text database ─────────────────────────────────────────────────────────────

const TEXTS = {
  zh: [
    '今天天氣非常晴朗，陽光普照大地。我決定去公園散步，感受大自然的美好。路邊的花草樹木都充滿了生機，讓人心曠神怡。這樣的日子真是令人愉快。',
    '科技的進步正在深刻地改變我們的生活方式。人工智慧、大數據和雲端運算重新塑造了各個行業。我們需要不斷學習新知識，才能跟上這個快速變化的時代。',
    '閱讀是獲取知識最好的方法之一。透過書籍，我們可以了解不同的文化、歷史和思想觀念。養成良好的閱讀習慣，對個人的成長有著深遠而持久的影響。',
    '健康的生活方式包括均衡的飲食、適量的運動和充足的睡眠。每天保持良好的作息習慣，能讓我們擁有充沛的精力，提升整體的生活品質。',
    '台灣是一座美麗的寶島，擁有豐富的自然景觀和多元的文化底蘊。從巍峨的高山到碧藍的海岸，從繁華的都市到傳統的夜市，處處展現著獨特的魅力。',
    '學習一門新技能需要耐心和毅力。無論是語言學習、音樂演奏還是程式設計，只要持之以恆地練習，就能夠逐漸提升自己的能力，最終達成目標。',
    '友誼是人生中最珍貴的財富之一。真正的朋友會在你快樂時與你共享喜悅，在你困難時給予無私的支持與鼓勵。好好珍惜身邊的好友，是人生幸福的關鍵。',
    '音樂是一種能夠跨越語言和文化界限的藝術形式。無論是悠揚的古典樂曲還是充滿活力的現代流行歌曲，都能觸動我們內心深處，豐富我們的情感世界。',
    '飲食文化是一個民族最生動的文化名片。台灣小吃種類繁多，口味獨特，從基隆廟口到台南老街，每一道料理背後都蘊含著深厚的歷史與人情味。',
    '每個人心中都有一個夢想。追逐夢想的道路雖然艱辛，但只要堅持不懈，勇於面對挑戰，就能在生命的旅途中創造屬於自己的精彩篇章。',
  ],
  en: [
    'The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is commonly used for typing practice and font testing.',
    'Technology has fundamentally transformed the way we live and work. From smartphones to artificial intelligence, innovations continue to reshape our daily lives in remarkable ways.',
    'Reading books is one of the best ways to expand your knowledge and imagination. A great book can transport you to different worlds and teach you valuable lessons about life.',
    'Regular exercise is essential for maintaining good physical and mental health. Even a short daily walk can significantly improve your mood, boost energy levels, and reduce stress.',
    'Learning a new programming language takes time, dedication, and consistent practice. Start with the fundamentals, build small projects, and never be afraid to make mistakes.',
    'The beauty of nature surrounds us every day. From towering mountains to endless oceans, from dense forests to open plains, our world offers breathtaking landscapes at every turn.',
    'Effective communication is one of the most valuable skills you can develop. Clear and thoughtful expression helps build strong relationships and resolves conflicts peacefully.',
    'Cooking is both a science and an art form. Understanding the principles behind recipes allows creative cooks to experiment and craft delicious meals that bring joy to others.',
    'A good night of sleep is one of the most powerful tools for maintaining focus and creativity. Consistent rest allows the brain to consolidate memories and recharge for the next day.',
    'Curiosity is the engine of achievement. Asking questions, exploring ideas, and staying open to new perspectives are the habits that drive innovation and personal growth.',
  ],
};

// ─── 注音鍵盤對應表 (大千式 Daqian) ───────────────────────────────────────────
// [Bopomofo character, isToneMarker]

const ZHUYIN_MAP = {
  '1':['ㄅ',false], '2':['ㄉ',false], '3':['ˇ',true],  '4':['ˋ',true],
  '5':['ㄓ',false], '6':['ˊ',true],  '7':['˙',true],  '8':['ㄚ',false],
  '9':['ㄞ',false], '0':['ㄢ',false], '-':['ㄦ',false],
  'q':['ㄆ',false], 'w':['ㄊ',false], 'e':['ㄍ',false], 'r':['ㄐ',false],
  't':['ㄔ',false], 'y':['ㄗ',false], 'u':['ㄧ',false], 'i':['ㄛ',false],
  'o':['ㄟ',false], 'p':['ㄣ',false],
  'a':['ㄇ',false], 's':['ㄋ',false], 'd':['ㄎ',false], 'f':['ㄑ',false],
  'g':['ㄕ',false], 'h':['ㄘ',false], 'j':['ㄨ',false], 'k':['ㄜ',false],
  'l':['ㄠ',false], ';':['ㄤ',false],
  'z':['ㄈ',false], 'x':['ㄌ',false], 'c':['ㄏ',false], 'v':['ㄒ',false],
  'b':['ㄖ',false], 'n':['ㄙ',false], 'm':['ㄩ',false],
  ',':['ㄝ',false], '.':['ㄡ',false], '/':['ㄥ',false],
};

// Reverse: Bopomofo char → keyboard key value
const ZHUYIN_REVERSE = Object.fromEntries(
  Object.entries(ZHUYIN_MAP).map(([k, [ch]]) => [ch, k])
);

// Chinese character → first Bopomofo phonetic (covers every character in all 10 practice texts)
const CHAR_ZHUYIN_FIRST = {
  // text 1
  '今':'ㄐ','天':'ㄊ','氣':'ㄑ','非':'ㄈ','常':'ㄔ','晴':'ㄑ','朗':'ㄌ',
  '陽':'ㄧ','光':'ㄍ','普':'ㄆ','照':'ㄓ','大':'ㄉ','地':'ㄉ','我':'ㄨ',
  '決':'ㄐ','定':'ㄉ','去':'ㄑ','公':'ㄍ','園':'ㄩ','散':'ㄙ','步':'ㄅ',
  '感':'ㄍ','受':'ㄕ','自':'ㄗ','然':'ㄖ','的':'ㄉ','美':'ㄇ','好':'ㄏ',
  '路':'ㄌ','邊':'ㄅ','花':'ㄏ','草':'ㄘ','樹':'ㄕ','木':'ㄇ','都':'ㄉ',
  '充':'ㄔ','滿':'ㄇ','了':'ㄌ','生':'ㄕ','機':'ㄐ','讓':'ㄖ','人':'ㄖ',
  '心':'ㄒ','曠':'ㄎ','神':'ㄕ','怡':'ㄧ','這':'ㄓ','樣':'ㄧ','日':'ㄖ',
  '子':'ㄗ','真':'ㄓ','是':'ㄕ','令':'ㄌ','愉':'ㄩ','快':'ㄎ',
  // text 2
  '科':'ㄎ','技':'ㄐ','進':'ㄐ','正':'ㄓ','在':'ㄗ','深':'ㄕ','刻':'ㄎ',
  '改':'ㄍ','變':'ㄅ','們':'ㄇ','活':'ㄏ','方':'ㄈ','式':'ㄕ','工':'ㄍ',
  '智':'ㄓ','慧':'ㄏ','數':'ㄕ','據':'ㄐ','和':'ㄏ','雲':'ㄩ','端':'ㄉ',
  '運':'ㄩ','算':'ㄙ','重':'ㄔ','新':'ㄒ','塑':'ㄙ','造':'ㄗ','各':'ㄍ',
  '個':'ㄍ','行':'ㄏ','業':'ㄧ','需':'ㄒ','要':'ㄧ','不':'ㄅ','斷':'ㄉ',
  '學':'ㄒ','習':'ㄒ','知':'ㄓ','識':'ㄕ','才':'ㄘ','能':'ㄋ','跟':'ㄍ',
  '上':'ㄕ','速':'ㄙ','化':'ㄏ','時':'ㄕ','代':'ㄉ',
  // text 3
  '閱':'ㄩ','讀':'ㄉ','獲':'ㄏ','取':'ㄑ','最':'ㄗ','法':'ㄈ','之':'ㄓ',
  '一':'ㄧ','透':'ㄊ','過':'ㄍ','書':'ㄕ','籍':'ㄐ','可':'ㄎ','以':'ㄧ',
  '解':'ㄐ','同':'ㄊ','文':'ㄨ','歷':'ㄌ','史':'ㄕ','思':'ㄙ','想':'ㄒ',
  '觀':'ㄍ','念':'ㄋ','養':'ㄧ','成':'ㄔ','良':'ㄌ','慣':'ㄍ','對':'ㄉ',
  '長':'ㄓ','有':'ㄧ','著':'ㄓ','遠':'ㄩ','而':'ㄦ','持':'ㄔ','久':'ㄐ',
  '影':'ㄧ','響':'ㄒ',
  // text 4
  '健':'ㄐ','康':'ㄎ','包':'ㄅ','括':'ㄎ','均':'ㄐ','衡':'ㄏ','飲':'ㄧ',
  '食':'ㄕ','適':'ㄕ','量':'ㄌ','動':'ㄉ','足':'ㄗ','睡':'ㄕ','眠':'ㄇ',
  '每':'ㄇ','保':'ㄅ','作':'ㄗ','息':'ㄒ','擁':'ㄩ','沛':'ㄆ','精':'ㄐ',
  '提':'ㄊ','升':'ㄕ','整':'ㄓ','體':'ㄊ','品':'ㄆ','質':'ㄓ',
  // text 5
  '台':'ㄊ','灣':'ㄨ','座':'ㄗ','麗':'ㄌ','寶':'ㄅ','島':'ㄉ','豐':'ㄈ',
  '富':'ㄈ','景':'ㄐ','多':'ㄉ','元':'ㄩ','底':'ㄉ','蘊':'ㄩ','從':'ㄘ',
  '巍':'ㄨ','峨':'ㄜ','高':'ㄍ','山':'ㄕ','碧':'ㄅ','藍':'ㄌ','海':'ㄏ',
  '岸':'ㄢ','繁':'ㄈ','華':'ㄏ','市':'ㄕ','傳':'ㄔ','統':'ㄊ','夜':'ㄧ',
  '處':'ㄔ','展':'ㄓ','現':'ㄒ','著':'ㄓ','獨':'ㄉ','特':'ㄊ','魅':'ㄇ',
  '力':'ㄌ','到':'ㄉ',
  // text 6
  '門':'ㄇ','耐':'ㄋ','毅':'ㄧ','無':'ㄨ','論':'ㄌ','語':'ㄩ','言':'ㄧ',
  '音':'ㄧ','樂':'ㄩ','演':'ㄧ','奏':'ㄗ','還':'ㄏ','程':'ㄔ','設':'ㄕ',
  '計':'ㄐ','只':'ㄓ','恆':'ㄏ','練':'ㄌ','夠':'ㄍ','逐':'ㄓ','漸':'ㄐ',
  '己':'ㄐ','終':'ㄓ','達':'ㄉ','目':'ㄇ','標':'ㄅ',
  // text 7
  '友':'ㄧ','誼':'ㄧ','珍':'ㄓ','貴':'ㄍ','財':'ㄘ','朋':'ㄆ','會':'ㄏ',
  '你':'ㄋ','共':'ㄍ','享':'ㄒ','喜':'ㄒ','悅':'ㄩ','困':'ㄎ','難':'ㄋ',
  '給':'ㄍ','予':'ㄩ','私':'ㄙ','支':'ㄓ','鼓':'ㄍ','勵':'ㄌ','惜':'ㄒ',
  '身':'ㄕ','幸':'ㄒ','福':'ㄈ','關':'ㄍ','鍵':'ㄐ',
  // text 8
  '種':'ㄓ','跨':'ㄎ','越':'ㄩ','界':'ㄐ','限':'ㄒ','藝':'ㄧ','術':'ㄕ',
  '形':'ㄒ','悠':'ㄧ','揚':'ㄧ','古':'ㄍ','典':'ㄉ','曲':'ㄑ','流':'ㄌ',
  '歌':'ㄍ','觸':'ㄔ','內':'ㄋ','情':'ㄑ','世':'ㄕ',
  // text 9
  '民':'ㄇ','族':'ㄗ','名':'ㄇ','片':'ㄆ','小':'ㄒ','吃':'ㄔ','類':'ㄌ',
  '口':'ㄎ','味':'ㄨ','基':'ㄐ','隆':'ㄌ','廟':'ㄇ','南':'ㄋ','老':'ㄌ',
  '街':'ㄐ','道':'ㄉ','料':'ㄌ','理':'ㄌ','背':'ㄅ','後':'ㄏ','含':'ㄏ',
  '厚':'ㄏ',
  // text 10
  '夢':'ㄇ','追':'ㄓ','雖':'ㄙ','艱':'ㄐ','辛':'ㄒ','但':'ㄉ','堅':'ㄐ',
  '懈':'ㄒ','勇':'ㄩ','面':'ㄇ','挑':'ㄊ','戰':'ㄓ','命':'ㄇ','旅':'ㄌ',
  '途':'ㄊ','創':'ㄔ','屬':'ㄕ','彩':'ㄘ','篇':'ㄆ','於':'ㄩ',
};

const SHIFT_MAP = {
  '~':'`', '!':'1', '@':'2', '#':'3', '$':'4', '%':'5',
  '^':'6', '&':'7', '*':'8', '(':'9', ')':'0', '_':'-', '+':'=',
  '{':'[', '}':']', '|':'\\', ':':';', '"':"'", '<':',', '>':'.', '?':'/',
};

// ─── Keyboard layout data ──────────────────────────────────────────────────────

const KB_ROWS = [
  [
    ['`','`','lp',1],  ['1','1','lp',1],  ['2','2','lr',1],  ['3','3','lm',1],
    ['4','4','li',1],  ['5','5','li',1],  ['6','6','ri',1],  ['7','7','ri',1],
    ['8','8','rm',1],  ['9','9','rr',1],  ['0','0','rp',1],  ['-','-','rp',1],
    ['=','=','rp',1],  ['⌫',null,'rp',2],
  ],
  [
    ['⇥',null,'lp',1.5], ['Q','q','lp',1], ['W','w','lr',1], ['E','e','lm',1],
    ['R','r','li',1],    ['T','t','li',1],  ['Y','y','ri',1], ['U','u','ri',1],
    ['I','i','rm',1],    ['O','o','rr',1],  ['P','p','rp',1], ['[','[','rp',1],
    [']',']','rp',1],    ['\\','\\','rp',1.5],
  ],
  [
    ['⇪',null,'lp',1.75], ['A','a','lp',1], ['S','s','lr',1], ['D','d','lm',1],
    ['F','f','li',1],     ['G','g','li',1],  ['H','h','ri',1], ['J','j','ri',1],
    ['K','k','rm',1],     ['L','l','rr',1],  [';',';','rp',1], ["'","'",'rp',1],
    ['↵',null,'rp',2.25],
  ],
  [
    ['⇧','lshift','lp',2.25], ['Z','z','lp',1], ['X','x','lr',1], ['C','c','lm',1],
    ['V','v','li',1],          ['B','b','li',1],  ['N','n','ri',1], ['M','m','ri',1],
    [',',',','rm',1],          ['.','.','rr',1],  ['/','/','rp',1], ['⇧','rshift','rp',2.75],
  ],
];

const KB_BOTTOM = {
  pc: [
    ['Ctrl',null,'lp',1.25], ['⊞',null,'lp',1.25], ['Alt',null,'li',1.25],
    ['',  ' ', 'th','flex'],
    ['Alt',null,'ri',1.25], ['≡',null,'rp',1.25], ['Ctrl',null,'rp',1.25],
  ],
  mac: [
    ['fn',null,'lp',1], ['⌃',null,'lp',1.25], ['⌥',null,'li',1.25], ['⌘',null,'th',1.25],
    ['',  ' ', 'th','flex'],
    ['⌘',null,'th',1.25], ['⌥',null,'ri',1.25], ['←↑↓→',null,'rp',2],
  ],
  zhuyin: [
    ['Ctrl',null,'lp',1.25], ['⊞',null,'lp',1.25], ['Alt',null,'li',1.25],
    ['',  ' ', 'th','flex'],
    ['Alt',null,'ri',1.25], ['≡',null,'rp',1.25], ['Ctrl',null,'rp',1.25],
  ],
};

// ─── State ─────────────────────────────────────────────────────────────────────

const state = {
  lang:    'zh',
  kbMode:  'pc',
  textIndex: 0,
  targetText: '',
  isComposing: false,
  compositionStart: 0,
  startTime: null,
  timerInterval: null,
  isComplete: false,
};

const keyLookup = {};

// ─── DOM ───────────────────────────────────────────────────────────────────────

const $ = id => document.getElementById(id);
const dom = {
  textDisplay:      $('text-display'),
  input:            $('input'),
  typingZone:       $('typing-zone'),
  progressFill:     $('progress-fill'),
  statTime:         $('stat-time'),
  statSpeed:        $('stat-speed'),
  statSpeedLabel:   $('stat-speed-label'),
  statAccuracy:     $('stat-accuracy'),
  statProgress:     $('stat-progress'),
  restartBtn:       $('restart-btn'),
  newTextBtn:       $('new-text-btn'),
  modalBackdrop:    $('modal-backdrop'),
  resultTime:       $('result-time'),
  resultSpeed:      $('result-speed'),
  resultSpeedLabel: $('result-speed-label'),
  resultAccuracy:   $('result-accuracy'),
  resultErrors:     $('result-errors'),
  retryBtn:         $('retry-btn'),
  nextBtn:          $('next-btn'),
};

// ─── Keyboard: build ───────────────────────────────────────────────────────────

function appendKeys(rowEl, keys) {
  const BASE = 38, GAP = 3;
  const isZhuyin = state.kbMode === 'zhuyin';

  keys.forEach(([label, value, finger, mult]) => {
    const key = document.createElement('div');
    key.className = `kb-key f-${finger}`;

    const zh = isZhuyin && value && ZHUYIN_MAP[value];
    if (zh) {
      const [zhChar, isTone] = zh;
      key.classList.add('kb-key-zh');
      const top = document.createElement('span');
      top.className = 'zh-char' + (isTone ? ' tone' : '');
      top.textContent = zhChar;
      const bot = document.createElement('span');
      bot.className = 'qwerty-sub';
      bot.textContent = label;
      key.appendChild(top);
      key.appendChild(bot);
    } else {
      key.textContent = label;
    }

    if (mult === 'flex') {
      key.classList.add('kb-space');
    } else if (mult !== 1) {
      const w = Math.round(BASE * mult + GAP * (mult - 1)) + 'px';
      key.style.width = w;
      key.style.minWidth = w;
    }

    if (value) {
      key.dataset.val = value;
      keyLookup[value] = key;
    }

    if (value === 'f' || value === 'j') key.classList.add('home-key');
    rowEl.appendChild(key);
  });
}

function buildKeyboard() {
  const container = $('kb-rows');
  KB_ROWS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    appendKeys(rowEl, row);
    container.appendChild(rowEl);
  });
  const bottomEl = document.createElement('div');
  bottomEl.className = 'kb-row kb-row-bottom';
  appendKeys(bottomEl, KB_BOTTOM[state.kbMode]);
  container.appendChild(bottomEl);
  $('kb-section').dataset.mode = state.kbMode;
}

function rebuildKeyboard() {
  const container = $('kb-rows');
  container.innerHTML = '';
  Object.keys(keyLookup).forEach(k => delete keyLookup[k]);
  buildKeyboard();
}

// ─── Keyboard: highlight ───────────────────────────────────────────────────────

function clearKeyHighlight() {
  document.querySelectorAll('.kb-key.key-active')
    .forEach(el => el.classList.remove('key-active'));
  document.querySelectorAll('.finger-shape.finger-lit')
    .forEach(el => el.classList.remove('finger-lit'));
}

// Activate a key element and its corresponding finger shape(s).
function activateKey(keyEl) {
  if (!keyEl) return;
  keyEl.classList.add('key-active');
  const fc = [...keyEl.classList].find(c => c.startsWith('f-'))?.slice(2);
  if (fc) {
    document.querySelectorAll(`.finger-shape.f-${fc}`)
      .forEach(el => el.classList.add('finger-lit'));
  }
  return fc;
}

// Highlight a Bopomofo character's key + finger.
function highlightZhuyinKey(zhChar) {
  clearKeyHighlight();
  const keyVal = ZHUYIN_REVERSE[zhChar];
  if (keyVal) activateKey(keyLookup[keyVal]);
}

function highlightKey(char) {
  clearKeyHighlight();
  if (!char) return;

  // Chinese + Zhuyin mode: look up first phonetic → key → finger
  if (state.lang === 'zh') {
    if (state.kbMode === 'zhuyin') {
      const first = CHAR_ZHUYIN_FIRST[char];
      if (first) highlightZhuyinKey(first);
    }
    return;
  }

  let base = char;
  let needsShift = false;
  if (char >= 'A' && char <= 'Z')  { base = char.toLowerCase(); needsShift = true; }
  else if (SHIFT_MAP[char])         { base = SHIFT_MAP[char];    needsShift = true; }

  const fc = activateKey(keyLookup[base]);
  if (needsShift && fc) {
    const shiftVal    = fc.startsWith('l') ? 'rshift' : 'lshift';
    const shiftFinger = fc.startsWith('l') ? 'rp'     : 'lp';
    activateKey(keyLookup[shiftVal]);
    document.querySelectorAll(`.finger-shape.f-${shiftFinger}`)
      .forEach(el => el.classList.add('finger-lit'));
  }
}

// ─── Init ──────────────────────────────────────────────────────────────────────

function init() {
  state.textIndex = Math.floor(Math.random() * TEXTS.zh.length);
  buildKeyboard();
  loadText();
  bindEvents();

  $('kb-toggle').addEventListener('click', () => {
    const section = $('kb-section');
    const collapsed = section.classList.toggle('collapsed');
    document.querySelector('#kb-toggle .chevron').style.transform =
      collapsed ? 'rotate(-90deg)' : '';
  });

  document.querySelectorAll('.kb-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      if (mode === state.kbMode) return;
      state.kbMode = mode;
      document.querySelectorAll('.kb-mode-btn')
        .forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
      rebuildKeyboard();
      if (state.lang === 'en' && !state.isComplete) {
        highlightKey(state.targetText[getCommitted().length]);
      }
    });
  });
}

function loadText() {
  state.targetText = TEXTS[state.lang][state.textIndex];
  resetSession();
}

function resetSession() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.startTime = null;
  state.isComplete = false;
  state.isComposing = false;
  state.compositionStart = 0;

  dom.input.value = '';
  dom.input.style.fontFamily = state.lang === 'zh' ? 'var(--font-zh)' : 'var(--font-mono)';
  dom.statTime.textContent = '00:00';
  dom.statSpeed.textContent = '—';
  dom.statAccuracy.textContent = '—';
  dom.statProgress.textContent = '0%';
  dom.statSpeedLabel.textContent = state.lang === 'zh' ? '字/分' : 'WPM';
  dom.progressFill.style.width = '0%';
  dom.modalBackdrop.classList.remove('show');

  renderText();
  clearKeyHighlight();
  highlightKey(state.targetText[0]);  // handles both en and zh+zhuyin
}

// ─── Render ────────────────────────────────────────────────────────────────────

function renderText() {
  dom.textDisplay.className = `text-display lang-${state.lang}`;
  const html = state.targetText.split('').map((ch, i) => {
    const cls = i === 0 ? 'char char-current' : 'char char-untyped';
    if (ch === ' ') return `<span class="${cls} char-space" data-i="${i}">&nbsp;</span>`;
    return `<span class="${cls}" data-i="${i}">${escHtml(ch)}</span>`;
  }).join('');
  dom.textDisplay.innerHTML = html;
}

function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ─── Display update ────────────────────────────────────────────────────────────

function updateDisplay() {
  const committed = getCommitted();
  const target    = state.targetText;
  const spans     = dom.textDisplay.querySelectorAll('.char');
  let errors = 0;

  spans.forEach((span, i) => {
    const isSpace = target[i] === ' ';
    span.className = 'char' + (isSpace ? ' char-space' : '');
    if (i < committed.length) {
      if (committed[i] === target[i]) span.classList.add('char-correct');
      else { span.classList.add('char-incorrect'); errors++; }
    } else if (i === committed.length) {
      span.classList.add('char-current');
    } else {
      span.classList.add('char-untyped');
    }
  });

  const ratio = Math.min(committed.length / target.length, 1);
  dom.progressFill.style.width = (ratio * 100) + '%';
  dom.statProgress.textContent = Math.round(ratio * 100) + '%';

  if (committed.length > 0) {
    const correct = committed.split('').filter((c, i) => c === target[i]).length;
    dom.statAccuracy.textContent = Math.round(correct / committed.length * 100) + '%';
  }

  if (state.startTime) updateSpeed(committed.length);

  // English: always highlight next key.
  // Chinese + Zhuyin: highlight next char's first key when not mid-composition
  //   (compositionupdate overrides with the actual phonetic key during composition).
  if (!state.isComplete) {
    if (state.lang === 'en' || (state.kbMode === 'zhuyin' && !state.isComposing)) {
      highlightKey(target[committed.length]);
    }
  }

  const cur = dom.textDisplay.querySelector('.char-current');
  if (cur) cur.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

  dom.input.scrollTop = dom.input.scrollHeight;

  if (committed.length >= target.length && !state.isComplete) finishSession(errors);
}

function getCommitted() {
  if (state.isComposing) return dom.input.value.slice(0, state.compositionStart);
  return dom.input.value;
}

// ─── Speed ─────────────────────────────────────────────────────────────────────

function updateSpeed(charCount) {
  if (!state.startTime) return;
  const elMin = (Date.now() - state.startTime) / 60000;
  if (elMin < 0.001) return;
  dom.statSpeed.textContent = state.lang === 'zh'
    ? Math.round(charCount / elMin)
    : Math.round(charCount / 5 / elMin);
}

// ─── Timer ─────────────────────────────────────────────────────────────────────

function startTimer() {
  state.startTime = Date.now();
  state.timerInterval = setInterval(() => {
    const ms = Date.now() - state.startTime;
    dom.statTime.textContent = pad(Math.floor(ms / 60000)) + ':' + pad(Math.floor(ms / 1000) % 60);
    updateSpeed(getCommitted().length);
  }, 250);
}

function pad(n) { return String(n).padStart(2, '0'); }

function maybeStartTimer() {
  if (!state.startTime && !state.isComplete) startTimer();
}

// ─── Completion ────────────────────────────────────────────────────────────────

function finishSession(liveErrors) {
  state.isComplete = true;
  clearInterval(state.timerInterval);
  state.timerInterval = null;
  clearKeyHighlight();

  const elapsed  = Date.now() - state.startTime;
  const elMin    = elapsed / 60000;
  const target   = state.targetText;
  const typed    = dom.input.value.slice(0, target.length);
  const correct  = typed.split('').filter((c, i) => c === target[i]).length;

  let speed;
  if (state.lang === 'zh') {
    speed = Math.round(target.length / elMin);
    dom.resultSpeedLabel.textContent = '字/分';
  } else {
    speed = Math.round(target.length / 5 / elMin);
    dom.resultSpeedLabel.textContent = 'WPM';
  }

  dom.resultTime.textContent     = pad(Math.floor(elapsed / 60000)) + ':' + pad(Math.floor(elapsed / 1000) % 60);
  dom.resultSpeed.textContent    = speed;
  dom.resultAccuracy.textContent = Math.round(correct / target.length * 100) + '%';
  dom.resultErrors.textContent   = liveErrors;

  setTimeout(() => dom.modalBackdrop.classList.add('show'), 350);
}

// ─── Events ────────────────────────────────────────────────────────────────────

function bindEvents() {
  const inp = dom.input;

  inp.addEventListener('paste', e => e.preventDefault());
  inp.addEventListener('contextmenu', e => e.preventDefault());

  // ── IME composition ──────────────────────────────────────────────────────────

  inp.addEventListener('compositionstart', () => {
    state.isComposing      = true;
    state.compositionStart = inp.value.length;
    maybeStartTimer();
  });

  // Zhuyin: highlight the phonetic key currently being typed
  inp.addEventListener('compositionupdate', (e) => {
    if (state.kbMode !== 'zhuyin' || state.lang !== 'zh') return;
    const data = e.data || '';
    if (data.length > 0) highlightZhuyinKey(data[data.length - 1]);
  });

  inp.addEventListener('compositionend', () => {
    state.isComposing = false;
    clearKeyHighlight();   // clear phonetic highlight; next updateDisplay keeps it clear for Chinese
    updateDisplay();
  });

  // ── Regular input ─────────────────────────────────────────────────────────────

  inp.addEventListener('input', () => {
    if (state.isComplete) return;
    if (!state.isComposing) {
      maybeStartTimer();
      updateDisplay();
    }
  });

  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); resetSession(); return; }
    if (e.key === 'Tab')   { e.preventDefault(); }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      if (!state.isComplete) { resetSession(); inp.focus(); }
    }
  });

  inp.addEventListener('focus', () => dom.typingZone.classList.add('focused'));
  inp.addEventListener('blur',  () => dom.typingZone.classList.remove('focused'));
  dom.typingZone.addEventListener('click', () => inp.focus());

  dom.restartBtn.addEventListener('click', () => { resetSession(); inp.focus(); });
  dom.newTextBtn.addEventListener('click', nextText);
  dom.retryBtn.addEventListener('click',   () => { resetSession(); inp.focus(); });
  dom.nextBtn.addEventListener('click',    nextText);
  dom.modalBackdrop.addEventListener('click', e => {
    if (e.target === dom.modalBackdrop) { resetSession(); inp.focus(); }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === state.lang) return;
      state.lang      = lang;
      state.textIndex = Math.floor(Math.random() * TEXTS[lang].length);
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadText();
      inp.focus();
    });
  });
}

function nextText() {
  state.textIndex = (state.textIndex + 1) % TEXTS[state.lang].length;
  loadText();
  dom.input.focus();
}

// ─── Start ─────────────────────────────────────────────────────────────────────

init();
