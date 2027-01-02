// 香港教育局《中國語文教育學習領域課程指引》小二中文 180 題題庫與 8 篇閱讀理解篇章

export const STRAND_META = {
  vocab: {
    id: 'vocab',
    label: '字詞與部首',
    color: '#059669',
    bg: '#ecfdf5',
    icon: '📝',
    notes: [
      '常見部首與字義：「氵」與水有關（清、泡）、「扌」與手有關（抱、拍）、「足」與腳有關（跑、跳）、「日」與太陽天氣有關（晴、暖）、「飠」與食物有關（飽、飯）。',
      '形近字與同音字：熟記「己／已」、「在／再」、「玩／完」、「紙／低」、「清／晴／情／請」、「泡／跑／抱／飽」的分別。',
      '量詞、動賓與形容詞配搭：如「一陣微風」、「一片花海」、「一杯清水」、「打掃課室」、「整理書包」、「熱鬧的市場」。',
      '近義詞、反義詞與四字詞語：積累「春暖花開」、「五顏六色」、「自言自語」、「東張西望」、「一心一意」、「助人為樂」等常用詞語。'
    ]
  },
  grammar: {
    id: 'grammar',
    label: '標點與句式',
    color: '#2563eb',
    bg: '#eff6ff',
    icon: '✍️',
    notes: [
      '標點符號：句號（。）、問號（？）、感歎號（！）、逗號（，）；並列詞語之間用頓號（、）；引出別人說的話用冒號（：）配引號（「……」）。',
      '把字句與被字句：把字句強調「誰把甚麼怎樣」（大風把樹葉吹落了）；被字句強調「甚麼被誰怎樣」（樹葉被大風吹落了）。',
      '常用關聯詞：「因為……所以……」（因果）、「一邊……一邊……」（同時進行）、「先……然後……」（先後次序）。'
    ]
  },
  paragraph: {
    id: 'paragraph',
    label: '排句與書面語',
    color: '#7c3aed',
    bg: '#f5f3ff',
    icon: '🧩',
    notes: [
      '排句成段：留意時間詞（早上、中午、黃昏）與順序詞（先、然後、接著、最後），按事情發展先後排列。',
      '重組句子：先找主語（誰），再看時間或地點，最後連接動作與結果，讀一遍確保通順自然。',
      '粵語口語轉書面語：寫作時要用規範書面語，例如「睇書→看書」、「飲水→喝水」、「返學→上學」、「沖涼→洗澡」、「尋日→昨天」、「執屋→收拾房間」。'
    ]
  },
  reading: {
    id: 'reading',
    label: '閱讀理解',
    color: '#d97706',
    bg: '#fffbeb',
    icon: '📖',
    notes: [
      '善用朗讀功能：先按「🔊 朗讀文章」聽一遍，一邊聽一邊找出人物、時間、地點和發生的事情。',
      '記敘文與寫景文：記敘文要看清事情的起因、經過和結果；寫景文要留意作者描寫了哪些景物與色彩。',
      '寓言故事：讀完故事後，想想主角做得對不對，從中可以學到甚麼做人做事的好道理。'
    ]
  }
};

export const PASSAGES = {
  p1: {
    id: 'p1',
    title: '《下雨天的雨傘》',
    tag: '生活故事・友愛互助',
    paragraphs: [
      '星期五放學的時候，天空忽然烏雲密佈，不一會兒就下起傾盆大雨。同學們紛紛撐開五顏六色的雨傘回家，只有小美站在學校門口，望著大雨十分焦急，因為她早上出門時忘記帶雨傘了。',
      '這時，同班同學志明撐著一把藍色的雨傘走過來，笑著問：「小美，你沒帶雨傘嗎？我們家住得很近，一起撐傘回家吧！」小美連忙點頭道謝。',
      '一路上，風吹雨打，志明總是把雨傘悄悄偏向小美那一邊。回到小美家樓下時，小美的衣服乾乾爽爽，志明自己的半邊肩膀卻被雨水淋濕了。小美感動地說：「謝謝你，志明！」雖然外面下著大雨，小美的心裏卻覺得暖洋洋的。'
    ]
  },
  p2: {
    id: 'p2',
    title: '《小猴摘桃子》',
    tag: '寓言故事・專心致志',
    paragraphs: [
      '一天，小猴高高興興地走到山坡上的果園。牠看見樹上結滿了又大又紅的桃子，立刻爬上樹，摘了一個最大的桃子抱在懷裏。',
      '小猴捧著桃子往前走，經過一片瓜田，看見地上躺著又圓又大的綠西瓜。牠心想：「西瓜比桃子大得多，一定更甜！」於是牠把桃子隨手丟在地上，抱起一個大西瓜繼續走。',
      '走著走著，一隻雪白的小兔從草叢裏蹦蹦跳跳地跑出來。小猴覺得小兔真可愛，便立刻丟下西瓜去追小兔。可是小兔跑得飛快，一下子就鑽進樹林不見了。天色漸漸暗下來，小猴只好兩手空空，垂頭喪氣地回家去了。'
    ]
  },
  p3: {
    id: 'p3',
    title: '《春天的公園》',
    tag: '寫景短文・春暖花開',
    paragraphs: [
      '春天來了，天氣漸漸暖和起來，公園裏處處春暖花開，生機勃勃。',
      '走進公園，最先映入眼簾的是一片綠油油的草地。草地旁的花壇裏，盛開著紅的、黃的、紫的鮮花，五顏六色，散發著淡淡的清香。幾隻彩色的蝴蝶在花叢中翩翩起舞，勤勞的小蜜蜂也嗡嗡地忙著採花蜜。',
      '池塘裏的水清澈見底，柳樹抽出嫩綠的新芽，細長的柳枝隨著微風輕輕擺動。小朋友們在空地上放風箏、玩捉迷藏，笑聲傳遍了整個公園。春天的公園真像一幅美麗的圖畫！'
    ]
  },
  p4: {
    id: 'p4',
    title: '《小美的生日卡》',
    tag: '記敘短文・感恩親情',
    paragraphs: [
      '星期日是媽媽的生日，小美很想送一份特別的禮物給媽媽，感謝媽媽每天辛勞地照顧自己。',
      '星期六下午，小美先找來一張粉紅色的手工紙，把紙對摺成卡片，然後用彩色筆在封面上畫了一束康乃馨和一個大蛋糕。接著，她在卡片裏面端端正正地寫上：「親愛的媽媽，祝您生日快樂，身體健康！」寫完後，她還細心檢查，確定沒有寫錯字。',
      '星期日早上，小美雙手把生日卡遞給媽媽。媽媽打開卡片一看，高興得眉開眼笑，緊緊抱住小美說：「這是媽媽收到最珍貴的禮物！」'
    ]
  },
  p5: {
    id: 'p5',
    title: '《烏鴉喝水》',
    tag: '經典寓言・動腦筋',
    paragraphs: [
      '一隻烏鴉口渴極了，到處飛著找水喝。飛了好久，牠終於在樹下發現一個裝著水的玻璃瓶。',
      '烏鴉高興地飛過去，可是瓶子裏的水不多，瓶口又小，牠的嘴巴伸不進去，怎麼也喝不到水。烏鴉沒有放棄，牠在旁邊東張西望，看見地上有很多小石子，頓時想出了一個好辦法。',
      '烏鴉把小石子一顆一顆地銜起來，放進瓶子裏。瓶子裏的石子越來越多，水面便慢慢升高了。最後，烏鴉終於喝到了清涼的清水。遇到困難時，只要肯動腦筋想辦法，就一定能解決問題。'
    ]
  },
  p6: {
    id: 'p6',
    title: '《海邊的黃昏》',
    tag: '寫景短文・自然美景',
    paragraphs: [
      '星期六傍晚，爸爸媽媽帶小明和妹妹去海灘散步。這時太陽正慢慢向西邊落下，整個天空被染成了金黃色和橘紅色，非常迷人。',
      '海面上波光粼粼，好像撒滿了亮晶晶的金粉。柔和的海風輕輕吹過，帶來一絲清涼。幾隻海鷗在空中自由自在地盤旋，有時還會俯衝下來輕觸水面。',
      '小明和妹妹脫下鞋子，光著腳丫在細軟的沙灘上踩出一串串小腳印，一邊拾貝殼，一邊聽著海浪「嘩啦嘩啦」的聲音。海邊的黃昏既寧靜又美麗，讓人捨不得離開。'
    ]
  },
  p7: {
    id: 'p7',
    title: '《志明學騎單車》',
    tag: '生活故事・堅持不懈',
    paragraphs: [
      '今年寒假，爸爸送給志明一輛藍白色的兩輪單車。志明既興奮又緊張，因為他以前只騎過有輔助輪的小單車。',
      '第一天練習時，爸爸在後面扶著車座，教志明目視前方，雙腳用力踩踏板。爸爸一放手，單車就左右搖晃，志明不小心摔倒在草坪上，膝蓋擦紅了一點。他有點氣餒，想回家休息。',
      '爸爸溫柔地鼓勵他：「學任何本領都要多練習，不要怕跌倒。」志明聽了，拍拍身上的草屑，再次跨上單車。經過一連五天的刻苦練習，志明終於能穩穩地向前騎行了！他在微風中開心地大喊：「我學會騎單車啦！」'
    ]
  },
  p8: {
    id: 'p8',
    title: '《小蝸牛送禮物》',
    tag: '童話故事・熱心助人',
    paragraphs: [
      '秋天到了，小松鼠生病了，一個人待在樹洞裏很孤單。小蝸牛知道後，決定把家裏最新鮮的甜甜果送去探望牠。',
      '小蝸牛背著重重的殼，一大早就出發了。雖然牠爬得很慢，但一點也不偷懶。路上，牠先經過寬寬的草地，然後繞過高高的小土坡，累了就在樹葉下歇一會兒，接著又繼續往前爬。',
      '到了傍晚，小蝸牛終於把甜甜果送到樹洞口。小松鼠感動極了，說：「你爬了這麼遠的路來看我，謝謝你！」小蝸牛微笑著說：「好朋友就應該互相照顧呀！」'
    ]
  }
};

