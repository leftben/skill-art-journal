const updates=[
  {
    "slug": "diagram-design",
    "repo": "cathrynlavery/diagram-design",
    "skillPath": "skills/diagram-design/SKILL.md",
    "text": "2.6.307–308 修正 Excalidraw 匯入判斷：兩條分支合流到同一節點時，不再推薦樹狀圖，避免把有共同終點的流程誤畫成樹。例：兩種付款方式回到同一張訂單，應保留合流關係。Windows 若 python3 開啟 Store 或選錯版本，改用目前環境的 Python 3.10+；也更清楚區分隨技能工具與只在完整 checkout 內的檢查器。沿用原匯出需求，沒有新增必要生圖 API。",
    "head": "d11bed3ec1e1da14d7c35999b493090a4f28f69a",
    "previous": "faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f"
  },
  {
    "slug": "brand-identity",
    "repo": "fatihaydost/brand-identity-skill",
    "skillPath": "skills/brand-identity/SKILL.md",
    "text": "1.2.0 修正混合品牌方向後沿用舊選擇的問題：重新 mix 會回到請你挑方向，避免直接交出前一套規範。uv 執行忽略本機設定，快取就緒標記另依 Python 次版本分開，降低換環境後誤判已準備好的情形。例：把 A 的標誌與 B 的色盤混成 C，先重選再產規範。作者另記錄 Linux 上 Antigravity／Gemini 端到端流程；Codex、Gemini CLI、Cursor 仍不能視為已完整驗證。Python、瀏覽器、字體網路與助手成本照舊；新增翻譯本身不算新設計能力。",
    "head": "8a8a2f818549cb9e09fe66b4cd2b93d5639da261",
    "previous": "c739c97957aee03556157b6f157655c39ca00dd2"
  },
  {
    "slug": "meshy-3d-agent",
    "repo": "meshy-dev/meshy-3d-agent",
    "skillPath": "skills/meshy-3d-generation/SKILL.md",
    "text": "main 的 Unreleased 指南將預設低面數模型明確改稱 Meshy T3（meshy-t3），取代 T3 Preview；目標上限由 15,000 四邊面／30,000 三角面提高到 25,000／50,000，這仍是目標數而非保證硬上限。指定舊 Preview 仍沿用其舊限制。例：遊戲道具要 40,000 三角面時應明說三角拓樸；需要手指骨架的人形仍按指南選 T2.5。報價需看當次 meshy-t3 欄，不可沿用 Preview 價格；減面與重新生成另耗點，既有 T3 任務需按指南以保存的 GLB 接續。本站未呼叫服務，也不把 main 文件修改說成新版本已發行。",
    "head": "2c29f0ef687e6b98d90709db36605dd71b285cdb",
    "previous": "c0d087f9167dcb032f9c33b4b91941ac6b3c351d"
  },
  {
    "slug": "sprite-stacking",
    "repo": "danielwh2/ply2d",
    "skillPath": "skills/sprite-stacking/SKILL.md",
    "text": "Aseprite 匯入會在解碼前拒絕小數或 NaN 影格索引，連同既有負值與超範圍檢查，避免取到不明確的影格。例：要第二格時明確給整數索引 1，不能用 0.5 要求半格。這是讀檔正確性修正，沒有新增畫風、動畫或生圖能力；Node／瀏覽器與原製圖成本照舊。",
    "head": "70de36a5e48c97b619a8cf1b4d3a7777ab1007bf",
    "previous": "ff25a42226608bbe260a7e44b9a68554c56145b4"
  },
  {
    "slug": "pixelbolt",
    "repo": "skulitom/Pixelbolt",
    "skillPath": "skills/pixelbolt-pixel-art/SKILL.md",
    "text": "作者發布 0.28.0，把先前只在 main 的 pixelbolt/draw、短回覆、pack 檢查圖與離線繪圖工具納入版本說明；可在一支 Node 腳本畫明暗、使用預設與動畫時鐘，再輸出 PNG、APNG、GIF 或圖集。例：畫會發光的像素金幣，APNG 保留半透明與時長，GIF 仍有調色盤限制。11 格以上的打包影格會補零，重新輸出後需確認遊戲引用；campfire 預設換圖，既存配方不自動變更。已知限制包括鏡像角色從左側出畫會缺半邊，以及部分命名／混合資料夾會漏掉或合併動畫；各動畫用獨立拉丁字母資料夾和編號檔，檢查回報。這是可用版本銜接，無須生圖 API；本站未安裝更新或執行。",
    "head": "8e0a6eb52b024c501671c8efcbe6bccac9435ed8",
    "previous": "0406093d900252b07b54ba6039fe59b30faca155"
  },
  {
    "slug": "geomeshy",
    "repo": "LucasLuchetta/GeoMeshy",
    "skillPath": "SKILL.md",
    "text": "0.2.2–0.2.3 路線加入把材質庫的顏色、凹凸、粗糙度、金屬與發光烘進 UV atlas；原文「bake 忽略 TEXTURES」已失效，build_skin 仍忽略。靜態場景可另烘天空、燈與反彈光，輸出 HDR 光照圖及預乘光線 GLB；會動的部件不適合烘死，材質凹凸不會改變光照解算。另有拉丁字母實體文字、CPU studio 展示燈與 clear 折射材質；GLB 用 KHR_materials_transmission 表示透明，其他渲染可能仍畫實體。例：拉麵店招牌與櫃檯材質先烘圖，再檢查 UV 密度與靜態燈光。Studio 可僅貼 PNG／JPEG 提新模型要求，但仍需助手領取並建模，非 Studio 自動照片轉 3D。沿用 Rust／CPU 與助手成本，沒有必要付費生圖。",
    "head": "a72c1ddba5db963e8ca17c445781795b555b83f4",
    "previous": "beed6f052a77d2a7e6a4c8393c46b05ee5066e56"
  },
  {
    "slug": "nb3-pixel-character-craft",
    "repo": "cayden970207/nb3-pixel-craft",
    "skillPath": "skills/nb3-pixel-scene-craft/SKILL.md",
    "text": "場景 V7.2 將第三路線整理為八步：故事、可行走灰模、各類物件的母版標準、全景設計、先完成一角，再逐區延伸、加光與生命、最後檢查；前五步各需選擇確認。新增 scene_tools 的 audit 檢查遮擋碎片與幾乎看不見角色的位置，light 從白天調成夕陽／夜間並加入燈池。例：公園先統一長椅與樹籬，再用角色檢查坐姿和遮擋。需 Python／NumPy／SciPy／Pillow 及生成路線圖像服務；作者新估住宅花園約 85 張、大公園 95–150 張，只是案例估計，先查當次價格。八步順序尚未完整從頭驗證，陰影不會跟著調色轉動，深度與步行網格仍無通用成品產生器。新遊戲示例保留權利，不複製，沿用已核實 CC0 寵物圖。",
    "head": "0e0ce2b01c8095f0ec8cfdb01ba5df137273cf13",
    "previous": "532beffb69c577d1834813aa3d137dec07f5605c"
  },
  {
    "slug": "wet-pixels",
    "repo": "DeadInternetStudios/wet-pixels",
    "skillPath": "skills/pixel/SKILL.md",
    "text": "修正舊 Aseprite 檔逐格時長為 0 時的匯入：改讀檔頭舊式 speed 欄，保留有明確時長的影格；兩處都無有效時間仍拒絕。例：舊角色檔使用全域 90ms、某格另為 115ms，可維持原本節奏。doctor 也把預載舞台與 live 等附加檔納入缺漏檢查；房間教學改指向實際產生的 room.json。這是相容性與診斷修正，沒有新增燈光或生成模型；Python／Godot 分工與成本不變。",
    "head": "68471a99ae86a81ebef5d671bae8ee5d6cd2933c",
    "previous": "43d41088d260bf9024a34468a14c3b249dafde9c"
  }
];
export function applyJanuary1Updates(articles){
 for(const u of updates){
  const a=articles.find(a=>a.slug===u.slug);if(!a)throw Error(u.slug);
  a.update=(a.update?a.update+'\n\n':'')+'2027-01-01：'+u.text;a.updated='2027-01-01';
  a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;
  a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;
  a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;a.extraSourceLabel='本次核實的預設分支差異';
 }
 const brand=articles.find(a=>a.slug==='brand-identity');
 brand.requirements='可寫程式並看圖的助手、Python 3.10+、Chromium 系瀏覽器與 Google Fonts 網路存取；建議用 uv，首次會下載 Python 套件。作者記錄 Claude Code 與 Linux Antigravity／Gemini 端到端測試；Codex、Gemini CLI、Cursor 能讀取同一技能，但尚未完整驗證。';
 const px=articles.find(a=>a.slug==='pixelbolt');
 px.process=px.process.replace('main 的 pixelbolt/draw','0.28.0 的 pixelbolt/draw').replace('npm 0.27.0 不含所有 main 新介面','0.27.0 仍應用 pack 讀取自畫 PNG，0.28.0 才納入上述新介面');
 const geo=articles.find(a=>a.slug==='geomeshy');
 geo.outputs=geo.outputs.replace('PBR 材質庫與 bake 是不同路線，bake／build_skin 目前忽略 TEXTURES，曲面投射仍可能有接縫。','bake 現可將 TEXTURES 材質庫烘入 atlas，build_skin 仍忽略；曲面投射與 UV 密度仍需檢查。');
 geo.outputs+=' 新版另可輸出 ORM／發光圖、HDR 靜態光照圖和預乘光線 GLB；HDR 與預乘光線檔不能當成可自由換燈的相同結果。';
}

