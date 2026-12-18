export const newArticles = [
  {
    "slug": "image-to-live2d",
    "repo": "mvrks-inc/image-to-live2d",
    "name": "image-to-live2d",
    "category": "插畫與圖解",
    "kind": "單一 Skill",
    "published": "2026-12-18",
    "title": "讓一張角色立繪，變成會眨眼與揮手的 Live2D 模型",
    "short": "拆分立繪、補畫遮擋與檢查動作",
    "dek": "先做臉部轉向，再組合全身與手勢，交付 Cubism 執行格式及預覽。",
    "intro": "image-to-live2d 是給 Codex、Claude Code 等本機 AI 助手使用的非官方技能。它從一張角色立繪拆出眼睛、嘴巴、頭髮和身體，補上動作後才會露出的部分，再製作臉部轉向、眨眼、口型與髮絲擺動。適合先試作會說話與做手勢的角色；目前仍是預覽版，結果依原畫而異。",
    "process": "先確認角色是否接近正面、全身站立、雙眼睜開、手臂與身體分開。姿勢不合時先產生同角色的 A pose，再做五張臉部角度、表情與手勢參考。拆圖後先檢查頭部九方向，再製作全身、手掌、表情與動作；最後從實際模型 ZIP 產生預覽，檢查接縫、手指與表情疊加，無法修完時應交代為原型。",
    "example": "「把我提供的原創角色立繪做成會眨眼、說話與輕輕揮手的 Live2D 原型，眼睛形狀和髮飾位置要保留。先說明參考圖生成的費用與可重畫次數，交付模型 ZIP、臉部比較圖與動作預覽；有破圖的動作請明列。」這是本站建議需求，沒有執行候選。",
    "fit": "適合角色插畫家、虛擬角色企劃與想做互動角色原型的開發者。正面、透明或單色背景、手掌可見的全身圖較容易；側身、背面、坐姿、長袖與精細裝飾比較不穩定。最高 12 種表情、9 種手勢和 12 種演技是依模型支援的上限，不是每張圖都能做到。",
    "requirements": "需要能操作本機檔案的 AI 助手、C++17 編譯器，以及由使用者自行下載並接受條款的 Live2D Cubism SDK for Native。Python、Pillow、NumPy、FFmpeg 等也在工具鏈內；Windows 原生需 Python 3.12+ x64 與 MSYS2 UCRT64。作者確認 macOS Apple Silicon、Linux x86_64；Windows 11 PowerShell 只完成準備與試寫預覽驗證，不能當完整製作已通過。網頁互動預覽另需 Cubism SDK for Web，缺少時仍可看圖片與影片。",
    "costs": "技能程式採 Apache-2.0，但 Cubism SDK 與後續散布另有 Live2D 條款，不能把程式授權當成 SDK 授權。需要五張生成參考圖，姿勢需修正時再加一張，重畫另計；可用助手內建生圖、自己已有的參考圖，或付費 OpenAI／Gemini API。用 API 會把圖片傳給服務商，應先確認費用與次數。助手額度和本機運算仍有成本；選用 NoLang 製作影片另看該服務方案。本站沒有安裝、執行或呼叫生成服務。",
    "outputs": "Cubism 執行用模型 ZIP，含 .moc3、.model3.json、貼圖、物理、表情 .exp3.json 與動作 .motion3.json；另有預覽、檢查紀錄和可選互動 viewer。這是執行格式，不能把模型 ZIP 當可還原全部拆圖與製作資料的原始專案；要保留 PSD、分層圖及 production data。",
    "caveat": "2026-12-18 首次收錄，46 星；儲存庫 12 月 15 日建立，非今日發布。這是小型預覽專案，可能出現變臉、手勢破圖或不自然的動作，必須逐項看預覽。預設會在後續工作清理超過保留規則的舊版中間檔，若要全部保留須先調整 retention 設定。作者 README 有示範影片，本文只連結、不複製；庫內 A pose 與手勢圖是輸入參考，不能當成完成作品，因此配圖用明確標示的本站功能示意。",
    "source": "https://github.com/mvrks-inc/image-to-live2d/blob/6a9ce3780ba928a23b8ce045a6f6080ae877c7b4/README.md",
    "skill": "https://github.com/mvrks-inc/image-to-live2d/blob/6a9ce3780ba928a23b8ce045a6f6080ae877c7b4/skills/image-to-live2d/SKILL.md",
    "authorExample": "https://github.com/mvrks-inc/image-to-live2d#image-to-live2d",
    "extraSource": "https://github.com/mvrks-inc/image-to-live2d/blob/6a9ce3780ba928a23b8ce045a6f6080ae877c7b4/docs/getting-started.en.md",
    "extraSourceLabel": "作者首次製作、交付格式與預覽指南"
  }
];
