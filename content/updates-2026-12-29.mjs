const updates=[
  {
    "slug": "remotion",
    "repo": "remotion-dev/skills",
    "skillPath": "skills/remotion-best-practices/SKILL.md",
    "text": "4.0.552 的 HTML-in-Canvas 指南修正 WebGL2 紋理配置與逐格上傳方式，明確使用畫布實際繪圖尺寸。例如替 HTML 字卡加 GPU 視覺效果時，應依新範例建立紋理並送入影格；這是實作指引修正，不能說新增一種影片生成能力。沿用 Node／Remotion／相容瀏覽器；授權條件與渲染費依原路線，無新增必要生圖服務。",
    "head": "f5a5c35113cc558a1cadb5c2c1201adbdba368e3",
    "previous": "2d814248b8204fd4ee081ec67a8d334f020a3b88"
  },
  {
    "slug": "diagram-design",
    "repo": "cathrynlavery/diagram-design",
    "skillPath": "skills/diagram-design/SKILL.md",
    "text": "2.6.287–292 新增 DDD Context map 語意模式，用架構圖呈現領域邊界、團隊／模型的上下游及 OHS、PL、CF、ACL 等關係；這是第 12 個語意模式，既有 54 種視覺分類不變。例如把訂單與付款的責任邊界畫清楚。另改善 Windows 舊主控台路徑顯示、圖表淡出後標記不可見的檢查，以及匯入／匯出對特殊檔案的處理。沿用 Python；PNG／PDF 另需 Playwright 與瀏覽器，無必要生成 API 費。",
    "head": "917cb1c9ad547d7a30fa8be2cfbc2e94ec5c49cb",
    "previous": "987b52658a9dd4f1677a9fdd44c26c41d259bda4"
  },
  {
    "slug": "scenario-skills",
    "repo": "scenario-labs/skills",
    "skillPath": "skills/game-engines/unreal/scenario-unreal-cartography/SKILL.md",
    "text": "0.66／0.67 及其後預設分支新增依模型家族分工的圖片、影片、3D、綁定與口型指引，先讀模型規格、整批估價與方案限制，再執行。另加入 Unreal 區域地圖與聚落規劃：例如先用資料安排海岸、道路、村落，再以灰模實走確認比例和通路。地圖指南目前只在一個專案用 Python／NumPy／SciPy／Pillow 驗證資料、檢查與圖層，沒有附通用產生程式，Unreal 匯入器及互動地圖仍標未建置；聚落指南作者記錄 Unreal 5.9 部分案例，亦非開箱程式。離線規劃不一定付生成費，Scenario MCP 雲端生成仍需帳號／CU，整批數量和每步價格要先確認。音訊家族也有文件擴充，聲音複製要求同意；本站未生成影音或執行候選。",
    "head": "c9006719766142da89925fbad89a5b6dae03f1e2",
    "previous": "eaa21d2a976c3e9e8c8829e257c4af29e0e09c64"
  },
  {
    "slug": "comfyui-custom-nodes",
    "repo": "jtydhr88/comfyui-custom-node-skills",
    "skillPath": "plugins/comfyui-custom-nodes/skills/comfyui-node-frontend/SKILL.md",
    "text": "同步 ComfyUI 0.50／frontend 1.63：自訂路由改呼叫 /api 前綴，取樣預覽採含節點與工作資訊的新事件，錯誤狀態依目前工作流分開。例如切到另一頁籤，不應看到上一張圖的錯誤；數字字串的節點模式也要按新規則處理。節點套件若用 transformers，改延後到真正執行時匯入，避免把成本加在啟動。適合維護自訂節點的人，沿用 Python／ComfyUI，沒有新增生圖模型或必要 API 費。",
    "head": "8b16cd8d92018f582594c17a670ea80d9e9e78a1",
    "previous": "e1b7796dbef4cdf4cd76ccd49ea8cda1ad93f4ff"
  },
  {
    "slug": "aseprite-ai-artist",
    "repo": "with-pebbly/aseprite-ai-artist",
    "skillPath": "skills/draw/SKILL.md",
    "text": "0.9.1 修正索引色模式繪黑色時誤選透明色、跨不同色盤或 RGB 精靈複製圖層時變色，以及開啟 1.png 卻把同資料夾數字檔當整段動畫的問題。例如打開單張角色姿勢不再跳出序列對話框；色盤無法精確容納的顏色會回報實際替代。沿用 Aseprite 1.3+、Node 22.6+、擴充套件與 MCP；Aseprite 及助手原有費用照計，無新增必要生成 API。",
    "head": "7defb6df29993243a28eadb1d1687d667150530e",
    "previous": "7f8e757722e84277f645aeae34e5425f48683ca2"
  },
  {
    "slug": "sprite-gen",
    "repo": "aldegad/sprite-gen",
    "skillPath": "SKILL.md",
    "text": "4.8.0 讓 Grok 圖片／影片請求可使用既有 Kuma Studio 帳戶池回傳的帳戶，並修正指定服務順序時遇到額度不足就整條停止的問題；影片輪詢保留原發起帳戶。這是帳戶路由與額度錯誤處理，沒有新畫風或新模型。只有已配置 Kuma 的環境會用此路線，也可明確停用；各帳戶權限、服務方案與生成費仍照原條件，不能視為免費額度增加。本站沒有登入帳戶池或呼叫服務。",
    "head": "594923f5a704735f58bd7d4e7877a57fcd6bff4f",
    "previous": "927b393b3a105346d21c9feff90345974e3d4d62"
  },
  {
    "slug": "arjun-blender-skills",
    "repo": "arjun988/blender-skills",
    "skillPath": ".claude/skills/rendering/SKILL.md",
    "text": "修正新版 Blender MCP 的畫面檢查相容性：先讀實際工具規格，使用可用的 look 預覽；舊 get_viewport_screenshot 只在伺服器有提供時使用。檢查相機與打光時要確認真的取得指定相機與 rendered shading，不能把降級的一般視窗截圖算作通過；必要時改用 bpy 渲染靜圖。例如產品相機構圖不應只拿操作視窗驗收。仍為 95 項合集，沿用 Blender／MCP／Python，沒有新增必要雲端生成費。",
    "head": "7738b6a02d974a4c6c40ae071ac9e5976b104f26",
    "previous": "a681018a9acf664e9e0d3a23f4581aa7e774fae0"
  },
  {
    "slug": "impeccable",
    "repo": "pbakaus/impeccable",
    "skillPath": ".claude/skills/impeccable/SKILL.md",
    "text": "4.13.22 要求新視覺方向先在選擇頁由使用者決定，再開始網站實作，即使採程式優先路線也不能跳過。另改善 loop listen 被拒絕連線後的等待與每台機器登入後只啟動一次，並調整 Windows 程序鎖旁的識別資料。適合反覆比較網站方向的設計與前端團隊；這是流程與穩定性更新，沿用 Node、瀏覽器及助手，額外生成仍依原選用服務計費。",
    "head": "5b8a57f563a217cdae9328ffe7adaae972be7b5c",
    "previous": "6e7765487e0753ba4ac7fd9cd8af6b6086e7d78a"
  },
  {
    "slug": "blender-procedural-animation",
    "repo": "remi-kailli/blender-procedural-animation-skill",
    "skillPath": "skills/procedural-blender-animation/SKILL.md",
    "text": "2.2.0 將流程擴成 13 類製作技能，新增風格化表情臉、完整角色與動作原則診斷，強化有尺寸依據的生物建模。例如角色搬箱子很僵硬時，先圈出問題影格、只改一項重量或時序規則，做同條件三秒前後比較，再回主鏡頭。表情頭先核對同角色的正面、側面與表情參考，灰模檢查後再上色。需 Blender、Python／NumPy／SciPy／Pillow，影片另備 FFmpeg；自備參考可不付生圖費，若另生成設計板則依服務計費。規則和檢查不保證電影品質，沒有實際播放的節奏檢查必須標未觀察。",
    "head": "66dc2e977c1fe51909d8094ee3bf30cf3f02d93e",
    "previous": "16b6356e1cfce6bfeaebd9803567fe7d3910c2fa"
  },
  {
    "slug": "pixelbolt",
    "repo": "skulitom/Pixelbolt",
    "skillPath": "skills/pixelbolt-pixel-art/SKILL.md",
    "text": "預設分支新增 pixelbolt/draw：可用圖層、鏡像、漸細筆畫、輪廓明暗、裁切與印章畫原生像素，同一腳本整理影格、時長、GIF 和遊戲輸出；也可只產一張 PNG。例如做會眨眼的 32 像素小精靈，先看輪廓、腳底與透明度，再打包。可安裝含本機引擎及預設的離線繪畫技能；本誌沒有安裝。修正 pack --force 誤刪輸入 PNG，並回報 GIF 色盤、時序或透明度變動。沿用 Node 20+，無必要生成 API。這些是 main 的能力，npm 0.27.0 仍以自畫 PNG 後 pack 為準，不能把 main 當已發布套件。",
    "head": "e37716d82c21dc78cb82f0a4184d442be367937f",
    "previous": "872a0d30c869f6ab0a654d23c4655bd473b96d5f"
  },
  {
    "slug": "procedural-art",
    "repo": "dogum/procedural-art",
    "skillPath": "skills/procedural-one-stroke/SKILL.md",
    "text": "新增第五項技能「一筆不抬筆」：助手逐點寫位置、筆寬與壓力，由程式模擬油彩、刮畫、水墨、鉛筆或水彩，輸出成圖和繪畫影片。例如用逐漸乾掉的一筆墨線畫睡貓，再檢查路徑是否連續；不靠生圖模型，也不是描圖或自動決定線條。需 Python 3／NumPy／SciPy／Pillow、C 編譯器，影片另需 FFmpeg；沒有必要付費生成 API。只支援直式 4:5，臉、手與文字有限制，油彩可中途補色屬模擬而非真實單筆。新項目仍列在 Unreleased，不能把技能內部版本當整套已發行。",
    "head": "cb3f0dba7fddab33c0c47a2ea7020f34d4bb5730",
    "previous": "6da017e35e474dab30dfe1ea25ed441f9c2b8125"
  }
];
export function applyDecember29Updates(articles){
 const currentProc=articles.find(a=>a.slug==='procedural-art');
 currentProc.dek='五種繪畫流程，把山形、色塊與筆觸交給程式；可做版畫、油畫、網頁風景或一筆完成的畫。';
 currentProc.intro='Procedural Art 讓 AI 助手寫出會畫畫的程式。你可以從真實高程資料製作木刻風山景，先安排街道與色塊再模擬油彩筆觸，或逐點規劃一條不抬筆的線。它現在包含地形藝術、寫實、繪畫、Canvas 與一筆畫五份真正的 Skill，各有工具與限制。';
 currentProc.process+=' 一筆畫另外先規劃連續路徑，再逐點寫入位置、筆寬與壓力，選一種媒材反覆看草圖；檢查無斷點後才製作運筆影片。';
 for(const u of updates){const a=articles.find(a=>a.slug===u.slug);if(!a)throw Error(u.slug);a.update=(a.update?a.update+'\n\n':'')+'2026-12-29：'+u.text;a.updated='2026-12-29';a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;a.extraSourceLabel='本次核實的預設分支差異';}
 const proc=articles.find(a=>a.slug==='procedural-art');proc.kind='五項 Skill 合集';proc.requirements+=' 一筆畫路線另需 cc／gcc／clang 其中一種 C 編譯器，首次使用會編譯媒材引擎。';proc.outputs+=' 一筆畫另交付可編修 .stroke 點位、直式成圖與運筆過程影片。';
 const blender=articles.find(a=>a.slug==='blender-procedural-animation');blender.kind='13 類 Skill 合集';blender.requirements+=' 表情與角色量測工具另用 NumPy／SciPy／Pillow；可用自備三視圖，生成參考板是另選服務。';
 const pixel=articles.find(a=>a.slug==='pixelbolt');pixel.process+=' main 的 pixelbolt/draw 可把逐格繪畫、圖層明暗、時序與打包寫在同一腳本，亦可單獨產出 PNG；使用前確認本機版本，npm 0.27.0 不含所有 main 新介面。';
}
