const updates=[
  [
    "ui-ux-pro-max",
    "nextlevelbuilder/ui-ux-pro-max-skill",
    "品牌展示頁現在會收齊 PNG、JPEG、WebP 樣張，包含大寫副檔名，並按真正圖片格式內嵌；原先 Pro 模型回傳 JPEG 時可能完全無法產生展示頁。例如把名片與信封樣張整理成一頁，不再漏掉 JPG。Three.js 滑鼠座標也扣除畫布偏移，改善有頁首、側欄或捲動時點錯物件。另修正全域安裝的助手偵測。沿用 Python／Node 與助手；生成新樣張仍依原供應商計費，整理既有圖片不需新生圖。"
  ],
  [
    "comfyui-mcp",
    "artokun/comfyui-mcp",
    "1.2.0–1.2.6 改善渲染期間的連線與更新：重啟會等待排隊工作，更新中輸入的聊天訊息會保留，遠端 Ollama 位址與連接埠也沿用面板設定。例如長片正在渲染時，不因橋接程式更新而切斷工作；遠端電腦的 Ollama 模型不會被本機渲染任意卸載。LTX-2.3 圖轉片／文轉片套件改用 fp8，作者記錄下載約 47GB、以 32GB 顯卡測試；長片分塊重疊也有修正。這是指定套件的條件，不是所有工作流的最低需求。LTX-2 模型採其 Community License，不能當 Apache-2.0。RunPod 雲端 GPU 與磁碟另計，切回本機不代表雲端停止計費；本站沒有啟動服務。"
  ],
  [
    "threejs-skills",
    "CloudAI-X/threejs-skills",
    "18 項指南縮短整理後，補回完整物理指南並細化 r188 的陰影接觸感與 WebGPU 範例。AO 現在說明半徑、強度、去雜訊與獨立前置渲染的設定；WebGPU 大型點粒子示例也改成圓形。例如小型產品展示頁可逐項調整接縫陰影，避免照抄參數後看不出效果。這是指引與範例更新，沒有新增渲染引擎；仍需對應 Three.js／瀏覽器，去雜訊可能增加手機成本，不強制付費 API。"
  ],
  [
    "impeccable",
    "pbakaus/impeccable",
    "World Builder 更明確要求使用者先在選擇頁選定視覺方向，才開始寫實作；首次使用也先問用途，已關閉選擇器的人不會一直被催選。例如先比較品牌頁的三個方向，再決定要做哪一個。更新設定時會保留使用者改寫的舊 taste 區塊，避免把自己的美術準則移除。Journeys 改善跨站前的詢問、接手時停止、PR 流程的可見權限與未檢查問題的回報。屬 main 核實內容，發行渠道可能較晚；原有助手方案與 Journeys 帳號／額度條件另計，本站沒有更新本機 Skill。"
  ],
  [
    "pixelbolt",
    "skulitom/Pixelbolt",
    "main 新增 pack，把任何繪圖工具產出的等尺寸 PNG 影格整理成遊戲交付檔；符合編輯配方上限時可保留可修改配方，較大的場景則原樣打包，不能假定都能再次當配方編輯。例如把自繪的角色走路格整理成圖集與動畫，不必先重畫成 Pixelbolt 指令。另修正 30fps 下 33／34／33 毫秒的姿態取樣，並增加水面反射、手繪瓦片與受燈光影響的角色／地面，修整持杖落地和四肢。沿用 Node 20+，無必要付費生成 API；實際選項以安裝版本為準，本站未執行。"
  ],
  [
    "geomeshy",
    "LucasLuchetta/GeoMeshy",
    "新增遊戲資產工具組：以具名物件、材質、倒角、管線與旋轉剖面搭建飛船、建築或岩石；GLB 依物件分節點、依材質分區，方便引擎綁定材質。例如同一艘飛船的木殼與金屬框可分別指定著色器。新增 look 局部預覽、MCP preview_model 圖片回饋、CPU photo 靜幀與旋轉 GIF，並修正組裝後的擺位與局部鏡頭。這套資產工具不匯出 UV，可用頂點色或三平面材質；photo 是兩次反彈的展示渲染，作者與 Blender 的速度比較不代表通用效能。沿用 Rust stable／Cargo、CPU，無必要 Blender、GPU 或付費生成服務。"
  ],
  [
    "blender-procedural-animation",
    "remi-kailli/blender-procedural-animation-skill",
    "2.0.0 改以一個可見組件由同一負責者從形狀做到材質與動作，先在正式品質驗證最難的約三秒與最久停留鏡頭，再延伸整部片；2.0.1 另補蜂鳥作品展示。例如產品變形短片先確認轉變中途的形體和材質，再花時間渲染全部鏡頭。新增可續跑組裝／渲染／編碼、共用時間與 GPU 鎖等製作腳本；批准的階段會保存檔案指紋。需 Blender、Python、FFmpeg；有機形變路線可需要 CUDA 與相容顯卡，參考圖／貼圖生成視可用服務另計。這是製作流程升級，不能保證寫實品質；media 作品及品牌仍保留權利，本站只連結、不轉載。"
  ]
];
const heads={"nextlevelbuilder/ui-ux-pro-max-skill":{"head":"96cb393334889490f551333ebbc0257852df712e","previous":"dfb47a4fd6861a50da10e1591ea78d74fe583e1b"},"artokun/comfyui-mcp":{"head":"3e6e1b4dc1e642e224c3a2059caa34da29eb207a","previous":"f613f898ad8663979f221c3092f5e7402d6ca1ba"},"CloudAI-X/threejs-skills":{"head":"9dd1234d3a3bbc23be6d0d46bce63c2962b940c6","previous":"208aaaf983468db1eb9d110ad3cb53afbd0039eb"},"pbakaus/impeccable":{"head":"a6ee310ec2cd7dd51334d47a111dd25fc38ecdef","previous":"e5dff61ece40654c2c8e7eb0b8149eab3c3b25f7"},"skulitom/Pixelbolt":{"head":"52a6db5ecc1006b28f80c9070fc44cd557b077e3","previous":"44357f5ed80ace13b0c2bdcb5688fe55fae615b5"},"LucasLuchetta/GeoMeshy":{"head":"a3cc02a5839785d5409f3fa5f007ed69c4df4364","previous":"38ff42145ff72d4821a12252e272355d6f30512b"},"remi-kailli/blender-procedural-animation-skill":{"head":"9b2e81e5ea792014863746883b634b0b67514812","previous":"0b13fe9cdc30b79fc08aee9e1c29b2e395c67ede"}};
const paths={"nextlevelbuilder/ui-ux-pro-max-skill":".claude/skills/design/SKILL.md","artokun/comfyui-mcp":"plugin/skills/ltxv2-video/SKILL.md","CloudAI-X/threejs-skills":"skills/threejs-postprocessing/SKILL.md","pbakaus/impeccable":".agents/skills/impeccable/SKILL.md","skulitom/Pixelbolt":"skills/pixelbolt-pixel-art/SKILL.md","LucasLuchetta/GeoMeshy":"SKILL.md","remi-kailli/blender-procedural-animation-skill":"skills/procedural-blender-animation/SKILL.md"};
export function applyDecember24Updates(articles){for(const [slug,repo,text] of updates){const a=articles.find(a=>a.slug===slug||a.repo===repo);if(!a)throw Error(repo);const h=heads[repo];a.update=(a.update?a.update+'\n\n':'')+'2026-12-24：'+text;a.updated='2026-12-24';a.source='https://github.com/'+repo+'/blob/'+h.head+'/README.md';a.skill='https://github.com/'+repo+'/blob/'+h.head+'/'+paths[repo];a.extraSource='https://github.com/'+repo+'/compare/'+h.previous+'...'+h.head;a.extraSourceLabel='本次核實的預設分支差異';}
const a=articles.find(a=>a.slug==='blender-procedural-animation');a.process='先整理用途、參考圖與可觀察的品質條件，再依可見組件分工，讓形狀、材質和動作一起調整。先做整體粗模與共用時間，驗證最難片段和最久停留鏡頭，品質足夠才延伸完整片。每個正式鏡頭重新組裝、檢查，再用可續跑腳本渲染與編碼；短片可合併部分關卡，獨立審查仍另有要求。';a.authorExample='https://github.com/'+a.repo+'/blob/'+heads[a.repo].head+'/README.md#results-the-colibri-film';}

