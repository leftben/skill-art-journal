export const newArticles = [
  {
    "slug": "generative-illustration",
    "repo": "iart-ai/generative-illustration-skills",
    "name": "Generative Illustration",
    "category": "插畫與圖解",
    "kind": "Skill",
    "published": "2026-12-15",
    "title": "把分開畫好的插畫元素，編排成有節奏的動態短片",
    "short": "獨立插畫素材加上可修改的程式動畫",
    "dek": "讓花朵、文字和小物件各自移動，用進場、停頓與因果關係說出一個想法。",
    "intro": "這份指南教 AI 助手先準備一個個獨立的插畫元素，再用程式安排構圖和動作。花、人物或紙張能各自移動，文字另寫在程式裡，方便改字。它適合把品牌想法、視覺比喻或安靜的環境插畫做成短片；不是將一張完成圖自動變成角色動畫的模型。",
    "process": "先用一句話說清楚要表達的觀點，挑出少量主角與動作，再決定哪些元素需生成。素材拆成透明小圖後，放入 Canvas 排版；每個時間點的位置、大小與透明度都有明確規則。用瀏覽器逐格擷取並以 FFmpeg 合成，最後查看涵蓋完整片長的縮圖表，修正空白、重疊和節奏。",
    "example": "替獨立書店做八秒宣傳：空白頁上先出現一個字，接著紙片從文字位置向外展開，最後安靜停住才顯示「每一頁，打開一個世界」。使用自有紙張素材與繁體中文字，保留可修改的程式和標題。這是本站需求範例，未執行候選。",
    "fit": "適合品牌設計師、插畫家、動態設計師與願意檢查程式成果的內容創作者。手上已有插畫，也可以只用本機編排與輸出；以數字、文字和簡單形狀為主的題材可直接畫在程式裡。",
    "requirements": "需能讀寫檔案、執行命令與看圖的 AI 助手，渲染使用 Node、playwright-core、已安裝的 Chromium 與 FFmpeg，部分素材處理用 Python。playwright-core 本身不自動下載瀏覽器，須另外準備。作者生成路線用 OpenRouter 金鑰，也列 Replicate 或 Google 入口；自備素材與音樂時，渲染不需要生成 API。Windows 未由本站測試。",
    "costs": "指南採 MIT。本機渲染沒有必要的生成服務費，仍需 AI 助手用量與電腦時間；依作者路線生成向量、紋理或音樂則按所選服務計費。文中模型名稱和示例報價可能變動，使用前查服務當時供應與價格，本站沒有呼叫付費服務。",
    "outputs": "可修改的 HTML／Canvas 動畫與插畫素材、逐格 PNG、MP4，以及完整片長的檢查縮圖；配樂可選。文字留在程式裡，便於改語言和版型。",
    "caveat": "2026-12-15 首次收錄，11 星，屬小眾候選；儲存庫 6 月 28 日建立，預設分支最後提交為 12 月 9 日台北時間，並非今日發布。主指南與素材參考的去背方法不同，近白色可能也是畫作內容，必須看圖確認。作者把 AI 音樂稱為免版稅，本站不將其視為授權保證；應依音樂服務與輸入素材條款確認。主圖為 iart.ai README 提供的動畫示例，依根目錄 MIT 保存聲明，沒有找到另列媒體排除條款；非本站實測。",
    "image": "generative-illustration-showcase.gif",
    "imageAlt": "iart.ai 作者提供的 Generative Illustration 動態插畫展示，MIT；非本站生成或實測",
    "source": "https://github.com/iart-ai/generative-illustration-skills/blob/0663e9c405ebb3d9f06bdfbe212ab977a096ddd5/README.md",
    "skill": "https://github.com/iart-ai/generative-illustration-skills/blob/0663e9c405ebb3d9f06bdfbe212ab977a096ddd5/skills/generative-illustration/SKILL.md",
    "authorExample": "https://github.com/iart-ai/generative-illustration-skills/blob/0663e9c405ebb3d9f06bdfbe212ab977a096ddd5/showcase.gif",
    "extraSource": "https://github.com/iart-ai/generative-illustration-skills/blob/0663e9c405ebb3d9f06bdfbe212ab977a096ddd5/skills/generative-illustration/references/render-harness.md",
    "extraSourceLabel": "作者逐格渲染與檢查指南"
  }
];

