export const newArticles = [
  {
    "slug": "wet-pixels",
    "repo": "DeadInternetStudios/wet-pixels",
    "name": "Wet Pixels",
    "category": "像素與遊戲",
    "kind": "像素工作流 Skill",
    "published": "2026-12-31",
    "title": "讓像素角色保留原本筆觸，走進有燈光與雨雪的場景",
    "short": "像素圖、動畫時序與會變天的遊戲舞台",
    "dek": "整理自己的像素圖、腳底對位與動畫格數，輸出遊戲圖集；加上 Godot 後，可做動態燈光、雨雪、反射與日夜變化。",
    "intro": "手上已有角色圖集，放進遊戲後卻出現滑步、道具握不住、每張像素大小不同的問題？Wet Pixels 讓 AI 助手使用一組本機像素工具，先整理圖層、對位點與動作時間，再把角色和場景接起來。一般精靈圖輸出不必開 Godot；想讓燈光掠過角色、地面積雪或留下腳印，則走 Godot 舞台路線。這套技能要求用程式畫原創像素或編修已有圖，不呼叫圖片或影片生成模型。",
    "process": "先看遊戲原有美術及素材權利，確認角色實際佔幾格、腳底位置、視角與色盤。匯入 PNG、ZIP、Aseprite 或其匯出資料，優先讀原作者的逐格時長；先輸出無打光配置圖，檢查起步、離地與落地。需要互動舞台時，才加入表面、法線、燈光、天候與手部掛點；用同姿勢比較左右來光，檢查屋簷下是否乾燥、轉身時道具是否跟對。每次畫圖後都要看實際結果，最後以正常速度與整數放大看循環，再輸出圖集與資料；靜態美圖不能證明動畫順暢。",
    "example": "「用我自有的 48 格狐狸跑步圖集，讀取原來的停格時間，指出腳底滑動的位置。先給不打光的對位預覽，保留原稿；確認後，把燈籠接到每格手部位置，做 Godot 雨夜測試，檢查屋簷下乾地與燈光反射，最後輸出 PNG 圖集和逐格資料。」這是本站建議需求，沒有執行候選工具或測試動畫。",
    "fit": "適合已經有像素角色或合法素材包的獨立遊戲作者、美術技術人員，以及用 Claude Code／Codex 整理逐格動畫的人。想做 2D 畫風、帶立體表面燈光的 Godot 遊戲可多留意；只有單張插圖需求時，不必導入整套舞台。",
    "requirements": "基本繪圖、匯入與輸出需要 Python 3.10+、Pillow 10+，搭配能讀寫檔案及看圖的 AI 助手；文件提供 Windows PowerShell、macOS 與 Linux 路線。打光、互動舞台與動畫截取需 Godot 4.8 stable 的 Compatibility renderer 及可用圖形裝置。離線 Chrome 單檔預覽另需同版 Godot Web 匯出模板、桌面 Chrome 與 WebGL 2。沒有 Godot 仍可整理、檢查及輸出未打光精靈圖。",
    "costs": "程式與文件為 MIT，核心本機路線沒有必要的生圖或影片生成 API 費。仍有 AI 助手額度、繪圖與人工檢查時間、圖形硬體及運算成本；付費素材包的權利需另外取得。作者展示影片、靜態圖、循環預覽與品牌美術有獨立權利聲明，不能因程式 MIT 就自由取用。",
    "outputs": "PNG 精靈圖與 actor.json 逐格矩形、時長、對位資料，可保留本機可編修圖層；另有 WebP 等動態輸出、Godot 場景、可嵌入遊戲的舞台及含 Godot runtime 的離線 HTML。輸出 HTML 含已編譯美術，不等於素材保密；需自行保留並處理素材授權與署名。",
    "caveat": "2026-12-31 首次收錄，核對時 1,875 星，沒有前次增長值。儲存庫建立於 2026-12-30 17:21 UTC（台北 12/31 01:21），預設分支核對至 17:56 UTC；這些是建立與提交時間，不將首次發現說成當日版本發布。文件標示 0.2.0 alpha.1，這次小版本主要補聲明與文件，編譯器及 runtime 未變。深度分層、色階燈光、風雨仍有實驗限制；大量角色的效能待硬體驗證，濕度、降雨與水量也不是完整物理模擬。Moon Gate 是專門編排運鏡的作者工作室示範，一般遊戲舞台鏡頭固定在像素網格，展示原始專案不在本次發行內。本站只讀文件與程式，未安裝或實測。",
    "source": "https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/README.md",
    "skill": "https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/skills/pixel/SKILL.md",
    "authorExample": "https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/README.md#what-the-camera-sees",
    "extraSource": "https://github.com/DeadInternetStudios/wet-pixels/blob/43d41088d260bf9024a34468a14c3b249dafde9c/NOTICE.md",
    "extraSourceLabel": "作者展示作品的獨立權利與第三方聲明"
  }
];

