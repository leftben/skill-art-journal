export const newArticles = [
  {
    "slug": "inkworks",
    "repo": "Moh4696/inkworks-skill",
    "name": "Inkworks",
    "category": "3D 與材質",
    "kind": "Skill",
    "published": "2026-12-14",
    "title": "把機械原理畫成能暫停、逐步轉動的 3D 工程圖",
    "short": "可操作的白紙工程圖與機構動畫",
    "dek": "讓引擎、打氣筒或齒輪在方格紙上運轉，讀者可以慢看、逐步切換，也能拖曳循環進度。",
    "intro": "Inkworks 讓 AI 助手用程式製作機械原理介紹頁。灰色零件配上墨線、編號標籤和半透明外殼，像一張會動的工程圖。內附四缸引擎、自行車打氣筒和滑塊曲柄起點；讀者能暫停、逐相位看動作、旋轉視角，理解外殼裡面發生什麼事。",
    "process": "先確認機構、讀者和一個帶動全機的角度或行程，再寫零件位置與運動規則。Three.js 套件處理畫面、標籤、儀表與控制，機構檔負責幾何、相位及解說；播放、慢動作、逐步和拖曳都沿用同一個狀態。完成後檢查行程兩端、標籤和手機畫面，再視需要錄製短片。",
    "example": "為科普文章做「打氣筒如何把空氣送進輪胎」：顯示活塞、止回閥和氣流，能逐步切換吸氣、壓縮、送氣，拖曳進度並調慢速度。交付有儀表的完整頁，以及適合嵌入文章的簡潔模型卡；文字使用繁體中文。這是本站需求範例，未執行驗證。",
    "fit": "適合教育內容作者、技術部落格、產品原理介紹，以及會審查程式和機構邏輯的互動設計師。把模型、標籤和控制放在同一頁很有用；製造級 CAD、複雜流體或精密工程分析仍需其他專業工具。",
    "requirements": "基本頁面需支援 WebGL 的瀏覽器和 Python 3 靜態服務；Three.js 已隨附，沒有前端建置步驟。需能改寫檔案、執行命令及看圖的 AI 助手。選用自動檢查、截圖與錄製需 Playwright 和瀏覽器；文件指示 WebKit，CI 使用 Chromium。影片另需 FFmpeg，合成聲音另需 NumPy／SciPy；錄製文件描述 macOS，本站未測試 Windows。",
    "costs": "專案 MIT，機構以程式和基本幾何建立，沒有必要的圖像生成或 3D 模型 API。AI 助手依原有訂閱或用量計費，本機圖形與錄製運算時間另計。60 fps 是輸出影片規格，逐幀擷取可能花數分鐘，不能當成即時渲染速度保證；聲音合成為可選功能。",
    "outputs": "可修改的 Three.js／JavaScript 機構檔與互動網頁，含完整工程圖 sheet 和簡潔 figure 兩種版型；選用工具可交付靜態圖、逐幀狀態紀錄、60 fps MP4，以及另行合成的聲音。",
    "caveat": "2026-12-14 首次收錄，1,008 星；儲存庫 11 月 25 日建立，預設分支最後提交亦為同日，並非今日發布。1.1.0 是由 Drafting Sheet 改名 Inkworks。作者提供機構範例與檢查工具，新增機器仍需人工核對物理邏輯和解說；本站沒有執行候選。主圖為 exploraX 的引擎頁面原作截圖，依專案 MIT 保存授權，非本站生成或實測成果。",
    "image": "inkworks-engine-figure.webp",
    "imageAlt": "exploraX／Inkworks 作者原作：白色方格工程圖上的四缸引擎、零件標籤與逐步播放控制，MIT；非本站生成或實測",
    "source": "https://github.com/Moh4696/inkworks-skill/blob/8769b7d4191088a94448294d7bd28ae84d34906c/README.md",
    "skill": "https://github.com/Moh4696/inkworks-skill/blob/8769b7d4191088a94448294d7bd28ae84d34906c/skills/inkworks/SKILL.md",
    "authorExample": "https://github.com/Moh4696/inkworks-skill/blob/8769b7d4191088a94448294d7bd28ae84d34906c/examples/engine-figure.webp",
    "extraSource": "https://github.com/Moh4696/inkworks-skill/blob/8769b7d4191088a94448294d7bd28ae84d34906c/PROMPT.md",
    "extraSourceLabel": "作者製作過程與已記錄檢查範圍"
  }
];
