const updates=[
  {
    "slug": "comfyui-mcp",
    "repo": "artokun/comfyui-mcp",
    "skillPath": "plugin/skills/panel-node-pack-sync/SKILL.md",
    "text": "1.3.2–1.3.4 改善面板連線：CivitAI 登入、私人查詢與工作流下載經 ComfyUI-MCP 處理，同一套 ComfyUI 的不同網址共用登入；更新後需重新登入。Ollama 可在模型選擇器加入另一台電腦，每台伺服器有自己的金鑰，並修正 /v1 地址及等待渲染的判斷。例如把聊天交給另一台電腦的本機模型。新增模型來源允許清單，下載與遠端安裝都檢查；RunPod 新映像不再夾帶 SDXL 測試權重，原有模型保留。需對應面板版本（連線 1.3.2+，主機政策 1.3.3+）；GPU、雲端與受限模型費用照計，沒有新增免費生圖額度。",
    "head": "43db361143193c273e75378a9c38997a0ffbaf5a",
    "previous": "47710c5125d72de6b8d4300e3003116e3f0a2e75"
  },
  {
    "slug": "scenario-skills",
    "repo": "scenario-labs/skills",
    "skillPath": "skills/game-engines/unreal/scenario-unreal-cartography/SKILL.md",
    "text": "Unreal 指南改以 5.9／Epic MCP 為主，保留標示清楚的 5.8 路線，按實際工具規格與能力執行。新增建築、木構屋頂、石造、廢墟與奇幻樹五項專家指南：例如先把可走的房屋做穩，再依倒塌原因安排碎石與植物。前四項提供方法、參考或樣本資料，需要在專案內實作工具，並非隨附一鍵生成器；作者只在特定引擎、平台和案例驗證，建築規劃與整套鋪設尚未端到端串成通用流程。奇幻樹另附 Python 3.9+ 樹冠 OBJ 產生／接枝檢查工具及作者測過的 Unreal 5.9 組裝流程，但剛性樹冠的風動有限。沿用 Unreal／Python／MCP，本機建造不一定花 Scenario CU；外部生成模型需先確認預算，軟體與助手成本另計。",
    "head": "97d5988ceb54d6d29fce919bb1e3b199cd93c7f8",
    "previous": "c9006719766142da89925fbad89a5b6dae03f1e2"
  },
  {
    "slug": "diagram-design",
    "repo": "cathrynlavery/diagram-design",
    "skillPath": "skills/diagram-design/SKILL.md",
    "text": "2.6.293–295 修正問題調查工具在 Windows 舊編碼主控台遇到無法顯示的路徑時出錯，GitHub Action 也會在 python3 不能正常執行時改用可用的 Python。例如專案路徑含中文，驗證較不會卡在印出檔名；這是工具相容性改善，沒有新增圖表類型或畫風。沿用 Python，PNG／PDF 仍需原有瀏覽器工具，無新增必要生成費。",
    "head": "023cd7ad047b234c92ce11c769406301f55d9db1",
    "previous": "917cb1c9ad547d7a30fa8be2cfbc2e94ec5c49cb"
  },
  {
    "slug": "sprite-gen",
    "repo": "aldegad/sprite-gen",
    "skillPath": "SKILL.md",
    "text": "4.8.1 將既有 pixel-draw 畫圖與候選視覺挑選的 Anthropic 模型識別更新為 claude-opus-5-6。這是既有程序繪圖路線的模型切換，沒有新增輸出格式；例如原本用 pixel-draw 製作角色逐格圖的人需留意新的模型可用性與費率。文件中十月的測量與價格仍屬舊模型歷史資料，不可拿來保證新模型品質或當次成本。沿用 Python 與該路線自己的 Anthropic 登入／API 條件，本站未呼叫模型。",
    "head": "354ca26294211538ad97d7a69dcaff2bd860255e",
    "previous": "594923f5a704735f58bd7d4e7877a57fcd6bff4f"
  },
  {
    "slug": "arjun-blender-skills",
    "repo": "arjun988/blender-skills",
    "skillPath": ".claude/skills/rendering/SKILL.md",
    "text": "修正 UV 紋理密度計算，將貼圖解析度、UV 面積與實際表面面積一起考慮，避免同一張貼圖的不同物件清晰度差太多。參考圖比對改以六個固定項目評分，適用項目至少八成通過，缺證據標部分完成，不適用需說理由。帽子等穿戴物依用途分流：單件商品圖不必做骨架，穿在人身上要查姿勢穿模，需要布料動作時才模擬。Director 只在技能目錄明確列有 EL4CTEO blender-core 時選用協作，不自行安裝；仍為原 95 項合集，沿用 Blender／MCP，無新增必要生圖費。",
    "head": "7867ac6d76b274f6b7fce65d53d996e4aed3ef2c",
    "previous": "7738b6a02d974a4c6c40ae071ac9e5976b104f26"
  },
  {
    "slug": "impeccable",
    "repo": "pbakaus/impeccable",
    "skillPath": ".claude/skills/impeccable/SKILL.md",
    "text": "doctor 比對 DESIGN.md 與實際色彩時改讀已宣告數值並略過註解，能辨認 rgb() 等同色寫法，減少把註解中的舊色碼當作仍在使用。網頁 critique 的單張截圖上限由 300,000 提高到 1,000,000 bytes，長頁較有機會保留下面的問題標記，仍非完整頁面保證。另修正分享設定同步次序與保留關閉狀態，以及 Windows 啟動器讀取下載回覆的方式。適合檢查品牌配色與長頁的人；沿用助手／瀏覽器，服務使用與分享選擇依原設定，不因此增加必要生圖服務。",
    "head": "98b3a9d307d5e2477bac5fba66b557c8728bf3ad",
    "previous": "5b8a57f563a217cdae9328ffe7adaae972be7b5c"
  },
  {
    "slug": "meshy-3d-agent",
    "repo": "meshy-dev/meshy-3d-agent",
    "skillPath": "skills/meshy-3d-generation/SKILL.md",
    "text": "補齊託管工具與 CLI 的角色製作交付指引：確認角色高度、骨架、手指及多段動作的相容性，將結果真正存成檔案並回報路徑；工作中斷時先找回原任務，避免重做付費生成。例：要進遊戲的人形角色，先決定需要手指與哪種骨架，再綁定、合併動作、交付檔案。四足角色只能使用相容動作庫，不能把所有人形功能套過去。放進本機 DCC 另建議 Meshy 自家 meshy-dcc；這是額外工具，本站未安裝。沿用 Meshy 帳號／點數與需要時的 Node／CLI，並非新模型或新增免費額度。",
    "head": "b2668e28e6ccc54407e91f781bb887301bb9cb68",
    "previous": "4192b43b6410d367fa3ae28b97c95fa11652357c"
  },
  {
    "slug": "pixelbolt",
    "repo": "skulitom/Pixelbolt",
    "skillPath": "skills/pixelbolt-pixel-art/SKILL.md",
    "text": "main 的離線繪畫路線新增以自然語句找預設動作，直接輸出原生 APNG、單張 PNG 或帶時序的圖集；可沿用原片段時鐘，將道具附在移動姿勢上，鏡射與縮放同時保留對位點。例：讓狐狸走路時帶著一顆發光道具，輸出保留毫秒與半透明的 APNG。可預先算好片段、透明版本與效果換色配方，日後不必重新模擬；需要重新算圖的自訂設定仍依原路線。少格關鍵姿勢會改變衝擊點或閃光長度，精準腳步要用完整片段。仍列 Unreleased；npm 0.27.0 不包含所有 main 介面。需 Node 20+，沒有必要生圖 API，本站未執行預設或安裝離線包。",
    "head": "0732aac39b9f4f4ae3b081b96bc5b28b5c607d2b",
    "previous": "e37716d82c21dc78cb82f0a4184d442be367937f"
  },
  {
    "slug": "nb3-pixel-character-craft",
    "repo": "cayden970207/nb3-pixel-craft",
    "skillPath": "SKILL.md",
    "text": "道具子技能新增完整生活寵物路線：先自由設計外形，再畫真實遊戲尺寸及坐下、睡覺、吃飯、被摸等姿勢，避免受灰模綁死；pet_sheet 用字母編修像素與打包，pet_walk 從五向站姿安排八步走路，check_pet_sheet 檢查切邊、碎點與僵硬／滑步。例如做會睡覺、被摸後抬頭的小刺蝟，再手動調整腳位。需 Python 3.12／NumPy／SciPy／Pillow，繪圖需 Nano Banana 3 類服務；作者歷史案例約每隻 3–4 張、US$0.08–0.10，不是現行報價或品質保證。切圖、換色與補腿本身不需再生圖，仍需人工看動作；保留原有遊戲畫面權利排除，不複製那些圖片。",
    "head": "4735224b41d8a8e888bca3c7c32e063b5e872add",
    "previous": "af3cc9f5c3aa6b920475b4426ad8853eef532cdf"
  }
];
export function applyDecember30Updates(articles) {
 for (const u of updates) {
  const a=articles.find(a=>a.slug===u.slug); if(!a)throw Error(u.slug);
  a.update=(a.update?a.update+'\n\n':'')+'2026-12-30：'+u.text;
  a.updated='2026-12-30';
  a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;
  a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;
  a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;
  a.extraSourceLabel='本次核實的預設分支差異';
 }
 const mesh=articles.find(a=>a.slug==='meshy-3d-agent');mesh.outputs+=' 託管工具產生的模型也應保存為本機檔案，回報實際路徑；角色動作先核對骨架與功能相容性。';
 const nb=articles.find(a=>a.slug==='nb3-pixel-character-craft');nb.process+=' 想做有生活動作的寵物時，道具指南另有自由設計、真實尺寸、姿勢圖、字母像素編修與補腿流程；每一步需看圖再繼續。';
}

