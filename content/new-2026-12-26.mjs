export const newArticles = [
  {
    "slug": "pixelbanana",
    "repo": "pkid9212/pixelbanana-skills",
    "name": "Pixelbanana",
    "category": "像素與遊戲",
    "kind": "Skill 合集",
    "published": "2026-12-26",
    "title": "先給生圖模型一張格紙，再把畫面讀回像素素材",
    "short": "格線引導的像素圖與角色動畫",
    "dek": "用棋盤格和姿勢人偶引導 Gemini，逐格讀回透明圖、動作圖集與 GIF；Codex 版目前僅實驗支援單張圖。",
    "intro": "只寫「畫一張 32×32 像素圖」，生圖模型常會畫成大小不一的方塊。Pixelbanana 改先準備一張有樣本的棋盤格，讓 Gemini 在指定區域重畫物件，再由 Python 讀取每個格子的顏色，整理成原尺寸 PNG。它也附角色轉向與動作流程，適合先做道具、人物草案，再檢查像素網格是否真正對齊。",
    "process": "單張圖先決定格數與內容，產生格紙和提示詞，再由助手操作已登入的 Chrome 上傳至 Gemini，下載後讀回並檢查。分格錯誤、畫得太大或像素聚成兩倍方塊時，指南要求重新生成，不能只縮小就當通過。角色動畫另用灰色人偶標定姿勢，先做轉向，再做待機和步行，檢查雙手道具、臉、地面對齊與色盤；一般動畫的五個方向由模型畫，另三個以鏡像補齊。",
    "example": "「先做一個 32 格高、背綠色背包的原創旅人，保留帽沿和右手提燈。確認正面輪廓後，再做待機與行走圖集，交付透明 PNG、分格圖、GIF 和每輪網格檢查；不合格就回報，先不要一口氣做整套。」這是本站需求範例；完整動畫目前走 Claude Code 版，Codex 版先限定單張圖，本站未執行。",
    "fit": "適合獨立遊戲美術、需要像素道具草案的開發者，以及願意逐張檢查生成結果的人。它著重把生圖結果拉回固定格線，並非手工逐像素編輯器，也不保證角色每個方向都正確。左右不對稱的服裝和武器尤其要檢查鏡像。",
    "requirements": "單張及一般動畫需要 Python 3.11+、NumPy、Pillow、SciPy，以及可生圖的 Gemini 帳號和 Chrome。主版用 Claude Code＋Claude in Chrome；實驗性 Codex 版用 ChatGPT 桌面程式的 Chrome 電腦操作與擴充功能，只移植 pixelbanana，未移植動畫。另附影片轉動畫 Skill，還需前兩個 Skill、可產生 2048px 圖片與影片的 Gemini 方案，以及 FFmpeg／imageio-ffmpeg；不能把三條路線視為同等支援。",
    "costs": "程式與文件以 MIT 提供，預設流程使用已登入 Gemini 網頁，不要求另外填 API 金鑰，但會消耗該 Google 帳號的生圖／影片額度；免費帳號不代表一定可用或無限量。作者記錄較小輸出時高格數較容易偏格，影片路線要求 2K 圖片能力。助手方案、Google 付費方案及選用 Flow 的點數另計，實際以帳號當下顯示為準。重試、512 格分塊與動畫會增加生成次數，本站沒有呼叫。",
    "outputs": "單張為原尺寸透明 PNG、放大預覽、色彩與網格檢查資料；動畫另有角色圖集、逐格 PNG、GIF 和 JSON。單張支援 8–256 格，另有 512 格分塊流程；257–511 格不在指南支援範圍。影片路線把待機、步行分別讀回像素動畫，仍要人工看動作和接縫。",
    "caveat": "2026-12-26 首次收錄，核對時 111 星，屬小型專案。儲存庫建立於 12 月 10 日，預設分支最後提交是 12 月 14 日，並非今天發布。主圖是作者 README 的 128 格弓箭示例，作者說明由 Gemini 生成，原檔為放大展示圖，不是本站畫作或生成測試。指南中的成功率、帳號輸出大小和 512 格耗時都是作者觀察，不能保證其他帳號相同；瀏覽器介面改版也可能使自動操作失效。",
    "image": "pixelbanana-bow-128.png",
    "imageAlt": "pkid9212／Pixelbanana 原作者 README 的 128 格弓箭示例，由 Gemini 生成，MIT；非本站生成或實測",
    "source": "https://github.com/pkid9212/pixelbanana-skills/blob/ee772464eb9613e5959b90319d8e694ddd91b6a6/README.md",
    "skill": "https://github.com/pkid9212/pixelbanana-skills/blob/ee772464eb9613e5959b90319d8e694ddd91b6a6/pixelbanana/SKILL.md",
    "authorExample": "https://github.com/pkid9212/pixelbanana-skills/blob/ee772464eb9613e5959b90319d8e694ddd91b6a6/README.md#pixelbanana-skills",
    "extraSource": "https://github.com/pkid9212/pixelbanana-skills/blob/ee772464eb9613e5959b90319d8e694ddd91b6a6/codex/README.md",
    "extraSourceLabel": "Codex 單張圖實驗版與限制"
  }
];

