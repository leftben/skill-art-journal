export const newArticles = [
  {
    "slug": "spritecast",
    "repo": "Sunghwan0112/spritecast",
    "name": "SpriteCast",
    "category": "像素與遊戲",
    "kind": "Skill",
    "published": "2026-12-16",
    "title": "用 3D 姿勢帶路，讓角色插畫走進遊戲",
    "short": "同角度角色、道具與走路動畫",
    "dek": "先固定身形、鏡頭和陰影，再把每個動作畫成你的風格；保留素材與手修入口。",
    "intro": "SpriteCast 先用 3D 模型或人偶決定角色的姿勢、攝影機角度和陰影，再讓圖片模型照你的畫風重畫，做成等角或橫向遊戲的角色與道具。它能整理四向或八向行走、跑跳、攻擊和坐姿，也有像素路線；重點是讓不同素材共用視角與尺寸，仍要逐幀看圖修整。",
    "process": "先給角色正面站姿和遊戲參考圖，決定畫面角度、方向數與大小。助手先在本機渲染姿勢和陰影；看過預覽後，再依每一步報價決定是否生成圖片或建立專屬 3D 模型。畫完會去背、對齊、整理影格，還能在本機頁面修頭部大小、像素、遮擋與動作順序。",
    "example": "「用我的雨衣女孩正面站姿圖，做 30 度俯視的四方向走路，再加一個揮傘動作。先看姿勢預覽和每一步費用，確認後才生成；保留透明影格、陰影與腳底錨點。」四向比八向少畫一些方向，適合先控制預算。這是本站需求範例，未執行候選。",
    "fit": "適合已有角色設計、想整理成遊戲素材的獨立遊戲作者、技術美術與小型團隊。能接受 AI 繪製並願意檢查姿勢、衣服和臉部的人較合適；若要每一格都精確手繪，仍需美術介入。",
    "requirements": "主要整合 Claude Code，需 Python 3.9+、Playwright，以及 Chrome、Edge 或 Chromium。3D 預覽用內附 three.js 在本機瀏覽器渲染；去背模型首次下載約 224 MB。圖片繪製通常需 OpenAI API 金鑰；建立角色專屬模型另需 Tripo，Meshy 可選。其他 Skill 宿主要調整 Claude 路徑與執行環境，本站未測試。",
    "costs": "程式、Skill 與作者示例採 MIT。本機預覽、陰影、編輯與匯出沒有生成服務費，AI 助手額度和電腦時間另計；角色或道具的 AI 重畫、Tripo 建模要付費。作者估八向人偶角色約 US$0.75、專屬 3D 路線約 US$3，實際依模型、張數與重畫而變，各步驟先顯示費用。手動 ChatGPT app 路線免 API 金鑰，但需要人工傳圖，受方案額度、服務條款與輸出差異限制，不保證免費生成。",
    "outputs": "透明角色與道具 PNG、動作條或圖集、逐格陰影、錨點與時間 JSON、動畫預覽。一般完成角色可整理成 Godot 4、Unity、Phaser 3 或 Aseprite 檔；pixelart.py 的像素集合目前須依 pixel.json 自行接入引擎，像素道具自動匯出僅 Godot／Phaser。",
    "caveat": "2026-12-16 首次收錄，656 星；11 月 3 日建立、預設分支最後提交為台北 12 月 12 日，並非今日發布。人偶俯視路線可能出現身形漂移或影格抖動，專屬 3D 模型較一致，但仍須看圖；輪廓檢查不能辨認臉轉錯方向。橫向視角通常只繪製一側再鏡像，32px 縮圖臉部較粗。主圖為 Sunghwan Baek 的原作者像素角色示例，README 明確將圖片與示例列為 MIT，已保存聲明；非本站生成或實測。",
    "image": "spritecast-chibi-pixel.gif",
    "imageAlt": "Sunghwan Baek／SpriteCast 原作者四個 Q 版像素角色行走示例，MIT；非本站生成或實測",
    "source": "https://github.com/Sunghwan0112/spritecast/blob/7f40a7e6bcf4b68ee58791a9bd5e30ba1115bdd3/README.md",
    "skill": "https://github.com/Sunghwan0112/spritecast/blob/7f40a7e6bcf4b68ee58791a9bd5e30ba1115bdd3/skills/spritecast/SKILL.md",
    "authorExample": "https://github.com/Sunghwan0112/spritecast/blob/7f40a7e6bcf4b68ee58791a9bd5e30ba1115bdd3/docs/chibi-pixel.gif",
    "extraSource": "https://github.com/Sunghwan0112/spritecast/blob/7f40a7e6bcf4b68ee58791a9bd5e30ba1115bdd3/docs/guide/engines.md",
    "extraSourceLabel": "引擎匯出範圍與資料需求"
  }
];
