// 香港教育局《中國語文教育學習領域課程指引》小二中文題庫與閱讀篇章

export const STRAND_META = {
  vocab: {
    id: 'vocab',
    label: '字詞與語基',
    color: '#059669',
    bg: '#ecfdf5',
    icon: '📝',
    notes: [
      '部首與形近字：認識常見部首（如「氵」與水有關、「扌」與手有關、「木」與樹木有關），分清「晴／清／請」。',
      '量詞運用：配合名詞揀選正確量詞，如「一棵樹」、「一朵花」、「一條魚」、「一隻小鳥」、「一張桌子」。',
      '近義詞與反義詞：先理解詞語意思，例如「快樂」的反義詞是「傷心」，「美麗」的近義詞是「漂亮」。',
      '疊詞與形容詞：學會在句子中運用生動的疊詞（如「紅通通」、「笑哈哈」、「高高興興」）。'
    ]
  },
  grammar: {
    id: 'grammar',
    label: '標點與句式',
    color: '#2563eb',
    bg: '#eff6ff',
    icon: '✍️',
    notes: [
      '基本標點符號：陳述句尾用句號「。」、問句用問號「？」、表達驚喜或感歎用感歎號「！」，句中停頓用逗號「，」。',
      '常用關聯詞：小二重點掌握「因為……所以……」、「一邊……一邊……」、「先……然後……」。',
      '基本句式：學會運用「把」字句、「被」字句，以及「誰＋在哪裏＋做甚麼」完整句子。'
    ]
  },
  paragraph: {
    id: 'paragraph',
    label: '段落與書面語',
    color: '#7c3aed',
    bg: '#f5f3ff',
    icon: '🧩',
    notes: [
      '粵語口語轉書面語：寫作時要用規範書面語，例如「食飯」→「吃飯」、「飲水」→「喝水」、「返學」→「上學」、「沖涼」→「洗澡」。',
      '排句成段：留意時間詞（如「早上」、「接著」、「最後」）來排列事情的先後次序。',
      '看圖與句意理解：留意人物的表情、動作和地點，寫出通順完整的句子。'
    ]
  },
  reading: {
    id: 'reading',
    label: '閱讀理解',
    color: '#d97706',
    bg: '#fffbeb',
    icon: '📖',
    notes: [
      '細心閱讀短文：可以按「🔊 朗讀文章」按鈕一邊聽一邊看，找出故事裏的人物、時間、地點和發生的事情。',
      '從文中找答案：遇到問題時，回到文章找相關句子，不要憑空猜測。',
      '明白故事道理：想想故事主角做得好不好，我們可以向他學習甚麼好品格。'
    ]
  }
};

export const PASSAGES = {
  p1: {
    id: 'p1',
    title: '《小兔子拔蘿蔔》',
    tag: '童話故事・團結合作',
    paragraphs: [
      '秋天到了，小白兔種的大蘿蔔成熟了。它高高興興地跑到菜園裏，想把大蘿蔔拔出來。',
      '小白兔雙手緊緊抓著蘿蔔葉，用力一拉：「一、二、三！」可是大蘿蔔一動也不動。小白兔急得滿頭大汗。',
      '這時候，小狗和小貓剛好路過，看見小白兔很辛苦，便馬上跑過來幫忙。大家排成一列，齊聲喊：「一、二、三，用力拔！」',
      '「啵」的一聲，大蘿蔔終於被拔出來了！小白兔笑哈哈地把大蘿蔔切成幾份，和好朋友一起分享美味的蘿蔔湯。'
    ]
  },
  p2: {
    id: 'p2',
    title: '《愛護小公園》',
    tag: '生活短文・公德心',
    paragraphs: [
      '我家樓下有一個美麗的小公園。公園裏有綠油油的草地、五顏六色的花朵，還有小朋友最喜歡的滑梯和鞦韆。',
      '星期天早上，我和媽媽到公園散步。我看見地上有幾個空水瓶和紙巾，便主動把它們拾起來，放進附近的垃圾箱和回收箱裏。',
      '媽媽稱讚我是一個有公德心的好孩子。只要大家都不亂拋垃圾，小公園就會一直保持乾淨和美麗。'
    ]
  }
};

