const updates=[
  {
    "slug": "ui-ux-pro-max",
    "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
    "text": "中文字型現在先尊重明示的繁簡字形，再依地區預設，例如 zh-Hans-TW 不再因 TW 就改成繁體。Logo 批次會使用指定產業及品牌首字母，不再一律科技業與 U；適合替麵包店或展覽品牌比較草案。風格預覽也修正圓角區間、陰影文字與淺色／霓虹色按鈕的可讀性；搜尋接受 #abc 短色碼，並避免把供電商誤當電商。更新 CLI 只刷新原先已安裝的助手。沿用 Python／Node，查詢與預覽無新增必要生圖費；選用 Logo 生成仍依原供應商計費，本站未呼叫或更新本機 Skills。",
    "head": "91feba57786a35c2b397ce060ed9075f0179b447",
    "previous": "26c1ca9b3fe6dd9fc50f51f924ee179800bd9444",
    "skillPath": ".claude/skills/ui-ux-pro-max/SKILL.md"
  },
  {
    "slug": "comfyui-mcp",
    "repo": "artokun/comfyui-mcp",
    "text": "CHANGELOG 正式列出 1.2.7／1.3.0。代理重啟、停止或換助手時，訊息會被回答、重送或留在聊天中；已開始執行的動作若中斷，會先提示檢查，不自動重做。連到遠端 ComfyUI 或自訂模型服務時，帳號憑證與金鑰只送至本機、啟動時指定、輸入金鑰時綁定或面板確認等允許地址；轉址不帶著聊天與憑證跑到另一個站點，OpenRouter 金鑰只送到其正式地址。例如工作室換 GPU 主機後，舊地址可能需要重新確認。面板更新也遵循 Manager 的結果、說清待完成步驟，停用副本不再阻礙更新。需原 ComfyUI／Node 環境，雲端 GPU、模型與助手依原方案另計；本次核實文件與實作差異，未實測服務。",
    "head": "cdf9658183596e781719949a051b3e7e2ebae2c6",
    "previous": "2e111599a720c1b14fb2f5aaa4e6eebccc8fde10",
    "skillPath": "plugin/skills/panel-node-pack-sync/SKILL.md"
  },
  {
    "slug": "impeccable",
    "repo": "pbakaus/impeccable",
    "text": "4.13.21 已由 beta 標記轉為 stable。介面批評流程要求依頁面和視窗尺寸量測幾何與視覺對齊；只有裁切圖在原尺寸確實看得到偏差才列問題，若抓到登入頁或其他狀態，要明說未量到目標。例如檢查卡片按鈕時，可減少把字型視覺重心造成的偏差當錯誤。Codex 另補素材製作、成品審查、動態審查、人工修改套用和設計文件等五個角色設定，這是工作流程與交付補齊，非新增生圖模型。沿用助手與瀏覽器／引擎條件，額外素材服務仍按原方案計費；本站沒有安裝或執行候選。",
    "head": "baf94cc174f06237455ae511b7c0fff5ee38390f",
    "previous": "dfc1d237aa85aace4f0a0b5d3dfd14a41626803a",
    "skillPath": ".agents/skills/impeccable/SKILL.md"
  },
  {
    "slug": "pixelbolt",
    "repo": "skulitom/Pixelbolt",
    "text": "main 的繪畫指南加入最後一輪：把成品最弱的三處重新畫過，人物先看姿勢輪廓、統一光源並保留辨識細節；適合讓角色草稿進入交付前再做一次有目的的修整。pack 對十格以上動畫的格名改補零，例如 walk-0 改為 walk-00；重打包後，遊戲若依舊格名取圖也要一起調整。這些變更仍列 Unreleased，作者偏好評比不是本站測試，也不保證已安裝版本有同樣行為。沿用 Node 20+；自畫路線需 Python／Node 繪圖，無新增必要付費生成 API。",
    "head": "9d4958ff6f5b300ccd9130df03f629a7a1b28d57",
    "previous": "2257fa208f8ec7b274079b9325b6f5ab553b7715",
    "skillPath": "skills/pixelbolt-pixel-art/SKILL.md"
  },
  {
    "slug": "geomeshy",
    "repo": "LucasLuchetta/GeoMeshy",
    "text": "新增自動 UV 展開、貼圖烘焙與隱藏面移除，讓遊戲道具把凹槽、木紋、鉚釘等細節留在貼圖，主要輪廓保留真實幾何。例如盾牌可分低面數交付版與 build_high 細節版，輸出帶顏色、環境遮蔽與切線法線貼圖的 GLB，再看 UV 重疊、拉伸、密度和未投射細節報告。全程走 CPU，不必 Blender 或付費 3D 生成 API；仍需 Rust／Cargo，beauty 預覽沿用 Chrome／Edge。法線貼圖不改輪廓；目前每模型一組圖集、不烘焙骨架蒙皮或金屬／粗糙／發光通道。隱藏面移除會留下開口，只適合最後遊戲最佳化，列印或會展露內部的動作須另處理。作者盾牌面數比較是範例，本站未執行。",
    "head": "e8dbc00cc58ccf3a44dd7138e48ce168caa5fc31",
    "previous": "860dfed9517946c7d7080fddbef5c928d38d93b9",
    "skillPath": "SKILL.md"
  }
];
export function applyDecember26Updates(articles){
for(const u of updates){const a=articles.find(a=>a.slug===u.slug);if(!a)throw Error(u.slug);a.update=(a.update?a.update+'\n\n':'')+'2026-12-26：'+u.text;a.updated='2026-12-26';a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;a.extraSourceLabel='本次核實的預設分支差異';}
const g=articles.find(a=>a.slug==='geomeshy');
g.process+=' 遊戲資產先區分輪廓幾何、法線細節與平面顏色，再做 UV 與烘焙；查看貼圖後核對 UV 和投射報告。隱藏面只在不再做列印、布林運算或會露出內部的動作時最後處理。';
g.outputs+=' 選用 bake 另輸出帶 UV／貼圖的 GLB、顏色／環境遮蔽／法線 PNG、UV 圖與烘焙 JSON；普通 build 匯出仍沿用頂點色，不能混為同一路線。';
}

