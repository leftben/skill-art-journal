const updates={
  "taste-skill": {
    "path": "skills/taste-skill/SKILL.md",
    "text": "Taste Skill 2.6.0 已於 12 月 17 日發布，首次納入本次掃描。新增較精簡的設計流程與獨立 Taste Copywriting，依簡報規劃網站、作品集或儀表板；可在本機比較版面與手機裁切，另外有字標、雙色疊印和按鈕等離線編輯工具。例如替書店畫一個有字形特徵的店名，對照手機斷行，再檢查 320px 與放大字型時是否溢出。舊 2.5 kit 專案仍要保留完整 repository，不能直接用精簡包替代。需 Node 22+、Chromium 瀏覽器與助手額度；本機圖形工具不必呼叫付費生成。本站未安裝或執行。"
  },
  "emil-animation": {
    "path": "skills/ui-research/SKILL.md",
    "text": "合集新增 /ui-research，在開發前實際研究 4–6 個介面參考，涵蓋產品、跨領域案例、開源實作與無障礙規範；每項發現標明是量測、讀原始碼、文件或截圖所見，最後提出一個適合本專案的建議。例如做指令選單前，先確認搜尋前顯示什麼、鍵盤焦點怎麼走、空結果怎麼說。可交付給另一位助手的提示稿，但不自行改專案。需可讀來源與檢視瀏覽器的助手，成本為原助手額度；登入後看不到的介面要明說，不能用記憶補成觀察。"
  },
  "meshy-3d-agent": {
    "path": "skills/meshy-3d-generation/SKILL.md",
    "text": "技能包 1.2.0（12 月 17 日）新增 Meshy 託管 MCP 入口：對話若已列出工具，生成、貼圖、尺寸、綁骨與下載優先直接使用，缺的步驟才轉 CLI。例如把角色概念圖做成遊戲模型，可以先用託管工具，再按需要接 CLI 處理 UV。列印分析、修復、拆件與切片器仍需 CLI；只有雲端工具時只能交付指定尺寸的模型，不能說已可列印。託管路線需連線並登入 Meshy，CLI 路線仍需 1.1.1+ 和 meshy-cli Skill。雲端工作會花點數，沿用原帳號方案；本站未連線生成。",
    "fields": {
      "requirements": "可連接 Meshy 託管 MCP 的助手與網路、Meshy 帳號及足夠點數；工具涵蓋的工作不必安裝 CLI。UV、自帶外部檔案與列印準備另需終端、Node.js 22.12+、Meshy CLI 1.x 至少 1.1.1 及 meshy-cli Skill。實體列印仍需切片器與尺寸驗收。"
    }
  },
  "fal-skills": {
    "path": "distribution/hermes/skills/game-asset-production/SKILL.md",
    "text": "main 新增 Hermes 可攜分發包，提供六個工作流程入口，透過託管 fal MCP 登入帳號。例如在 Hermes 規劃遊戲素材，先查模型與價格再決定生成。包內不加本機執行器，但本機合成仍要另查渲染相依工具；模型呼叫會花 fal 點數，所選上傳素材會傳到 fal。作者明說這次建置尚未發布 release 或市集上架，不能把來源碼入口當成所有平台已可安裝。本站未安裝或呼叫付費服務。"
  },
  "impeccable": {
    "path": ".agents/skills/impeccable/SKILL.md",
    "text": "main 補上 World Builder 最低版本檢查：低於伺服器指定門檻時，建立或重新設計頁面會先停止並提示更新；既有頁面的評析、修正可繼續。例如開始新作品集時可能先看到版本提示，不能把它當作生成失敗。同時修正登入授權頁停留後的連線重用問題。需原助手、瀏覽器與專案環境；Pro／Loop 沿用原方案，main 不保證各安裝入口已同步。本次僅核實來源，未更新任何本機 Skill。"
  },
  "pixelbolt": {
    "path": "skills/pixelbolt-pixel-art/SKILL.md",
    "text": "CHANGELOG 新列 0.26.0（12 月 18 日），確認先前 main 的流體暖機警告已列入版本說明；不重複當新動畫能力。這版另說明修正：含命名圖層與 pixels 修正的 build 輸出 .aseprite，應與實際渲染一致，擦掉的像素不再被下層補回；匯入像素化時也拒絕把輸出寫回讀入的色盤檔。例如修正角色袖口後匯出 Aseprite，可避免顏色回到舊圖層。需 Node 20+，影片另備 FFmpeg；本機不用帳號或生成 API。main 版本欄不等於本站已查驗 npm 安裝包，使用前仍依實際版本確認。"
  },
  "sprite-stacking": {
    "path": "skills/sprite-stacking/SKILL.md",
    "text": "同一儲存庫更名為 danielwh2/ply2d，保留原文章網址與首次收錄日期。新增 TypeScript runtime、.glb／.obj／.vox／.aseprite 匯入、React 與 Godot／Phaser／Unity adapters，並整理轉台快取與共用深度緩衝。例如把已有 GLB 道具轉成像素切片，放入普通 2D Canvas 旋轉；原四面圖 Skill 仍在，Python 切片路線也保留。原始碼 package 標示 0.1.1，本文未驗證 npm 套件內容。JS／CLI 路線需 Node 20+ 或現代瀏覽器，不用 Python；四面圖雕刻仍需 Python／Pillow／NumPy，React 是可選相依。MIT、無必需付費生圖，助手與人工整合成本另計。",
    "fields": {
      "repo": "danielwh2/ply2d",
      "name": "ply2d／Sprite Stacking",
      "title": "把像素切片與現有模型，做成可旋轉的 2.5D 道具",
      "dek": "原 Sprite Stacking 已更名 ply2d，從四面像素圖延伸到模型匯入、TypeScript 與引擎整合。",
      "requirements": "JS runtime／CLI 需 Node 20+ 或現代瀏覽器；React 18／19 為可選相依。原四面圖雕刻需 Python 3、Pillow、NumPy；skills CLI 安裝路線另需 Node 22.20+。接 Godot 4、Unity、Phaser 3 仍要依專案整合，本站未安裝。"
    }
  }
};
const metadata={"Leonxlnx/taste-skill":{"sha":"bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb","previous":"952435f63acece7d2fcb4b4d3c1786c1c43603e0"},"nextlevelbuilder/ui-ux-pro-max-skill":{"sha":"b8120d26abb98dd435d8fdc47f780e44475b357b","previous":"a998fdd65285114bf17fd79e608201307db60550"},"fal-ai-community/skills":{"sha":"d002845b98ab6c19757cab9d73f5865407baa940","previous":"e3419a0ee8942cdd178dcb3aebee9b24e5f34a3f"},"MengTo/Skills":{"sha":"d78598e2100ea55bae02f509e84ed9a31c154fd4","previous":"30252786b11773f8249648198b13e3a5cdf2c408"},"pbakaus/impeccable":{"sha":"71fe3b32d1ecbef3dd3bc081d559de5b2d584f37","previous":"e3f7ad851177ad61d699dfcb036a9337c5ba16f6"},"emilkowalski/skills":{"sha":"82d613b20ae1ef6e8c1951232d8f8edabf784f95","previous":"2f93ed7588b98677c9c7906ff60f9691dc4dd50a"},"meshy-dev/meshy-3d-agent":{"sha":"f4defb3c1b202ea296214eaf32b165ae6f07eded","previous":"d0aaf519278059e63c2c2e8fbe4fd4dc5b7f06b1"},"danielwh2/ply2d":{"sha":"d375859b6950fd9b33c91dbf69a991bbf1e4a784","previous":"4293acec55c96c79c74c641f3bde5e8e6d07bf4c"},"skulitom/Pixelbolt":{"sha":"3bbad61506189b4bfa3d41cb7323cb35892f1166","previous":"177c9fb1cd386c35d5af68d09e217323accd0501"},"Sunghwan0112/spritecast":{"sha":"514e929dcc842a85d4d951baea03812782258509","previous":"7f40a7e6bcf4b68ee58791a9bd5e30ba1115bdd3"}};
export function applyDecember18Updates(articles){for(const [slug,u] of Object.entries(updates)){const a=articles.find(a=>a.slug===slug);if(!a)throw Error(slug);Object.assign(a,u.fields||{});a.update=(a.update?a.update+"\n\n":"")+"2026-12-18："+u.text;a.updated="2026-12-18";const r=metadata[a.repo];a.skill="https://github.com/"+a.repo+"/blob/"+r.sha+"/"+u.path;a.source="https://github.com/"+a.repo+"/blob/"+r.sha+"/README.md";a.extraSource="https://github.com/"+a.repo+"/compare/"+r.previous+"..."+r.sha;a.extraSourceLabel="本次核實的預設分支差異";}}
