const updates=[
  [
    "ui-ux-pro-max",
    "nextlevelbuilder/ui-ux-pro-max-skill",
    "設計資料檔缺少、空白或無法讀取時，搜尋與設計系統產生器現在會明確失敗，避免悄悄交付缺資料的配色和字體建議。例如整理品牌頁的視覺規範時，能知道 styles 或 typography 資料沒讀到。組合套件的預先信任範圍改為隨附的三個 MCP 伺服器，React 指引另有維護修正。屬資料完整性與設定修補，沒有新增畫風；沿用 Python／Node，無新增必要付費服務。"
  ],
  [
    "comfyui-mcp",
    "artokun/comfyui-mcp",
    "桌面程式 0.1.0 的 main 實作改善安裝與更新失敗的復原，Windows 更新會先保留舊程式副本；新版啟動失敗也能回到原代理版本。新增 Windows 簽章製作與驗證流程，但新檔案仍可能出現系統提示。例如渲染工作室可讓常駐小程式管理既有 ComfyUI 代理，而不是每次手動處理終端。CHANGELOG 仍列 Unreleased，不能據此保證所有下載檔已發布或本站驗過簽章。仍需 ComfyUI 與相應硬體，助手、模型授權及雲端 GPU 費用依原路線另計。"
  ],
  [
    "pixel2motion",
    "nolangz/pixel2motion",
    "已完成的標誌動畫新增可選音效與短品牌音流程，按最終畫面安排時間，HTML 預設靜音，MP4 可沿用同一混音。例如讓標誌落定時接一個短促聲響，交付前分開試聽各聲部。Codex 路線明確使用 Sound 插件生成音軌；未提供時需先加入插件，產出是錄音、不附 MIDI 樂譜。需原有 Python／瀏覽器，影片與音訊整理另備 FFmpeg；Sound 的可用額度與費用依方案。其他 host 有不同本機流程，不能把它當 Codex 的替代路線；本站未生成或播放音訊。"
  ],
  [
    "impeccable",
    "pbakaus/impeccable",
    "靜態 HTML 檢查開始依 CSS cascade layer 的順序判斷真正生效的樣式，再比較選擇器權重；一般規則與 important 的層級方向也分開處理。例如網站用了多層設計系統，較不會把已被覆蓋的文字顏色當成畫面結果；import-only 層級與 revert-layer 仍有已列明限制。Journeys 終端回放補上頁名、螢幕閱讀器內容、搜尋的控制與原始留言，並可讀取有提供的操作後畫面；清空的舊 taste 區塊也視為使用者編輯而保留。main 已核實，發行可能較晚；助手與 Journeys 帳號／額度條件沿用，無新增必需生圖 API。"
  ],
  [
    "meshy-3d-agent",
    "meshy-dev/meshy-3d-agent",
    "新增從影片擷取人物動作、四足動物綁骨與人形手指骨架的操作指南。例如讓已綁骨的人物模仿自己拍的揮手片，或替站立的狗模型接動作庫。影片轉動作只適用雙足，輸出 GLB 骨架；影片需 2–60 秒、最多 200MB，按秒計點，應先估算所需片段。四足只能接對應四足動作庫，不能接文字或影片生成的動作。手指要在綁骨時選用，且模型須三角拓樸；改選要重新付費綁骨。另有較低成本的綁骨前檢查，需核對貼圖、四肢與面數。需 Meshy MCP 或 CLI 1.1.1+ 與帳號，CLI 依 Pro 以上方案，雲端工作另用點數；本站未呼叫。"
  ],
  [
    "pixelbolt",
    "skulitom/Pixelbolt",
    "0.27.0 改變建議創作路線：能執行腳本的助手先用自己的 Python／Node 畫 PNG，再由 Pixelbolt pack 成圖集、GIF 和 Godot 檔；配方留給只用 MCP、需要可編輯配方或既有特效預設的需求。更重要的是移除 forms 自動上色與 sculpt 體塊人物，以及相關角色樣本，12 月 23 日介紹的這兩條路線已不適用。例如自畫一隻飛鳥的每格，再統一打包；煙霧預設也改善爆炸後的形狀與濃淡。豐富色彩畫面可直接打包 GIF，不代表能完整轉回受限配方。沿用 Node 20+，無必要付費生成 API；作者偏好評比不是本站測試，未執行候選。"
  ],
  [
    "geomeshy",
    "LucasLuchetta/GeoMeshy",
    "新增不經 Blender 的完整場景渲染：在 Rhai 宣告鏡頭、彩繪地面、植被、材質與燈光，可用已知點對齊參考圖視角，再擺放物件。例如用一張城堡構圖安排黃昏地景和火把。beauty 的整景路線需要 Chrome 或 Edge；預設 CPU，也可選 GPU，原 build／render 不讀 SCENE。另有獨立 toon-advanced CPU 風格，提供三段明暗和輪廓／遮擋線，不修改幾何、GLB 材質或即時檢視器；vary 可把參數變化排成比較圖。沿用 Rust stable／Cargo，無必要付費生成服務；作者速度宣稱不作通用效能保證。"
  ],
  [
    "blender-procedural-animation",
    "remi-kailli/blender-procedural-animation-skill",
    "2.1.0 強化角色動作：先做 2–3 秒手勢，逐格檢查手臂長度與關節再擴成全片；以少量關鍵姿勢的關節旋轉為主，拉伸和自動彈簧不再默認。例如吉祥物甩繩時，由手帶動繩索，檢查半影格接觸、彎曲和切鏡連續，避免手臂忽長忽短。渲染中逐鏡檢查，曝光或字幕問題可在後期修正；新 Octet 展示另有明確案例限制，不能拿舊例程當新片完整來源。需 Blender／Python／FFmpeg 與原路線硬體；參考圖或音訊另依可用服務計費。本次只核實文字、沒有執行、生成或播放影片音訊，作者 media 仍只連結。"
  ]
];
const heads={"nextlevelbuilder/ui-ux-pro-max-skill":{"head":"26c1ca9b3fe6dd9fc50f51f924ee179800bd9444","previous":"96cb393334889490f551333ebbc0257852df712e"},"artokun/comfyui-mcp":{"head":"2e111599a720c1b14fb2f5aaa4e6eebccc8fde10","previous":"3e6e1b4dc1e642e224c3a2059caa34da29eb207a"},"nolangz/pixel2motion":{"head":"ac0077c429d44b415ad16fe8ab463f892d00d413","previous":"79e1304f1e6f8bebcb89ea31ca014c4ff0964d4c"},"pbakaus/impeccable":{"head":"dfc1d237aa85aace4f0a0b5d3dfd14a41626803a","previous":"a6ee310ec2cd7dd51334d47a111dd25fc38ecdef"},"meshy-dev/meshy-3d-agent":{"head":"4192b43b6410d367fa3ae28b97c95fa11652357c","previous":"781d4fb579173cb2c47f136924f0292cfbd10fc1"},"skulitom/Pixelbolt":{"head":"2257fa208f8ec7b274079b9325b6f5ab553b7715","previous":"52a6db5ecc1006b28f80c9070fc44cd557b077e3"},"LucasLuchetta/GeoMeshy":{"head":"860dfed9517946c7d7080fddbef5c928d38d93b9","previous":"a3cc02a5839785d5409f3fa5f007ed69c4df4364"},"remi-kailli/blender-procedural-animation-skill":{"head":"16b6356e1cfce6bfeaebd9803567fe7d3910c2fa","previous":"9b2e81e5ea792014863746883b634b0b67514812"}};
const paths={"TiElixir/blender-anything":"skills/blender-anything/SKILL.md","nextlevelbuilder/ui-ux-pro-max-skill":".claude/skills/ui-ux-pro-max/SKILL.md","artokun/comfyui-mcp":"plugin/skills/ltxv2-video/SKILL.md","nolangz/pixel2motion":"SKILL.md","pbakaus/impeccable":".agents/skills/impeccable/SKILL.md","meshy-dev/meshy-3d-agent":"skills/meshy-3d-generation/SKILL.md","skulitom/Pixelbolt":"skills/pixelbolt-pixel-art/SKILL.md","LucasLuchetta/GeoMeshy":"SKILL.md","remi-kailli/blender-procedural-animation-skill":"skills/procedural-blender-animation/SKILL.md"};
export function applyDecember25Updates(articles){for(const [slug,repo,text] of updates){const a=articles.find(a=>a.slug===slug);if(!a)throw Error(slug);const h=heads[repo];a.update=(a.update?a.update+'\n\n':'')+'2026-12-25：'+text;a.updated='2026-12-25';a.source='https://github.com/'+repo+'/blob/'+h.head+'/README.md';a.skill='https://github.com/'+repo+'/blob/'+h.head+'/'+paths[repo];a.extraSource='https://github.com/'+repo+'/compare/'+h.previous+'...'+h.head;a.extraSourceLabel='本次核實的預設分支差異';}
const p=articles.find(a=>a.slug==='pixelbolt');Object.assign(p,{"title":"自畫像素影格，或用特效配方，再整理成遊戲素材","short":"像素創作、特效配方與影格打包","dek":"可先自行繪圖後打包，也能調整既有模擬特效與配方，輸出圖集、GIF 與引擎檔。","intro":"Pixelbolt 目前有兩條主要路線：用 Python／Node 自畫像素影格，再統一打包；或使用既有特效、物理模擬與 JSON 配方反覆修改。角色、圖示和場景可先自由繪製，營火、煙霧或魔法則可從現有預設開始。0.27.0 已移除 forms 與 sculpt，舊版自動上色／體塊人物方法不再適用。","process":"先確認要自由繪製，還是使用現有預設、模擬或配方。自畫路線保存等尺寸 PNG，逐輪看圖修改後 pack；配方路線保留 JSON 並檢查接觸表、色盤、時間與動畫名稱。最後核對圖集、GIF 與引擎檔；大圖可原樣打包，但不保證能轉成完整可編輯配方。","outputs":"PNG、spritesheet／atlas JSON、APNG、GIF、Godot 檔與影片影格；使用配方路線另保留可編輯 JSON，自畫路線保留原程式及 PNG。SVG 輸出是像素方格，不等於一般向量插畫。"});
const g=articles.find(a=>a.slug==='geomeshy');g.requirements+=' 12 月 25 日新增的 SCENE／beauty 整景路線另需 Chrome 或 Edge，可用預設 CPU 或選 GPU。';
const m=articles.find(a=>a.slug==='pixel2motion');m.requirements+=' 選用聲音時，Codex 需 Sound 插件，混音與 MP4 另備 FFmpeg。';m.costs+=' 可選聲音的 Sound 額度與費用依方案另計。';
const b=articles.find(a=>a.slug==='blender-procedural-animation');b.authorExample='https://github.com/'+b.repo+'/blob/'+heads[b.repo].head+'/README.md#results';
}

