const updates=[
  {
    "slug": "ui-ux-pro-max",
    "skillPath": ".claude/skills/ui-ux-pro-max/SKILL.md",
    "text": "補強律師、美髮沙龍、攝影師、非營利組織、咖啡店與保險等常用需求詞，減少被當成一般產品而套錯設計方向。例如輸入 photographer website，應能找到攝影工作室的版型建議。插件清單改為正確宣告既有 23 種技術棧與支援平台，這部分是資訊修正，不能說新添 23 種能力。沿用 Python／Node 與助手，無新增必要生圖費。",
    "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
    "head": "336a501bafa5d34c3d91f39b45d35636d410252b",
    "previous": "6ee57c6a2942d0ab868b022229f5a20c306e9f9a"
  },
  {
    "slug": "comfyui-mcp",
    "skillPath": "plugin/skills/panel-node-pack-sync/SKILL.md",
    "text": "1.3.1 讓面板 Claude 代理使用專用指令，不再載入個人的全域 Skills、CLAUDE.md、hooks 或跨次檔案記憶；代理／雲端連線環境與 MCP 伺服器仍可用，依賴 apiKeyHelper 的登入則不適用。瀏覽器存不了已開啟工作流時，可透過 ComfyUI 本身路線儲存，但只在磁碟內容未被外部改動時覆寫，且不建立新檔。例如同事剛修改流程，應先拒絕覆蓋。Registry 1.3.0 被標記，作者仍建議較新的 git 副本；不宣稱商店已核准或本站驗證安裝簽章。沿用 ComfyUI／模型／助手，無新增必要生成 API。",
    "repo": "artokun/comfyui-mcp",
    "head": "47710c5125d72de6b8d4300e3003116e3f0a2e75",
    "previous": "83482c2f8ea96d0a48503e4cf0c0c2d3725d255f"
  },
  {
    "slug": "scenario-skills",
    "skillPath": "skills/dcc/photoshop/scenario-photoshop-expert/SKILL.md",
    "text": "0.65.0 納入七個 Photoshop 專家流程：合成、局部生成修改、遊戲美術、主視覺、產品模型展示及放大修復，由總入口分流。例如把自有包裝圖貼上產品照，再保留可編輯圖層交付；生成修改透過 Scenario 外掛與本機 MCP。工具路線要求 macOS、Photoshop 2026／2027 與 Python／Pillow，向量 Logo 另需 SVG renderer；Photoshop 訂閱、Scenario 生成 CU 與助手另計。作者說外掛柔邊遮罩可能超出原選取區，outside_check 也不會抓到，需另看遮罩與修邊。作者測試的版本與覆蓋範圍不一，不等於本站驗證全部流程。另修正共享 Blender 動作的 slot、重複推入動畫層與修改後圖片的 FBX 匯出。",
    "repo": "scenario-labs/skills",
    "head": "eaa21d2a976c3e9e8c8829e257c4af29e0e09c64",
    "previous": "550c237cf5d3173353da4969da77b83d689cc005"
  },
  {
    "slug": "arjun-blender-skills",
    "skillPath": ".claude/skills/blender-director/SKILL.md",
    "text": "2.2.0 新增一指令安裝方式、19 項核心製作技能的精簡包與自選子集，另設完整／精簡 ZIP 發布流程，方便只做道具或小場景的人減少安裝內容。總數仍是 95 項，不是又多出 19 項能力；Meshy 技能此次只改版本識別，沒有新生成能力。需原有 Blender、uv、Python 與 MCP addon，Meshy 如有使用仍需帳號與生成費。本誌只核對文件及差異，沒有執行安裝器或更新本機技能。",
    "repo": "arjun988/blender-skills",
    "head": "a681018a9acf664e9e0d3a23f4581aa7e774fae0",
    "previous": "357fc8f940ecebb71ded65d114c1f4b8ee115c26"
  },
  {
    "slug": "pixelcore",
    "skillPath": "skills/pixelcore/SKILL.md",
    "text": "0.4.0 把煙霧、水、火、碎裂、群體、人物與動物、車輛和俯視遊戲等常用機制整理成可組合的引擎工具，也可不開瀏覽器先產生場景預覽。例如做會冒煙、有倒影與人群的像素車站，讓共同風場驅動不同物件。這是有遷移成本的更新：舊人物、繩索與粒子 API 多處改名或拆檔，錯誤選項會直接報錯；專案自己的 engine 副本不會自動更新，應按升級表逐項比較畫面。循環模擬的接合可能短暫重影，俯視遊戲目前只有單一地板高度。沿用 Node 22+、Chrome／Chromium、WebGL2，影片另需 FFmpeg，無必要付費生成服務；作者效能數據不是本站測試。",
    "repo": "xikhar/pixelcore",
    "head": "d136d716ee02b6f2df9df9ccdcaea386108ba0e3",
    "previous": "8c77ab403d5a7bcc9e23e34b65d0e24f82d043ac"
  },
  {
    "slug": "geomeshy",
    "skillPath": "SKILL.md",
    "text": "新增本機 GeoMeshy Studio，可跟看助手建模、保存版本、同鏡頭比較、分支與試調參數；鎖住的零件若被改動，該版會留在歷史但不成為目前版本。新增 1,188 個程式生成 PBR 材質，可試套、調比例並把配方帶進 GLB。例如比較同一把盾牌的乾木與苔木版本，再請助手只改邊框。Studio 可讀外部 GLB／glTF／OBJ／STL／FBX，但外部檔目前僅檢視，無版本／品質報告／匯出，骨架動畫也不播放。官方安裝包不需 Rust／Node，仍未簽章；自行建置 Studio 需 Rust 與 Node 22+。不需付費 3D 生成 API；助手費與儲存空間另計。材質在曲面投射交界會斷紋，beauty／OBJ 只顯示平均色，不能把不同預覽當相同成果。",
    "repo": "LucasLuchetta/GeoMeshy",
    "head": "768e60556d993fe4c73654ce45ce9b436d0ba829",
    "previous": "e8dbc00cc58ccf3a44dd7138e48ce168caa5fc31"
  },
  {
    "slug": "nb3-pixel-character-craft",
    "skillPath": "SKILL.md",
    "text": "儲存庫改名為 nb3-pixel-craft，原角色入口保留；V3.1 整合角色、換裝、單件道具／動物與整個場景四類技能。新增 64×64 共 56 格的分層換裝、坐下喝茶與家具定位，以及可換日夜光、水煙動態和行走地面的程序場景。例如同一位 NPC 換圍裙、坐上椅子並拿杯子，不必每套衣服重畫整個角色。基本紙娃娃、範例道具與 Heron Mill 場景可不呼叫生圖；要自訂生成衣服或圖像時仍需外部服務。各子流程需求不同：紙娃娃 Python 3.9+／Pillow／NumPy／SciPy；完整程序場景 Blender 5.2、Python 3.12／Numba，測試影片另需 Node 22／Chrome。新授權明確排除 docs/home/game/ 及 in_a_game.gif 的遊戲畫面，保留所有權利；本站沒有複製它們，原 CC0 寵物圖仍保留。沿用原 slug 和 12 月 24 日首次收錄日期，不當新項目重發。",
    "repo": "cayden970207/nb3-pixel-craft",
    "head": "af3cc9f5c3aa6b920475b4426ad8853eef532cdf",
    "previous": "519beae0b306bdc26e19b371b8ad16fd8456d641"
  }
];
export function applyDecember28Updates(articles){
 for(const u of updates){const a=articles.find(a=>a.slug===u.slug);if(!a)throw Error(u.slug);a.repo=u.repo;a.update=(a.update?a.update+'\n\n':'')+'2026-12-28：'+u.text;a.updated='2026-12-28';a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;a.extraSourceLabel='本次核實的預設分支差異';}

 const arjun=articles.find(a=>a.slug==='arjun-blender-skills');arjun.kind='95 項 Skill 合集';
 const px=articles.find(a=>a.slug==='pixelcore');
 px.process='先把題材拆成形狀、表面、材質、光線與運動，再選擇引擎的煙水、人物、群體、車輛等工具。用預覽與固定影格反覆比對畫面；循環另外查接縫，遊戲則查碰撞與操作。0.4.0 舊專案需對照 API 升級表遷移，不會因更新 Skill 就自動替換自己的 engine。';
 px.requirements='觀看需支援 WebGL2 的瀏覽器；製作工具列 Node 22+、Chrome／Chromium，MP4／GIF 另需 FFmpeg，沒有時可輸出 PNG 影格。無 npm 套件依賴。新 preview 可不開瀏覽器先畫預覽，但不代表全部捕捉和遊戲檢查都不需瀏覽器；本站未逐平台執行。';
 const geo=articles.find(a=>a.slug==='geomeshy');
 geo.process+=' Studio 路線先同意追蹤專案，再跟看具名零件與版本；可鎖零件、同鏡頭比較、試調值與材質，確認後才保留。寫給助手的要求會等待對方透過 MCP 領取，不會自己喚起助手。';
 geo.requirements='CLI 主路線需 Rust stable／Cargo；CPU 可做固定視角圖。新增 Studio 官方安裝包內含引擎，Windows／Linux 文件不需另裝 Rust 或 Node，但包未簽章，本站未安裝或驗證。自行建置 Studio 需 Rust 與 Node 22+；beauty 整景渲染另需 Chrome／Edge。早前獨立 CPU 神經重建實驗仍需 Python／PyTorch 等，與核心程序建模分開。';
 geo.outputs+=' 新增 Studio 版本、分支比較與帶程序 PBR 材質的 GLB；PBR 材質庫與 bake 是不同路線，bake／build_skin 目前忽略 TEXTURES，曲面投射仍可能有接縫。外部模型在 Studio 只可檢視，不能套用內建專案的所有編修與匯出能力。';
 const nb=articles.find(a=>a.slug==='nb3-pixel-character-craft');nb.name='NB3 Pixel Craft';nb.kind='四項 Skill 合集';nb.title='從角色與換裝，到會動的像素場景';nb.short='角色、換裝、道具與生活場景';
 nb.dek='四類技能共用尺寸與視角：製作角色、衣物圖層、道具及可行走場景；程式範例可不生圖，自訂生成另計費。';
 nb.intro='NB3 Pixel Craft 原本以人形與四足寵物的多方向動作表為主，現在把角色、換裝、道具與整個場景放在同一套流程。可以從現成身體疊衣服，讓人物坐下喝茶，或用 Blender／程式建立有日夜、水與煙的等距場景。程序範例不必呼叫生圖；需要新繪製表面或衣物時才另接圖像服務。';
 nb.process='先按需求選四類入口：完整角色與四足寵物沿用姿勢卡流程；換裝把一個身體的衣物拆成獨立圖層，必須逐姿勢檢查。道具與小動物可用程序或生圖後拆格；整景則分可重新打光的程序場景與平面生成圖，不混作同一張可換光場景。所有成果要放進實際場景看比例、腳底、椅子座面與遮擋，再看動作接縫；數字檢查不能取代審圖。';
 nb.requirements='各子技能分開準備：角色工具用 Python／Pillow／NumPy／uv；紙娃娃文件列 Python 3.9+／Pillow／NumPy／SciPy；完整程序道具或場景用 Blender 5.2、Python 3.12／Numba，場景測試與影片另需 Node 22／Chrome。生成路線需可接受參考圖的 Nano Banana 3 或相應服務；紙娃娃範例提供 ToAPIs 路線。基本程式範例可不需金鑰，本站未安裝測試。';
 nb.costs='程式與文件採 MIT；角色 mannequins/、samples/ 及各姊妹技能依自身 LICENSE 分開標示 CC0 美術。新聲明明確排除 docs/home/game/ 和換裝 samples/in_a_game.gif：遊戲畫面保留所有權利。程式身體、範例衣服、道具與場景可不付生圖費；新衣物、平面生成圖與角色重試依服務額度計費，先算張數與當次價格。助手、Blender 運算與人工修正另計；舊 starters 的再散布範圍仍應查清。';
 nb.outputs='角色透明 PNG 精靈表、方向與品質資料，換裝衣物層／動作 JSON，道具 PNG 與錨點；程序場景另有網頁、深度及可行走地面資料，供對應引擎整合。紙娃娃目前沒有躺姿，原角色睡覺動作不能直接套成換裝版。';
 const scenario=articles.find(a=>a.slug==='scenario-skills');scenario.process+=' Photoshop 專家家族另有合成、局部生成、主視覺、產品展示、遊戲美術與放大修復流程；在原稿副本操作、保留圖層，再檢查遮罩和交付色域。';scenario.requirements+=' Photoshop 家族要求 macOS、Photoshop 2026／2027、Python／Pillow，生成另需 Scenario MCP 或 Photoshop 外掛的本機伺服器；不是 Windows 通用自動化承諾。';scenario.costs+=' Photoshop 訂閱與本機助手另計，純本機腳本不一定消耗 Scenario CU，生成與修復等雲端步驟則需逐段報價。';
}

