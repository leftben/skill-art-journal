const updates={
  "remotion": {
    "path": "skills/remotion-best-practices/SKILL.md",
    "text": "4.0.550 補強剪輯時間軸交付：匯出 OTIO 時用真正的 NTSC 分數幀率處理 23.976／29.97／59.94，另說明起始時間碼與 drop-frame 標籤，避免剪輯軟體時間對不上。例如將 29.97 fps 展覽短片交給 Resolve 接剪，保留素材裁切與軌道位置。這是既有匯出流程的操作指引，非新增視覺特效。需 Node／React／Remotion 與相容剪輯軟體，沿用原授權與渲染成本；本站未執行。"
  },
  "scenario-skills": {
    "path": "skills/scenario-playable-ads/SKILL.md",
    "text": "0.64.0 正式發布；昨日已介紹的漫畫與 After Effects 不重複算新功能。試玩廣告新增分類整理遊戲起點，補齊角色、語系、分析事件、版本變體與 QA 後的人工審閱流程。例如把自有分類遊戲素材做成可試玩的廣告，再檢查文字、勝負回饋和各語系版型。scenario-blender 指南已遷到 scenario-labs/blender-plugin，原 skills 路徑移除，不能再由 skill_get 取得。試玩流程需 Python 3.12+、FFmpeg／Chromium 與文件所列套件；生成素材仍需 Scenario 帳號和點數。目前 runtime 未重新通過各廣告網路官方預覽，內部 QA 不代表平台核准；本站未執行。"
  },
  "claude-animation-skills": {
    "path": "skills/anthropic/SKILL.md",
    "text": "新增五個可修改風格起點：PS2 時代遊戲、2004 生活模擬、方塊遊戲故事、固定地平線的安靜電影，以及紙拼貼解說。例如以自己的角色做雨夜追逐短片，或讓同一地平線依序切換海洋、沙漠與月球。合集現在列十五種風格；新題材仍要保留工具包並重寫場景，通常需幾輪修改。輸出直式 MP4 和安全區縮圖表，需 Node 18+、Python 3.9+、FFmpeg／瀏覽器，本機渲染無必要生成 API，重 shader 需較好圖形硬體。多數新流程只測 macOS／Linux，不能把舊 Windows 路線當全套支援。風格名稱不是品牌合作或授權背書，本站未執行。"
  },
  "impeccable": {
    "path": "skill/SKILL.src.md",
    "text": "main 擴充實際介面檢查：Journeys 可跟進自己點擊開啟的同站新分頁，並處理更多框架與開放 shadow root 控制；修正 SPA 子頁「複製全部問題」和 Vue 調整值還原。另改善阿拉伯文短標籤、CSS 巢狀規則及手機版審閱畫面，非介面專案的設計 hooks 會直接略過。例如檢查多步驟作品集表單，較不會在跳新分頁後失去流程。需原助手、瀏覽器與專案環境，遠端與 Pro 功能依原方案另計；main 變化不保證所有安裝管道已同步，本站未更新本機 Skill。"
  },
  "meshy-3d-agent": {
    "path": "skills/meshy-3d-generation/SKILL.md",
    "text": "原列 Unreleased 的技能包現已正式標為 1.1.0（12 月 14 日）；仍需 Meshy CLI 1.1.1+。這次是發行狀態確認，前日已介紹的 CLI 和任務恢復流程不再當新增建模功能。例如準備重用既有生成任務前，先確認安裝的是新版技能包與符合版本的 CLI。雲端生成需付費 Meshy Pro 或以上方案並消耗點數，純本機整理與開啟切片器不需生成點數；本站未安裝或呼叫服務。"
  },
  "shader-art-coding": {
    "path": "skills/shader-art-coding/SKILL.md",
    "text": "新增電影鏡頭檢查指南：連續追蹤腳掌接觸、翅膀間距、高光與支撐物回彈，讓姿勢、鏡頭和燈光使用相同曝光時間；再依資料變動頻率重用 GPU 渲染結果。例：飛蛾離開濕葉時，先檢查腳是否滑動和葉片回彈，再補材質細節。效能比較需相同解析度、品質和鏡頭，回報 median／p95；原生多 pass 的節省不能套用到單 pass Shadertoy。需 GLSL／WebGL2 與瀏覽器，無必要生成 API；指南與案例未由本站實測。"
  },
  "pixelbolt": {
    "path": "skills/pixelbolt-pixel-art/SKILL.md",
    "text": "0.25.0 把內嵌配方的 PNG 當成可再次開啟的動畫專案：可依影格名稱改停留時間，再輸出可編輯 PNG 與 GIF，回報像素是否保持相同、GIF 幀數／總時長／循環和時間捨入。例如讓營火第一格多停一下，不必重新畫整套圖。修改模擬生成方式仍需原始模擬來源，不能只靠 PNG 還原全部過程。另修正匯入時覆蓋色盤來源及原生 Aseprite 分層像素修正。需 Node 20+，無必要生圖 API；更新後部分舊配方外觀會變，應比較圖集和動畫，本站未執行。"
  },
  "geomeshy": {
    "path": "SKILL.md",
    "text": "main 新增遮罩雕刻、可編輯雕刻層與局部細分，臉部工具擴到眼球／眼眶、鼻唇細節、人工標註多視角與輪廓擬合，另有直接建立低面數頭部、A 字形人體及關節連續性工具。例如先建立低面數人物輪廓，再只雕刻下顎並用正側面標記比較比例。這些是程序建模與研究中的解剖工具，不能當成照片一鍵復原、合格拓撲或動畫品質保證；擬合需校準及明確運算預算。Ember Scout 新畫廊呈現含獨立 Three.js 電影場景，標準 GeoMeshy 命令只重建角色和正常匯出。核心仍需 Rust stable／Cargo，無強制 GPU、Blender 或付費生成 API；本站未執行。"
  }
};
export function applyDecember15Updates(articles,snapshot){for(const [slug,u] of Object.entries(updates)){const a=articles.find(a=>a.slug===slug);if(!a)throw Error(slug);const r=snapshot.repositories.find(r=>r.repo===a.repo);a.update=(a.update?a.update+"\n\n":"")+"2026-12-15："+u.text;a.updated="2026-12-15";a.skill="https://github.com/"+a.repo+"/blob/"+r.default_branch_head+"/"+u.path;a.source="https://github.com/"+a.repo+"/blob/"+r.default_branch_head+"/README.md";}}
