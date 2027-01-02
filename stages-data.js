// 小二中文樂園：5 大中文探險島 × 6 關 = 30 個互動挑戰 + 臨摹常錯字庫 + 四字詞語發聲卡

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '部首與形近字島',
    subtitle: '形近字與同音字捉錯字・部首大辨析',
    icon: '🔍',
    badgeName: '認字小神探徽章',
    color: '#0f766e',
    bg: 'linear-gradient(135deg, #ccfbf1 0%, #e0f2fe 100%)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '詞語與四字詞花園',
    subtitle: '四字詞語拼圖・量詞動賓與近反義詞',
    icon: '🌼',
    badgeName: '詞語小博士徽章',
    color: '#dc2626',
    bg: 'linear-gradient(135deg, #fee2e2 0%, #ffedd5 100%)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '標點符號王國',
    subtitle: '句號問號感歎號・頓號與冒號引號',
    icon: '✍️',
    badgeName: '標點小達人徽章',
    color: '#2563eb',
    bg: 'linear-gradient(135deg, #dbeafe 0%, #ede9fe 100%)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '句式與排句工場',
    subtitle: '把字句被字句・關聯詞與排句成段',
    icon: '🧩',
    badgeName: '造句小天才徽章',
    color: '#7c3aed',
    bg: 'linear-gradient(135deg, #f3e8ff 0%, #fce7f3 100%)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '故事與寓言閱讀島',
    subtitle: '有聲記敘與寓言短文・理解與是非題',
    icon: '📖',
    badgeName: '閱讀小明星徽章',
    color: '#d97706',
    bg: 'linear-gradient(135deg, #fef3c7 0%, #dcfce7 100%)'
  }
];

function svgSunnyRiver() {
  return `<svg class="chi-svg" viewBox="0 0 260 110" aria-label="晴天小河示意圖">
    <rect x="6" y="6" width="248" height="98" rx="18" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>
    <circle cx="52" cy="34" r="15" fill="#facc15"/>
    <g stroke="#f59e0b" stroke-width="3" stroke-linecap="round">
      <line x1="52" y1="12" x2="52" y2="16"/>
      <line x1="52" y1="52" x2="52" y2="56"/>
      <line x1="30" y1="34" x2="34" y2="34"/>
      <line x1="70" y1="34" x2="74" y2="34"/>
    </g>
    <path d="M18 82 Q70 64 130 80 T242 78 L242 98 L18 98 Z" fill="#38bdf8" opacity="0.85"/>
    <path d="M36 86 Q85 78 130 86 T224 85" fill="none" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>
    <text x="152" y="46" font-size="16" font-weight="700" fill="#0369a1">日部=晴 ｜ 氵部=清</text>
  </svg>`;
}

function svgBaoFamily() {
  return `<svg class="chi-svg" viewBox="0 0 260 110" aria-label="包字族部首示意圖">
    <rect x="6" y="6" width="248" height="98" rx="18" fill="#fefce8" stroke="#fde047" stroke-width="2.5"/>
    <rect x="20" y="24" width="50" height="62" rx="12" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
    <text x="45" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="#0284c7">泡</text>
    <text x="45" y="75" text-anchor="middle" font-size="12" fill="#0369a1">氵與水有關</text>
    <rect x="78" y="24" width="50" height="62" rx="12" fill="#dcfce7" stroke="#4ade80" stroke-width="2"/>
    <text x="103" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="#15803d">跑</text>
    <text x="103" y="75" text-anchor="middle" font-size="12" fill="#166534">足與腳有關</text>
    <rect x="136" y="24" width="50" height="62" rx="12" fill="#fce7f3" stroke="#f472b6" stroke-width="2"/>
    <text x="161" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="#be185d">抱</text>
    <text x="161" y="75" text-anchor="middle" font-size="12" fill="#9d174d">扌與手有關</text>
    <rect x="194" y="24" width="50" height="62" rx="12" fill="#ffedd5" stroke="#fb923c" stroke-width="2"/>
    <text x="219" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="#c2410c">飽</text>
    <text x="219" y="75" text-anchor="middle" font-size="12" fill="#9a3412">飠與食有關</text>
  </svg>`;
}

