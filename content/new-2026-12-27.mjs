export const newArticles = [
  {
    "slug": "paper-terrain",
    "repo": "alexanderchen/paper-terrain",
    "name": "Paper Terrain",
    "category": "3D 與材質",
    "kind": "Skill",
    "published": "2026-12-27",
    "title": "把歷史地圖疊在紙雕地形上，做成可探索的地方故事",
    "short": "歷史地圖、立體地形與導覽短片",
    "dek": "以公開 USGS 地圖與高程資料製作紙雕感 3D 地景，讓讀者切換年代、閱讀地標，也能安排鏡頭匯出短片。",
    "intro": "如果一張老地圖能立起來，河道、山坡和城鎮變化會更容易看懂。Paper Terrain 把美國公開高程資料做成立體地形，再疊上不同年代的真實地圖，呈現像放在博物館桌面的紙雕模型。它附有 AI 助手可閱讀的製作指南，以及作者已完成的 28 處互動示例，適合地方文化、展覽網頁與地景視覺提案。",
    "process": "先確認地點、經緯度和可取得的歷史圖幅，再蒐集高程與地圖資料，整理地標、年份和簡短說明。指南要求逐項查證事件與座標，找不到可靠年份就刪除，不能為填滿時間軸自行補日期。接著在瀏覽器檢查地形、年代切換和連續運鏡；桌面版的 Export 可選地標、比例和節奏，修改會存回 story.json。",
    "example": "「以作者現有的 Westport, MA 資料做一個地方史導覽：先核對地圖年份和地標來源，再用三個重要地點介紹河口與聚落的變化。交付可互動網頁及一段 16:9 的地景短片；無法核對的事件不要放入。」這是本站需求範例，本站只核對文件與作者靜態圖片，沒有執行專案或輸出影片。",
    "fit": "適合博物館與地方文化工作者、資料故事設計師、需要真實地景參考的美術，以及願意查證地理資料的網頁創作者。它擅長把既有地圖編排成可閱讀的場景；新增地點仍需要整理資料和編輯故事。",
    "requirements": "瀏覽既有示例可直接使用支援 WebGL 的現代瀏覽器。完整製作指南列出 Node 18+、Chrome／Chromium、Python 3 標準函式庫、curl 與 FFmpeg，不要求 npm 或 pip 套件，也不要求地圖 API 金鑰。作者文件以 macOS／Linux 為可攜平台，本站未驗證 Windows 製作與匯出相容性；影片編輯介面限桌面版。",
    "costs": "專案以 MIT 提供，地圖與高程使用作者註明的 USGS 公開資料，沒有強制付費生成 API。仍需可執行本機工具的 AI 助手或自行操作，助手方案、電腦運算、資料下載與網站主機成本另計。首次讀取資料及高解析輸出需要時間；免 API 金鑰不代表離線就能補齊新地點。",
    "outputs": "主要交付可靜態託管的互動 3D Explorer、地點資料 story.json 與地圖／高程素材；可選 1:1、16:9、4:3、9:16 比例輸出 1440p MP4。本站沒有核實獨立模型或遊戲資產匯出流程，不把網頁立體地景視為已交付 GLB 模型。",
    "caveat": "2026-12-27 首次收錄，核對時 150 星，屬小型專案；儲存庫建立於 12 月 2 日，預設分支最新提交為 12 月 10 日，並非今天發布。雖然指南以任意城鎮描述用途，現有資料流程依賴 USGS，美國以外地區不能直接假定有相同覆蓋。地形有固定的五倍垂直誇張與高山柔化，適合作為視覺敘事，不能當測量比例模型。主圖為 Alexander Chen 的 Westport 原作者預覽；不是本站生成或實測結果。",
    "image": "paper-terrain-westport.jpg",
    "imageAlt": "Alexander Chen／Paper Terrain 原作者 Westport, MA 歷史地圖紙雕感地形預覽；MIT，底圖與高程來源 USGS；非本站生成或實測",
    "source": "https://github.com/alexanderchen/paper-terrain/blob/56717e29ea239ed4023925a077abd2ea233b0cb1/README.md",
    "skill": "https://github.com/alexanderchen/paper-terrain/blob/56717e29ea239ed4023925a077abd2ea233b0cb1/skills/paper-terrain/SKILL.md",
    "authorExample": "https://alexanderchen.github.io/paper-terrain/?place=westport-ma",
    "extraSource": "https://github.com/alexanderchen/paper-terrain/blob/56717e29ea239ed4023925a077abd2ea233b0cb1/LICENSE",
    "extraSourceLabel": "原始 MIT 授權與作者聲明"
  }
];

