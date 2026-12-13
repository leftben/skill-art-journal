const updates={
  "ui-ux-pro-max": {
    "path": ".claude/skills/ui-ux-pro-max/SKILL.md",
    "text": "修正由右至左（RTL）樣式搜尋：即使最高分結果被語向條件排除，其餘合格結果仍會保留；同 repo 的品牌資產檢查也開始真正讀取 PNG／JPEG／GIF／WebP 尺寸，避免過小橫幅誤過關，顏色檢查另用 extract-colors。例如製作阿拉伯文儀表板，可先找到相容版型，再檢查活動橫幅的實際像素。沿用 Python 與 Node.js，不需付費生圖 API；AutoClaw 偵測修補屬安裝維護。"
  },
  "comfyui-mcp": {
    "path": "plugin/skills/comfyui-core/SKILL.md",
    "text": "0.52.208 的自動 3D 路線優先採仍受支援的 Tripo V2 節點，只在無替代項時退回 deprecated 節點；複製／分組／排版接受具名稱的節點 ID。也釐清靜態檢查通過不代表可執行，本機自訂 API 端點的費用應標未知，不能只因節點類型就斷言付費。例如整理遊戲道具生成圖時，先核對實際模型、節點與服務帳號，再執行。需既有 ComfyUI、相容模型／節點與 Node.js 22.14+ 的 22.x 或 24+；Tripo 等雲端服務可能計費，本站未執行。"
  },
  "mengto-illustration": {
    "path": "agent-skills/3d/inspect-game-cartridges/SKILL.md",
    "text": "Room 07 補齊五份 Three.js 指南的工作範例與畫面：既有房間和翻書加入遮擋拾取、頁面彎曲程式，另新增可拿起旋轉的遊戲卡匣、復古主機與車站燈箱。例：在個人網站讓訪客拿起自己的遊戲卡匣、翻看書頁再放回原位。燈箱資料需服務端快取並標示時間，過期就退回文字，避免把舊天氣當即時資訊。需 Three.js／WebGL 瀏覽器與開發環境；這批程式範例沒有強制生圖服務，外部圖片、字體與天氣來源另核對成本及權利。"
  },
  "impeccable": {
    "path": "skill/SKILL.src.md",
    "text": "main 新增 hover-layout-shift 偵測，從 62 增至 63 條規則：實際切換 hover／focus，找出邊框、字重或 padding 造成的版面位移，保留僅變色、陰影或 transform 的效果；也改善跨區域對齊量測，略過小於一像素的誤差。例：檢查導覽列滑過某項時，旁邊項目會不會跳動。Skill 優先使用可用的 MCP browser 工具做視覺檢查；安裝／更新的 hook 自動啟用改先詢問，移除舊 .grok 入口。需相容瀏覽器與專案環境，服務方案費用另計；核對 main，未確認 npm、擴充與所有平台已同步。"
  },
  "meshy-3d-agent": {
    "path": "skills/meshy-3d-printing/SKILL.md",
    "text": "Unreleased 指南把登入、點數、等待與復原交回 Meshy CLI 自帶的 meshy-cli Skill，最低 CLI 提升至 1.1.1。失敗步驟若必須重送，沿用該步原本輸入、保留之前完成的任務並遵守原預算，避免從頭重做。例如列印公仔最後多色轉換失敗，應保住先前模型與尺寸，只處理出錯步驟。需 Node.js 22.12+、Meshy CLI 1.x 至少 1.1.1 及相依 Skill；雲端工作需帳號與點數，本機整理不需登入。這是預設分支尚未發布區段，本站未安裝或呼叫服務。"
  },
  "plotter": {
    "path": "skills/plotter/SKILL.md",
    "text": "作者展示站新增單圓動態研究、平面線稿升成立體線框的 Silk lift、機械蝴蝶與魚的運動標註，以及萬神殿平面轉剖面，並開獨立 3D experiments 頁。可參考如何讓同一組幾何和標註跟著動作變化，例如用平面到剖面的動畫解釋建築。這次新增的是可讀原始碼與展示案例，核心 SKILL 未改，沒有宣稱新增 3D 引擎；沿用網站 React／TypeScript 與瀏覽器環境，影片輸出另備工具，無必要付費生圖 API。"
  },
  "pixelbolt": {
    "path": "skills/pixelbolt-pixel-art/SKILL.md",
    "text": "main 新增把畫好的筆畫沿分支骨架彎曲、延遲／彈簧反應、軌跡對照、接觸時點與巢狀動畫烘焙，另有 sector 扇形和五組儀表預設。例：畫一次魚身花紋，讓尾巴彎動後比較尖端軌跡；做技能冷卻圖示時用扇形控制掃過角度。新動畫指南要求至少八輪實質草稿並逐輪寫下問題，但通過數值門檻不代表美術品質。需 Node.js 20+／瀏覽器，無必要付費生成 API；核對 main 新功能，公開玩具仍載入 npm 0.24.0，不能假定發行版全有。"
  },
  "geomeshy": {
    "path": "SKILL.md",
    "text": "新增不需 UV 的位移、種子 3D 雜訊、表面色粒與環境遮蔽，可讓木頭、皮革與接合處更有起伏與層次；顏色依面儲存，細節受網格密度限制。也移除整個 Python 人體實驗庫，人物改走 Rust／Rhai 程序建模，舊形變／貼膚入口已失效。例：在機械蟹甲殼加細微不平與接縫陰影，仍需固定鏡頭比較。需 Rust stable／Cargo，無強制 Blender、GPU 或付費生成服務；本站未執行，不能把程序人物當現成綁定角色。"
  }
};
const heads={"nextlevelbuilder/ui-ux-pro-max-skill":{"head":"a1f412b4217817b7a6425351b3e8611aa1c4489e","old":"95b29e8302d486bb41278b3e0d3602637d7e059a"},"artokun/comfyui-mcp":{"head":"f1ed0484a573814207c077b33a83b5660c636583","old":"3d1ef0b21b9096c535091767fa8e854374bee30a"},"cathrynlavery/diagram-design":{"head":"bf8074d0449c4a1a959053a9362a2de6feb064c2","old":"65ed6104138fe07f21a5dd044241b81fa58d91a3"},"MengTo/Skills":{"head":"cca600cf28d1787f155074d1e623317a72bfe113","old":"ff2e339f75fcfcf4f331e0d87a674feebdf66c3b"},"pbakaus/impeccable":{"head":"d5d8b7526ed8818e8715ae446ed60dc3d949c900","old":"8693e5f8046858886ab24a99ab1051b2ef0797ae"},"meshy-dev/meshy-3d-agent":{"head":"306e8db8a0bdd8e6af0ac0ecaa7b7567884ea07c","old":"f61c2ab7c1b0ef1a011f0a6c593d25a4456de8ad"},"pasqualevitiello/plotter":{"head":"37a987bfcb8f8a692d3b51150b84446ac819fe3b","old":"a45da59517cac99d7905c3b25fc394858ed7a662"},"skulitom/Pixelbolt":{"head":"5caea3e79d435d3fb7af8192efeccd477e0816b5","old":"fd1e37f47e4124afceda4d17b14f12cd4a12c4f8"},"LucasLuchetta/GeoMeshy":{"head":"99a102117ec85676fd25fe1e5e764d1b3f345e11","old":"6c61080385fcbc8b3dd648894e1d95e914961c24"}};
export function applyDecember13Updates(articles){for(const a of articles){const u=updates[a.slug];if(!u)continue;a.update=(a.update?a.update+"\n\n":"")+"2026-12-13："+u.text;a.updated="2026-12-13";a.source="https://github.com/"+a.repo+"/blob/"+heads[a.repo].head+"/README.md";a.skill="https://github.com/"+a.repo+"/blob/"+heads[a.repo].head+"/"+u.path;a.extraSource="https://github.com/"+a.repo+"/compare/"+heads[a.repo].old+"..."+heads[a.repo].head;a.extraSourceLabel="本次核實的預設分支差異";
if(a.slug==="meshy-3d-agent")a.requirements="Node.js 22.12+、Meshy CLI 1.x（至少 1.1.1）及 CLI 自帶的 meshy-cli Skill，以及能執行工具的 AI 助手。純本機整理與開啟切片器不需登入；雲端生成、修復與多色轉換需網路、帳號或 API 金鑰及足夠點數。列印需相容切片器與實際尺寸驗收。";
if(a.slug==="geomeshy"){a.requirements="主流程需 Rust stable 與 Cargo；workspace 宣告 rust-version 1.80，第一次建置需下載相依套件。CPU 可產生固定視角預覽，不強制 Blender、GPU 或圖像生成服務；HTML 旋轉檢視需瀏覽器。12 月 13 日核實的 main 已移除 Python 人體實驗庫，人物也改以程序建模。Windows 建置與匯出未由本站測試。";a.costs="專案採 MIT，沒有必要的付費圖像或 3D 生成 API。AI 助手用量、CPU 建模時間與儲存空間仍有成本；外部參考素材需分別確認權利。";}
}}
