const updates=[
  {
    "slug": "ui-ux-pro-max",
    "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
    "skillPath": ".claude/skills/design/SKILL.md",
    "text": "品牌應用圖清單會先去掉空白與大小寫重複項，避免同一張名片重複生成；只輸入逗號與空白會明確報錯。例：名片、Business Card 重複列出時先整理，再交生圖。shadcn 工具也可處理 aliases、dependencies 等欄位型別不符的設定，避免整段中斷。這是生成清單與工具穩定性修正；僅輸出提示詞不叫圖像 API，真正生成仍需原有金鑰與用量費。",
    "head": "21b11dcd365909c6e9bb3f8a708a0d7e8d724d2e",
    "previous": "c5bf3c9af7498dd38ffc0cf74b3c244208d42ea6"
  },
  {
    "slug": "scenario-skills",
    "repo": "scenario-labs/skills",
    "skillPath": "skills/game-engines/threejs/scenario-threejs-expert/SKILL.md",
    "text": "1.0.0 收入 Three.js r188 的一位總導與十三項專長，涵蓋產品頁、角色、場景、遊戲、材質、鏡頭與效能；先判斷用瀏覽器、Blender 或遊戲引擎，再以參考圖、實際截圖及裝置預算檢查。例：把自有 GLB 做成可旋轉產品頁，文字仍用 HTML，手機提供靜態降級與減少動態。需要本機 Node／瀏覽器及相關套件；程式建模可不用付費生成，另外產模型、貼圖等才透過 Scenario MCP 先報價。家族模型另加目錄標記，圖像／聲音入口改用 skill_get 找未列出的技能。Godot 指南移除自動下載社群 MCP 的做法，Maya／ZBrush 橋接加入工作階段 token；這些是整合與保護修正，不是新美術成果。本誌未執行。 同批模型指南改預設 Qwen Image 3.5，支援至多十張參考、單次多項修改與透明背景；3D Worlds 補 Mundus，依是否要走動選 Dev 或定點 Pro。Hunyuan 指南標示舊 Polygen 1.5／Tencent UV 將於 2027-01-03 停用，已保存流程應改 Polygen Mesh 3.0／UV 3.0；UV 約兩萬面以上改看 Tripo Smart UV。HappyWan 改為預設單次二至四十五秒，三十秒後仍需查角色與道具連貫性。以上是作者核實的服務指南，執行時仍需重查模型 schema 與報價，非本誌服務實測。",
    "head": "2d4ec562de558e842ce229133c85c05ec040d484",
    "previous": "e873613a66c4571f9619fea4b524a8c266913867"
  },
  {
    "slug": "impeccable",
    "repo": "pbakaus/impeccable",
    "skillPath": ".agents/skills/impeccable/SKILL.md",
    "text": "4.13.24 將 Journeys 延伸到佔滿頁面的嵌入網站，例如 Claude artifact；可在該框架內讀取與操作，並於框架換站後停止沿用舊目標。卡住的點擊、Chrome 中斷和未完成檢查會清楚標記，不再以「沒有問題」掩蓋。例：測試內嵌報名頁的填表流程，卡住時保留原因供重試。Codex 的網路或資料夾限制也改為明確診斷。沿用 Chrome 擴充套件及相關服務條件；一般本機技能仍不需帳號，帳號服務另按自身規則，不把版本更新視為全部免費或已完成真人測試。",
    "head": "b6ac55db8e4d880695f2a5f03dc39e9facf0e839",
    "previous": "98b3a9d307d5e2477bac5fba66b557c8728bf3ad"
  },
  {
    "slug": "emil-animation",
    "repo": "emilkowalski/skills",
    "skillPath": "skills/emil-design-eng/SKILL.md",
    "text": "新增 find-me-a-prompt，會從專案檔案與近期修改找證據，在十八個原作者提示中推薦至多三個，等你選擇後才執行。動畫指南修正進場的 fill-mode：延遲期間保留起始狀態，結束後清除 transform，避免固定按鈕跟著捲走；減少動態模式停掉裝飾性無限循環。例：彈窗進場後，回到頂部按鈕仍應固定於視窗。另補手機鍵盤遮住送出鍵的捲動與空間處理，以及版面跳動測量的同程序記憶體登入與未測路線標示。需原專案、助手與瀏覽器；沒有新增必要的付費生成 API，未由本誌執行。",
    "head": "f5ea3bc7340940483154e298c5c30905bad43b94",
    "previous": "3ee2f065beba5b627beba0217d79d17b9c2a8423"
  },
  {
    "slug": "nb3-pixel-character-craft",
    "repo": "cayden970207/nb3-pixel-craft",
    "skillPath": "skills/nb3-pixel-scene-craft/SKILL.md",
    "text": "場景 V7.3 依第三個案例修訂八步：先選整體設計，再做材質標準，逐區完成後先自行檢查。地板與欄杆改先鋪好排列，參考圖二只放小零件，避免整件被照搬；高度修改要同步畫面、步行圖、深度與座位。例：公園加高露台時不能只墊高貼圖而保留舊腳底。作者記錄約 1900×1100 場景需 56–95 張生成圖、估 US$1.40–2.40，屬案例估算，須查當次費率；八步已從首日走完一個案例，但未在真實手機遊玩驗證。Python 與圖像服務條件照舊，夜景陰影仍不會轉動，未複製保留權利的遊戲畫面。",
    "head": "567dc95cd3859264bfdec0061e5af6d15d5db800",
    "previous": "0e0ce2b01c8095f0ec8cfdb01ba5df137273cf13"
  },
  {
    "slug": "wet-pixels",
    "repo": "DeadInternetStudios/wet-pixels",
    "skillPath": "skills/pixel/SKILL.md",
    "text": "0.3.0 alpha.1 新增從 Sprite Fusion 改編的二十五類像素特效、四十三種內建樣式，可把護盾、閃電等放在角色前後、跟隨道具掛點，Godot 舞台另有瞬時燈光與水面反射。例：讓護盾跟著角色手部，不必把每格重新畫入原人物；仍要檢查起尾格、左右朝向和落地。refine 可依自訂暗中亮色階以兩倍解析度重畫 PNG 或可編修圖，後者保留時長、事件及圖層，掛點與碰撞框同步放大，額外需 NumPy；不是生成式超解析。基本特效可用本機 Python／Pillow，打光另需 Godot 4.8。新工作室影片與圖像仍另保留權利，只連到作者，沿用本站功能圖。",
    "head": "828d3289dfdaca91c031db447ecd8a18aa298773",
    "previous": "68471a99ae86a81ebef5d671bae8ee5d6cd2933c"
  }
];
export function applyJanuary2Updates(articles){
 for(const u of updates){
  const a=articles.find(a=>a.slug===u.slug);if(!a)throw Error(u.slug);
  a.update=(a.update?a.update+'\n\n':'')+'2027-01-02：'+u.text;a.updated='2027-01-02';
  a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;
  a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;
  a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;a.extraSourceLabel='本次核實的預設分支差異';
 }
 const wet=articles.find(a=>a.slug==='wet-pixels');
 wet.requirements+=' 0.3.0 的 refine 兩倍解析度重畫另需 NumPy；基本特效可在本機 Python／Pillow 產出，打光預覽仍依 Godot 路線。';
 wet.outputs+=' 新增可編修特效前後層、透明 APNG、特效圖集，以及 refine 兩倍解析度的 PNG 或繪圖目錄。';
 wet.caveat=wet.caveat.replace('文件標示 0.2.0 alpha.1，這次小版本主要補聲明與文件，編譯器及 runtime 未變。','目前文件標示 0.3.0 alpha.1，新增特效與重畫功能，仍屬 alpha；首次收錄的 0.2.0 小版本紀錄見當時基線。');
 const scenario=articles.find(a=>a.slug==='scenario-skills');
 scenario.requirements+=' 新增的 Three.js 家族以本機 Node、瀏覽器與三維網頁環境工作；不使用雲端生成時可自行編寫幾何或帶入已有模型，並非每項工作都需要 Scenario 帳號。';
 scenario.outputs+='；新增 Three.js 路線可交付互動網頁、模型整理與效能檢查資料。';
 const imp=articles.find(a=>a.slug==='impeccable');
 imp.caveat=imp.caveat.replace('本次核實的 Codex SKILL 標示 4.8.2','首次收錄時 Codex SKILL 為 4.8.2，目前核實為 4.13.24');
}