function svgSpringGarden() {
  return `<svg class="chi-svg" viewBox="0 0 260 110" aria-label="春天花園示意圖">
    <rect x="6" y="6" width="248" height="98" rx="18" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>
    <rect x="10" y="74" width="240" height="26" rx="10" fill="#bbf7d0"/>
    <circle cx="58" cy="52" r="14" fill="#fb7185"/>
    <circle cx="58" cy="52" r="6" fill="#fde047"/>
    <line x1="58" y1="66" x2="58" y2="88" stroke="#16a34a" stroke-width="4"/>
    <circle cx="130" cy="46" r="15" fill="#c084fc"/>
    <circle cx="130" cy="46" r="6" fill="#fef08a"/>
    <line x1="130" y1="61" x2="130" y2="88" stroke="#16a34a" stroke-width="4"/>
    <circle cx="202" cy="52" r="14" fill="#38bdf8"/>
    <circle cx="202" cy="52" r="6" fill="#fde047"/>
    <line x1="202" y1="66" x2="202" y2="88" stroke="#16a34a" stroke-width="4"/>
    <text x="90" y="28" font-size="18">🦋</text>
    <text x="160" y="28" font-size="18">🐝</text>
  </svg>`;
}

export const CHALLENGES = [
  // ==================== Stage 1: 部首與形近字島 ====================
  {
    id: 's1_q1',
    stageId: 'stage1',
    type: 'typo_spotter',
    tag: '🔍 形近字捉錯字',
    prompt: '請先喺句子入面撳出寫錯咗嘅字，再揀啱嘅正字！',
    sentence: '小明己經把今天的中文功課全部做好了。',
    wrongIndex: 2,
    wrongChar: '己',
    fixOptions: ['已', '己', '巳', '巴'],
    correctFix: '已',
    explanation: '「已經」的「已」左邊豎畫半封口；「自己」的「己」左邊完全開口。記住口訣：「開口自己，半開已經」！'
  },
  {
    id: 's1_q2',
    stageId: 'stage1',
    type: 'choice',
    tag: '☀️ 青字族部首辨析',
    prompt: '「今天天氣很＿＿＿朗，河水也非常＿＿＿澈。」橫線上依次應填哪兩個字？',
    svg: svgSunnyRiver,
    options: ['晴、清', '清、晴', '請、情', '情、清'],
    answer: '晴、清',
    explanation: '「晴朗」和太陽有關，所以是日部「晴」；「清澈」和水有關，所以是三點水「清」。'
  },
  {
    id: 's1_q3',
    stageId: 'stage1',
    type: 'typo_spotter',
    tag: '🔍 同音字捉錯字',
    prompt: '細心睇下句子，撳出寫錯咗嘅同音字，幫佢改正：',
    sentence: '我明天想在去一次圖書館借故事書。',
    wrongIndex: 4,
    wrongChar: '在',
    fixOptions: ['再', '在', '左', '右'],
    correctFix: '再',
    explanation: '表示「又一次、重複」要用「再」（再去一次、再見）；「在」用來表示地點或正在做某事（在學校、在看書）。'
  },
  {
    id: 's1_q4',
    stageId: 'stage1',
    type: 'choice',
    tag: '🏃 包字族部首辨析',
    prompt: '看圖想部首：「志明吃＿＿＿早飯後，便去公園裏＿＿＿步。」橫線上依次應填哪兩個字？',
    svg: svgBaoFamily,
    options: ['飽、跑', '跑、飽', '抱、泡', '泡、跑'],
    answer: '飽、跑',
    explanation: '「吃飽」和食物有關，是食字旁「飽」；「跑步」和腳有關，是足字旁「跑」。'
  },
  {
    id: 's1_q5',
    stageId: 'stage1',
    type: 'typo_spotter',
    tag: '🔍 同音字捉錯字',
    prompt: '捉錯字小神探！撳出句子入面寫錯咗嘅字，再揀啱嘅正字：',
    sentence: '妹妹畫玩圖畫後，把蠟筆放回筆盒裏。',
    wrongIndex: 3,
    wrongChar: '玩',
    fixOptions: ['完', '玩', '元', '園'],
    correctFix: '完',
    explanation: '「畫完」表示完成、結束，要用寶蓋頭的「完」；「玩耍、玩具」才是王字旁的「玩」。'
  },
  {
    id: 's1_q6',
    stageId: 'stage1',
    type: 'choice',
    tag: '🧩 部首與字義',
    prompt: '「扌」（提手旁）大多和手的動作有關。下列哪一組字全部都有「扌」部？',
    options: ['抱、拍、拾', '跑、跳、踢', '清、泡、洗', '晴、暖、明'],
    answer: '抱、拍、拾',
    explanation: '「抱、拍、拾」都是用手的動作，部首是提手旁「扌」；「跑、跳、踢」是足部，「清、泡、洗」是水部，「晴、暖、明」是日部。'
  },

  // ==================== Stage 2: 詞語與四字詞花園 ====================
  {
    id: 's2_q1',
    stageId: 'stage2',
    type: 'idiom_builder',
    tag: '🌸 四字詞語拼圖',
    prompt: '按順序點擊 4 張字卡，拼出形容「春天溫暖、百花盛開」的四字詞語！',
    hint: '春天來了，公園裏「春暖＿＿」，到處生機勃勃。',
    targetIdiom: '春暖花開',
    tiles: ['花', '暖', '開', '春'],
    explanation: '「春暖花開」形容春天氣候暖和，各種花兒紛紛盛開的美麗景象。'
  },
  {
    id: 's2_q2',
    stageId: 'stage2',
    type: 'sort_bins',
    tag: '⚖️ 近義詞與反義詞',
    prompt: '先撳一組詞語，再撳下面嘅分類箱，分清「近義詞（意思相近）」同「反義詞（意思相反）」！',
    bins: [
      { id: 'syn', title: '🤝 近義詞（意思相近）' },
      { id: 'ant', title: '⚖️ 反義詞（意思相反）' }
    ],
    items: [
      { id: 'w1', emoji: '✨', label: '整潔 — 乾淨', bin: 'syn' },
      { id: 'w2', emoji: '⚡', label: '立刻 — 馬上', bin: 'syn' },
      { id: 'w3', emoji: '☀️', label: '溫暖 — 寒冷', bin: 'ant' },
      { id: 'w4', emoji: '🔊', label: '熱鬧 — 安靜', bin: 'ant' }
    ],
    explanation: '「整潔／乾淨」、「立刻／馬上」意思相近，是近義詞；「溫暖／寒冷」、「熱鬧／安靜」意思相反，是反義詞。'
  },
  {
    id: 's2_q3',
    stageId: 'stage2',
    type: 'idiom_builder',
    tag: '🌈 四字詞語拼圖',
    prompt: '按順序點擊 4 張字卡，拼出形容「色彩非常豐富多樣」的四字詞語！',
    hint: '花園裏盛開著「五顏＿＿」的鮮花。',
    targetIdiom: '五顏六色',
    tiles: ['色', '五', '六', '顏'],
    explanation: '「五顏六色」形容顏色非常多，色彩繽紛奪目。'
  },
  {
    id: 's2_q4',
    stageId: 'stage2',
    type: 'choice',
    tag: '🎨 動賓與量詞配搭',
    prompt: '看圖選詞：「春天到了，花壇裏開滿了一＿＿＿鮮花，蝴蝶在花叢中＿＿＿舞。」橫線上依次應填：',
    svg: svgSpringGarden,
    options: ['片、飛', '條、唱', '把、跳', '架、游'],
    answer: '片、飛',
    explanation: '成群連綿的花海可用量詞「一片」；蝴蝶展開翅膀在花叢中「飛舞」，配搭最生動！'
  },
  {
    id: 's2_q5',
    stageId: 'stage2',
    type: 'idiom_builder',
    tag: '👀 四字詞語拼圖',
    prompt: '按順序點擊 4 張字卡，拼出形容「四處張望、不專心」的四字詞語！',
    hint: '上課時要專心聽講，不可以「東張＿＿」。',
    targetIdiom: '東張西望',
    tiles: ['望', '東', '西', '張'],
    explanation: '「東張西望」指一會兒向東看，一會兒向西看，形容四處張望或注意力不集中。'
  },
  {
    id: 's2_q6',
    stageId: 'stage2',
    type: 'choice',
    tag: '💬 四字詞語運用',
    prompt: '「小美看著圖畫書，一邊笑，一邊＿＿＿地念出故事裏的對白。」橫線上最適合填哪個詞語？',
    options: ['自言自語', '東張西望', '春暖花開', '五顏六色'],
    answer: '自言自語',
    explanation: '「自言自語」指自己跟自己說話，最符合小美一邊看書一邊輕聲念對白的情景。'
  },

  // ==================== Stage 3: 標點符號王國 ====================
  {
    id: 's3_q1',
    stageId: 'stage3',
    type: 'choice',
    tag: '✨ 頓號運用',
    prompt: '「水果籃裏有蘋果□香蕉□橙子和提子。」空格內都應該填哪一個標點符號？',
    options: ['、', '，', '。', '：'],
    answer: '、',
    explanation: '並列列舉幾個同類詞語（蘋果、香蕉、橙子）時，中間要使用頓號「、」，停頓比逗號更短！'
  },
  {
    id: 's3_q2',
    stageId: 'stage3',
    type: 'sort_bins',
    tag: '📦 逗號與頓號分類',
    prompt: '分清楚幾時用「頓號（、）」定「逗號（，）」！把 4 句話放進正確的寶箱：',
    bins: [
      { id: 'dun', title: '💧 頓號（、）：並列詞語之間' },
      { id: 'dou', title: '⏸️ 逗號（，）：句子中間停頓' }
    ],
    items: [
      { id: 'd1', emoji: '✏️', label: '書包裏有鉛筆□擦膠和間尺。', bin: 'dun' },
      { id: 'd2', emoji: '🐾', label: '動物園有大象□長頸鹿和熊貓。', bin: 'dun' },
      { id: 'd3', emoji: '🌧️', label: '外面下起大雨□我們暫時不出去。', bin: 'dou' },
      { id: 'd4', emoji: '🏫', label: '放學鐘聲響了□同學們排隊回家。', bin: 'dou' }
    ],
    explanation: '列舉並列事物名稱（鉛筆、擦膠；大象、長頸鹿）用頓號「、」；分句之間的停頓用逗號「，」。'
  },
  {
    id: 's3_q3',
    stageId: 'stage3',
    type: 'choice',
    tag: '💬 冒號與引號初步',
    prompt: '「媽媽溫柔地對小明說□『出門記得帶雨傘呀！』」空格內應該填哪一個標點符號？',
    options: ['：', '，', '、', '。'],
    answer: '：',
    explanation: '在「說、問、答」等提示語之後、引出別人說的原話之前，要用冒號「：」，再配引號「『……』」或「「……」」。'
  },
  {
    id: 's3_q4',
    stageId: 'stage3',
    type: 'sort_bins',
    tag: '🎭 語氣標點寶箱',
    prompt: '細讀每句話的語氣，將 4 句話分類放入「問號（？）」或「感歎號（！）」的寶箱！',
    bins: [
      { id: 'qmark', title: '❓ 問號（？）：發問與疑問' },
      { id: 'emark', title: '❗ 感歎號（！）：讚歎與驚喜' }
    ],
    items: [
      { id: 'm1', emoji: '📚', label: '這本故事書是誰借來的呢', bin: 'qmark' },
      { id: 'm2', emoji: '🌤️', label: '明天星期六會不會下雨呀', bin: 'qmark' },
      { id: 'm3', emoji: '🎆', label: '維多利亞港的煙花真燦爛啊', bin: 'emark' },
      { id: 'm4', emoji: '🏆', label: '太好了，我們班拿到冠軍了', bin: 'emark' }
    ],
    explanation: '提出問題（誰、會不會）句末用問號「？」；表達強烈讚歎或喜悅（真燦爛啊、太好了）用感歎號「！」。'
  },
  {
    id: 's3_q5',
    stageId: 'stage3',
    type: 'choice',
    tag: '📝 對話標點配對',
    prompt: '下面哪一句的冒號和引號用得最正確？',
    options: [
      '老師笑著問：「大家準備好出發了嗎？」',
      '老師笑著問，「大家準備好出發了嗎。」',
      '老師笑著問：「大家準備好出發了嗎。」',
      '老師笑著問。「大家準備好出發了嗎？」'
    ],
    answer: '老師笑著問：「大家準備好出發了嗎？」',
    explanation: '「老師笑著問」後要用冒號「：」，說出的話放在引號「「……」」內，而且是問句，引號內要用問號「？」。'
  },
  {
    id: 's3_q6',
    stageId: 'stage3',
    type: 'choice',
    tag: '🌟 綜合標點運用',
    prompt: '「公園裏有紅花□黃花和紫花□真美呀□」三個空格依次應填哪組標點？',
    options: ['、 ， ！', '， 、 。', '、 。 ？', '： ， ！'],
    answer: '、 ， ！',
    explanation: '「紅花、黃花」是並列詞語用頓號「、」；分句間停頓用逗號「，」；「真美呀」表讚歎用感歎號「！」。'
  },

  // ==================== Stage 4: 句式與排句工場 ====================
  {
    id: 's4_q1',
    stageId: 'stage4',
    type: 'sentence_order',
    tag: '🧩 把字句重組',
    prompt: '把詞卡排成一句通順的「把」字句，記得按順序點擊詞卡！',
    targetOrder: ['志明', '把整齊的課本', '放進書包裏。'],
    scrambled: ['放進書包裏。', '把整齊的課本', '志明'],
    explanation: '「把」字句結構是「誰 ＋ 把甚麼 ＋ 怎樣處理」：志明把整齊的課本放進書包裏。'
  },
  {
    id: 's4_q2',
    stageId: 'stage4',
    type: 'sort_bins',
    tag: '🔄 把字句與被字句',
    prompt: '分辨「把字句（主動做動作）」同「被字句（接受動作）」，把 4 句話放進正確的分類箱！',
    bins: [
      { id: 'ba', title: '👉 把字句（誰把甚麼……）' },
      { id: 'bei', title: '👈 被字句（甚麼被誰……）' }
    ],
    items: [
      { id: 's1', emoji: '🌬️', label: '大風把樹葉吹落了。', bin: 'ba' },
      { id: 's2', emoji: '🧹', label: '小美把課室掃得乾乾淨淨。', bin: 'ba' },
      { id: 's3', emoji: '🍃', label: '樹葉被大風吹落了。', bin: 'bei' },
      { id: 's4', emoji: '🍪', label: '香噴噴的餅乾被弟弟吃光了。', bin: 'bei' }
    ],
    explanation: '「把字句」強調發出動作的人或事物（大風把樹葉吹落）；「被字句」強調承受動作的事物（樹葉被大風吹落）。'
  },
  {
    id: 's4_q3',
    stageId: 'stage4',
    type: 'choice',
    tag: '🔗 因果關聯詞',
    prompt: '「＿＿＿昨晚下了一場大雨，＿＿＿今天的空氣特別清新。」橫線上應填哪組關聯詞？',
    options: ['因為……所以……', '一邊……一邊……', '先……然後……', '雖然……但是……'],
    answer: '因為……所以……',
    explanation: '前句「昨晚下了一場大雨」是原因，後句「今天空氣特別清新」是結果，用因果關聯詞「因為……所以……」。'
  },
  {
    id: 's4_q4',
    stageId: 'stage4',
    type: 'sentence_order',
    tag: '🎵 一邊……一邊……',
    prompt: '按順序點擊詞卡，組成一句「一邊……一邊……」的完整句子！',
    targetOrder: ['妹妹', '一邊聽音樂，', '一邊開心地畫畫。'],
    scrambled: ['一邊開心地畫畫。', '妹妹', '一邊聽音樂，'],
    explanation: '「一邊……一邊……」表示同時進行兩個動作：妹妹一邊聽音樂，一邊開心地畫畫。'
  },
  {
    id: 's4_q5',
    stageId: 'stage4',
    type: 'choice',
    tag: '⏩ 先……然後……',
    prompt: '下面哪一句正確運用了「先……然後……」來表示做事的先後次序？',
    options: [
      '我先用肥皂洗乾淨雙手，然後坐下來吃飯。',
      '我先坐下來吃飯，然後還沒有起床。',
      '先因為下雨了，然後我帶雨傘。',
      '小鳥先一邊唱歌，然後一邊是春天。'
    ],
    answer: '我先用肥皂洗乾淨雙手，然後坐下來吃飯。',
    explanation: '「先……然後……」表示先做第一件事（洗手），接著再做第二件事（吃飯），順序合理通順。'
  },
  {
    id: 's4_q6',
    stageId: 'stage4',
    type: 'sentence_order',
    tag: '🧩 排句成段',
    prompt: '按種花的時間先後順序，依次點擊 4 張句子卡，排成通順的一段話！',
    targetOrder: [
      '星期天早上，小明在花盆裏放好泥土。',
      '他先撒下幾粒向日葵種子，然後蓋上一層薄土。',
      '接著，他每天細心替種子澆水和曬太陽。',
      '過了幾星期，花盆裏終於開出金黃色的向日葵！'
    ],
    scrambled: [
      '接著，他每天細心替種子澆水和曬太陽。',
      '過了幾星期，花盆裏終於開出金黃色的向日葵！',
      '星期天早上，小明在花盆裏放好泥土。',
      '他先撒下幾粒向日葵種子，然後蓋上一層薄土。'
    ],
    explanation: '按種植順序：準備泥土 → 先撒種然後蓋土 → 接著每天澆水曬太陽 → 最後開出向日葵！'
  },

  // ==================== Stage 5: 故事與寓言閱讀島 ====================
  {
    id: 's5_q1',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p1',
    tag: '📖 記敘短文理解',
    prompt: '在《下雨天的雨傘》中，放學時小美為甚麼站在學校門口十分焦急？',
    options: [
      '因為突然下起大雨，而她忘記帶雨傘',
      '因為她弄丟了功課本',
      '因為她忘記了回家的路',
      '因為她和朋友吵架了'
    ],
    answer: '因為突然下起大雨，而她忘記帶雨傘',
    explanation: '短文第一段交代了原因：放學時天空突然下起傾盆大雨，小美忘了帶雨傘，所以十分焦急。'
  },
  {
    id: 's5_q2',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p1',
    tag: '💡 人物品質',
    prompt: '志明把雨傘偏向小美那一邊，自己半邊肩膀被雨水淋濕了。這表現了志明是一個怎樣的孩子？',
    options: [
      '樂於助人、懂得體貼別人',
      '十分粗心大意',
      '害怕淋雨、很膽小',
      '喜歡在雨中玩水'
    ],
    answer: '樂於助人、懂得體貼別人',
    explanation: '志明主動和小美共撐一把雨傘，還特意把傘偏向小美，表現出他樂於助人、處處為別人著想的美德。'
  },
  {
    id: 's5_q3',
    stageId: 'stage5',
    type: 'sort_bins',
    passageId: 'p1',
    tag: '✅ 短文是非判斷',
    prompt: '細讀《下雨天的雨傘》，將 4 句話分類放入「正確」或「錯誤」！',
    bins: [
      { id: 'true', title: '✅ 正確（符合短文）' },
      { id: 'false', title: '❌ 錯誤（不符合短文）' }
    ],
    items: [
      { id: 'r1', emoji: '☂️', label: '志明主動邀請小美一起撐傘回家。', bin: 'true' },
      { id: 'r2', emoji: '😊', label: '小美回到家後向志明道謝，感到心裏暖洋洋的。', bin: 'true' },
      { id: 'r3', emoji: '☀️', label: '故事發生在一個烈日當空的星期天。', bin: 'false' },
      { id: 'r4', emoji: '🚌', label: '志明和小美最後乘搭巴士回家。', bin: 'false' }
    ],
    explanation: '故事發生在放學下大雨的時候，志明主動與小美共撐一把傘步行回家，小美十分感激。'
  },
  {
    id: 's5_q4',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p2',
    tag: '🐒 寓言情節',
    prompt: '在《小猴摘桃子》中，小猴最後為甚麼空著雙手回家？',
    options: [
      '因為牠見一個愛一個，丟了桃子又丟了西瓜，追兔子也沒追上',
      '因為果園裏的桃子和西瓜都壞掉了',
      '因為牠把所有水果都送給了小兔',
      '因為天黑了，牠找不到桃樹'
    ],
    answer: '因為牠見一個愛一個，丟了桃子又丟了西瓜，追兔子也沒追上',
    explanation: '小猴先丟掉桃子去摘西瓜，又丟掉西瓜去追小兔，最後甚麼也沒得到，只好空著手回家。'
  },
  {
    id: 's5_q5',
    stageId: 'stage5',
    type: 'choice',
    passageId: 'p2',
    tag: '💡 寓言道理',
    prompt: '《小猴摘桃子》這則寓言告訴我們甚麼道理？',
    options: [
      '做事要專心一意，不可三心二意、見異思遷',
      '小兔子比小猴子跑得更快',
      '西瓜比桃子更美味',
      '去果園玩時要帶一個大籃子'
    ],
    answer: '做事要專心一意，不可三心二意、見異思遷',
    explanation: '寓言藉著小猴空手而回的經歷，提醒我們無論學習或做事都要專心致志、有始有終。'
  },
  {
    id: 's5_q6',
    stageId: 'stage5',
    type: 'sort_bins',
    passageId: 'p2',
    tag: '✅ 寓言是非判斷',
    prompt: '讀完《小猴摘桃子》，將 4 句話分類放入「正確」或「錯誤」！',
    bins: [
      { id: 'true', title: '✅ 正確（符合寓言）' },
      { id: 'false', title: '❌ 錯誤（不符合寓言）' }
    ],
    items: [
      { id: 'f1', emoji: '🍑', label: '小猴最初在樹上摘了又大又紅的桃子。', bin: 'true' },
      { id: 'f2', emoji: '🍉', label: '小猴看到瓜田裏的大西瓜後，就把桃子丟掉了。', bin: 'true' },
      { id: 'f3', emoji: '🐇', label: '小猴順利捉到了可愛的小白兔。', bin: 'false' },
      { id: 'f4', emoji: '🧺', label: '小猴最後帶著滿滿一籃水果回家。', bin: 'false' }
    ],
    explanation: '小猴沒有追到小白兔，也沒有留下桃子或西瓜，最後兩手空空回家。'
  }
];

