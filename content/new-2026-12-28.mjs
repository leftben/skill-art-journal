export const newArticles = [
  {
    "slug": "scroll-world",
    "repo": "oso95/scroll-world",
    "name": "Scroll World",
    "category": "網頁與介面",
    "kind": "Skill",
    "published": "2026-12-28",
    "title": "讓訪客一邊捲動，一邊飛進品牌的小世界",
    "short": "品牌場景與連續運鏡捲動頁",
    "dek": "先製作場景和連接鏡頭，再讓網頁捲動控制影片進度；適合品牌導覽與產品故事，生圖和影片另計費。",
    "intro": "想介紹茶葉從茶園到店面的旅程，可以把每個步驟做成同一畫風的小場景，讓訪客隨捲動飛進工坊，再前往下一站。Scroll World 提供這類導覽頁的製作指南、提示範本與獨立 JavaScript 播放引擎。立體感來自預先生成的影片，不是能自由轉向探索的即時 3D 世界。",
    "process": "先確認品牌、畫風、故事順序、運鏡感覺與預算，再生成各站場景和進入場景的鏡頭。相鄰兩段的連接片，要使用前段實際影片的尾格與後段的首格，而非只拿原始靜圖，才能降低換場跳動。逐段檢視後，以 FFmpeg 整理適合定位播放的 MP4，接上標題、說明、行動按鈕與捲動進度。手機直式版是另外一套 9:16 構圖與影片，需先同意預算；不能把橫片中間裁切冒充完成的手機版。",
    "example": "替我的原創茶品牌規劃「茶園、烘焙工坊、門市」三站導覽，採柔和紙雕小景。先交分鏡、桌機版製作費與手機直式版加價估算，確認後才生成。檢查每個接縫、文字可讀性及減少動態偏好，交付可放進現有官網的頁面與本機素材。這是本站需求範例，沒有執行生成或測試成品。",
    "fit": "適合有清楚品牌故事、願意投入影片預算的網頁設計師、品牌工作室與產品行銷團隊。影片可帶出製程與空間感；內容經常更換、希望訪客任意轉動鏡頭的案子，應先確認這種預錄方式是否合用。",
    "requirements": "需要可讀取 SKILL.md 並操作檔案的助手、Higgsfield CLI 與已登入且有額度的帳號。文件預設影片鏈透過 Monid CLI、API 金鑰與餘額，缺少時改用 Higgsfield；另需 FFmpeg／ffprobe、Python 3／Pillow，腳本也用到 Bash、jq 與 WebP 轉檔工具。可選 Codex CLI 處理靜圖，但仍受方案額度與工具可用性限制。指南以終端腳本描述，本站未驗證 Windows 相容性。",
    "costs": "程式與文件採 MIT，完成新素材需要付費生圖／影片服務及助手用量。N 個場景通常要 N 張靜圖與 2N−1 段影片，手機直式版會再增加一套影片；重試另計。README 的美元估算標註為 2026 年 7 月觀察，不能當作今日固定報價，開工前應重查模型能力、當次價格與可用餘額。本站沒有呼叫任何付費服務。",
    "outputs": "可攜的原生 JavaScript 捲動播放引擎、設定資料、HTML 範本與專案生成的 MP4／WebP。可接進純 HTML、Next.js 或 Vue；影片要按專案製作，儲存庫沒有附一整套可直接商用的品牌影片，也不交付可編輯 3D 模型。",
    "caveat": "2026-12-28 首次收錄，核對時 12,037 星；專案建立於 7 月 6 日，預設分支最新提交為 7 月 29 日，並非今天發布。首尾格接近不保證所有生成都無縫，仍需檢查接縫、手機定位播放、載入量與減少動態偏好。README 有作者展示影片，但未找到該附件獨立的再利用聲明；本站只連回觀看，以功能示意圖配圖，不把它當作者成果。軟體 MIT 不代表生成素材或品牌參考自動取得相同權利。",
    "source": "https://github.com/oso95/scroll-world/blob/71cc36d3bb150248ae36a2c552f9cbf88802a79c/README.md",
    "skill": "https://github.com/oso95/scroll-world/blob/71cc36d3bb150248ae36a2c552f9cbf88802a79c/skills/scroll-world/SKILL.md",
    "authorExample": "https://github.com/oso95/scroll-world#readme",
    "extraSource": "https://github.com/oso95/scroll-world/blob/71cc36d3bb150248ae36a2c552f9cbf88802a79c/LICENSE",
    "extraSourceLabel": "軟體與文件 MIT 授權；展示附件另行判斷"
  }
];
