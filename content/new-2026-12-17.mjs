export const newArticles = [
  {
    "slug": "oil-motion",
    "repo": "oil-oil/oil-motion",
    "name": "Oil Motion",
    "category": "網頁與介面",
    "kind": "Skill",
    "published": "2026-12-17",
    "title": "把影片變成跟著滾動與拖曳的網頁動畫",
    "short": "影片整理、互動時間軸與手機降級",
    "dek": "先確認動作，再把連續畫面接上滾動、指標或觸控，適合產品展示與角色互動。",
    "intro": "Oil Motion 幫你把 AI 生成或已經擁有的影片、連續圖片，做成可以用網頁操作控制的動畫。例如往下捲時讓耳機逐步拆解，拖動時讓產品旋轉，或讓角色隨滑鼠改變朝向。它處理的是畫面本身會改變的素材，需要先準備連續動作，再接上網頁互動。",
    "process": "先確定主體、起點、途中與終點，以及由什麼操作控制。需要生成時先檢查關鍵畫面，再做一小段放進真實頁面驗收，通過後才量產。已有影片則跳過生成，從檢查、切幀、清除停頓和壓縮開始。最後依尺寸和手機記憶體預算，選擇影片或透明圖集，接上進度控制與載入失敗的靜態替代圖。",
    "example": "「把我提供的耳機完整圖與拆解圖做成向下捲動逐步展開的產品頁。先試一段，確認外形與 Logo 沒漂移；手機用較輕素材，開啟減少動態時顯示完整產品靜態圖。先說明生成費用再製作。」這是本站需求範例，未執行候選。",
    "fit": "適合產品網站設計師、互動設計師、前端與品牌小團隊，尤其已經有影片或願意為連續動作生成安排預算的人。按鈕回饋、卡片淡入等簡單介面動畫可以直接用 CSS／JS；這套流程主要用於角色轉頭、產品拆解與鏡頭穿越。",
    "requirements": "本機素材處理需 Python 3.10+、Pillow、NumPy、PyYAML、FFmpeg／ffprobe，以及可修改網頁與檢查瀏覽器的助手環境。AI 生成預設使用 ZenMux 金鑰與圖像／影片模型；本機金鑰配置頁另需 Node.js 22.18+ 及系統憑據服務。作者目前只完成 macOS 原生憑據實機驗證，Windows／Linux 尚待實機驗收。",
    "costs": "程式與文件為 MIT。處理已擁有且有權使用的影片不需要生成 API，仍有助手、電腦與網站託管成本。生成關鍵畫面和影片按 ZenMux 與模型服務用量收費，重做會增加費用，無固定總價；提示詞、參考圖和首尾幀會傳給服務商。先做一段 Pilot 再決定批量。本站沒有呼叫生成服務。",
    "outputs": "檢查過的關鍵畫面、原始影片、切幀或透明圖集、網頁用影片、時間軸與資源預算 JSON、互動 TypeScript 入口、靜態替代圖及驗收資料。依專案選擇交付，不會每次產生全部格式。",
    "caveat": "2026-12-17 首次收錄，3,362 星；儲存庫 8 月 7 日建立、最後提交為 12 月 5 日，並非今天發布。影片模型仍可能改變角色、產品零件或光線，程式不能修正錯誤動作，必須逐幀看圖。主圖是 Lin Zhihuang／Oil Motion 作者 README 的流程概念插畫，展示用旋鈕控制手機影片的想法；不是實際動畫輸出，也不是本站生成或實測。根目錄 MIT 已保存，未找到圖片另列保留條款；作者外部影片僅保留連結。",
    "image": "oil-motion-author.webp",
    "imageAlt": "Lin Zhihuang／Oil Motion 原作者流程概念插畫：以旋鈕控制手機連續影格，MIT；不是實際動畫成果或本站生成",
    "source": "https://github.com/oil-oil/oil-motion/blob/e89f2344c6f532d3da2c71e66ddf84c801cc1662/README.md",
    "skill": "https://github.com/oil-oil/oil-motion/blob/e89f2344c6f532d3da2c71e66ddf84c801cc1662/SKILL.md",
    "authorExample": "https://github.com/oil-oil/oil-motion#演示",
    "extraSource": "https://github.com/oil-oil/oil-motion/blob/e89f2344c6f532d3da2c71e66ddf84c801cc1662/references/api-key-setup.md",
    "extraSourceLabel": "生成成本、憑據及平台驗證範圍"
  }
];
