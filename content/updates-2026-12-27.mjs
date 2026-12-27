const updates=[
  {
    "slug": "ui-ux-pro-max",
    "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
    "skillPath": ".claude/skills/ui-ux-pro-max/SKILL.md",
    "text": "搜尋 online store、shoe store 等需求不再容易誤套藥局規範；例如服飾商店會先找電商設計。品牌提案 HTML 也會正確顯示名稱中的 &、引號與角括號。附帶 ui-styling 指南補上 Tailwind v4 必須明確載入設定的步驟，避免自訂品牌色或字體沒有生效；Windsurf／OpenCode 全域技能路徑另有修正。沿用 Python／Node；查詢與修正無新增必要生圖費，選用 Logo 服務照原方案計費。",
    "head": "6ee57c6a2942d0ab868b022229f5a20c306e9f9a",
    "previous": "91feba57786a35c2b397ce060ed9075f0179b447"
  },
  {
    "slug": "scenario-skills",
    "repo": "scenario-labs/skills",
    "skillPath": "skills/scenario-game-assets/SKILL.md",
    "text": "遊戲素材流程把生成、去背與放大的費用分開估算；後段尚無輸入時只列歷史成本估值，不能拿假素材 ID 詢價，也不為了問價先花錢試做。訓練預算不自動涵蓋訓練後的生成。Blender 烘焙會先處理法線再重用投射選擇，材質 ID 顏色跨次保持一致；FBX 內嵌貼圖使用目前修改或新烘焙的像素，避免輸出舊貼圖。例如遊戲盾牌改色後，交付檔應保留最新版本。Scenario 雲端生成與訓練仍計費；本機 Blender 工具沿用原環境，本誌未執行生成或烘焙。",
    "head": "550c237cf5d3173353da4969da77b83d689cc005",
    "previous": "208936255772598e9e64f83a5f6873ea882c474f"
  },
  {
    "slug": "comfyui-mcp",
    "repo": "artokun/comfyui-mcp",
    "skillPath": "plugin/skills/panel-node-pack-sync/SKILL.md",
    "text": "本次主要是安裝資訊修正：作者明說面板 1.3.0 仍在 Comfy Registry 審查，當時已核准的 0.15.188 過舊，文件暫建議 git 路線；已安裝 1.3.0 可保留，舊 Manager 副本則先檢查重複安裝。README 也區分免另裝 Node 的桌面程式與需 Node 的終端路線。這不是新生圖功能，亦不代表本誌驗證過安裝檔、簽章或商店核准；模型、GPU 與助手仍沿原方案。",
    "head": "83482c2f8ea96d0a48503e4cf0c0c2d3725d255f",
    "previous": "cdf9658183596e781719949a051b3e7e2ebae2c6"
  },
  {
    "slug": "diagram-design",
    "repo": "cathrynlavery/diagram-design",
    "skillPath": "skills/diagram-design/SKILL.md",
    "text": "2.6.284–2.6.286 修正 Windows 舊式終端顯示非英文匯出路徑時中斷，以及 draw.io 標籤裡 div、p、li 前的換行遺失；例如中文資料夾中的多行流程標籤比較不會擠成一行。另新增 Claude Desktop 可上傳的 Skill ZIP 發布流程，方便不使用終端的人。沒有新增圖表種類；沿用助手，SVG 匯出工具仍依原 Python／瀏覽器需求，無新增必要付費生成 API。",
    "head": "987b52658a9dd4f1677a9fdd44c26c41d259bda4",
    "previous": "aadb0331b392a43329d6bae45f5976e22a519a24"
  },
  {
    "slug": "blender-agent-skills",
    "repo": "EL4CTEO/blender-skills",
    "skillPath": "skills/blender-core/SKILL.md",
    "text": "2.1.3 集中修正交付可靠性：連續烘焙多個動畫不再過早移除約束或互相帶入姿勢，循環檢查改按世界座標量距；lightmap UV 打包保留原本手工 UV。另修正縮放／鏡像物件上的尺寸與法線、重複建立材質，以及透明 EXR、批次相機選擇和匯出副檔名。例如角色有轉向根骨時，可減少烘焙後臀部路徑偏移。需 Blender 5.2 LTS／5.3 與助手，無新增必要生成 API；這些是文件與修補核對，非本站執行結果。",
    "head": "d26a1324ab74b5e1b952b1f7d5e776231d3aae8e",
    "previous": "04fbfe6f4e93a9c9df623144e4ba64e43645a58b"
  },
  {
    "slug": "arjun-blender-skills",
    "repo": "arjun988/blender-skills",
    "skillPath": ".claude/skills/blender-director/SKILL.md",
    "text": "2.0／2.1 文件把跨平台 MCP 啟動改為直接使用 uvx，補 Muse、Antigravity 等助手路徑，並修正 director 重複的 role 欄位與 Meshy 任務分流。README 現列 95 項；Meshy SKILL 在前次基線其實已存在，本次不能把它說成全新能力，2.1 的主要變化也是文件網站。適合原本卡在 macOS／Linux 的 cmd 啟動設定者。沿用 Blender、uv、Python 與 MCP addon；Meshy 生成另需帳號／API 費，文件支援列表不等於本誌逐一測試。",
    "head": "357fc8f940ecebb71ded65d114c1f4b8ee115c26",
    "previous": "7b6c2b12b00c9774d4e504f785db32ce9761f250"
  },
  {
    "slug": "impeccable",
    "repo": "pbakaus/impeccable",
    "skillPath": ".agents/skills/impeccable/SKILL.md",
    "text": "介面批評改用淺白文字交付全部查核後的問題，同一修法牽涉多處時合併列出位置；有阻斷或重大問題時，即使分數高也不能標成 Good。另補完整長頁截圖與問題框、Windows ARM 使用隨附 x64 引擎，以及手機上長確認問題改在完整面板顯示。例如檢查結帳頁時，不能一面指出送出按鈕失效，一面宣稱整體良好。這些為目前 main 的流程／實作更新，不宣稱每個已安裝版本皆已發布；沿用助手、瀏覽器與原服務費用。",
    "head": "6e7765487e0753ba4ac7fd9cd8af6b6086e7d78a",
    "previous": "baf94cc174f06237455ae511b7c0fff5ee38390f"
  },
  {
    "slug": "emil-animation",
    "repo": "emilkowalski/skills",
    "skillPath": "skills/emil-design-eng/SKILL.md",
    "text": "六項動畫技能整併成兩個主要入口：新增單一動態改由 emil-design-eng 處理；已有動態則由 improve-animations 分成檢視、總體檢查、找機會、刪減、中途打斷與效能六種用途。舊 animate、review-animations 等名稱已有遷移說明，不是又多出六種效果。另修正 Expo／Reanimated 4 按壓範例，以及以手指最後一段移動判斷甩動和反向取消；例如抽屜快滑出去又拉回時，應跟上最新方向。沿用網頁或 Expo 環境與助手，無新增必要生圖 API；本站未更新本機 Skills。",
    "head": "3ee2f065beba5b627beba0217d79d17b9c2a8423",
    "previous": "82d613b20ae1ef6e8c1951232d8f8edabf784f95"
  },
  {
    "slug": "sprite-stacking",
    "repo": "danielwh2/ply2d",
    "skillPath": "skills/sprite-stacking/SKILL.md",
    "text": "本次有會影響舊專案的朝向修正：GLB、OBJ、VOX 與四面圖雕刻曾被鏡像或前後顛倒，若自行補過 mirrorX 或轉角，要按 README 升級說明移除補償；PNG 切片不受此項影響。Aseprite 匯入保留連結格自己的位置、透明度及圖層透明度，tilemap 圖層則明確拒絕；另修正 GLB 稀疏資料／線性色彩、Unity 旋轉方向和重疊點選。例如角色道具原本靠轉 180 度才正面朝前，更新後要重新核對。沿用 Node／瀏覽器及選用 Python，不需付費生成 API；舊 0.1.1 效能數據不能當成本次測試。",
    "head": "ff25a42226608bbe260a7e44b9a68554c56145b4",
    "previous": "d375859b6950fd9b33c91dbf69a991bbf1e4a784"
  },
  {
    "slug": "blender-anything",
    "repo": "TiElixir/blender-anything",
    "skillPath": "skills/blender-anything/SKILL.md",
    "text": "修正以兩個同朝向平面間距校準掃描比例的計算，並在參考面不平行或距離為零時拒絕誤用；多視角量測也改成不受場景離世界原點遠近影響。例如用上下兩層層板的已知 60 公分間距定比例時，不應因兩面都朝上就算錯。仍須清楚重疊影格與可靠尺寸，不能把修正當成實拍精度保證。沿用 Blender、Python／NumPy／SciPy／Pillow 和 FFmpeg，無新增必要生成費；本站只查閱修補與作者測試，未執行候選。",
    "head": "04adc9f1490c1af231711d3dea0bd6f707900f00",
    "previous": "6b7f37916a9d6ca59ec1fb385ed9f99f24a19459"
  }
];
export function applyDecember27Updates(articles){
 for(const u of updates){const a=articles.find(a=>a.slug===u.slug);if(!a)throw Error(u.slug);a.update=(a.update?a.update+'\n\n':'')+'2026-12-27：'+u.text;a.updated='2026-12-27';a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;a.extraSourceLabel='本次核實的預設分支差異';}
 const emil=articles.find(a=>a.slug==='emil-animation');
 emil.process='單一動態交由 emil-design-eng 決定是否需要動、使用 CSS／WAAPI 或 Motion，以及進退場節奏；多物件由 choreograph 協調。已有動態改由 improve-animations 的 review、audit、find、remove、interrupt、performance 六種用途處理；選單不必反覆排隊，拖曳中途反向也應接得住。原 animate 等六項入口已整併，舊名稱請看更新說明。';
 const arjun=articles.find(a=>a.slug==='arjun-blender-skills');arjun.process=arjun.process.replace('94 種技能','95 項技能').replace('188 種','190 份獨立技能');arjun.requirements=arjun.requirements.replace('94 種技能','95 項技能');
 const comfy=articles.find(a=>a.slug==='comfyui-mcp');comfy.requirements='需要可用的 ComfyUI、模型與相容助手。桌面程式路線需已登入的本機助手，作者說無須另裝 Node；終端／MCP 路線需要 Node 22.14+（22.x）或 24+，不支援 Node 23。面板目前仍須注意 Registry 審查與重複副本，依來源最新狀態設定；本站未安裝或驗證發行檔。';
}