// 自由練字室：小二常錯漢字臨摹字庫（8 個重點字）
export const TRICKY_CHARS = [
  { char: '已', radical: '己部', words: '已經、早已（對比：自己）', tip: '「已」左邊豎畫半封口，代表「已經」；「己」完全開口，代表「自己」，千萬別混淆！' },
  { char: '真', radical: '目部', words: '認真、真正', tip: '中間的框框裏面有三橫（不要少寫一橫！），下面是一橫加兩點（八字底）。' },
  { char: '紙', radical: '糸部', words: '白紙、紙張', tip: '右邊是「氏」，下面不要多加一點！（加一點就錯了，「低」字才有一點）。' },
  { char: '低', radical: '亻部', words: '低頭、高低', tip: '左邊是單人旁「亻」，右邊是「氐」，下面記得要加一點，和「紙」字不同！' },
  { char: '候', radical: '亻部', words: '時候、等候', tip: '「候」字中間有一小豎，不要漏寫呀！（「侯」字沒有豎，「時候」的「候」有豎）。' },
  { char: '具', radical: '八部', words: '文具、玩具', tip: '和「真」一樣，上面框框裏面有三橫，下面是一長橫配兩點，寫字要端正！' },
  { char: '展', radical: '尸部', words: '展覽、展開', tip: '左上角是「尸」，中間兩橫兩豎，下面捺畫要舒展，注意不要多寫一撇。' },
  { char: '滿', radical: '氵部', words: '滿意、充滿', tip: '左邊三點水「氵」，右邊是草字頭加「兩」，留意不是上下結構，是左右結構！' }
];

