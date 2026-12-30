export const newArticles = [
  {
    "slug": "hue",
    "repo": "dominikmartn/hue",
    "name": "Hue",
    "category": "網頁與介面",
    "kind": "設計規範生成 Skill",
    "published": "2026-12-30",
    "title": "把品牌的配色與版面習慣，整理成 AI 能沿用的設計規範",
    "short": "讓下一次做的頁面，仍像同一個品牌",
    "dek": "從網址、截圖或既有程式拆解字體、色彩與元件，整理成設計模型、專用 Skill 和可預覽範例；核心不必付生圖 API 費。",
    "intro": "替同一個品牌做首頁、後台與活動頁，最怕每次開新對話就換了一套長相。Hue 先觀察品牌如何用字體、間距、圓角與色彩，再把這些決定寫成 AI 助手可重複閱讀的規範。它產生的是一套品牌專用設計 Skill 與示例頁，讓後續製作有共同依據；不是只挑幾個色碼，也不是訓練新的生圖模型。",
    "process": "提供自己的品牌網址、幾張截圖、既有程式，或文字描述。先盤點真實存在的按鈕、卡片與表單，將直接觀察和推導補出的樣式分開，確認視覺方向及主要數值後，再寫入 design-model.yaml。接著從同一份模型整理淺深色、文字層級、間距、元件、平台對應與禁止事項，產生品牌專用 SKILL.md 和四種 HTML 預覽。最後依指南檢查 YAML、未定義色彩變數、無效選擇器、佔位文字與主要文字對比，再看瀏覽器中的實際效果；小改配色時先改模型，重做受影響的部分。",
    "example": "「這是我自有文具品牌的網站與三張產品頁截圖。先列出目前使用的字體、奶油白底、深綠重點色、按鈕與卡片規則，區分看得到的事實和推測。確認後整理成可重用的品牌設計 Skill，附淺深色元件頁、首頁及訂單管理畫面；產品照由我提供，不要仿造他牌標誌。」這是本站需求範例，沒有執行候選或生成網頁。",
    "fit": "適合有既有品牌的小型產品團隊、接案設計師、維護多頁網站的前端，以及常用 Codex／Claude Code 做設計的人。尤其適合需要跨對話維持一致性的工作；原品牌若仍沒有方向，仍要先做視覺取捨。",
    "requirements": "需要能讀寫檔案的 AI 程式助手、Node.js、現代瀏覽器，以及自己的品牌資料。作者明列 Claude Code 與 Codex 的工具對應；可用 Chrome DevTools MCP 取得實際 CSS，只有 HTML 抓取時需降低樣式判斷信心。驗證程式核心沒有執行依賴，但嚴格 YAML 檢查會透過 npx --yes js-yaml 取得外部套件；沒有 npx 時會略過這項，不能視為完整通過。本站只閱讀文件與程式，沒有執行此驗證器或安裝技能。",
    "costs": "儲存庫 MIT；核心是分析與寫設計規範，沒有必要的付費生圖 API。仍需助手方案或模型額度、可使用的品牌素材與人工檢查時間。字體與圖示要逐一遵守原授權；指南建議網頁使用 Google Fonts 及可再利用的圖示替代，不會把商標、專用字體或原品牌圖片的權利一併給你。主視覺可用 CSS／SVG；產品照片或真正 3D 成果需另外提供。",
    "outputs": "design-model.yaml、品牌專用 SKILL.md、tokens.md、components.md、platform-mapping.md，以及 preview.html、component-library.html、landing-page.html、app-screen.html 四種可在瀏覽器閱讀的預覽；平台映射可依需求提供 CSS、Tailwind 或 SwiftUI 對應。這些是設計規範與示例，不能當作已串接資料與後端的完成產品。",
    "caveat": "2026-12-30 首次收錄，核對時 998 星；儲存庫建立於 4 月 12 日，預設分支最新提交為 11 月 10 日，並非今天發布。SKILL.md 標示 1.2.0。作者提供 17 個品牌範例，其中 16 個是虛構單次示例；App 畫面目前只有 Ridge 與 Stint 兩個 dashboard 佐證，不能說六種畫面類型都已驗證。規則可幫助一致性，但不保證每次輸出完全相同或整站通過無障礙驗收。儲存庫範例以 HTML／YAML 提供，沒有現成獨立成果圖片；本誌不執行候選頁面來製圖，使用明確標示的功能示意，另連作者範例。",
    "source": "https://github.com/dominikmartn/hue/blob/6bdb9379166177db818a78f1e7a9688751600ecc/README.md",
    "skill": "https://github.com/dominikmartn/hue/blob/6bdb9379166177db818a78f1e7a9688751600ecc/SKILL.md",
    "authorExample": "https://github.com/dominikmartn/hue/tree/6bdb9379166177db818a78f1e7a9688751600ecc/examples",
    "extraSource": "https://github.com/dominikmartn/hue/blob/6bdb9379166177db818a78f1e7a9688751600ecc/LICENSE",
    "extraSourceLabel": "作者 MIT 授權全文"
  }
];
