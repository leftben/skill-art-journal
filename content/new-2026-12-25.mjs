export const newArticles = [
  {
    "slug": "blender-anything",
    "repo": "TiElixir/blender-anything",
    "name": "Blender Anything",
    "category": "3D 與材質",
    "kind": "Skill",
    "published": "2026-12-25",
    "title": "把手機拍到的房間，重建成可修改的 Blender 場景",
    "short": "影片量測、鏡頭對位與場景重建",
    "dek": "先解出鏡頭與尺寸，再建立普通 3D 幾何、比對燈光，清楚列出哪些量到了、哪些只是推估。",
    "intro": "如果想把實際房間做成遊戲場景或拍片預演，可以交給助手一段繞行影片，再提供地磚或門高等已知尺寸。Blender Anything 先從畫面標記角點、求出鏡頭位置與牆面，再用 Python 在 Blender 裡建立能選取、改形狀和重新打光的物件；不是只交一張看起來像 3D 的圖片。",
    "process": "先抽取清楚且互相重疊的影格，標記同一個角落或地磚接縫，讀取鏡頭與表面的解算誤差，再依已知尺寸定比例。可用掃地機器人的地圖或 LiDAR／攝影測量掃描交叉檢查；地圖反映可行走區域，不一定是真正牆線。建模後把同機位渲染與原影片並排，逐輪修正形狀、布料、曝光和材質，最後為每個物件註明量測、估計或猜測。",
    "example": "「把我拍的工作室影片重建成 Blender 場景，地磚是 60 公分。先確認牆面、窗戶和桌子的位置，保留原鏡頭路線；交付 .blend、同機位比較圖，以及尺寸與不確定處清單。看不到的櫃子背面請標為推估。」這是本站建議需求，未執行候選程式。",
    "fit": "適合場景美術、室內視覺化、遊戲關卡原型與需要把 CG 對齊實拍畫面的創作者。房間、店面、立面、庭院和箱形家具較合適；樹林、水面、人群、鏡子與大片玻璃並非它擅長的題材。",
    "requirements": "需要能看圖與執行本機程式的助手、Blender 5（作者測試 5.3）、FFmpeg、Python 3.10+，以及 NumPy、SciPy、Pillow。主流程不強制 Blender MCP；選用 RealityScan 自動鏡頭路線需 Windows 與該軟體，LiDAR／掃描檔也不是必需。作者目前只實際試過 Claude Code／Claude Opus 5.5；其他支援 SKILL.md 的助手可讀取，但不能當成已驗證支援 Codex。",
    "costs": "專案及文件採 MIT，沒有必要的付費影像生成 API；AI 助手方案、反覆看圖與建模用量、Blender 渲染時間另計。詳細房間可能耗時一小時以上，也需要人工修正。腳本在本機執行，但助手會看到抽出的畫面，影格處理仍依其供應商方案與資料條款。",
    "outputs": "可編輯 .blend、總覽渲染、同機位比較圖與 scene-evidence.md；可保留解算鏡頭、scene.json 與重建用 Python。只需尺寸時能在量測後停止；沒有已知尺寸時只能報相對大小。",
    "caveat": "2026-12-25 首次收錄，核對時 2,184 星；儲存庫建立於 12 月 16 日，預設分支最後提交是 12 月 24 日，並非今天發布。作者實拍展示含數輪手工調整，約 5% 是與同影片手調解比較，不能當測量認證。主圖是作者明確標為合成測試的兩個場景：每組左邊為測試影片、右邊為重建；不是實拍精度證明或本站測試。布料、小雜物、未拍到區域仍可能近似。",
    "image": "blender-anything-examples.jpg",
    "imageAlt": "BLENDER-ANYTHING contributors 原作者兩個合成測試場景，每組左為原測試影片、右為重建，MIT；非實拍或本站測試",
    "source": "https://github.com/TiElixir/blender-anything/blob/6b7f37916a9d6ca59ec1fb385ed9f99f24a19459/README.md",
    "skill": "https://github.com/TiElixir/blender-anything/blob/6b7f37916a9d6ca59ec1fb385ed9f99f24a19459/skills/blender-anything/SKILL.md",
    "authorExample": "https://github.com/TiElixir/blender-anything/blob/6b7f37916a9d6ca59ec1fb385ed9f99f24a19459/docs/assets/examples.jpg",
    "extraSource": "https://github.com/TiElixir/blender-anything/blob/6b7f37916a9d6ca59ec1fb385ed9f99f24a19459/LICENSE",
    "extraSourceLabel": "專案與文件的 MIT 授權"
  }
];

