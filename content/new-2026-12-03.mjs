export const newArticles = [
  {
    "slug": "pixel-worlds",
    "repo": "finktheartist/pixel-worlds",
    "name": "Pixel worlds",
    "category": "像素與遊戲",
    "kind": "單項 Skill",
    "published": "2026-12-03",
    "title": "讓進度條裡的酒館、按鈕裡的龍跟著操作動起來",
    "short": "藏在控制項裡的像素小世界",
    "dek": "把按住、進度與工作狀態，變成小場景裡看得懂的動作。",
    "intro": "下載進度不一定只是一條色帶。Pixel worlds 把一般控制項畫成小型像素場景：進度帶動酒館客人喝酒，按住刪除鍵時龍噴火，AI 助手的工作狀態則變成巫師桌前的動作。畫面跟著同一個進度或狀態值改變，原有按鈕、輸入和鍵盤操作仍需保留。",
    "process": "真正的 SKILL.md 從控制項用途、驅動畫面的數值、尺寸和角色動作開始，使用 Canvas2D 分層繪製、乘上光源，再壓成固定色盤與規律抖色。附 painter kit、燈籠開關起點及擷取關鍵影格的工具；要求看圖、修輪廓、檢查動作後再交付。倉庫另有六種現成 Web Components 可接入網頁，新增造型通常仍需多輪修改。",
    "example": "替我的像素遊戲素材管理頁做一個匯出進度條：進度從零到完成時，酒館客人依序喝完杯子；保留可讀文字與鍵盤操作，並檢查手機寬度。這是本站需求範例，未製作或實測。",
    "fit": "適合像素美術、獨立遊戲網頁作者，以及願意逐格檢查動作的前端設計師。",
    "requirements": "需要能修改 JavaScript 的 AI 助手與現代瀏覽器。現成元件是單檔、自繪圖像，沒有執行期套件或網路請求；影格檢查及影片工具需 Node 22、Chrome，錄製影片另需 FFmpeg。可直接複製元件檔，shadcn CLI 為可選入口。",
    "costs": "MIT 授權，沒有必付生圖 API 或圖片素材費；AI 助手訂閱與人工調整時間另計。本站未安裝或執行作者程式。",
    "outputs": "單檔 JavaScript 自訂網頁元素、Canvas 像素動畫；檢查工具可輸出影格圖，影片工具可錄製展示。不是直接輸出的遊戲精靈圖集，也不是文字輸入後自動完成的美術服務。",
    "caveat": "2026-12-03 首次收錄，核實 34 星，屬小眾候選，並非熱門排行冠軍。建立於 2026-11-10，預設分支最後提交為 11 月 28 日，不是今天發布。作者提醒成品經過多輪看圖修改，第一版通常不夠好。倉庫無可直接取用的成果圖檔；為遵守不執行候選程式，本頁使用明確標示的本站功能示意圖，非作者成果。實際動畫請至作者展示查看。",
    "source": "https://github.com/finktheartist/pixel-worlds/blob/0c3da8446f8a4fb1182bebc0eab72b0114605ed5/README.md",
    "skill": "https://github.com/finktheartist/pixel-worlds/blob/0c3da8446f8a4fb1182bebc0eab72b0114605ed5/skills/pixel-worlds/SKILL.md",
    "authorExample": "https://pixel-worlds.vercel.app"
  }
];
