const updates={
  "garden-skills": {
    "path": "skills/sound-studio/SKILL.md",
    "text": "新增 Sound Studio 0.1.0，把音效製作、找素材、混音與交付放在同一流程：29 種配方、12 種內建樂器，可做遊戲提示音、轉場聲與循環環境音，並附響度測量、授權台帳和離線 A/B 試聽頁。motion-showreel 0.2.2 可選用它供應擬音，再按既有時間軸放置。例如替十秒產品動畫做按鈕聲和收尾音，先試聽再交片。核心需 Python、FFmpeg，合成另需 NumPy；Surge XT／SFZ 樂器選用，無必要生成 API。外部音檔依各來源條款核對；量測只能證明規格，聲音好不好仍需人聽。"
  },
  "ui-ux-pro-max": {
    "path": ".claude/skills/ui-ux-pro-max/SKILL.md",
    "text": "設計稽核修正鍵盤焦點檢查：隱藏、停用或關閉對話框內無法取得焦點的元件會略過，再檢查最多 25 個真正能聚焦的元件。例如手機版藏起桌機導覽時，較不會誤報那些連結缺少焦點框。這是既有檢查準確度修補，未新增視覺生成能力；沿用 Node 與瀏覽器稽核環境，無新增必要服務成本，本站未執行候選。"
  },
  "scenario-skills": {
    "path": "skills/scenario-mangaka/SKILL.md",
    "text": "合集新增日式漫畫層 Mangaka，補上右至左閱讀、網點、效果線、四格與逐格檢查；漫畫核心也加入先確認故事、角色與版面，再局部修圖的流程。例如做自己的八頁冒險漫畫，先鎖角色設定，再逐格查閱讀順序和道具連續性。另新增 14 項 After Effects 專家 Skill，涵蓋動畫、合成、字體、綁定、3D 與交付：需合法 After Effects 26.x／27.0、Python 與腳本連線，保留可修改工程；本機工具不必花 Scenario 生成點數。HappyWan Films 指南則處理 15–45 秒單次影片，作者指出長段仍可能丟失物件；模型規格與費用必須查即時 schema／報價。試玩廣告擴至十一網路與換皮流程，檢查不等於平台核准。生成漫畫、影片與素材仍需 Scenario 帳號／MCP 及點數，本站未呼叫服務。"
  },
  "diagram-design": {
    "path": "skills/diagram-design/SKILL.md",
    "text": "2.6.247–2.6.249 修正三個實際問題：PlantUML 兩條並列無向關係不再誤判成循環；沒有 width／height 的獨立 SVG 會依 viewBox 補上尺寸，方便桌面軟體縮放；幾何檢查也會追蹤由父層繼承的箭頭。例：把同兩個部門間的「審核」與「擁有」關係匯出成 SVG，較不會收到假的循環警告或尺寸空白。沿用 Python／瀏覽器工具，PNG 另需 Playwright Chromium；無新增必要生圖費用，本站核對原始修補未執行。"
  },
  "mengto-illustration": {
    "path": "agent-skills/game-development/animated-pixel-backgrounds/SKILL.md",
    "text": "新增 Halcyon 三份像素遊戲 Skill：翻滾／招架／反擊與體力的遊戲循環、Canvas 上的 WebGL2 波紋／泛光，以及雨、倒影、常春藤與閃電背景，均附可開啟的程式範例。例如先做可招架的一對一戰鬥，再用拾取職業時的牆面波紋與雨夜背景增加回饋。另有 Ashwyrm 三份角色指南，將分離模型裝到 HumGen 骨架、轉移 25 組動作並烘焙圍巾／腰帶布料。像素範例是程式繪圖，無強制生圖 API；角色路線另需 Blender、合適骨架／素材與可能付費的 HumGen、Tripo／圖像服務，各段來源與動作授權仍須核對。這是合集 main 的新增內容，非本站實測或所有子技能的獨立星數。"
  },
  "aseprite-ai-artist": {
    "path": "skills/draw/SKILL.md",
    "text": "0.9.0 新增 Pi 助手支援，把原有十四項像素工作流程、命令、MCP 與兩項 hooks 接入 Pi；可僅配置伺服器，圖片工具以 direct 方式傳回，讓助手看得到畫面。例如原本用 Pi 的遊戲作者可在同一助手裡畫角色、查看 Aseprite 畫布並逐步修整。這是宿主相容性擴充，繪圖能力沿用原工具；仍需 Aseprite、Node 與相容助手，Aseprite 授權及模型用量另計。作者核對 Pi 1.10.0，本站未安裝或執行。"
  },
  "impeccable": {
    "path": "skill/SKILL.src.md",
    "text": "main 改善實際介面檢查與資料同意流程：對齊量測略過焦點框，可限範圍檢查；Chrome 側邊欄按分頁管理，另支援更多本機無頭瀏覽器擷取。新設計首次向 World Builder 取方向前才詢問使用統計，安裝／更新不再問；拒絕統計仍可取設計方向，每日更新檢查獨立控制。舊 uploads 命令移除，上傳類別改於工作現場詢問並與帳號綁定；登入不等於同意上傳。例如評論作品集時，可先確認截圖是否留在本機，再選分享。另修正 Windows 命令值處理並移除可由 context 注入的自主／子代理指令。需原助手、瀏覽器與專案環境，遠端方案另計；擴充 manifest 為 1.5.2，核對 main 不代表各商店或 npm 已同步，本站未改本機設定。"
  },
  "shader-art-coding": {
    "path": "skills/shader-art-coding/SKILL.md",
    "text": "新增 347 組可修改 GLSL 的前後對照與離線展示器，README 精選 24 組動態研究；可從效果查到函式，再保存含相依函式的單一 image pass。例如比較同一片樹葉加風前後的變形，修改幅度後用固定鏡頭、時間和解析度量測。指南更明確要求先修最大可見問題、換角度或時間挑戰修正，再報中位數與 p95 影格時間。重要限制：展示器裡的多通道／世界案例是單 pass 改編，原生主程式才保留緩衝與模擬行為。需 Python 與 WebGL2 瀏覽器，效能視 GPU，無必要付費生成 API；本站未跑 shader。"
  },
  "pixelbolt": {
    "path": "skills/pixelbolt-pixel-art/SKILL.md",
    "text": "main 把像素動畫接到遊戲交付：破碎事件可觸發一次性碎片，火焰活動單向驅動煙霧，瓦片場景依種子散布石頭／灌木；動作軌跡可附腳步接觸與距離播放資料，輸出影片另留事件時間。Paper2D 匯出新增隨附 Unreal 匯入器、插槽與雜湊清單。例如走路角色落腳時冒塵，或窗戶破裂時放出碎片，仍應在遊戲中檢查接觸和時間。也修正筆畫寬度、轉動輪廓與小數位移穩定性，避免把平滑圖集格子誤當像素。核心需 Node 20+／瀏覽器，Paper2D 另需合法 Unreal Editor 與 Python 外掛；不強制生圖 API。這是 main 能力，未確認所有發行介面同步，本站未執行。"
  },
  "geomeshy": {
    "path": "SKILL.md",
    "text": "main 大幅擴充原生程序角色工具：骨架圖連續表面、臉部與手、局部雕刻、表面細化／修補、布料和毛髮，加入四權重蒙皮、IK 與 glTF 骨架動畫匯出，並提供依任務查工具的入口。例如先用程序骨架建立角色，再固定視角檢查臉與關節，輸出動作 GLB；仍不是一句話保證完成人物。另新增獨立 CPU 單圖轉角色實驗，需 Python 3.12、PyTorch／TripoSR 等模型下載、Rust 連結器與較多記憶體，涉及第三方模型條款，與不需模型的 Rust／Rhai 主流程分開。實驗只用一個穿衣表面，手指與臉部控制有限，隱藏背面是推估；離散檢查不能保證影格之間無穿模。本站未執行，原生主路線仍無必要付費生成 API。"
  }
};
const heads={"ConardLi/garden-skills":{"head":"bd5d426380cf7cded41104f271a819be55c6068b","old":"9830193567905aa7102716c6b38c0702949c974d"},"nextlevelbuilder/ui-ux-pro-max-skill":{"head":"dc798091282c826f85948d65968ac75492e62b9d","old":"a1f412b4217817b7a6425351b3e8611aa1c4489e"},"scenario-labs/skills":{"head":"b5d7b8b3167f424d88a8d95e16bfd0eb3f84394e","old":"a0dcdb3e8fddec61804d28351c930729b98ea398"},"cathrynlavery/diagram-design":{"head":"049fc8b58d4063bf6727c540805edfcf9fe1ad44","old":"bf8074d0449c4a1a959053a9362a2de6feb064c2"},"MengTo/Skills":{"head":"f83641b8d988b3fb63e20365fd3d47d9cb29dbb7","old":"cca600cf28d1787f155074d1e623317a72bfe113"},"with-pebbly/aseprite-ai-artist":{"head":"7f8e757722e84277f645aeae34e5425f48683ca2","old":"cd1bd2fa812b7bd2bdfb02c90462d986a33745f8"},"rossark0/rossark-motion-skill":{"head":"a64ec1782915f14fd8c31ee08df1d2574d81b0d1","old":"9b20964e32f07f8ac7e2948cd175746fa4a7712f"},"pbakaus/impeccable":{"head":"8bffc9d223d0f884d443320bd5276353df083354","old":"d5d8b7526ed8818e8715ae446ed60dc3d949c900"},"emilkowalski/skills":{"head":"8660acef2380863cd8a6f40febd208e4f396d0d2","old":"8191efe18fc813cc77854c0b7dc10960d18130fa"},"pasqualevitiello/plotter":{"head":"2cb312358c6e3718d95c811b1b02e264d3e43e00","old":"37a987bfcb8f8a692d3b51150b84446ac819fe3b"},"gokayfem/shader-skills":{"head":"c6b9cbd0deab5a3ccc1bdc62285e6c07d9669e60","old":"b57fd269565ac76c9a53acea7cf9fced1c74ba43"},"skulitom/Pixelbolt":{"head":"3d13e44d20a0119245ba4f63e7f9f9eca721d83a","old":"5caea3e79d435d3fb7af8192efeccd477e0816b5"},"LucasLuchetta/GeoMeshy":{"head":"325a84a4f7c35fc5a808183cc0ad253873faad95","old":"99a102117ec85676fd25fe1e5e764d1b3f345e11"}};
export function applyDecember14Updates(articles){for(const a of articles){const u=updates[a.slug];if(!u)continue;a.update=(a.update?a.update+"\n\n":"")+"2026-12-14："+u.text;a.updated="2026-12-14";a.source="https://github.com/"+a.repo+"/blob/"+heads[a.repo].head+"/README.md";a.skill="https://github.com/"+a.repo+"/blob/"+heads[a.repo].head+"/"+u.path;a.extraSource="https://github.com/"+a.repo+"/compare/"+heads[a.repo].old+"..."+heads[a.repo].head;a.extraSourceLabel="本次核實的預設分支差異";
if(a.slug==="impeccable")a.process=a.process.replace("62 條","63 條");
if(a.slug==="geomeshy"){a.requirements="主流程需 Rust stable 與 Cargo，首次建置需下載相依套件；CPU 可產生固定視角預覽，HTML 旋轉檢視用瀏覽器。12 月 14 日 main 加入原生角色表面、骨架動畫與修補工具。另有獨立 Python 3.12／Rust 的 CPU 神經重建實驗，需 PyTorch、模型下載與足夠 RAM，初次來源下載不等於全離線。Windows 流程有作者文件，本站未測試。";a.caveat=a.caveat.replace("加權骨架蒙皮、UV 圖集、碰撞與可玩 HTML 等仍列為後續工作；現有 HTML 是模型檢視器。","12 月 14 日 main 已加入加權骨架、glTF 動畫與實驗性帶貼圖角色；功能需分路線核對，HTML 仍主要是模型／動作檢視器，不能當成完整遊戲。");}
}}