// 四字詞語發聲卡（8 張小二常用四字詞語卡）
export const IDIOM_CARDS = [
  {
    idiom: '春暖花開',
    emoji: '🌸',
    meaning: '春天氣候溫暖，百花紛紛盛開，景色十分明媚。',
    exampleLabel: '例句',
    example: '春暖花開的週末，爸爸媽媽帶小明去郊野公園賞花。'
  },
  {
    idiom: '五顏六色',
    emoji: '🌈',
    meaning: '形容色彩非常豐富多樣，繽紛奪目。',
    exampleLabel: '例句',
    example: '花市裏擺滿了五顏六色的鮮花，讓人看得眼花繚亂。'
  },
  {
    idiom: '自言自語',
    emoji: '💭',
    meaning: '自己跟自己低聲說話。',
    exampleLabel: '例句',
    example: '妹妹一邊拼砌積木，一邊自言自語地說著小故事。'
  },
  {
    idiom: '東張西望',
    emoji: '👀',
    meaning: '向東看看，又向西看看，形容四處張望或不專心。',
    exampleLabel: '例句',
    example: '上課時我們要專心聽老師講課，不可以東張西望。'
  },
  {
    idiom: '一心一意',
    emoji: '🎯',
    meaning: '形容專心致志，沒有雜念。',
    exampleLabel: '例句',
    example: '志明一心一意地練習書法，終於寫出一手端正的好字。'
  },
  {
    idiom: '高高興興',
    emoji: '😄',
    meaning: '形容心情十分快樂、充滿喜悅。',
    exampleLabel: '例句',
    example: '放學後，小美高高興興地跟媽媽分享今天在學校的趣事。'
  },
  {
    idiom: '助人為樂',
    emoji: '🤝',
    meaning: '把幫助別人當作最快樂的事情。',
    exampleLabel: '例句',
    example: '小明經常主動幫同學整理課室，是一個助人為樂的好孩子。'
  },
  {
    idiom: '聚精會神',
    emoji: '📖',
    meaning: '集中全部精神和注意力去做一件事。',
    exampleLabel: '例句',
    example: '圖書館裏非常安靜，大家都在聚精會神地閱讀故事書。'
  }
];
