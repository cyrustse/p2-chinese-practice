# 📚 小二中文樂園（Hong Kong EDB P2 Chinese Practice）

🌐 **立即線上試玩**：https://cyrustse.github.io/p2-chinese-practice/

專為香港小學二年級（7–8 歲）學生設計的互動中文學習與溫習網站，緊貼香港教育局《中國語文教育學習領域課程指引》第一學習階段重點，結合「5 大中文探險島」、「每日 30 題打卡」、「180 題完整題庫與 A4 列印」及「自由練字與詞語室」，支援廣東話語音朗讀與田字格練字，免登入即開即用。

## ✨ 核心特色

### 🗺️ 5 大中文探險島（30 關互動挑戰）
1. **🔍 部首與形近字島**：互動「形近字／同音字捉錯字」（`己/已`、`在/再`、`玩/完`）＋ `清/晴/情/請`、`泡/跑/抱/飽` 與常見部首圖示辨析。
2. **🌼 詞語與四字詞花園**：互動四字詞語拼圖（`春暖花開`、`五顏六色`、`東張西望`）＋ 近義詞／反義詞分類箱、量詞動賓配搭與 `自言自語` 詞語運用。
3. **✍️ 標點符號王國**：頓號（`、`）與逗號（`，`）分類寶箱、冒號（`：`）與引號（`「……」`）對話標點初步、句號／問號／感歎號語氣辨析。
4. **🧩 句式與排句工場**：互動詞卡重組「把」字句與 `一邊……一邊……` 句式、把字句／被字句分類、`因為……所以……` 與 `先……然後……` 運用及 4 句排句成段。
5. **📖 故事與寓言閱讀島**：附廣東話朗讀的溫馨小二短文《下雨天的雨傘》與寓言《小猴摘桃子》＋ 閱讀理解與是非分類挑戰。

### 📅 每日 30 題打卡 & 📝 180 題完整題庫與 A4 列印
- **每日 30 題挑戰**：智能優先抽取錯題（最多 6 題）＋未做過新題目，180 題題庫連續 6 日不重複，並以 `localStorage`（`p2_chinese_*`）自動記錄打卡天數與溫習進度。
- **180 題小二中文題庫 ＋ 8 篇小二閱讀理解短文**：涵蓋記敘文、寫景文、生活故事與簡單寓言，支援「綜合 25 題練習」及「按課題溫習」。
- 支援廣東話（`zh-HK`）朗讀題目、選項及閱讀篇章，右側配 2×2 田字格手寫練字板。
- 支援一鍵列印 **A4 純試題卷** 或 **連答案及解析家長卷**。

### ✏️ 自由練字與詞語室 & 遊戲化
- **田字格臨摹練字板**：內置 8 個小二常錯漢字半透明描紅底字（`已`、`真`、`紙`、`低`、`候`、`具`、`展`、`滿`），附部首、詞語與筆畫易錯提示（含 `己/已` 對比）。
- **四字詞語發聲卡**：內置 8 張小二常用四字詞語發聲卡（`春暖花開`、`五顏六色`、`自言自語`、`東張西望`、`一心一意`、`高高興興`、`助人為樂`、`聚精會神`），點擊即可用廣東話朗讀詞義與例句。
- Web Audio 輕快音效（可靜音）、星星與連對 Combo、5 大主題徽章牆、錯題重溫本（`localStorage` 自動儲存）。

## 📁 檔案結構

- `index.html` — 主頁面與 A4 列印區（含內嵌 SVG 圖示）
- `styles.css` — 響應式介面、田字格與 A4 列印樣式
- `app.js` — 探險島、每日 30 題、180 題庫練習、自由練字與詞語室及列印邏輯
- `stages-data.js` — 5 大中文探險島（30 個互動挑戰）、8 個臨摹常錯字與 8 張四字詞語發聲卡資料
- `questions.js` — 180 題完整小二中文題庫、8 篇小二閱讀理解短文與溫習重點
- `audio-engine.js` — Web Audio 合成音效與廣東話語音朗讀
- `questionstandard.md` — 小二中文課程重點與題庫編寫標準

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌐 複製到自己的 GitHub 並發佈專屬網站（GitHub Pages 教學）

如果你想擁有自己的專屬網址，或者想按小朋友的進度自行修改題目，可以免費把這個網站發佈到你自己的 GitHub Pages：

### 方法一：一鍵 Fork（最簡單，不需安裝任何軟件）
1. 登入你的 GitHub 帳號，點擊本頁右上角的 **「Fork」** 按鈕，把專案複製到你的帳號下。
2. 進入你帳號下的 `p2-chinese-practice` 專案頁面，點擊上方 **「Settings」** → 左側選單 **「Pages」**。
3. 在 **Build and deployment → Branch** 下拉選單選擇 `main` 及 `/ (root)`，然後按 **「Save」**。
4. 等待約 1–2 分鐘，你的專屬互動網站便會上線：
   `https://<你的GitHub用戶名>.github.io/p2-chinese-practice/`
5. 之後隨時可以直接在 GitHub 網頁編輯 `stages-data.js` 或 `questions.js` 新增或修改題目，儲存後約 1 分鐘自動更新！

### 方法二：使用 Git Clone 複製到你的新 Repo
```bash
# 1. 下載本專案到電腦
git clone https://github.com/cyrustse/p2-chinese-practice.git
cd p2-chinese-practice

# 2. 先在你的 GitHub 帳號建立一個空白新 repo（名稱例如 p2-chinese-practice）
# 3. 將遠端位址改為你自己的 repo 並推送
git remote set-url origin https://github.com/<你的GitHub用戶名>/p2-chinese-practice.git
git push -u origin main
```
推送完成後，同樣前往該 repo 的 **Settings → Pages**，將 Branch 設為 `main`（`/ (root)`）並按 **Save**，等待 1–2 分鐘即可在線上遊玩！

## 🌈 香港小學互動學習樂園系列
- 📚 [小一中文樂園](https://cyrustse.github.io/p1-chinese-practice/)
- 📚 [小二中文樂園](https://cyrustse.github.io/p2-chinese-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 📚 [小四中文樂園](https://cyrustse.github.io/p4-chinese-practice/)
- 📚 [小五中文樂園](https://cyrustse.github.io/p5-chinese-practice/)
- 📚 [小六中文樂園](https://cyrustse.github.io/p6-chinese-practice/)
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
