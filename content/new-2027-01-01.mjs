export const newArticles = [
  {
    "slug": "blender-to-web",
    "repo": "cth9191/blender-to-web",
    "name": "Blender to Web",
    "category": "3D 與材質",
    "kind": "Skill 合集",
    "published": "2027-01-01",
    "title": "讓 Blender 模型走進可旋轉、拆解的產品網頁",
    "short": "分件建模、保留材質與網頁互動",
    "dek": "兩項技能串起分件建模與網頁交付：先量模型、保留重要細節，再比較瀏覽器與原始渲染。",
    "intro": "想在產品頁讓訪客轉動咖啡機、拆開外殼看內部，而不是只看一段影片？Blender to Web 會引導助手把 Blender 模型整理成瀏覽器可讀的 GLB，保留具名部件、材質與相機，再加上旋轉、分色和拆解。合集另有 blender-by-parts，從尺寸與零件清單開始建模；已有模型時可只用網頁技能。",
    "process": "先確認頁面用途、桌機與手機各呈現什麼，用 web.json 寫下部件名稱、面數預算與鏡頭。大型模型逐區量測，只刪看不到的面和過小細節，最後才少量減面；將 Blender 程序材質烘成貼圖，保留分區節點、部件色與原始變換，再壓縮 GLB。重新匯入實際輸出，與原模型用同鏡頭、同光線並排，確認後才做頁面。分件建模路線則先做可量測的 parts.json，分工建模、檢查組裝與看圖評比，最後選本機或另行授權的租用 GPU 渲染。",
    "example": "「把我自有的咖啡機 .blend 做成產品頁，桌機可旋轉、換分區顏色並拆開外殼，手機用靜態圖和我提供的影片。先量測面數，列出不能保留的材質效果，給我原模型與網頁模型的同鏡位比較；保留來源與授權，先交本機頁面。」這是本誌建議需求，未執行候選或生成模型。",
    "fit": "適合產品視覺設計師、做互動展示的前端、已有 Blender 模型的 3D 創作者，以及需要可修改交付檔的小型品牌團隊。分件方法較適合機械、器物、車輛等能拆成可量測部件的題材；不是任意照片一鍵變成可互動模型。",
    "requirements": "需能看圖、讀寫並執行本機程式的 AI 助手、Blender 5.x、Python 3.10+／Pillow，網頁工具另需 Node.js 20+ 與 glTF Transform、meshoptimizer、sharp 等相依套件；影片工作需 FFmpeg。分件建模方法使用多個助手工作階段；網頁技能可獨立使用。作者實測環境為 Windows、Blender 5.2.1、NVIDIA RTX 5090 與 Chrome；其他 GPU 後端雖有選擇邏輯，未因此視為都已實測。",
    "costs": "自製技能、程式、範例與圖片明列 MIT。已有模型的整理路線沒有必要的付費生圖 API；仍需助手用量、運算與人工審圖時間。從零概念建模可能使用圖像服務，最終影片可在本機渲染或另付租用 GPU，須另外核對預算。README 表內的 1,836／929／124 是作者記錄的 credits，未標成美元報價，不能換算成固定費用；第三方 Three.js 與 Inter 字體保留各自授權。",
    "outputs": "可編修 .blend、重建用 Python、web.json、壓縮 GLB、貼圖、manifest.json、對照圖，以及含海報圖、互動與降級呈現的可執行網頁；需要影片時另輸出渲染影格與影片。交付本機頁面不等於已代為主機託管或公開發布。",
    "caveat": "2027-01-01 首次收錄，核對時 555 星；儲存庫建立於 2026-09-12，最新預設分支提交為 2026-12-03，並非今日發布。這是兩項技能的合集星數。GLB 不會帶走 Blender 模擬、完整節點材質與所有約束；現有烘焙只處理 Principled 基色、粗糙度與金屬度，需親眼比較。作者 61 fps 是單一高階桌機量測，手機路線使用影片與靜態圖並不下載 3D。封裝工具端到端驗證主要是隨附小物件，租用 GPU 腳本的封裝版僅做本機 dry run；大型引擎數字來自其前身專案，不是本誌實測。圖片依 README 的明確 MIT 圖像聲明原樣引用。",
    "image": "blender-to-web-compare.jpg",
    "imageAlt": "Chase AI 原作者引擎比較圖：Blender 原模型、166 萬三角面網頁版、32.8 萬三角面降級版；MIT，非本誌實測",
    "source": "https://github.com/cth9191/blender-to-web/blob/23c7eebd0b5b8d4ea537b1492a5c4a9c7f304470/README.md",
    "skill": "https://github.com/cth9191/blender-to-web/blob/23c7eebd0b5b8d4ea537b1492a5c4a9c7f304470/skills/blender-to-web/SKILL.md",
    "authorExample": "https://github.com/cth9191/blender-to-web/blob/23c7eebd0b5b8d4ea537b1492a5c4a9c7f304470/docs/img/web-compare.jpg",
    "extraSource": "https://github.com/cth9191/blender-to-web/blob/23c7eebd0b5b8d4ea537b1492a5c4a9c7f304470/skills/blender-by-parts/SKILL.md",
    "extraSourceLabel": "分件建模技能與檢查流程"
  }
];
