export const newArticles = [
  {
    "slug": "procedural-art",
    "repo": "dogum/procedural-art",
    "name": "Procedural Art",
    "category": "插畫與圖解",
    "kind": "Skill 合集",
    "published": "2026-12-10",
    "title": "用程式一筆筆，畫出山景與雨夜油畫",
    "short": "地形版畫、油彩與網頁風景",
    "dek": "四種繪畫流程，把真實山形、色塊與筆觸交給程式，做成版畫、油畫或可互動風景。",
    "intro": "Procedural Art 讓 AI 助手寫出會畫畫的程式。你可以從真實高程資料製作木刻風山景，也能先安排街道、路燈與色塊，再用油彩混色、乾筆與厚塗模擬畫成雨夜。它包含地形藝術、寫實、繪畫與 Canvas 四份真正的 Skill，不是單一生圖模型。",
    "process": "先確定題材、視角、光線和輸出尺寸；地形路線先取高程，繪畫路線則先以 Python 建構色塊和筆觸方向。用低解析草稿反覆看圖，調整構圖與筆觸後再輸出大圖。寫實路線也能追蹤玻璃與金屬的光線，Canvas 路線可把風景放在單一 HTML，另備工具後才製作繪畫過程或環繞影片。",
    "example": "把阿里山日出做成木刻風橫幅，先確認實際高程資料與觀看角度，保留左邊標題空間；先看低解析構圖，再交付 3000×1000 大圖。這是本站需求範例，未實測阿里山成效。",
    "fit": "適合願意與編碼助手反覆看圖的插畫工作者、戶外品牌視覺設計師與創意程式設計師。具體可做山景海報、暖色路燈倒映的雨夜配圖，或離線可開的網頁風景。",
    "requirements": "主要需 Python 3、NumPy、SciPy、Pillow、matplotlib 與 contourpy，可用一般 CPU；影片另需 FFmpeg，Canvas 檢圖另需 Node、Playwright 與 Chromium。取得地形或城市資料時需網路；部分範例採 Bash，Windows 的 shell 與路徑未經本站實測。Canvas 成品內嵌繪圖程式，讀者不必安裝 Python。",
    "costs": "專案採 Apache-2.0，沒有強制圖像模型 API 或雲端生成費。AI 助手用量、CPU 等待與電力仍有成本。高程路線需保留 Terrain Tiles／Tilezen 資料歸屬，城市資料另按 OSM 條款；若用自己的照片重繪，也需有相應使用權。",
    "outputs": "可修改的繪圖程式、高解析點陣圖、單檔 HTML 風景，以及另備影片工具後的繪畫過程與環繞短片；Canvas 路線預設為靜態風景。",
    "caveat": "2026-12-10 首次收錄，觀察為 48 星的小型專案；儲存庫 9 月 25 日建立，預設分支最後提交為 12 月 4 日，四份 Skill 版本均為 1.2.0，並非今日發布。近距樹木、建築與人物細節仍有限，高程資料也非工程測量；效果取決於底稿、構圖與反覆修圖。主圖是作者公開的程式油畫成果，本站未執行候選或重製作品。",
    "source": "https://github.com/dogum/procedural-art/blob/6da017e35e474dab30dfe1ea25ed441f9c2b8125/README.md",
    "skill": "https://github.com/dogum/procedural-art/blob/6da017e35e474dab30dfe1ea25ed441f9c2b8125/skills/procedural-painting/SKILL.md",
    "extraSource": "https://github.com/dogum/procedural-art/blob/6da017e35e474dab30dfe1ea25ed441f9c2b8125/skills/procedural-terrain-art/SKILL.md",
    "extraSourceLabel": "地形藝術的真正 Skill",
    "authorExample": "https://github.com/dogum/procedural-art/blob/6da017e35e474dab30dfe1ea25ed441f9c2b8125/README.md",
    "image": "procedural-art-rain.jpg",
    "imageAlt": "Greg（dogum）／Procedural Art 原作者 Rain at blue hour：Python 色塊構圖與模擬油彩筆觸，Apache-2.0；非本站生成或實測"
  }
];