export const QUESTIONS = [
  // ================= 字詞與語基 (8題綜合 + 2題額外) =================
  {
    id: 'c2_1',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '部首辨識',
    type: 'choice',
    inComprehensive: true,
    prompt: '以下哪一個字的部首與「水」有關？',
    options: ['海', '樹', '拍', '燒'],
    answer: '海',
    steps: [
      '「海」字左邊是「氵」（三點水），與水有關。',
      '「樹」是木部、「拍」是手部、「燒」是火部。'
    ]
  },
  {
    id: 'c2_2',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '今天天氣真好，天空一片（　　）朗。括號內應填哪一個字？',
    options: ['晴', '清', '請', '情'],
    answer: '晴',
    steps: [
      '「晴」是日部，與太陽和天氣有關，組成詞語「晴朗」。',
      '「清」與水有關、「請」與說話有關、「情」與心情有關。'
    ]
  },
  {
    id: 'c2_3',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '量詞運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '花園裏長著一（　　）高大的木棉樹。括號內應填哪個量詞？',
    options: ['棵', '張', '條', '把'],
    answer: '棵',
    steps: [
      '形容樹木和植物通常用量詞「棵」（一棵樹）。',
      '「張」用於紙或桌子，「條」用於魚或絲帶，「把」用於雨傘或椅子。'
    ]
  },
  {
    id: 'c2_4',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '量詞運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '以下哪一個量詞配搭是「正確」的？',
    options: ['一朵白雲', '一隻鉛筆', '一本蘋果', '一條桌子'],
    answer: '一朵白雲',
    steps: [
      '「一朵白雲」配搭正確。',
      '鉛筆應用「一枝」、蘋果應用「一個」、桌子應用「一張」。'
    ]
  },
  {
    id: 'c2_5',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '反義詞',
    type: 'choice',
    inComprehensive: true,
    prompt: '「這條馬路非常寬闊。」句中「寬闊」的反義詞是甚麼？',
    options: ['狹窄', '筆直', '清潔', '熱鬧'],
    answer: '狹窄',
    steps: [
      '「寬闊」意思是面積大、很寬廣，相反的意思就是「狹窄」。'
    ]
  },
  {
    id: 'c2_6',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '近義詞',
    type: 'choice',
    inComprehensive: true,
    prompt: '以下哪一個詞語和「快樂」的意思最接近？',
    options: ['高興', '傷心', '生氣', '害怕'],
    answer: '高興',
    steps: [
      '「快樂」和「高興」都是形容開心的心情，是一組近義詞。'
    ]
  },
  {
    id: 'c2_7',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '疊詞運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '果園裏的蘋果熟了，每一個都（　　）的，十分誘人。',
    options: ['紅通通', '白茫茫', '黑漆漆', '冷冰冰'],
    answer: '紅通通',
    steps: [
      '熟透的蘋果是紅色的，用「紅通通」來形容最貼切。'
    ]
  },
  {
    id: 'c2_8',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '錯別字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '以下哪一個詞語「沒有」錯別字？',
    options: ['朋友', '朋有', '明友', '朋又'],
    answer: '朋友',
    steps: [
      '正確寫法是「朋友」。'
    ]
  },
  {
    id: 'c2_9',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '部首辨識',
    type: 'choice',
    inComprehensive: false,
    prompt: '以下哪一個字的部首與「手」的動作有關？',
    options: ['拉', '跑', '唱', '看'],
    answer: '拉',
    steps: [
      '「拉」左邊是「扌」（提手旁），與手的動作有關。',
      '「跑」是足部，「唱」是口部，「看」是目部。'
    ]
  },
  {
    id: 'c2_10',
    strand: 'vocab',
    strandLabel: '字詞與語基',
    topic: '詞語配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '媽媽煮的晚飯非常（　　），我吃了兩大碗。',
    options: ['美味', '美麗', '勇敢', '安靜'],
    answer: '美味',
    steps: [
      '形容食物好吃要用「美味」。'
    ]
  },

  // ================= 標點與句式 (6題綜合 + 2題額外) =================
  {
    id: 'c2_11',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '標點符號',
    type: 'choice',
    inComprehensive: true,
    prompt: '「你今天下午想去看電影嗎（　）」括號內應填哪一個標點符號？',
    options: ['？', '。', '！', '，'],
    answer: '？',
    steps: [
      '句子有疑問詞「嗎」，表示發問，句尾必須用問號「？」。'
    ]
  },
  {
    id: 'c2_12',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '標點符號',
    type: 'choice',
    inComprehensive: true,
    prompt: '「這隻熊貓寶寶真是太可愛了（　）」括號內最適合填哪個標點符號？',
    options: ['！', '？', '、', '：'],
    answer: '！',
    steps: [
      '句子帶有強烈的讚歎語氣（「真是太……了」），最適合用感歎號「！」。'
    ]
  },
  {
    id: 'c2_13',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '關聯詞（因果）',
    type: 'choice',
    inComprehensive: true,
    prompt: '（　　）今天下大雨，（　　）我們取消了去海灘的計劃。',
    options: ['因為……所以……', '一邊……一邊……', '雖然……但是……', '先……然後……'],
    answer: '因為……所以……',
    steps: [
      '「下大雨」是原因，「取消計劃」是結果，所以用因果關聯詞「因為……所以……」。'
    ]
  },
  {
    id: 'c2_14',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '關聯詞（並列動作）',
    type: 'choice',
    inComprehensive: true,
    prompt: '妹妹（　　）唱歌，（　　）畫畫，十分開心。',
    options: ['一邊……一邊……', '因為……所以……', '如果……就……', '不但……而且……'],
    answer: '一邊……一邊……',
    steps: [
      '兩個動作同時進行（「唱歌」和「畫畫」），要用「一邊……一邊……」。'
    ]
  },
  {
    id: 'c2_15',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: true,
    prompt: '把以下詞語重組成通順的句子：「小鳥 / 在樹枝上 / 快樂地 / 唱歌」。',
    options: [
      '小鳥在樹枝上快樂地唱歌。',
      '在樹枝上唱歌快樂地小鳥。',
      '小鳥快樂地唱歌在樹枝上。',
      '唱歌在樹枝上小鳥快樂地。'
    ],
    answer: '小鳥在樹枝上快樂地唱歌。',
    steps: [
      '按「誰（小鳥）＋在哪裏（在樹枝上）＋怎樣（快樂地）＋做甚麼（唱歌）」排列最通順。'
    ]
  },
  {
    id: 'c2_16',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '「把」字句',
    type: 'choice',
    inComprehensive: true,
    prompt: '「哥哥整理好了書包。」改寫成「把」字句，哪一句正確？',
    options: [
      '哥哥把書包整理好了。',
      '書包把哥哥整理好了。',
      '哥哥整理好了把書包。',
      '把哥哥書包整理好了。'
    ],
    answer: '哥哥把書包整理好了。',
    steps: [
      '「把」字句結構為「誰＋把＋物件＋怎樣處理」，即「哥哥把書包整理好了」。'
    ]
  },
  {
    id: 'c2_17',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '關聯詞（順序）',
    type: 'choice',
    inComprehensive: false,
    prompt: '每天放學回家，我（　　）洗手，（　　）吃茶點。',
    options: ['先……然後……', '因為……所以……', '一邊……一邊……', '雖然……但是……'],
    answer: '先……然後……',
    steps: [
      '先做「洗手」，之後再做「吃茶點」，有先後次序，應用「先……然後……」。'
    ]
  },
  {
    id: 'c2_18',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '完整句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '以下哪一句是意思完整的句子？',
    options: [
      '小明在圖書館安靜地看書。',
      '在公園裏跑步。',
      '一隻可愛的小白貓。',
      '非常高興地。'
    ],
    answer: '小明在圖書館安靜地看書。',
    steps: [
      '完整句子必須包含「誰（主語）」和「做甚麼／怎麼樣（謂語）」。只有第一句齊備。'
    ]
  },

  // ================= 段落與書面語 (5題綜合 + 1題額外) =================
  {
    id: 'c2_19',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '規範書面語',
    type: 'choice',
    inComprehensive: true,
    prompt: '粵語口語「返學」改寫成規範書面語應該是甚麼？',
    options: ['上學', '回學', '去學', '入學'],
    answer: '上學',
    steps: [
      '粵語「返學」對應的書面語是「上學」；「放學」則是「放學」。'
    ]
  },
  {
    id: 'c2_20',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '規範書面語',
    type: 'choice',
    inComprehensive: true,
    prompt: '以下哪一個句子完全使用了「規範書面語」？',
    options: [
      '我每天早上都喝一杯牛奶。',
      '我每天早上都飲一杯牛奶。',
      '我喺屋企食緊早餐。',
      '媽媽同我去街市買餸。'
    ],
    answer: '我每天早上都喝一杯牛奶。',
    steps: [
      '書面語用「喝」不用「飲」，用「在家裡吃」不用「喺屋企食」，用「和……去市場買菜」不用「同……去街市買餸」。'
    ]
  },
  {
    id: 'c2_21',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '規範書面語',
    type: 'choice',
    inComprehensive: true,
    prompt: '粵語口語「沖涼」的規範書面語是甚麼？',
    options: ['洗澡', '洗涼', '沖水', '涼水'],
    answer: '洗澡',
    steps: [
      '「沖涼」在書面語中應寫作「洗澡」或「沐浴」。'
    ]
  },
  {
    id: 'c2_22',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: true,
    prompt: '請按先後次序排列以下句子：\n① 最後，我背起書包上學去。\n② 早上七時，鬧鐘響了，我立刻起床。\n③ 接著，我刷牙、洗臉和吃早餐。',
    options: ['② → ③ → ①', '① → ② → ③', '② → ① → ③', '③ → ② → ①'],
    answer: '② → ③ → ①',
    steps: [
      '按時間順序：「早上七時起床（②）」→「接著刷牙吃早餐（③）」→「最後上學（①）」。'
    ]
  },
  {
    id: 'c2_23',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '書面語改錯',
    type: 'choice',
    inComprehensive: true,
    prompt: '把口語「佢唔記得帶水樽」改寫成書面語，哪一句最準確？',
    options: [
      '他忘記帶水壺了。',
      '佢忘記帶水樽了。',
      '他唔記得帶水壺。',
      '她沒有帶水樽。'
    ],
    answer: '他忘記帶水壺了。',
    steps: [
      '「佢」→「他／她」，「唔記得」→「忘記」，「水樽」→「水壺／水瓶」。'
    ]
  },
  {
    id: 'c2_24',
    strand: 'paragraph',
    strandLabel: '段落與書面語',
    topic: '禮貌用語',
    type: 'choice',
    inComprehensive: false,
    prompt: '當同學借橡皮擦給你時，你應該對他說甚麼？',
    options: ['謝謝你！', '對不起！', '沒關係！', '再見！'],
    answer: '謝謝你！',
    steps: [
      '接受別人的幫助或借用物品時，應該說「謝謝你！」表達感謝。'
    ]
  },

  // ================= 閱讀理解 (6題綜合，對應 p1 與 p2) =================
  {
    id: 'c2_25',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '內容理解',
    passageId: 'p1',
    type: 'choice',
    inComprehensive: true,
    prompt: '根據《小兔子拔蘿蔔》，大蘿蔔是在哪一個季節成熟的？',
    options: ['秋天', '春天', '夏天', '冬天'],
    answer: '秋天',
    steps: [
      '文章第一段第一句寫著：「秋天到了，小白兔種的大蘿蔔成熟了。」'
    ]
  },
  {
    id: 'c2_26',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '內容理解',
    passageId: 'p1',
    type: 'choice',
    inComprehensive: true,
    prompt: '是誰幫小白兔一起把大蘿蔔拔出來的？',
    options: ['小狗和小貓', '小熊和小猴', '松鼠和小鳥', '爸爸和媽媽'],
    answer: '小狗和小貓',
    steps: [
      '文章第三段寫著：「這時候，小狗和小貓剛好路過……便馬上跑過來幫忙。」'
    ]
  },
  {
    id: 'c2_27',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '領悟道理',
    passageId: 'p1',
    type: 'choice',
    inComprehensive: true,
    prompt: '這個故事主要告訴我們甚麼道理？',
    options: [
      '團結合作力量大，還要懂得與朋友分享',
      '蘿蔔湯非常容易煮',
      '秋天不適合去菜園',
      '遇到困難就應該放棄'
    ],
    answer: '團結合作力量大，還要懂得與朋友分享',
    steps: [
      '小白兔自己拔不出蘿蔔，最後靠朋友齊心協力拔出來，還一起分享蘿蔔湯，體現團結合作與分享的精神。'
    ]
  },
  {
    id: 'c2_28',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '內容理解',
    passageId: 'p2',
    type: 'choice',
    inComprehensive: true,
    prompt: '根據《愛護小公園》，「我」和媽媽甚麼時候到公園散步？',
    options: ['星期天早上', '星期六晚上', '星期一下午', '星期五中午'],
    answer: '星期天早上',
    steps: [
      '文章第二段寫著：「星期天早上，我和媽媽到公園散步。」'
    ]
  },
  {
    id: 'c2_29',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '人物行為',
    passageId: 'p2',
    type: 'choice',
    inComprehensive: true,
    prompt: '為甚麼媽媽稱讚「我」是一個有公德心的好孩子？',
    options: [
      '因為「我」主動拾起地上的垃圾並放進垃圾箱和回收箱',
      '因為「我」在公園裏玩滑梯',
      '因為「我」採摘了公園的花朵',
      '因為「我」跑得很快'
    ],
    answer: '因為「我」主動拾起地上的垃圾並放進垃圾箱和回收箱',
    steps: [
      '第二段提到「我」看見地上的空水瓶和紙巾，便主動拾起並分類放進垃圾箱和回收箱。'
    ]
  },
  {
    id: 'c2_30',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '主旨理解',
    passageId: 'p2',
    type: 'choice',
    inComprehensive: true,
    prompt: '怎樣才能令小公園一直保持乾淨和美麗？',
    options: [
      '大家都不亂拋垃圾',
      '不要再去公園散步',
      '把滑梯和鞦韆拆掉',
      '每天把花朵摘回家'
    ],
    answer: '大家都不亂拋垃圾',
    steps: [
      '文章最後一句寫著：「只要大家都不亂拋垃圾，小公園就會一直保持乾淨和美麗。」'
    ]
  }
];