export const QUESTIONS = [
  // ================= 一、字詞與部首 (60 題：c1-c9 綜合) =================
  {
    id: 'c1',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出正確的字填入橫線：「小明＿＿＿經把課室打掃乾淨了。」',
    options: ['已', '己', '巳', '巴'],
    answer: '已',
    steps: ['「已經」的「已」左邊豎畫半封口；「自己」的「己」左邊完全開口。']
  },
  {
    id: 'c2',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出正確的字填入橫線：「我們要學會照顧自＿＿＿，不要事事依賴父母。」',
    options: ['已', '己', '巳', '目'],
    answer: '己',
    steps: ['「自己」用完全開口的「己」；「已經」才用半開口的「已」。']
  },
  {
    id: 'c3',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出正確的字填入橫線：「這本故事書太有趣了，我想＿＿＿讀一遍。」',
    options: ['在', '左', '再', '右'],
    answer: '再',
    steps: ['「再」表示又一次、重複（再讀一遍、再見）；「在」表示地點或正在進行。']
  },
  {
    id: 'c4',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出正確的字填入橫線：「做＿＿＿功課後，就可以去公園踢球了。」',
    options: ['玩', '元', '園', '完'],
    answer: '完',
    steps: ['「做完」表示完成、結束，要用寶蓋頭的「完」；「玩」用於玩耍、玩具。']
  },
  {
    id: 'c5',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '部首與形聲字',
    type: 'choice',
    inComprehensive: true,
    prompt: '「今天天＿＿＿很好，我們去小河邊看＿＿＿澈的河水。」橫線上依次應填：',
    options: ['清、晴', '氣、情', '晴、清', '請、晴'],
    answer: '晴、清',
    steps: ['「天晴」與太陽有關，用日部「晴」；「清澈」與水有關，用三點水「清」。']
  },
  {
    id: 'c6',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '部首與形聲字',
    type: 'choice',
    inComprehensive: true,
    prompt: '「妹妹吃＿＿＿晚飯後，開心地＿＿＿住媽媽說故事。」橫線上依次應填：',
    options: ['抱、飽', '飽、抱', '跑、泡', '飽、跑'],
    answer: '飽、抱',
    steps: ['「吃飽」和食物有關，是食字旁「飽」；「抱住」和手有關，是提手旁「抱」。']
  },
  {
    id: 'c7',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞配搭',
    type: 'choice',
    inComprehensive: true,
    prompt: '選出最適合的量詞：「一＿＿＿微風吹過，樹葉沙沙作響。」',
    options: ['條', '隻', '陣', '本'],
    answer: '陣',
    steps: ['形容風、雨、掌聲、笑聲等持續一段時間的現象，常用量詞「陣」（一陣微風）。']
  },
  {
    id: 'c8',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '四字詞語運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '「春天到了，郊外＿＿＿，到處都是鳥語花香。」橫線上最適合填哪個四字詞語？',
    options: ['東張西望', '春暖花開', '自言自語', '冰天雪地'],
    answer: '春暖花開',
    steps: ['「春暖花開」形容春天暖和、花朵盛開的景象，與句意最貼切。']
  },
  {
    id: 'c9',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '反義詞填充',
    type: 'text',
    inComprehensive: true,
    prompt: '寫出引號內詞語的反義詞：「課室裏剛才很『熱鬧』，老師進來後立刻變得非常＿＿＿。」（填兩個字）',
    answers: ['安靜', '寧靜', '清靜'],
    placeholder: '輸入反義詞',
    steps: ['「熱鬧」形容人多喧鬧，反義詞是「安靜」或「寧靜」。']
  },
  {
    id: 'c10',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「氵」（三點水）的字大多和甚麼有關？',
    options: ['樹木', '水流或液體', '手部動作', '說話聲音'],
    answer: '水流或液體',
    steps: ['三點水「氵」的字（如河、海、洗、清、泡）大多與水或液體有關。']
  },
  {
    id: 'c11',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '下列哪一組字的部首全部都是「足」部（與腳部動作有關）？',
    options: ['跑、跳、踢', '拍、推、拉', '叫、喊、唱', '看、望、盯'],
    answer: '跑、跳、踢',
    steps: ['「跑、跳、踢」都是足字旁，與腳的動作有關。']
  },
  {
    id: 'c12',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「訁」（言字旁）的字大多和語言、說話有關。下列哪一個字屬於「言」部？',
    options: ['清', '晴', '請', '情'],
    answer: '請',
    steps: ['「請」的左邊是言字旁「訁」，禮貌地向人請求時會說話，所以用言字旁。']
  },
  {
    id: 'c13',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「忄」（豎心旁）的字大多和心情、感受有關。下列哪一個字與心情有關？',
    options: ['情', '清', '晴', '請'],
    answer: '情',
    steps: ['「情」（心情、感情）左邊是豎心旁「忄」，表示與內心感受有關。']
  },
  {
    id: 'c14',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「艹」（草字頭）的字大多和花草植物有關。下列哪一個字不是草字頭？',
    options: ['花', '草', '芽', '樹'],
    answer: '樹',
    steps: ['「花、草、芽」都是草字頭「艹」；「樹」是木字旁「木」。']
  },
  {
    id: 'c15',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「虫」字旁的字大多和昆蟲或小動物有關。下列哪一組字全部都有「虫」部？',
    options: ['蝴蝶、蜜蜂、螞蟻', '小貓、小狗、小豬', '柳樹、松樹、柏樹', '白雲、微風、暴雨'],
    answer: '蝴蝶、蜜蜂、螞蟻',
    steps: ['「蝴、蝶、蜜、蜂、螞、蟻」全都有「虫」部，都是常見的小昆蟲。']
  },
  {
    id: 'c16',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「木」字旁的字大多和樹木或木製品有關。下列哪一個字的部首是「木」？',
    options: ['紙', '杯', '鐵', '河'],
    answer: '杯',
    steps: ['「杯」左邊是「木」部（古代的杯子多為木製）；「紙」是糸部，「鐵」是金部，「河」是水部。']
  },
  {
    id: 'c17',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「目」字旁的字大多和眼睛有關。下列哪一組詞語全部和「看」有關？',
    options: ['眼睛、睡覺、眨眼', '吃飯、喝水、咀嚼', '跑步、跳高、散步', '唱歌、朗讀、拍手'],
    answer: '眼睛、睡覺、眨眼',
    steps: ['「眼、睛、睡、眨」都帶有「目」部，與眼睛的動作或狀態有關。']
  },
  {
    id: 'c18',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「口」字旁的字大多和嘴巴動作或聲音有關。下列哪一個字屬於「口」部？',
    options: ['吹', '拍', '跑', '洗'],
    answer: '吹',
    steps: ['「吹」（吹風、吹氣）要用嘴巴，所以是口字旁「口」。']
  },
  {
    id: 'c19',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '常見部首',
    type: 'choice',
    inComprehensive: false,
    prompt: '「飠」（食字旁）的字大多和食物有關。下列哪一個字是食字旁？',
    options: ['飽', '抱', '泡', '跑'],
    answer: '飽',
    steps: ['「飽」左邊是食字旁「飠」，表示吃足了食物。']
  },
  {
    id: 'c20',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「這張白＿＿＿上畫了一隻可愛的小貓，牠正＿＿＿著頭喝牛奶。」橫線上依次應填：',
    options: ['低、紙', '紙、低', '底、紙', '紙、底'],
    answer: '紙、低',
    steps: ['「白紙」的「紙」右邊沒有點；「低頭」的「低」右邊下面有一點！']
  },
  {
    id: 'c21',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '選出正確的字填入橫線：「請問現在是甚麼時＿＿＿？」',
    options: ['侯', '候', '猴', '喉'],
    answer: '候',
    steps: ['「時候」的「候」中間有一小豎，不要漏寫成「侯」呀！']
  },
  {
    id: 'c22',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「天上飛來一隻黑色的＿＿＿鴉，牠比其他小＿＿＿更大。」橫線上依次應填：',
    options: ['鳥、烏', '馬、鳥', '烏、鳥', '烏、島'],
    answer: '烏、鳥',
    steps: ['「烏鴉」的「烏」因為全身漆黑看不見眼睛，所以比「鳥」少了一點！']
  },
  {
    id: 'c23',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「媽媽去超級市場＿＿＿了一些水果，那個攤檔還＿＿＿新鮮的蔬菜。」橫線上依次應填：',
    options: ['賣、買', '買、賣', '讀、買', '買、實'],
    answer: '買、賣',
    steps: ['「買」是付錢購進物品；上面多了一個「士」的是「賣」（出售物品）。']
  },
  {
    id: 'c24',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「中＿＿＿時，一頭水＿＿＿在河邊慢慢地喝水。」橫線上依次應填：',
    options: ['牛、午', '午、牛', '干、牛', '午、干'],
    answer: '午、牛',
    steps: ['「中午」的「午」上面不出頭；「水牛」的「牛」中間一豎向上出頭像牛角。']
  },
  {
    id: 'c25',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「妹妹每天都很認＿＿＿地溫習，字寫得端正又筆＿＿＿。」橫線上依次應填：',
    options: ['直、真', '具、直', '真、直', '真、具'],
    answer: '真、直',
    steps: ['「認真」的「真」下面有兩點；「筆直」的「直」下面是一長橫，沒有兩點。']
  },
  {
    id: 'c26',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「這個星期＿＿＿，我們還＿＿＿決定去哪裏郊遊。」橫線上依次應填：',
    options: ['末、未', '未、末', '木、未', '本、末'],
    answer: '末、未',
    steps: ['「週末」的「末」上橫長、下橫短；「未決定」的「未」上橫短、下橫長。']
  },
  {
    id: 'c27',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「老師請我們把文＿＿＿盒放好，準備開始畫畫。」橫線上應填哪個字？',
    options: ['真', '具', '且', '見'],
    answer: '具',
    steps: ['「文具」的「具」裏面有三橫，下面是一橫配兩點。']
  },
  {
    id: 'c28',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「洗完手後，小明用肥皂吹出了許多彩色的＿＿＿泡。」橫線上應填哪個字？',
    options: ['抱', '飽', '跑', '泡'],
    answer: '泡',
    steps: ['「泡泡」與水有關，要用三點水的「泡」。']
  },
  {
    id: 'c29',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形近字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「今天是小美的生日，她收到禮物後心＿＿＿十分愉快。」橫線上應填哪個字？',
    options: ['清', '晴', '情', '請'],
    answer: '情',
    steps: ['「心情」與內心感受有關，要用豎心旁的「情」。']
  },
  {
    id: 'c30',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「請大家先＿＿＿在自己的＿＿＿位上，準備上課。」橫線上依次應填：',
    options: ['座、坐', '坐、座', '做、座', '坐、作'],
    answer: '坐、座',
    steps: ['「坐」是動詞（坐下）；加了廣字頭的「座」是名詞（座位）。']
  },
  {
    id: 'c31',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小明今天＿＿＿了雨傘出門，還＿＿＿了一頂太陽帽。」橫線上依次應填：',
    options: ['戴、帶', '帶、戴', '代、帶', '帶、代'],
    answer: '帶、戴',
    steps: ['隨身拿著物品用「帶」（帶雨傘）；穿在頭、臉、頸、手上用「戴」（戴帽子、戴眼鏡）。']
  },
  {
    id: 'c32',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「爸爸每天努力＿＿＿作，週末會帶我們去＿＿＿園散步。」橫線上依次應填：',
    options: ['公、工', '工、公', '功、公', '工、功'],
    answer: '工、公',
    steps: ['「工作」用「工」；「公園、公共」用「公」。']
  },
  {
    id: 'c33',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「我們要按時＿＿＿功課，養成寫＿＿＿文的好習慣。」橫線上依次應填：',
    options: ['作、做', '坐、作', '做、作', '做、座'],
    answer: '做、作',
    steps: ['「做功課、做事」用「做」；「作文、作業」用「作」。']
  },
  {
    id: 'c34',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「星期天，我們＿＿＿學校的操場上一起＿＿＿遊戲。」橫線上依次應填：',
    options: ['再、完', '在、玩', '再、玩', '在、完'],
    answer: '在、玩',
    steps: ['表示地點用「在」（在操場上）；表示嬉戲用「玩」（玩遊戲）。']
  },
  {
    id: 'c35',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '同音字辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「我家離學校很＿＿＿，每天走五分鐘就到了。」橫線上應填哪個字？',
    options: ['進', '近', '盡', '靜'],
    answer: '近',
    steps: ['「近」表示距離短（與「遠」相反）；「進」表示進入或前進。']
  },
  {
    id: 'c36',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「桌上放著一＿＿＿鮮花，旁邊還有一＿＿＿故事書。」橫線上依次應填：',
    options: ['束、本', '棵、張', '把、條', '頭、隻'],
    answer: '束、本',
    steps: ['紮在一起的花用「一束鮮花」；書籍用「一本故事書」。']
  },
  {
    id: 'c37',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「山坡上有一＿＿＿小羊正在低頭吃草。」橫線上最適合填哪個量詞？',
    options: ['群', '架', '枝', '間'],
    answer: '群',
    steps: ['成群聚在一起的動物或人可用「一群」（一群小羊、一群小鳥）。']
  },
  {
    id: 'c38',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「天空中掛著一＿＿＿彎彎的月亮和許多亮晶晶的星星。」橫線上最適合填：',
    options: ['輪', '張', '把', '雙'],
    answer: '輪',
    steps: ['形容太陽或月亮常用量詞「輪」（一輪明月、一輪紅日）。']
  },
  {
    id: 'c39',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「牆上掛著一＿＿＿色彩繽紛的風景畫。」橫線上最適合填哪個量詞？',
    options: ['條', '幅', '棵', '粒'],
    answer: '幅',
    steps: ['圖畫、布匹、對聯常用量詞「幅」（一幅風景畫）。']
  },
  {
    id: 'c40',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「我穿上一＿＿＿新運動鞋，準備參加學校的運動會。」橫線上應填：',
    options: ['雙', '枝', '朵', '座'],
    answer: '雙',
    steps: ['成對使用的物品用「雙」（一雙鞋、一雙襪子、一雙手）。']
  },
  {
    id: 'c41',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小河上建了一＿＿＿堅固的石橋，方便村民過河。」橫線上最適合填：',
    options: ['隻', '座', '朵', '粒'],
    answer: '座',
    steps: ['大型、固定的建築物或山丘常用「座」（一座石橋、一座高山、一座大廈）。']
  },
  {
    id: 'c42',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '量詞填充',
    type: 'text',
    inComprehensive: false,
    prompt: '填上合適的量詞：「媽媽為我倒了一＿＿＿溫暖的牛奶。」（只需填 1 個字）',
    answers: ['杯'],
    placeholder: '輸入量詞',
    steps: ['裝在杯子裏的飲品用量詞「杯」（一杯牛奶、一杯清水）。']
  },
  {
    id: 'c43',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '動詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '下列哪一個動詞最適合配搭「＿＿＿書包」？',
    options: ['整理', '打掃', '澆水', '彈奏'],
    answer: '整理',
    steps: ['「整理書包」表示把書本和文具收拾妥當；「打掃」配課室，「澆」配花草。']
  },
  {
    id: 'c44',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '動詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「妹妹每天早上都會幫陽台上的盆栽＿＿＿。」橫線上最適合填哪個動詞？',
    options: ['澆水', '唱歌', '排隊', '跳繩'],
    answer: '澆水',
    steps: ['照顧花草盆栽最恰當的動詞是「澆水」。']
  },
  {
    id: 'c45',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '動詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '下列哪一組動詞和名詞的配搭最正確？',
    options: ['彈鋼琴、踢足球', '踢鋼琴、彈足球', '唱圖畫、畫兒歌', '穿故事、看衣服'],
    answer: '彈鋼琴、踢足球',
    steps: ['用手「彈鋼琴」、用腳「踢足球」才符合動作與事物的合理配搭。']
  },
  {
    id: 'c46',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形容詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「＿＿＿的陽光照在草地上，讓人感到十分舒服。」橫線上最適合填：',
    options: ['溫暖', '冰冷', '喧鬧', '鋒利'],
    answer: '溫暖',
    steps: ['陽光帶來暖意，用「溫暖的陽光」形容最貼切自然。']
  },
  {
    id: 'c47',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '形容詞配搭',
    type: 'choice',
    inComprehensive: false,
    prompt: '「清澈的＿＿＿」後面最適合配搭哪一個名詞？',
    options: ['溪水', '大樹', '鉛筆', '書包'],
    answer: '溪水',
    steps: ['「清澈」形容水清見底，最適合配搭「溪水、河水、湖水」。']
  },
  {
    id: 'c48',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '近義詞辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「聽到鈴聲響起，同學們『立刻』回到座位坐好。」引號內詞語的近義詞是：',
    options: ['馬上', '慢慢', '後來', '永遠'],
    answer: '馬上',
    steps: ['「立刻」和「馬上」都表示時間很短、立即行動，是一組近義詞。']
  },
  {
    id: 'c49',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '近義詞辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小明把房間收拾得非常『整潔』。」引號內詞語的近義詞是：',
    options: ['乾淨', '凌亂', '吵鬧', '狹窄'],
    answer: '乾淨',
    steps: ['「整潔」指整齊清潔，近義詞是「乾淨」；「凌亂」則是它的反義詞。']
  },
  {
    id: 'c50',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '近義詞辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「老師『稱讚』小美字寫得很端正。」引號內詞語的近義詞是：',
    options: ['責備', '讚美', '忘記', '拒絕'],
    answer: '讚美',
    steps: ['「稱讚」和「讚美、誇獎」意思相近，都是表揚別人做得好。']
  },
  {
    id: 'c51',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '近義詞辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「迷路的小狗看起來十分『焦急』。」引號內詞語的近義詞是：',
    options: ['安心', '著急', '快樂', '勇敢'],
    answer: '著急',
    steps: ['「焦急」表示心裏非常急切擔心，近義詞是「著急」。']
  },
  {
    id: 'c52',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '反義詞辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「冬天很『寒冷』，春天卻很＿＿＿。」橫線上應填哪個反義詞？',
    options: ['溫暖', '黑暗', '潮濕', '強壯'],
    answer: '溫暖',
    steps: ['「寒冷」的反義詞是「溫暖」或「炎熱」，形容春天最適合用「溫暖」。']
  },
  {
    id: 'c53',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '反義詞辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「做功課時要『細心』，不可以＿＿＿大意。」橫線上應填哪個反義詞？',
    options: ['認真', '粗心', '開心', '熱心'],
    answer: '粗心',
    steps: ['「細心」與「粗心」意思完全相反，是一對反義詞。']
  },
  {
    id: 'c54',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '反義詞辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「這道題目很『簡單』，下一道題目比較＿＿＿。」橫線上應填哪個反義詞？',
    options: ['容易', '困難', '便宜', '明亮'],
    answer: '困難',
    steps: ['「簡單」的反義詞是「困難」或「複雜」。']
  },
  {
    id: 'c55',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '四字詞語運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「花燈會上掛滿了＿＿＿的燈籠，把夜空點綴得十分漂亮。」橫線上應填：',
    options: ['五顏六色', '自言自語', '東張西望', '垂頭喪氣'],
    answer: '五顏六色',
    steps: ['「五顏六色」形容顏色非常豐富多樣，最適合形容彩色的花燈。']
  },
  {
    id: 'c56',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '四字詞語運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「上課時應該專心聽老師講解，不可以＿＿＿。」橫線上應填：',
    options: ['東張西望', '一心一意', '助人為樂', '春暖花開'],
    answer: '東張西望',
    steps: ['「東張西望」形容四處看、注意力不集中，符合句意。']
  },
  {
    id: 'c57',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '四字詞語運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「弟弟獨自坐在書桌旁，一邊玩積木，一邊＿＿＿。」橫線上應填：',
    options: ['人山人海', '自言自語', '五顏六色', '鳥語花香'],
    answer: '自言自語',
    steps: ['「自言自語」指自己對自己說話，最符合弟弟獨自玩積木的情景。']
  },
  {
    id: 'c58',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '四字詞語運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「志明常常主動幫忙扶起跌倒的同學，他真是個＿＿＿的好孩子。」橫線上應填：',
    options: ['助人為樂', '東張西望', '自言自語', '三心二意'],
    answer: '助人為樂',
    steps: ['「助人為樂」指把幫助別人當作快樂的事情。']
  },
  {
    id: 'c59',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '四字詞語運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「圖書館裏，小朋友們都在＿＿＿地閱讀自己喜歡的故事書。」橫線上應填：',
    options: ['聚精會神', '東張西望', '大聲喧嘩', '五顏六色'],
    answer: '聚精會神',
    steps: ['「聚精會神」形容非常專注、集中精神，最適合形容在圖書館閱讀的樣子。']
  },
  {
    id: 'c60',
    strand: 'vocab',
    strandLabel: '字詞與部首',
    topic: '四字詞語填充',
    type: 'text',
    inComprehensive: false,
    prompt: '補全四字詞語：「一心一＿＿＿」（形容專心致志，只填 1 個字）',
    answers: ['意'],
    placeholder: '輸入 1 個字',
    steps: ['「一心一意」形容專心致志、沒有雜念。']
  },
  // ================= 二、標點與句式 (45 題：c61-c66 綜合) =================
  {
    id: 'c61',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '頓號運用',
    type: 'choice',
    inComprehensive: true,
    prompt: '「文具盒裏放著鉛筆□擦膠□間尺和彩色筆。」兩個空格都應該填哪個標點符號？',
    options: ['，', '、', '。', '：'],
    answer: '、',
    steps: ['列舉同類並列詞語（鉛筆、擦膠、間尺）時，中間要用頓號「、」。']
  },
  {
    id: 'c62',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '冒號與引號初步',
    type: 'choice',
    inComprehensive: true,
    prompt: '「老師笑著對我們說□『明天我們去參觀科學館。』」空格內應該填哪個標點符號？',
    options: ['、', '，', '：', '。'],
    answer: '：',
    steps: ['「說、問、答」等提示語後面要引出原話時，須使用冒號「：」配合引號。']
  },
  {
    id: 'c63',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '句末標點辨析',
    type: 'choice',
    inComprehensive: true,
    prompt: '「今天的夕陽真燦爛啊□」空格內最適合填哪一個標點符號？',
    options: ['？', '，', '、', '！'],
    answer: '！',
    steps: ['句子帶有強烈的讚歎語氣（「真燦爛啊」），句末要用感歎號「！」。']
  },
  {
    id: 'c64',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '把字句與被字句',
    type: 'choice',
    inComprehensive: true,
    prompt: '把「小明弄髒了白襯衫。」改寫成「把」字句，哪一句最正確？',
    options: [
      '白襯衫把小明弄髒了。',
      '小明把白襯衫弄髒了。',
      '小明被白襯衫弄髒了。',
      '白襯衫被小明弄髒了。'
    ],
    answer: '小明把白襯衫弄髒了。',
    steps: ['「把」字句格式為「發出動作者 ＋ 把 ＋ 承受動作的事物 ＋ 動作結果」：小明把白襯衫弄髒了。']
  },
  {
    id: 'c65',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '因果關聯詞',
    type: 'choice',
    inComprehensive: true,
    prompt: '「＿＿＿小美每天堅持朗讀課文，＿＿＿她的語文成績進步很快。」橫線上應填：',
    options: ['一邊……一邊……', '先……然後……', '因為……所以……', '雖然……但是……'],
    answer: '因為……所以……',
    steps: ['前句是原因（每天堅持朗讀），後句是結果（成績進步很快），要用「因為……所以……」。']
  },
  {
    id: 'c66',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '關聯詞填充',
    type: 'text',
    inComprehensive: true,
    prompt: '填上合適的關聯詞完成句子：「媽媽＿＿＿煮飯，＿＿＿聽收音機。」（兩個空填同一個兩字詞）',
    answers: ['一邊'],
    placeholder: '輸入兩字關聯詞',
    steps: ['表示同時進行兩個動作（煮飯、聽收音機），用「一邊……一邊……」。']
  },
  {
    id: 'c67',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '句號與問號',
    type: 'choice',
    inComprehensive: false,
    prompt: '「請問去圖書館應該怎麼走□」空格內應填哪一個標點符號？',
    options: ['。', '？', '！', '，'],
    answer: '？',
    steps: ['這是一個詢問路線的疑問句（「請問……怎麼走」），句末要用問號「？」。']
  },
  {
    id: 'c68',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '句號運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「每天晚上九點半，我都會準時上床睡覺□」空格內應填：',
    options: ['？', '！', '。', '：'],
    answer: '。',
    steps: ['這是一句平靜敘述日常習慣的陳述句，句末用句號「。」。']
  },
  {
    id: 'c69',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '逗號與句號',
    type: 'choice',
    inComprehensive: false,
    prompt: '「天色漸漸暗了□街上的路燈亮了起來□」兩個空格依次應填：',
    options: ['， 。', '。 ，', '、 ？', '： ！'],
    answer: '， 。',
    steps: ['前半分句說完停頓用逗號「，」，整句話結束用句號「。」。']
  },
  {
    id: 'c70',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '頓號運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句正確使用了頓號「、」？',
    options: [
      '我喜歡吃西瓜、芒果和草莓。',
      '我喜歡吃西瓜、也很喜歡喝果汁。',
      '今天天氣很好、我們去行山吧。',
      '哥哥問我、你想看哪一本書？'
    ],
    answer: '我喜歡吃西瓜、芒果和草莓。',
    steps: ['頓號「、」只能用在並列詞語之間（西瓜、芒果）；分句之間要用逗號「，」。']
  },
  {
    id: 'c71',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '頓號運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '「操場上有同學在跑步□跳繩□踢足球和打羽毛球。」空格內都應填：',
    options: ['、', '。', '？', '！'],
    answer: '、',
    steps: ['「跑步、跳繩、踢足球」是並列舉出的運動項目，中間用頓號「、」。']
  },
  {
    id: 'c72',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '頓號與逗號分辨',
    type: 'choice',
    inComprehensive: false,
    prompt: '「動物園裏有長頸鹿□大熊貓和企鵝□我最喜歡大熊貓了□」三個空格依次應填：',
    options: ['、 ， 。', '， 、 。', '、 。 ？', '： ， ！'],
    answer: '、 ， 。',
    steps: ['並列動物名稱間用頓號「、」；分句停頓用逗號「，」；陳述結束用句號「。」。']
  },
  {
    id: 'c73',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '冒號與引號初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句的對話標點符號完全正確？',
    options: [
      '弟弟開心地喊：「快來看彩虹呀！」',
      '弟弟開心地喊，「快來看彩虹呀。」',
      '弟弟開心地喊：「快來看彩虹呀？」',
      '弟弟開心地喊。「快來看彩虹呀！」'
    ],
    answer: '弟弟開心地喊：「快來看彩虹呀！」',
    steps: ['提示語後用冒號「：」，對話內容放引號內，讚歎語氣配感歎號「！」。']
  },
  {
    id: 'c74',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '冒號與引號初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小明好奇地問爸爸□『星星為甚麼會一閃一閃的呢□』」兩個空格依次應填：',
    options: ['， 。', '： ？', '： ！', '、 ？'],
    answer: '： ？',
    steps: ['「問爸爸」後用冒號「：」引出問話，問句結尾用問號「？」。']
  },
  {
    id: 'c75',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '冒號與引號初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '「奶奶笑咪咪地說：□這碗湯很熱，小心燙口呀！□」兩個空格內應填哪對標點？',
    options: ['「 」', '（ ）', '《 》', '、 、'],
    answer: '「 」',
    steps: ['引用別人說的話時，前後要用引號「「」」括起來。']
  },
  {
    id: 'c76',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '感歎號運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句最適合在句末加上感歎號「！」？',
    options: [
      '這朵牡丹花開得太迷人了',
      '你昨天去了哪裏玩呢',
      '我每天早上七時起床',
      '書架上放著十本圖書'
    ],
    answer: '這朵牡丹花開得太迷人了',
    steps: ['「太迷人了」帶有強烈讚美之情，句末應用感歎號「！」。']
  },
  {
    id: 'c77',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '問號運用',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句的句末應該用問號「？」？',
    options: [
      '你知道明天是甚麼節日嗎',
      '我知道明天是中秋節',
      '中秋節的月亮真圓呀',
      '我最喜歡和家人一起賞月'
    ],
    answer: '你知道明天是甚麼節日嗎',
    steps: ['句中有疑問詞「甚麼」和語氣詞「嗎」，表示發問，句末用問號「？」。']
  },
  {
    id: 'c78',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '綜合標點判斷',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句的標點符號用得完全正確？',
    options: [
      '放學後，我先做功課，然後看課外書。',
      '放學後。我先做功課、然後看課外書，',
      '放學後，我先做功課？然後看課外書！',
      '放學後：我先做功課，然後看課外書。'
    ],
    answer: '放學後，我先做功課，然後看課外書。',
    steps: ['分句間用逗號「，」，陳述完畢用句號「。」。']
  },
  {
    id: 'c79',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '綜合標點判斷',
    type: 'choice',
    inComprehensive: false,
    prompt: '「媽媽買了蘋果□雪梨和橙子□你最想吃哪一種呢□」三個空格依次應填：',
    options: ['、 ， ？', '， 、 。', '、 。 ！', '： ， ？'],
    answer: '、 ， ？',
    steps: ['「蘋果、雪梨」並列用頓號「、」；分句停頓用逗號「，」；末句發問用問號「？」。']
  },
  {
    id: 'c80',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '把字句辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句是正確通順的「把」字句？',
    options: [
      '志明把掉在地上的垃圾拾起來。',
      '垃圾把志明拾起來了。',
      '志明把上學去了。',
      '把志明書包放好在桌上。'
    ],
    answer: '志明把掉在地上的垃圾拾起來。',
    steps: ['「志明（誰）＋ 把 ＋ 掉在地上的垃圾（甚麼）＋ 拾起來（動作結果）」，結構最準確！']
  },
  {
    id: 'c81',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '被字句辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「小貓打翻了桌上的花瓶。」改寫成「被」字句，哪一句正確？',
    options: [
      '小貓被桌上的花瓶打翻了。',
      '桌上的花瓶被小貓打翻了。',
      '桌上的花瓶把小貓打翻了。',
      '小貓把桌上的花瓶打翻了。'
    ],
    answer: '桌上的花瓶被小貓打翻了。',
    steps: ['「被」字句把承受動作的事物（桌上的花瓶）放在前面：桌上的花瓶被小貓打翻了。']
  },
  {
    id: 'c82',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '把字句改被字句',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「太陽把濕透的衣服曬乾了。」改寫成「被」字句，哪一句正確？',
    options: [
      '太陽被濕透的衣服曬乾了。',
      '濕透的衣服把太陽曬乾了。',
      '濕透的衣服被太陽曬乾了。',
      '濕透的衣服被曬乾了太陽。'
    ],
    answer: '濕透的衣服被太陽曬乾了。',
    steps: ['「把」字句轉「被」字句時，把前後兩者位置對調，並把「把」換成「被」。']
  },
  {
    id: 'c83',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '被字句改把字句',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「一陣狂風把路邊的小樹吹彎了。」改寫成「被」字句是：',
    options: [
      '路邊的小樹被一陣狂風吹彎了。',
      '一陣狂風被路邊的小樹吹彎了。',
      '路邊的小樹把一陣狂風吹彎了。',
      '吹彎了路邊的小樹被一陣狂風。'
    ],
    answer: '路邊的小樹被一陣狂風吹彎了。',
    steps: ['承受動作的「路邊的小樹」放句首，發出動作的「一陣狂風」放在「被」字之後。']
  },
  {
    id: 'c84',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '被字句改把字句',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「香甜的蛋糕被弟弟吃光了。」改寫成「把」字句是：',
    options: [
      '香甜的蛋糕把弟弟吃光了。',
      '弟弟把香甜的蛋糕吃光了。',
      '弟弟被香甜的蛋糕吃光了。',
      '吃光了弟弟把香甜的蛋糕。'
    ],
    answer: '弟弟把香甜的蛋糕吃光了。',
    steps: ['發出動作的是「弟弟」，承受動作的是「香甜的蛋糕」，所以改為「弟弟把香甜的蛋糕吃光了。」']
  },
  {
    id: 'c85',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '把字句與被字句填充',
    type: 'text',
    inComprehensive: false,
    prompt: '填上「把」或「被」：「妹妹不小心＿＿＿水杯碰倒了。」（只填 1 個字）',
    answers: ['把'],
    placeholder: '輸入「把」或「被」',
    steps: ['「妹妹」是發出動作的人，「水杯」是承受動作的物品，所以填「把」。']
  },
  {
    id: 'c86',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '把字句與被字句填充',
    type: 'text',
    inComprehensive: false,
    prompt: '填上「把」或「被」：「地上的落葉＿＿＿清潔工人掃乾淨了。」（只填 1 個字）',
    answers: ['被'],
    placeholder: '輸入「把」或「被」',
    steps: ['「地上的落葉」是承受動作的事物，「清潔工人」是執行動作者，所以填「被」。']
  },
  {
    id: 'c87',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '因果關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '「＿＿＿今天突然下起大雨，＿＿＿運動會延期舉行。」橫線上應填：',
    options: ['因為……所以……', '一邊……一邊……', '先……然後……', '不是……而是……'],
    answer: '因為……所以……',
    steps: ['「下起大雨」是原因，「運動會延期」是結果，填「因為……所以……」。']
  },
  {
    id: 'c88',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '因果關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句正確運用了「因為……所以……」？',
    options: [
      '因為小明忘記帶雨傘，所以衣服被淋濕了。',
      '因為衣服被淋濕了，所以小明喜歡吃蘋果。',
      '所以今天是晴天，因為我們去野餐。',
      '因為妹妹一邊唱歌，所以一邊跳舞。'
    ],
    answer: '因為小明忘記帶雨傘，所以衣服被淋濕了。',
    steps: ['「忘記帶雨傘」合理地導致「衣服被淋濕了」，而且「因為」在前、「所以」在後。']
  },
  {
    id: 'c89',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '因果關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '「因為哥哥樂於助人，所以＿＿＿。」橫線上最適合接哪一句？',
    options: [
      '同學們都非常喜歡他。',
      '今天的天氣特別炎熱。',
      '公園裏開滿了鮮花。',
      '他昨天買了一支鉛筆。'
    ],
    answer: '同學們都非常喜歡他。',
    steps: ['樂於助人帶來的合理結果是「同學們都非常喜歡他」。']
  },
  {
    id: 'c90',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '並列動作關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小鳥＿＿＿在空中飛翔，＿＿＿快樂地歌唱。」橫線上應填：',
    options: ['因為……所以……', '一邊……一邊……', '先……然後……', '雖然……但是……'],
    answer: '一邊……一邊……',
    steps: ['飛翔和歌唱是同時發生的兩個動作，要用「一邊……一邊……」。']
  },
  {
    id: 'c91',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '並列動作關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句正確運用了「一邊……一邊……」？',
    options: [
      '爸爸一邊散步，一邊欣賞公園的風景。',
      '小明一邊睡覺，一邊在操場踢足球。',
      '妹妹一邊刷牙，一邊大口喝熱湯。',
      '弟弟一邊跳繩，一邊躺在床上發夢。'
    ],
    answer: '爸爸一邊散步，一邊欣賞公園的風景。',
    steps: ['「一邊……一邊……」連接的兩個動作必須可以同時做到，散步和欣賞風景最合理！']
  },
  {
    id: 'c92',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '先後次序關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '「早上起床後，我＿＿＿刷牙洗臉，＿＿＿換上整齊的校服。」橫線上應填：',
    options: ['先……然後……', '因為……所以……', '一邊……一邊……', '如果……就……'],
    answer: '先……然後……',
    steps: ['刷牙洗臉和換校服有時間上的先後次序，用「先……然後……」。']
  },
  {
    id: 'c93',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '先後次序關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '「我們應該＿＿＿把課室打掃乾淨，＿＿＿再高高興興地回家。」橫線上應填：',
    options: ['因為……所以……', '先……然後……', '一邊……一邊……', '雖然……但是……'],
    answer: '先……然後……',
    steps: ['先完成值日打掃，之後才回家，表示先後順序用「先……然後……」。']
  },
  {
    id: 'c94',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '先後次序關聯詞',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小美先在畫紙上用鉛筆起稿，然後＿＿＿。」橫線上最適合接哪一句？',
    options: [
      '用彩色筆細心地塗上顏色。',
      '把鉛筆盒忘記在家裏。',
      '走出課室去吃早餐。',
      '昨天下了一場小雨。'
    ],
    answer: '用彩色筆細心地塗上顏色。',
    steps: ['畫畫的合理步驟是先用鉛筆起稿，然後塗上顏色。']
  },
  {
    id: 'c95',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '轉折關聯詞初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '「＿＿＿這道數學題有點難，＿＿＿小明沒有放棄，最後終於算出來了。」橫線上應填：',
    options: ['因為……所以……', '雖然……但是……', '一邊……一邊……', '先……然後……'],
    answer: '雖然……但是……',
    steps: ['前句說題目難，後句轉折說沒有放棄並算出來了，用轉折關聯詞「雖然……但是……」。']
  },
  {
    id: 'c96',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '條件關聯詞初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '「＿＿＿明天放晴，我們＿＿＿一起去沙灘堆沙堡。」橫線上應填：',
    options: ['如果……就……', '因為……所以……', '一邊……一邊……', '先……然後……'],
    answer: '如果……就……',
    steps: ['「明天放晴」是假設的條件，配「如果……就……」最恰當。']
  },
  {
    id: 'c97',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '完整句子判斷',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句是意思完整、沒有語病的句子？',
    options: [
      '星期天，我和爸爸一起去圖書館看書。',
      '在公園裏快樂地跑來跑去。',
      '小明昨天在學校裏。',
      '桌上一本有趣的童話書。'
    ],
    answer: '星期天，我和爸爸一起去圖書館看書。',
    steps: ['完整句子需要具備主語（誰）和謂語（做甚麼或怎麼樣），第一句時間、人物、地點和動作都很完整。']
  },
  {
    id: 'c98',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '擴寫句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「小魚游來游去。」寫得更具體生動，下面哪一句最好？',
    options: [
      '幾條紅色的小魚在清澈的池塘裏自由自在地游來游去。',
      '小魚游。',
      '池塘裏有很多水，小魚是紅色的。',
      '小魚游來游去游來游去。'
    ],
    answer: '幾條紅色的小魚在清澈的池塘裏自由自在地游來游去。',
    steps: ['加上數量顏色（幾條紅色）、地點特徵（在清澈的池塘裏）和姿態（自由自在地），句子立即生動起來！']
  },
  {
    id: 'c99',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '修改病句初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '「他穿著一件紅色的衣服和一頂白色的帽子。」這句話哪裏可以改得更通順？',
    options: [
      '帽子應該用「戴著」，改為「穿著一件紅色的衣服，戴著一頂白色的帽子」。',
      '衣服應該用「戴著」。',
      '把「一件」改成「一隻」。',
      '這句話不需要任何修改。'
    ],
    answer: '帽子應該用「戴著」，改為「穿著一件紅色的衣服，戴著一頂白色的帽子」。',
    steps: ['衣服用「穿」，帽子用「戴」，動詞與名詞要配搭得當。']
  },
  {
    id: 'c100',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '比喻句初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '「圓圓的月亮好像一個大玉盤掛在夜空中。」這句話把月亮比喻成甚麼？',
    options: ['夜空', '大玉盤', '白雲', '星星'],
    answer: '大玉盤',
    steps: ['句中用「好像」把「圓圓的月亮」比喻成「大玉盤」，形象十分生動。']
  },
  {
    id: 'c101',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '擬人句初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '「微風吹過，柳樹姑娘輕輕地梳著自己的長頭髮。」這句話運用了甚麼修辭手法？',
    options: ['把柳樹當作人來寫（擬人）', '提出問題（疑問）', '列舉物品（頓號）', '因果關係'],
    answer: '把柳樹當作人來寫（擬人）',
    steps: ['稱柳樹為「姑娘」，還說牠「梳著長頭髮」，是把植物當作人來描寫，生動可愛！']
  },
  {
    id: 'c102',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '「的、地」初步辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小明開心＿＿＿接過老師送給他的禮物。」橫線上應該填哪個字？',
    options: ['的', '地', '得', '底'],
    answer: '地',
    steps: ['動詞（接過）前面的修飾詞，一般用土字旁的「地」（開心地接過）。']
  },
  {
    id: 'c103',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '「的、地」初步辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '「草地上長滿了綠油油＿＿＿小草。」橫線上應該填哪個字？',
    options: ['的', '地', '得', '底'],
    answer: '的',
    steps: ['名詞（小草）前面的形容詞，一般用白字旁的「的」（綠油油的小草）。']
  },
  {
    id: 'c104',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '句式轉換',
    type: 'choice',
    inComprehensive: false,
    prompt: '「媽媽把客廳打掃得一塵不染。」和下面哪一句意思完全相同？',
    options: [
      '客廳被媽媽打掃得一塵不染。',
      '媽媽被客廳打掃得一塵不染。',
      '客廳把媽媽打掃得一塵不染。',
      '媽媽沒有打掃客廳。'
    ],
    answer: '客廳被媽媽打掃得一塵不染。',
    steps: ['把字句「媽媽把客廳打掃……」和被字句「客廳被媽媽打掃……」意思相同，只是強調的對象不同。']
  },
  {
    id: 'c105',
    strand: 'grammar',
    strandLabel: '標點與句式',
    topic: '標點與語氣',
    type: 'choice',
    inComprehensive: false,
    prompt: '「小狗汪汪叫個不停□是不是餓了呢□」兩個空格依次應填：',
    options: ['， ？', '。 ！', '、 。', '： ？'],
    answer: '， ？',
    steps: ['前半句停頓用逗號「，」，後半句有疑問語氣詞「是不是……呢」，句末用問號「？」。']
  },

  // ================= 三、排句與書面語 (35 題：c106-c109 綜合) =================
  {
    id: 'c106',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: true,
    prompt: '把粵語口語「尋日我去咗公園睇雀仔。」改寫成規範書面語，哪一句最正確？',
    options: [
      '昨天我去了公園看小鳥。',
      '尋天我去了公園望雀仔。',
      '昨天我去咗公園睇小鳥。',
      '今天我去了公園看雀仔。'
    ],
    answer: '昨天我去了公園看小鳥。',
    steps: ['「尋日」→「昨天」，「去咗」→「去了」，「睇雀仔」→「看小鳥」。']
  },
  {
    id: 'c107',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: true,
    prompt: '把下面 4 句話排成通順的一段話：\n(1) 接著，我把洗乾淨的碗碟整齊放進碗櫃。\n(2) 晚飯後，我主動幫媽媽收拾餐桌。\n(3) 媽媽笑著稱讚我是個懂事的好孩子。\n(4) 我先把用過的碗筷端到廚房清洗乾淨。',
    options: [
      '(2) → (4) → (1) → (3)',
      '(4) → (2) → (1) → (3)',
      '(2) → (1) → (4) → (3)',
      '(3) → (2) → (4) → (1)'
    ],
    answer: '(2) → (4) → (1) → (3)',
    steps: ['先交代時間與起因(2)，再按「先……」洗碗(4) →「接著……」放回碗櫃(1) → 最後媽媽稱讚(3)。']
  },
  {
    id: 'c108',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: true,
    prompt: '把詞卡「在圖書館裏 / 專心致志地 / 同學們 / 閱讀故事書。」重組成一句通順的話：',
    options: [
      '同學們在圖書館裏專心致志地閱讀故事書。',
      '在圖書館裏閱讀故事書專心致志地同學們。',
      '專心致志地同學們在圖書館裏閱讀故事書。',
      '同學們閱讀故事書在圖書館裏專心致志地。'
    ],
    answer: '同學們在圖書館裏專心致志地閱讀故事書。',
    steps: ['按「誰（同學們）＋ 在哪裏（在圖書館裏）＋ 怎樣做（專心致志地閱讀故事書）」排列最通順。']
  },
  {
    id: 'c109',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '書面語填充',
    type: 'text',
    inComprehensive: true,
    prompt: '把粵語口語「沖涼」改寫成規範書面語（填兩個字）：「弟弟打完球滿身大汗，回家後立刻去＿＿＿。」',
    answers: ['洗澡', '沐浴'],
    placeholder: '輸入書面語',
    steps: ['粵語口語「沖涼」的規範書面語是「洗澡」或「沐浴」。']
  },
  {
    id: 'c110',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「執屋」在書面語中應該寫作甚麼？',
    options: ['收拾房間', '拿起房子', '抓緊屋頂', '買新房子'],
    answer: '收拾房間',
    steps: ['「執屋」即把家裏或房間整理乾淨，書面語寫作「收拾房間」或「整理家居」。']
  },
  {
    id: 'c111',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「傾偈」在書面語中應該寫作甚麼？',
    options: ['聊天', '跌倒', '唱歌', '爭吵'],
    answer: '聊天',
    steps: ['「傾偈」指輕鬆地談話，書面語是「聊天」或「談天」。']
  },
  {
    id: 'c112',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「唔見咗枝筆」改寫成書面語，哪一句最正確？',
    options: [
      '把一支筆弄丟了',
      '沒有看見那棵筆',
      '不見了枝筆',
      '唔見了一支筆'
    ],
    answer: '把一支筆弄丟了',
    steps: ['「唔見咗」在書面語中寫作「不見了」或「弄丟了」，筆的規範量詞是「支」。']
  },
  {
    id: 'c113',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「返學」和「放學」的規範書面語分別是：',
    options: ['上學、放學', '回學、出學', '返校、放校', '去學、走學'],
    answer: '上學、放學',
    steps: ['「返學」在書面語應寫作「上學」，「放學」本身已是規範書面語。']
  },
  {
    id: 'c114',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「妹妹著咗件新衫去行街。」改寫成規範書面語：',
    options: [
      '妹妹穿了一件新衣服去逛街。',
      '妹妹著了一件新衫去走街。',
      '妹妹戴了一件新衣服去逛街。',
      '妹妹穿咗一件新衣服去行街。'
    ],
    answer: '妹妹穿了一件新衣服去逛街。',
    steps: ['「著咗」→「穿了」，「新衫」→「新衣服」，「行街」→「逛街」。']
  },
  {
    id: 'c115',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「飲水」和「食飯」在書面語中分別是：',
    options: ['喝水、吃飯', '吞水、咬飯', '吸水、品飯', '飲水、食飯'],
    answer: '喝水、吃飯',
    steps: ['日常書面語用「喝水」和「吃飯」。']
  },
  {
    id: 'c116',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '把「佢好似好開心咁。」改寫成規範書面語：',
    options: [
      '他好像很開心。',
      '佢好像非常開心。',
      '他好似很開心咁。',
      '他真是很開心的咁。'
    ],
    answer: '他好像很開心。',
    steps: ['「佢」→「他／她」，「好似」→「好像」，「好開心」→「很開心」。']
  },
  {
    id: 'c117',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「好耐冇見」在書面語中應該怎樣寫？',
    options: ['很久不見', '很長沒看', '好久冇見', '好耐不見'],
    answer: '很久不見',
    steps: ['「好耐」→「很久」，「冇」→「沒有／不」，合起來是「很久不見」或「好久不見」。']
  },
  {
    id: 'c118',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「雪櫃」在規範書面語中寫作甚麼？',
    options: ['冰箱', '冰屋', '冷盒', '雪箱'],
    answer: '冰箱',
    steps: ['「雪櫃」的規範書面語是「冰箱」或「電冰箱」。']
  },
  {
    id: 'c119',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '粵語口語轉書面語',
    type: 'choice',
    inComprehensive: false,
    prompt: '粵語口語「聽日」和「琴日」在規範書面語中分別是：',
    options: ['明天、昨天', '今天、明天', '昨天、明天', '後日、前日'],
    answer: '明天、昨天',
    steps: ['「聽日」是「明天」，「琴日／尋日」是「昨天」。']
  },
  {
    id: 'c120',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下面 3 句話排成通順的一段話：\n(1) 到了公園，我和姐姐一起放風箏。\n(2) 星期天早上，天氣晴朗，微風輕拂。\n(3) 風箏越飛越高，我們開心地拍手歡呼。',
    options: [
      '(2) → (1) → (3)',
      '(1) → (2) → (3)',
      '(3) → (2) → (1)',
      '(2) → (3) → (1)'
    ],
    answer: '(2) → (1) → (3)',
    steps: ['先交代時間與天氣(2)，再寫到公園放風箏(1)，最後寫風箏飛高大家歡呼(3)。']
  },
  {
    id: 'c121',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下面 4 句話排成通順的一段話：\n(1) 過了一會兒，雨停了，太陽從雲層裏露出了笑臉。\n(2) 下午放學時，天空忽然烏雲密佈。\n(3) 天空中出現了一道七彩的彩虹，美極了！\n(4) 不一會兒，豆大的雨點就嘩啦啦地下了起來。',
    options: [
      '(2) → (4) → (1) → (3)',
      '(4) → (2) → (1) → (3)',
      '(2) → (1) → (4) → (3)',
      '(1) → (2) → (4) → (3)'
    ],
    answer: '(2) → (4) → (1) → (3)',
    steps: ['按天氣變化順序：烏雲密佈(2) → 下起大雨(4) → 雨停出太陽(1) → 出現彩虹(3)。']
  },
  {
    id: 'c122',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下面 4 句話排成通順的一段話：\n(1) 小狗搖著尾巴，大口大口地吃了起來。\n(2) 小明放學回家，看見小狗在門口餓得直叫。\n(3) 他趕緊走進廚房，拿了一碗狗糧和清水。\n(4) 小明微笑著摸摸小狗的頭，心裏很開心。',
    options: [
      '(2) → (3) → (1) → (4)',
      '(3) → (2) → (1) → (4)',
      '(2) → (1) → (3) → (4)',
      '(1) → (2) → (3) → (4)'
    ],
    answer: '(2) → (3) → (1) → (4)',
    steps: ['發現小狗餓了(2) → 去拿狗糧和水(3) → 小狗開心地吃(1) → 小明摸牠的頭(4)。']
  },
  {
    id: 'c123',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下面 4 句話排成通順的一段話：\n(1) 然後，她把切好的蘋果、香蕉和士多啤梨放進大碗裏。\n(2) 今天下午，小美想幫媽媽做一份水果沙律。\n(3) 最後，她淋上少許乳酪，一碗美味的沙律就做好了！\n(4) 她先把各種水果洗得乾乾淨淨。',
    options: [
      '(2) → (4) → (1) → (3)',
      '(4) → (1) → (2) → (3)',
      '(2) → (1) → (4) → (3)',
      '(2) → (4) → (3) → (1)'
    ],
    answer: '(2) → (4) → (1) → (3)',
    steps: ['先說明要做沙律(2)，再按「先……」(4) →「然後……」(1) →「最後……」(3) 排列。']
  },
  {
    id: 'c124',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下面 3 句話排成通順的一段話：\n(1) 志明連忙跑過去，小心翼翼地把老奶奶扶起來。\n(2) 一天早上，一位老奶奶在路邊不小心滑倒了。\n(3) 老奶奶站穩後，連聲稱讚志明是個熱心助人的好孩子。',
    options: [
      '(2) → (1) → (3)',
      '(1) → (2) → (3)',
      '(2) → (3) → (1)',
      '(3) → (2) → (1)'
    ],
    answer: '(2) → (1) → (3)',
    steps: ['事情起因：老奶奶滑倒(2) → 經過：志明扶起她(1) → 結果：老奶奶稱讚志明(3)。']
  },
  {
    id: 'c125',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下面 4 句話排成通順的一段話：\n(1) 課室裏頓時變得明亮又整潔。\n(2) 放學鐘聲響了，今天輪到我們小組做值日生。\n(3) 有的同學擦黑板，有的同學掃地，有的同學排好桌椅。\n(4) 我們互相說了聲「再見」，便開心地回家了。',
    options: [
      '(2) → (3) → (1) → (4)',
      '(3) → (2) → (1) → (4)',
      '(2) → (1) → (3) → (4)',
      '(2) → (3) → (4) → (1)'
    ],
    answer: '(2) → (3) → (1) → (4)',
    steps: ['放學做值日(2) → 分工合作打掃(3) → 課室變整潔(1) → 道別回家(4)。']
  },
  {
    id: 'c126',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把詞卡「把 / 妹妹 / 放回書架上 / 看完的繪本。」重組成通順句子：',
    options: [
      '妹妹把看完的繪本放回書架上。',
      '看完的繪本把妹妹放回書架上。',
      '妹妹放回書架上把看完的繪本。',
      '把妹妹看完的繪本放回書架上。'
    ],
    answer: '妹妹把看完的繪本放回書架上。',
    steps: ['把字句結構：「妹妹（誰）＋ 把 ＋ 看完的繪本（甚麼）＋ 放回書架上（動作）」。']
  },
  {
    id: 'c127',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把詞卡「在枝頭上 / 歡快地 / 幾隻小鳥 / 唱著早安歌。」重組成通順句子：',
    options: [
      '幾隻小鳥在枝頭上歡快地唱著早安歌。',
      '在枝頭上唱著早安歌幾隻小鳥歡快地。',
      '歡快地幾隻小鳥在枝頭上唱著早安歌。',
      '幾隻小鳥唱著早安歌歡快地在枝頭上。'
    ],
    answer: '幾隻小鳥在枝頭上歡快地唱著早安歌。',
    steps: ['主語「幾隻小鳥」＋ 地點「在枝頭上」＋ 狀態與動作「歡快地唱著早安歌」。']
  },
  {
    id: 'c128',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把詞卡「因為 / 所以 / 身體很健康 / 爺爺每天晨運，。」重組成通順句子：',
    options: [
      '因為爺爺每天晨運，所以身體很健康。',
      '所以爺爺每天晨運，因為身體很健康。',
      '爺爺每天晨運因為，所以身體很健康。',
      '因為身體很健康，所以爺爺每天晨運。'
    ],
    answer: '因為爺爺每天晨運，所以身體很健康。',
    steps: ['每天晨運是原因，身體健康是結果，組成「因為爺爺每天晨運，所以身體很健康。」']
  },
  {
    id: 'c129',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把詞卡「被 / 溫暖的陽光 / 照亮了 / 整個課室。」重組成通順句子：',
    options: [
      '整個課室被溫暖的陽光照亮了。',
      '溫暖的陽光被整個課室照亮了。',
      '被溫暖的陽光整個課室照亮了。',
      '整個課室照亮了被溫暖的陽光。'
    ],
    answer: '整個課室被溫暖的陽光照亮了。',
    steps: ['被字句結構：「整個課室（承受者）＋ 被 ＋ 溫暖的陽光（發出者）＋ 照亮了」。']
  },
  {
    id: 'c130',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把詞卡「一邊走， / 小明 / 一邊欣賞 / 路邊五顏六色的鮮花。」重組成通順句子：',
    options: [
      '小明一邊走，一邊欣賞路邊五顏六色的鮮花。',
      '一邊走，小明一邊欣賞路邊五顏六色的鮮花。',
      '路邊五顏六色的鮮花一邊走，一邊欣賞小明。',
      '小明欣賞一邊走，一邊路邊五顏六色的鮮花。'
    ],
    answer: '小明一邊走，一邊欣賞路邊五顏六色的鮮花。',
    steps: ['主語「小明」放句首，接著用「一邊走，一邊欣賞……」。']
  },
  {
    id: 'c131',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '段落中心句',
    type: 'choice',
    inComprehensive: false,
    prompt: '閱讀下面一段話，選出最適合放在開頭的總起句：\n「＿＿＿＿＿。樹上的葉子變黃了，一片片飄落下來；天氣變得涼爽宜人，大雁也排著整齊的隊伍往南飛。」',
    options: [
      '秋天悄悄地來到了',
      '夏天的太陽火辣辣的',
      '今天學校舉行運動會',
      '我最喜歡在冬天堆雪人'
    ],
    answer: '秋天悄悄地來到了',
    steps: ['後文描寫樹葉變黃飄落、天氣涼爽、大雁南飛，全是秋天的典型景象。']
  },
  {
    id: 'c132',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '段落中心句',
    type: 'choice',
    inComprehensive: false,
    prompt: '閱讀下面一段話，選出最適合放在開頭的總起句：\n「＿＿＿＿＿。早晨，牠會跳上床輕輕舔我的手；放學時，牠總是在門口搖著尾巴迎接我。」',
    options: [
      '我家的小狗非常可愛又親人',
      '我最喜歡去超級市場買菜',
      '昨晚下了一場傾盆大雨',
      '這本圖書有很多漂亮的插圖'
    ],
    answer: '我家的小狗非常可愛又親人',
    steps: ['段落圍繞小狗早上舔手、放學搖尾巴迎接來寫，總起句應點出小狗可愛親人。']
  },
  {
    id: 'c133',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '情景說話與禮貌',
    type: 'choice',
    inComprehensive: false,
    prompt: '情景：你在走廊不小心撞掉了同學手上的書本，你應該怎樣說和做？',
    options: [
      '立刻幫忙把書拾起來，並誠懇地說：「對不起，我不是故意的！」',
      '假裝沒看見，快步跑回課室。',
      '生氣地說：「誰叫你站在這裏！」',
      '站在旁邊大笑起來。'
    ],
    answer: '立刻幫忙把書拾起來，並誠懇地說：「對不起，我不是故意的！」',
    steps: ['不小心影響到別人時，應主動道歉並幫忙收拾，做個有禮貌的好學生。']
  },
  {
    id: 'c134',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '情景說話與禮貌',
    type: 'choice',
    inComprehensive: false,
    prompt: '情景：你想向圖書館管理員借一本《伊索寓言》，應該怎樣有禮貌地開口？',
    options: [
      '「您好，請問這裏有《伊索寓言》可以借閱嗎？謝謝您！」',
      '「喂！快把《伊索寓言》拿給我！」',
      '「我要看書，你自己找給我。」',
      '直接大聲喊書名。'
    ],
    answer: '「您好，請問這裏有《伊索寓言》可以借閱嗎？謝謝您！」',
    steps: ['使用「您好」、「請問」、「謝謝您」等禮貌用語，既尊重別人又容易得到幫助。']
  },
  {
    id: 'c135',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '看情景選句',
    type: 'choice',
    inComprehensive: false,
    prompt: '情景：海灘上陽光燦爛，小明和妹妹拿著小鏟子和小桶，正專心堆起一座高高的城堡。哪一句描寫得最貼切？',
    options: [
      '陽光燦爛的沙灘上，小明和妹妹正開心地用小鏟子堆起一座高高的沙堡。',
      '下雪天裏，小明和妹妹在公園裏堆雪人。',
      '小明和妹妹在課室裏安靜地默書。',
      '海灘上烏雲密佈，沒有任何人在玩耍。'
    ],
    answer: '陽光燦爛的沙灘上，小明和妹妹正開心地用小鏟子堆起一座高高的沙堡。',
    steps: ['準確包含地點（陽光燦爛的沙灘）、人物（小明和妹妹）和動作（用小鏟子堆沙堡）。']
  },
  {
    id: 'c136',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '邀請與留言便條初步',
    type: 'choice',
    inComprehensive: false,
    prompt: '小美寫了一張便條給媽媽：「媽媽：我已做完功課，現在到樓下公園跟小花跳繩，五點半前一定回家。小美留」。便條中沒有交代哪一項資料？',
    options: [
      '小美明天要去哪裏上學',
      '小美現在去了哪裏',
      '小美和誰在一起',
      '小美甚麼時候回家'
    ],
    answer: '小美明天要去哪裏上學',
    steps: ['便條清楚寫了地點（樓下公園）、同伴（小花）和回家時間（五點半前），沒有提明天上學的事。']
  },
  {
    id: 'c137',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '書面語辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一句完全使用規範書面語，沒有夾雜粵語口語詞？',
    options: [
      '奶奶在廚房裏用心煮了一鍋香噴噴的湯。',
      '奶奶喺廚房入面煮咗一煲好飲嘅湯。',
      '奶奶在廚房煮咗一鍋好好飲的湯。',
      '奶奶喺廚房用心煮了一鍋香噴噴的湯。'
    ],
    answer: '奶奶在廚房裏用心煮了一鍋香噴噴的湯。',
    steps: ['「喺」應作「在」，「入面」應作「裏面」，「煮咗」應作「煮了」，「好飲嘅」應作「好喝的」。']
  },
  {
    id: 'c138',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '排句成段',
    type: 'choice',
    inComprehensive: false,
    prompt: '把下面 3 句話排成通順的一段話：\n(1) 可是，小樹苗長得很快，不到半年就長高了一大截。\n(2) 春天時，爸爸在院子裏種了一棵小小的新樹苗。\n(3) 如今，它已長出濃密的綠葉，成為小鳥休息的好地方。',
    options: [
      '(2) → (1) → (3)',
      '(1) → (2) → (3)',
      '(3) → (2) → (1)',
      '(2) → (3) → (1)'
    ],
    answer: '(2) → (1) → (3)',
    steps: ['按時間先後：春天種樹苗(2) → 不到半年長高(1) → 如今長出濃密綠葉(3)。']
  },
  {
    id: 'c139',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '書面語辨析',
    type: 'choice',
    inComprehensive: false,
    prompt: '把粵語「快啲執好書包準備返學啦！」改寫成規範書面語：',
    options: [
      '快點收拾好書包準備上學吧！',
      '快啲收拾好書包準備上學啦！',
      '快點執好書包準備返學吧！',
      '慢慢拿起書包準備放學吧！'
    ],
    answer: '快點收拾好書包準備上學吧！',
    steps: ['「快啲」→「快點」，「執好」→「收拾好」，「返學」→「上學」，「啦」→「吧」。']
  },
  {
    id: 'c140',
    strand: 'paragraph',
    strandLabel: '排句與書面語',
    topic: '重組句子',
    type: 'choice',
    inComprehensive: false,
    prompt: '把詞卡「先刷牙， / 每天睡前 / 然後 / 聽媽媽講睡前故事 / 妹妹。」重組成通順句子：',
    options: [
      '每天睡前，妹妹先刷牙，然後聽媽媽講睡前故事。',
      '妹妹先刷牙，每天睡前然後聽媽媽講睡前故事。',
      '然後先刷牙，每天睡前妹妹聽媽媽講睡前故事。',
      '每天睡前，聽媽媽講睡前故事然後妹妹先刷牙。'
    ],
    answer: '每天睡前，妹妹先刷牙，然後聽媽媽講睡前故事。',
    steps: ['時間（每天睡前）＋ 人物（妹妹）＋ 先做（先刷牙）＋ 然後做（然後聽故事）。']
  },
  // ================= 四、閱讀理解 (40 題：p1-p8 各 5 題；c141-c143 & c146-c148 綜合) =================
  // --- 篇章 p1：《下雨天的雨傘》 ---
  {
    id: 'c141',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '記敘文理解（p1）',
    type: 'choice',
    passageId: 'p1',
    inComprehensive: true,
    prompt: '在《下雨天的雨傘》中，故事發生在甚麼時間？',
    options: ['星期五放學的時候', '星期天早上', '星期六中午', '星期一上學前'],
    answer: '星期五放學的時候',
    steps: ['第一段開頭清楚寫道：「星期五放學的時候，天空忽然烏雲密佈，不一會兒就下起傾盆大雨。」']
  },
  {
    id: 'c142',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '記敘文理解（p1）',
    type: 'choice',
    passageId: 'p1',
    inComprehensive: true,
    prompt: '志明為甚麼主動邀請小美一起撐傘回家？',
    options: [
      '因為小美沒帶雨傘，而且兩人家住得很近',
      '因為志明想借小美的故事書',
      '因為志明忘記了回家的路',
      '因為老師要求他們一起回家'
    ],
    answer: '因為小美沒帶雨傘，而且兩人家住得很近',
    steps: ['第二段寫道志明看見小美沒帶雨傘，又說「我們家住得很近，一起撐傘回家吧！」']
  },
  {
    id: 'c143',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '記敘文理解（p1）',
    type: 'choice',
    passageId: 'p1',
    inComprehensive: true,
    prompt: '為甚麼外面下著大雨，小美心裏卻覺得「暖洋洋的」？',
    options: [
      '因為天氣其實非常炎熱',
      '因為小美喝了一杯熱牛奶',
      '因為志明熱心助人又體貼她，讓她十分感動',
      '因為大雨很快就停了'
    ],
    answer: '因為志明熱心助人又體貼她，讓她十分感動',
    steps: ['志明主動與小美共撐雨傘，還把傘偏向小美，這份友愛溫暖了小美的心。']
  },
  {
    id: 'c144',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '詞語理解（p1）',
    type: 'choice',
    passageId: 'p1',
    inComprehensive: false,
    prompt: '文中「傾盆大雨」的意思是甚麼？',
    options: ['雨勢非常大，像從盆裏倒下來一樣', '細細密密的毛毛雨', '晴天裏偶爾飄下的雨滴', '雨中夾著彩虹'],
    answer: '雨勢非常大，像從盆裏倒下來一樣',
    steps: ['「傾盆大雨」形容雨下得又急又大，就像把水盆倒翻一樣。']
  },
  {
    id: 'c145',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '細節理解（p1）',
    type: 'choice',
    passageId: 'p1',
    inComprehensive: false,
    prompt: '回到小美家樓下時，志明自己的衣服怎麼樣了？',
    options: ['半邊肩膀被雨水淋濕了', '全身一點也沒濕', '鞋子掉進水坑裏', '雨傘被大風吹壞了'],
    answer: '半邊肩膀被雨水淋濕了',
    steps: ['因為志明把雨傘偏向小美那一邊，所以他自己的半邊肩膀被雨水淋濕了。']
  },

  // --- 篇章 p2：《小猴摘桃子》 ---
  {
    id: 'c146',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寓言情節（p2）',
    type: 'choice',
    passageId: 'p2',
    inComprehensive: true,
    prompt: '在《小猴摘桃子》中，小猴最初在果園裏摘了甚麼？',
    options: ['一個大西瓜', '一個又大又紅的桃子', '一籃紅蘋果', '一串紫提子'],
    answer: '一個又大又紅的桃子',
    steps: ['第一段寫道小猴爬上樹，摘了一個又大又紅的桃子抱在懷裏。']
  },
  {
    id: 'c147',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寓言情節（p2）',
    type: 'choice',
    passageId: 'p2',
    inComprehensive: true,
    prompt: '小猴經過瓜田後，又因為看見甚麼而丟下了大西瓜？',
    options: ['一隻雪白的小兔', '一棵大梨樹', '一條小溪', '一群彩色蝴蝶'],
    answer: '一隻雪白的小兔',
    steps: ['第三段寫道小猴看見草叢裏蹦蹦跳跳的雪白小兔，覺得很可愛，就丟下西瓜去追。']
  },
  {
    id: 'c148',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寓言寓意（p2）',
    type: 'choice',
    passageId: 'p2',
    inComprehensive: true,
    prompt: '這則寓言主要想告訴我們甚麼道理？',
    options: [
      '做事要專心一意，不要見一個愛一個',
      '桃子比西瓜更有營養',
      '小猴子不適合去果園玩',
      '應該在早上追小兔子'
    ],
    answer: '做事要專心一意，不要見一個愛一個',
    steps: ['小猴三心二意、見異思遷，結果甚麼也沒得到，提醒我們做事要專心致志。']
  },
  {
    id: 'c149',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '詞語理解（p2）',
    type: 'choice',
    passageId: 'p2',
    inComprehensive: false,
    prompt: '文中最後說小猴「垂頭喪氣地回家去了」，「垂頭喪氣」形容小猴當時的心情是：',
    options: ['失望沮喪、沒有精神', '十分得意忘形', '非常開心興奮', '一點也不在乎'],
    answer: '失望沮喪、沒有精神',
    steps: ['小猴空手而回，低下頭沒精打采，這就是「垂頭喪氣」的意思。']
  },
  {
    id: 'c150',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '順序理解（p2）',
    type: 'choice',
    passageId: 'p2',
    inComprehensive: false,
    prompt: '小猴在故事中依次遇見了哪些事物？',
    options: [
      '桃子 → 西瓜 → 小兔',
      '西瓜 → 桃子 → 小兔',
      '小兔 → 西瓜 → 桃子',
      '桃子 → 小兔 → 西瓜'
    ],
    answer: '桃子 → 西瓜 → 小兔',
    steps: ['小猴先摘桃子，經過瓜田換西瓜，最後又丟西瓜去追小兔。']
  },

  // --- 篇章 p3：《春天的公園》 ---
  {
    id: 'c151',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寫景文理解（p3）',
    type: 'choice',
    passageId: 'p3',
    inComprehensive: false,
    prompt: '在《春天的公園》中，走進公園最先映入眼簾的是甚麼？',
    options: ['一片綠油油的草地', '一座高高的涼亭', '一條寬闊的馬路', '一排整齊的長椅'],
    answer: '一片綠油油的草地',
    steps: ['第二段第一句寫道：「走進公園，最先映入眼簾的是一片綠油油的草地。」']
  },
  {
    id: 'c152',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寫景文細節（p3）',
    type: 'choice',
    passageId: 'p3',
    inComprehensive: false,
    prompt: '文中沒有提到哪一種在花叢中活動的小動物？',
    options: ['小青蛙', '彩色蝴蝶', '勤勞的小蜜蜂', '蝴蝶和蜜蜂'],
    answer: '小青蛙',
    steps: ['第二段只描寫了「彩色的蝴蝶」在起舞、「小蜜蜂」在採花蜜，沒有提到小青蛙。']
  },
  {
    id: 'c153',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寫景文理解（p3）',
    type: 'choice',
    passageId: 'p3',
    inComprehensive: false,
    prompt: '文中形容池塘裏的水是怎樣的？',
    options: ['清澈見底', '渾濁不清', '結成厚冰', '波濤洶湧'],
    answer: '清澈見底',
    steps: ['第三段寫道：「池塘裏的水清澈見底，柳樹抽出嫩綠的新芽」。']
  },
  {
    id: 'c154',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寫景文細節（p3）',
    type: 'choice',
    passageId: 'p3',
    inComprehensive: false,
    prompt: '小朋友們在公園的空地上做甚麼？',
    options: ['放風箏、玩捉迷藏', '堆雪人、打雪仗', '游泳、拾貝殼', '滑冰、滑雪'],
    answer: '放風箏、玩捉迷藏',
    steps: ['第三段寫道：「小朋友們在空地上放風箏、玩捉迷藏，笑聲傳遍了整個公園。」']
  },
  {
    id: 'c155',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '修辭與主題（p3）',
    type: 'choice',
    passageId: 'p3',
    inComprehensive: false,
    prompt: '文章最後一句把「春天的公園」比喻成甚麼？',
    options: ['一幅美麗的圖畫', '一座巨大的城堡', '一面明亮的鏡子', '一首動聽的歌曲'],
    answer: '一幅美麗的圖畫',
    steps: ['最後一句寫道：「春天的公園真像一幅美麗的圖畫！」']
  },

  // --- 篇章 p4：《小美的生日卡》 ---
  {
    id: 'c156',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '記敘文理解（p4）',
    type: 'choice',
    passageId: 'p4',
    inComprehensive: false,
    prompt: '小美為甚麼要親手製作一張生日卡送給媽媽？',
    options: [
      '為了感謝媽媽每天辛勞地照顧自己',
      '因為功課要求必須交一張卡片',
      '因為商店那天沒有開門',
      '因為她想參加畫畫比賽'
    ],
    answer: '為了感謝媽媽每天辛勞地照顧自己',
    steps: ['第一段寫道：「小美很想送一份特別的禮物給媽媽，感謝媽媽每天辛勞地照顧自己。」']
  },
  {
    id: 'c157',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '細節理解（p4）',
    type: 'choice',
    passageId: 'p4',
    inComprehensive: false,
    prompt: '小美在生日卡的封面上畫了甚麼？',
    options: ['一束康乃馨和一個大蛋糕', '一隻小貓和一隻小狗', '一座高山和一條小河', '太陽公公和彩虹'],
    answer: '一束康乃馨和一個大蛋糕',
    steps: ['第二段寫道：「用彩色筆在封面上畫了一束康乃馨和一個大蛋糕。」']
  },
  {
    id: 'c158',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '細節理解（p4）',
    type: 'choice',
    passageId: 'p4',
    inComprehensive: false,
    prompt: '小美寫完祝福語後，還做了一件甚麼細心的事？',
    options: [
      '細心檢查，確定沒有寫錯字',
      '把卡片藏在枕頭下面',
      '請同學幫她重新抄寫一次',
      '把卡片剪成了星星形狀'
    ],
    answer: '細心檢查，確定沒有寫錯字',
    steps: ['第二段最後寫道：「寫完後，她還細心檢查，確定沒有寫錯字。」']
  },
  {
    id: 'c159',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '詞語理解（p4）',
    type: 'choice',
    passageId: 'p4',
    inComprehensive: false,
    prompt: '媽媽打開卡片後「高興得眉開眼笑」，「眉開眼笑」形容媽媽的樣子是：',
    options: ['眉頭舒展、眼睛笑彎，非常開心', '皺起眉頭、十分擔心', '感動得大哭起來', '累得快要睡著了'],
    answer: '眉頭舒展、眼睛笑彎，非常開心',
    steps: ['「眉開眼笑」生動形容人非常喜悅、笑容滿面的樣子。']
  },
  {
    id: 'c160',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '中心思想（p4）',
    type: 'choice',
    passageId: 'p4',
    inComprehensive: false,
    prompt: '為甚麼媽媽說這張手工生日卡是「最珍貴的禮物」？',
    options: [
      '因為這張卡片充滿了小美的用心和對媽媽的愛',
      '因為粉紅色的手工紙非常昂貴',
      '因為卡片上貼了很多寶石',
      '因為這是媽媽第一次過生日'
    ],
    answer: '因為這張卡片充滿了小美的用心和對媽媽的愛',
    steps: ['禮物的珍貴不在於價錢，而在於小美親手製作的心意與孝心。']
  },

  // --- 篇章 p5：《烏鴉喝水》 ---
  {
    id: 'c161',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寓言理解（p5）',
    type: 'choice',
    passageId: 'p5',
    inComprehensive: false,
    prompt: '在《烏鴉喝水》中，烏鴉找到玻璃瓶後，為甚麼一開始喝不到水？',
    options: [
      '因為瓶子裏的水不多，瓶口又小，牠的嘴巴伸不進去',
      '因為瓶子蓋緊了蓋子',
      '因為瓶子裏的水太燙了',
      '因為玻璃瓶被埋在泥土裏'
    ],
    answer: '因為瓶子裏的水不多，瓶口又小，牠的嘴巴伸不進去',
    steps: ['第二段寫道：「可是瓶子裏的水不多，瓶口又小，牠的嘴巴伸不進去，怎麼也喝不到水。」']
  },
  {
    id: 'c162',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寓言情節（p5）',
    type: 'choice',
    passageId: 'p5',
    inComprehensive: false,
    prompt: '烏鴉想出了甚麼辦法喝到瓶子裏的水？',
    options: [
      '把小石子一顆一顆放進瓶子裏，讓水面升高',
      '用翅膀把玻璃瓶推倒在地上',
      '找一根吸管插進瓶子裏',
      '飛去請其他小鳥幫忙倒水'
    ],
    answer: '把小石子一顆一顆放進瓶子裏，讓水面升高',
    steps: ['第三段寫道烏鴉銜起小石子放進瓶子，石子越來越多，水面升高，終於喝到水。']
  },
  {
    id: 'c163',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '人物特質（p5）',
    type: 'choice',
    passageId: 'p5',
    inComprehensive: false,
    prompt: '你認為故事中的烏鴉是一隻怎樣的鳥？',
    options: ['聰明機智、懂得觀察和動腦筋', '懶惰又愛放棄', '粗心大意、不愛思考', '膽小怕事'],
    answer: '聰明機智、懂得觀察和動腦筋',
    steps: ['烏鴉遇到困難不放棄，細心觀察周圍並想到用石子令水面升高，非常聰明。']
  },
  {
    id: 'c164',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '詞語理解（p5）',
    type: 'choice',
    passageId: 'p5',
    inComprehensive: false,
    prompt: '文中「烏鴉把小石子一顆一顆地『銜』起來」，「銜」在這裏的意思是：',
    options: ['用嘴叼著、含住', '用腳踢開', '用翅膀拍打', '用眼睛盯著'],
    answer: '用嘴叼著、含住',
    steps: ['鳥類沒有手，用嘴巴叼起小石子就叫「銜」。']
  },
  {
    id: 'c165',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寓言寓意（p5）',
    type: 'choice',
    passageId: 'p5',
    inComprehensive: false,
    prompt: '《烏鴉喝水》這個故事告訴我們甚麼道理？',
    options: [
      '遇到困難時，只要肯動腦筋想辦法，就能解決問題',
      '口渴的時候應該多喝玻璃瓶裏的水',
      '小石子能讓水變得更甜',
      '遇到困難時應該立刻放棄'
    ],
    answer: '遇到困難時，只要肯動腦筋想辦法，就能解決問題',
    steps: ['故事最後點出主旨：遇到困難時肯動腦筋、不輕言放棄，就能找到解決方法。']
  },

  // --- 篇章 p6：《海邊的黃昏》 ---
  {
    id: 'c166',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '寫景文理解（p6）',
    type: 'choice',
    passageId: 'p6',
    inComprehensive: false,
    prompt: '在《海邊的黃昏》中，傍晚時分的天空被夕陽染成了甚麼顏色？',
    options: ['金黃色和橘紅色', '漆黑色和深藍色', '翠綠色和雪白色', '灰色和褐色'],
    answer: '金黃色和橘紅色',
    steps: ['第一段寫道：「整個天空被染成了金黃色和橘紅色，非常迷人。」']
  },
  {
    id: 'c167',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '修辭理解（p6）',
    type: 'choice',
    passageId: 'p6',
    inComprehensive: false,
    prompt: '文中說「海面上波光粼粼，好像撒滿了亮晶晶的金粉」，這是描寫海面被甚麼照耀的景象？',
    options: ['夕陽的餘暉', '皎潔的月光', '閃電的光芒', '船上的燈火'],
    answer: '夕陽的餘暉',
    steps: ['黃昏時西下的太陽照在海浪上，使海面閃爍著金黃色的光芒。']
  },
  {
    id: 'c168',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '細節理解（p6）',
    type: 'choice',
    passageId: 'p6',
    inComprehensive: false,
    prompt: '小明和妹妹在沙灘上做了哪些開心的事？',
    options: [
      '光著腳丫踩出小腳印、拾貝殼、聽海浪聲',
      '搭帳篷、生火燒烤',
      '在海裏比賽游泳和潛水',
      '在沙灘上寫中文功課'
    ],
    answer: '光著腳丫踩出小腳印、拾貝殼、聽海浪聲',
    steps: ['第三段清楚寫道他們光著腳丫踩腳印、一邊拾貝殼、一邊聽海浪「嘩啦嘩啦」的聲音。']
  },
  {
    id: 'c169',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '擬聲詞（p6）',
    type: 'choice',
    passageId: 'p6',
    inComprehensive: false,
    prompt: '文中用哪一個詞語形容海浪拍打沙灘的聲音？',
    options: ['嘩啦嘩啦', '滴答滴答', '吱吱喳喳', '轟隆轟隆'],
    answer: '嘩啦嘩啦',
    steps: ['第三段寫道：「一邊聽著海浪『嘩啦嘩啦』的聲音」。']
  },
  {
    id: 'c170',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '感受理解（p6）',
    type: 'choice',
    passageId: 'p6',
    inComprehensive: false,
    prompt: '作者最後說海邊的黃昏「讓人捨不得離開」，表達了作者怎樣的心情？',
    options: ['對海邊黃昏美景的深深喜愛和留戀', '覺得太晚了很害怕', '覺得海灘太吵鬧想快點走', '因為弄丟了鞋子而難過'],
    answer: '對海邊黃昏美景的深深喜愛和留戀',
    steps: ['「捨不得離開」充分表達出作者非常欣賞和喜愛海邊寧靜美麗的黃昏。']
  },

  // --- 篇章 p7：《志明學騎單車》 ---
  {
    id: 'c171',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '記敘文理解（p7）',
    type: 'choice',
    passageId: 'p7',
    inComprehensive: false,
    prompt: '在《志明學騎單車》中，志明收到兩輪單車時為甚麼「既興奮又緊張」？',
    options: [
      '因為收到新單車很開心，但他以前只騎過有輔助輪的小單車',
      '因為他不喜歡藍白色的單車',
      '因為外面正在下雪',
      '因為他已經非常擅長騎兩輪單車'
    ],
    answer: '因為收到新單車很開心，但他以前只騎過有輔助輪的小單車',
    steps: ['第一段寫道志明既興奮又緊張，原因是他以前只騎過有輔助輪的小單車。']
  },
  {
    id: 'c172',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '情節理解（p7）',
    type: 'choice',
    passageId: 'p7',
    inComprehensive: false,
    prompt: '第一天練習時，爸爸一放手就發生了甚麼事？',
    options: [
      '單車左右搖晃，志明不小心摔倒在草坪上',
      '志明立刻騎得飛快',
      '單車的輪胎漏氣了',
      '爸爸叫志明回家吃午飯'
    ],
    answer: '單車左右搖晃，志明不小心摔倒在草坪上',
    steps: ['第二段寫道爸爸一放手，單車就左右搖晃，志明摔倒在草坪上，膝蓋擦紅了一點。']
  },
  {
    id: 'c173',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '細節理解（p7）',
    type: 'choice',
    passageId: 'p7',
    inComprehensive: false,
    prompt: '志明經過一連幾天的刻苦練習，終於學會了騎單車？',
    options: ['五天', '一天', '一個月', '十天'],
    answer: '五天',
    steps: ['第三段寫道：「經過一連五天的刻苦練習，志明終於能穩穩地向前騎行了！」']
  },
  {
    id: 'c174',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '詞語理解（p7）',
    type: 'choice',
    passageId: 'p7',
    inComprehensive: false,
    prompt: '第二段說志明摔倒後「有點氣餒」，「氣餒」的意思是：',
    options: ['失去信心、感到灰心', '非常生氣發脾氣', '感到肚餓口渴', '覺得十分驕傲'],
    answer: '失去信心、感到灰心',
    steps: ['「氣餒」指遇到挫折後灰心喪氣、失去信心。']
  },
  {
    id: 'c175',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '主旨理解（p7）',
    type: 'choice',
    passageId: 'p7',
    inComprehensive: false,
    prompt: '志明學會騎單車的經歷，最能說明哪一個道理？',
    options: [
      '學習新本領不怕失敗，只要堅持練習就一定能成功',
      '騎單車一定要一直用輔助輪',
      '跌倒一次就應該立刻放棄',
      '寒假不適合做戶外運動'
    ],
    answer: '學習新本領不怕失敗，只要堅持練習就一定能成功',
    steps: ['志明聽從爸爸鼓勵，不怕跌倒並堅持練習五天，最終成功學會騎單車。']
  },

  // --- 篇章 p8：《小蝸牛送禮物》 ---
  {
    id: 'c176',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '童話理解（p8）',
    type: 'choice',
    passageId: 'p8',
    inComprehensive: false,
    prompt: '在《小蝸牛送禮物》中，小蝸牛為甚麼要去探望小松鼠？',
    options: [
      '因為小松鼠生病了，一個人待在樹洞裏很孤單',
      '因為今天是小松鼠的生日會',
      '因為小蝸牛想向小松鼠借雨傘',
      '因為小蝸牛迷路了想問路'
    ],
    answer: '因為小松鼠生病了，一個人待在樹洞裏很孤單',
    steps: ['第一段寫道小松鼠生病待在樹洞裏很孤單，小蝸牛決定送新鮮的甜甜果去探望牠。']
  },
  {
    id: 'c177',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '細節理解（p8）',
    type: 'choice',
    passageId: 'p8',
    inComprehensive: false,
    prompt: '小蝸牛在前往樹洞的路上，先後經過了哪些地方？',
    options: [
      '先經過寬寬的草地，然後繞過高高的小土坡',
      '先游過大河，然後爬上高山',
      '先經過沙漠，然後穿過雪地',
      '只走了兩分鐘就到達樹洞'
    ],
    answer: '先經過寬寬的草地，然後繞過高高的小土坡',
    steps: ['第二段寫道：「牠先經過寬寬的草地，然後繞過高高的小土坡」。']
  },
  {
    id: 'c178',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '時間理解（p8）',
    type: 'choice',
    passageId: 'p8',
    inComprehensive: false,
    prompt: '小蝸牛甚麼時候出發，又在甚麼時候送到甜甜果？',
    options: ['一大早出發，傍晚送到', '中午出發，下午送到', '晚上出發，半夜送到', '下午出發，第二天送到'],
    answer: '一大早出發，傍晚送到',
    steps: ['第二段說「一大早就出發了」，第三段說「到了傍晚，小蝸牛終於把甜甜果送到樹洞口」。']
  },
  {
    id: 'c179',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '人物品質（p8）',
    type: 'choice',
    passageId: 'p8',
    inComprehensive: false,
    prompt: '從這個故事中，我們可以看到小蝸牛具有甚麼可貴的品質？',
    options: [
      '關愛朋友、熱心助人而且很有毅力',
      '只顧著自己玩樂',
      '爬得太慢所以半途而廢',
      '害怕辛苦、愛偷懶'
    ],
    answer: '關愛朋友、熱心助人而且很有毅力',
    steps: ['小蝸牛雖然爬得慢，但一大早出發爬到傍晚也不偷懶，只為關心生病的好朋友，非常有愛心和毅力！']
  },
  {
    id: 'c180',
    strand: 'reading',
    strandLabel: '閱讀理解',
    topic: '主旨理解（p8）',
    type: 'choice',
    passageId: 'p8',
    inComprehensive: false,
    prompt: '小蝸牛最後微笑著說了哪一句溫暖的話？',
    options: [
      '「好朋友就應該互相照顧呀！」',
      '「這條路太遠了，我下次不來了。」',
      '「甜甜果是我最喜歡吃的。」',
      '「你快點幫我拿殼吧！」'
    ],
    answer: '「好朋友就應該互相照顧呀！」',
    steps: ['文章最後一句寫道小蝸牛微笑著說：「好朋友就應該互相照顧呀！」點出友愛互助的主題。']
  }
];
