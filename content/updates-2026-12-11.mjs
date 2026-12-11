const updates = {
  "stitch-skills": {
    "repo": "google-labs-code/stitch-skills",
    "path": "plugins/stitch-build/skills/shadcn-ui/SKILL.md",
    "text": "shadcn-ui 指南改以 Tailwind CSS v4 的 CSS 主題設定為預設，補上完整色彩值與 @theme inline，並把舊版裸 HSL 數字標為 v3 專用，避免建置成功卻出現透明按鈕。例如把 Stitch 畫面轉成 React 元件時，可依正確版本保住品牌色；V2 工具參數也統一為 projectId、sourceUri 等 camelCase。這是指南與相容性修正，仍需 Stitch MCP、Node 及對應前端環境，帳號／助手用量依原方案。"
  },
  "comfyui-mcp": {
    "repo": "artokun/comfyui-mcp",
    "path": "plugin/skills/comfyui-core/SKILL.md",
    "text": "0.52.207 加入透過遠端主機的 comfyui-mcp-panel 套件下載模型，支援進度、取消及續傳；遠端未提供此能力時才退回 Manager，並明確說明模型清單限制。也修正新版 Manager 的 JSON 請求標頭、遠端 connect 目標及伺服器重啟後的連線恢復。例如把有權使用的模型放進遠端 GPU 主機時，較容易確認是否真的下載完成。需相容 panel／ComfyUI 與足夠磁碟，模型、GPU 或雲端租用費另計；不是放寬模型授權，本站未連接或執行候選。"
  },
  "diagram-design": {
    "repo": "cathrynlavery/diagram-design",
    "path": "skills/diagram-design/SKILL.md",
    "text": "預設分支進到 2.6.232，加入可離線開啟的互動架構文件：滑過或用鍵盤聚焦服務可追蹤連線，按 Enter 固定，再沿鄰近節點探索，也能依連線類型篩選。沒有 JavaScript 或列印時仍保留完整圖與說明。Mermaid 匯入新增 classDiagram 與 gitGraph 重畫。例如整理遊戲後端服務，可讓讀者逐一查看登入、存檔與配對的關係。沿用 Python／瀏覽器；PNG 檢查另需 Playwright／Chromium，不需付費生圖 API，助手費另計。"
  },
  "mengto-illustration": {
    "repo": "MengTo/Skills",
    "path": "agent-skills/ui/black-liquid-glass/SKILL.md",
    "text": "合集新增 Cinder Flight 的五份真正 Skill：黑色液態玻璃控制項、可透光封蠟標誌、近景 3D 人像、淺景深樹林與摺紙字標。隨附折射 shader、墨滴物理、封蠟幾何和摺痕輔助程式；仍保留 HTML 按鈕、鍵盤操作及減少動態的替代呈現。例如為角色作品集做封蠟標誌與能輕微摺動的標題，再以樹影襯托臉部。需 Three.js／WebGL、瀏覽器與前端環境，人像整理另用 Blender；這批程式技巧沒有強制生圖 API，但參考角色、字標與其他素材仍需自備權利，選用生成服務另付費。"
  },
  "arjun-blender-skills": {
    "repo": "arjun988/blender-skills",
    "path": ".claude/skills/meshy-3d/SKILL.md",
    "text": "合集由 94 增至 95 份 Skill，新增 Meshy 3D：用文字、一至四張同物件視角或既有模型製作起始資產／重新貼材質，再將 GLB 匯入 Blender，檢查尺寸、拓樸與材質。例如先生成木箱草模，再在 Blender 整理成遊戲道具。需要 Python、Blender，使用 MCP 時另需已連線的 Blender MCP；Meshy 需 API 金鑰、網路及點數，生成模型仍須人工檢查，並非可直接上線的成品。本站只核對文件與隨附程式，未呼叫 API。"
  },
  "impeccable": {
    "repo": "pbakaus/impeccable",
    "path": "skill/SKILL.src.md",
    "text": "main 提升到 4.13.8，Loop 連線升級可檢查／更新既有整合；Codex 外掛區分本機與網頁環境，本機自動檢查 hook 採選擇啟用，網頁環境保留手動檢查。Live 控制列變得緊湊，可切換明暗、並排比較，Steer 後停止串流並處理預覽清理；擴充套件 manifest 為 1.5.1。例：在本機比較兩個按鈕方向時，較容易暫停、改方向並回到原畫面。Live 需本機專案及開發伺服器；Loop、Journey 等服務仍受方案與開放狀態限制，助手費另計。這些是預設分支文件與程式變化，擴充套件版本不等於本站確認商店已上架；未修改本機 Skill 或啟用 hook。"
  },
  "meshy-3d-agent": {
    "repo": "meshy-dev/meshy-3d-agent",
    "path": "skills/meshy-3d-generation/SKILL.md",
    "text": "第一方 Skills 更新為 1.0.1，改用 Meshy CLI 1.x（至少 1.0.1）與 v2 JSON 回應，擴充概念稿／多視角圖到可交付資產及列印流程。交付前以本機 inspect model 量測尺寸、最低點、面數、貼圖與骨架／動畫，無法量測會明說；網頁與 AR 不再預設重拓樸，列印修復則沿用原尺寸與印表機條件。例如製作 1 公尺高展示道具，會分清實測尺寸和僅由請求設定的值。需 Node/npm 安裝 CLI、Meshy 帳號或 API 金鑰與網路；雲端生成及後處理可能用點數，Creative Lab 需獨立 API key 路線，重跑不代表免費。本站未安裝、執行或消費點數。"
  }
};
const heads = {"google-labs-code/stitch-skills":{"head":"953d8f86cb1d19517afc93350e376b56778ee73e","old":"7a82e1be1659aa5c1f3d99fdb5b4b34f4664e71a"},"nextlevelbuilder/ui-ux-pro-max-skill":{"head":"95b29e8302d486bb41278b3e0d3602637d7e059a","old":"7a2be2524d438f1b9518172cdefcafde63d8ef9a"},"artokun/comfyui-mcp":{"head":"8cca55401fb2b217bddd2c43af3b0d25ed0d5323","old":"40f3003620357f67d3fa45ed36c8fbe9ba695d66"},"cathrynlavery/diagram-design":{"head":"00d7c9184b119eb91205d659e19917bd97c5720e","old":"5d917668820305347b8a86b6baaad97fd82321a2"},"MengTo/Skills":{"head":"05c9baf082f31086c43b7d1d4824bba89c2974b4","old":"21f7db3bd4c067dfdb921576f8742c39b1075c6c"},"nolangz/pixel2motion":{"head":"79e1304f1e6f8bebcb89ea31ca014c4ff0964d4c","old":"74da9090060b4cc0b2f595efcb2cfc203a153ba3"},"arjun988/blender-skills":{"head":"7b6c2b12b00c9774d4e504f785db32ce9761f250","old":"904f095d8f36a6e72adaebb08d07f884a074743d"},"majidmanzarpour/threejs-game-skills":{"head":"def2d5b2525bde4cfc1a4f4be33049f7a09c60c9","old":"04a71a7ceac0e144a7977f9e60df1cb7520bf5b4"},"pbakaus/impeccable":{"head":"31e4a1377910aad082ea04a4a638c79195bba67a","old":"c0ae45fa57f093938c506571bb9de28b636353ca"},"emilkowalski/skills":{"head":"8191efe18fc813cc77854c0b7dc10960d18130fa","old":"5feb47473c2b4f0b160c7d82f5361e0669e6864f"},"meshy-dev/meshy-3d-agent":{"head":"734cd5c9877aa51b7c95349438e15d4c6d595c97","old":"7f8e33196db4e9e26cbaa0da4fcc14104ccda81d"}};
export function applyDecember11Updates(articles){for(const a of articles){const u=updates[a.slug];if(!u)continue;a.update=(a.update?a.update+'\n\n':'')+'2026-12-11：'+u.text;a.updated='2026-12-11';const base='https://github.com/'+a.repo+'/blob/'+heads[a.repo].head+'/';a.source=base+'README.md';a.skill=base+u.path;a.extraSource='https://github.com/'+a.repo+'/compare/'+heads[a.repo].old+'...'+heads[a.repo].head;a.extraSourceLabel='本次核實的預設分支差異';}}
