const updates=[
  {
    "slug": "remotion",
    "repo": "remotion-dev/skills",
    "skillPath": "skills/remotion-best-practices/SKILL.md",
    "text": "4.0.553 更新工作流範本，並補入 Remotion License。授權指南可透過官方 MCP 或瀏覽器協助檢視方案、結帳與團隊成員，但必須先取得使用者同意，並非自動購買服務。例：公司想批量製作產品短片，先確認用途、人數與適用授權，再製作。個人與符合免費條件的小組可免費使用；超出條件的企業須另取得公司授權，5.0 的條件仍應另查。助手、渲染與外部素材費另計，沒有新增免費雲端生成額度。",
    "head": "82b4a2d87e24bab5384976b91a8aa2ed3da4162a",
    "previous": "f5a5c35113cc558a1cadb5c2c1201adbdba368e3"
  },
  {
    "slug": "scenario-skills",
    "repo": "scenario-labs/skills",
    "skillPath": "skills/scenario-comic-creator/SKILL.md",
    "text": "漫畫裝訂流程會拒絕書本資料夾之外的頁面，以及副檔名雖是 PNG、實際卻是過期下載錯誤訊息的檔案；舊清單若跨資料夾引用，需先把頁面複製進書本目錄。檢查與只輸出 CBZ 也需要 Pillow，並修正不同子目錄同名頁面在灰階或平面化時混成一頁。例：整理兩章都叫 page01.png 的漫畫時，頁面不應互相覆蓋。預算改逐頁算試稿與一次重畫，試稿與正式品質各自 dry run；Python／Pillow／PDF 工具、Scenario 帳號與逐段生成費仍需準備，沒有承諾短漫畫一小時完成。",
    "head": "e873613a66c4571f9619fea4b524a8c266913867",
    "previous": "97d5988ceb54d6d29fce919bb1e3b199cd93c7f8"
  },
  {
    "slug": "diagram-design",
    "repo": "cathrynlavery/diagram-design",
    "skillPath": "skills/diagram-design/SKILL.md",
    "text": "2.6.296–306 加入 Unit Grid 的 punch card 變體，以同一圓面積尺度呈現數量，附淺、深與完整範例及資料標籤檢查。例如用一週七天乘上時段，呈現來客量，不必把圓半徑誤當數量。可選用 Noto Serif SC 顯示簡體中文，未選時不增加字體載入；這不代表新增繁中文字型。PNG 匯出可明確指定已裝 Chrome／Edge 的 channel，另改善 SVG／PDF 匯出、長標籤與顏色檢查。沿用 Python，點陣／PDF 路線仍需 Playwright 與瀏覽器；沒有新增必要生圖 API。",
    "head": "faa9d4fdd6a57736fa5061c33e97e0e6ce86b16f",
    "previous": "023cd7ad047b234c92ce11c769406301f55d9db1"
  },
  {
    "slug": "blender-agent-skills",
    "repo": "EL4CTEO/blender-skills",
    "skillPath": "skills/blender-video-editing/SKILL.md",
    "text": "2.1.4 將資料夾內的編號影格按自然數字排序，例如 frame2 會在 frame10 前，避免剪輯順序跳動。環境報告可用 BAS_SKIP_GPU=1 略過 GPU 列舉，避開部分無介面機器的原生崩潰；材質槽警告也說明只看來源面。安裝器則保留更新失敗前的技能，並避免目標資料夾連到來源 checkout 時刪掉來源。這是剪輯順序、相容性與更新保護改善，沒有增加技能數或新畫風；沿用 Blender、Python 與助手成本。本站未執行安裝器或更新本機技能。",
    "head": "b41afe28b202d88502666979493aaf093e3fccef",
    "previous": "d26a1324ab74b5e1b952b1f7d5e776231d3aae8e"
  },
  {
    "slug": "meshy-3d-agent",
    "repo": "meshy-dev/meshy-3d-agent",
    "skillPath": "skills/meshy-3d-printing/SKILL.md",
    "text": "1.3.0 讓沒有終端機、但有列出相應 hosted 工具的環境，也能先按列印尺寸免費檢查，再只對 error／unknown 修復並重查；仍失敗就停止。多色 3MF 走獨立顏色流程，有終端機時仍走 CLI；例：先查 80 mm 公仔薄壁，再決定是否花點數修復。多步驟先看 plan_job，不可把不可行方案中的零值當免費。Cursor 外掛加入 hosted MCP，舊手動連線可能需去重。CLI 最低改為 1.2.0；Free 帳號也可能建立任務，依請求決定是否需升級，下載仍可能受方案或次數限制。升級拒絕只停止該步及其依賴，不丟棄任務；生成、修復與後製按實際方案／點數計費。",
    "head": "c0d087f9167dcb032f9c33b4b91941ac6b3c351d",
    "previous": "b2668e28e6ccc54407e91f781bb887301bb9cb68"
  },
  {
    "slug": "geomeshy",
    "repo": "LucasLuchetta/GeoMeshy",
    "skillPath": "SKILL.md",
    "text": "新增以 MakeHuman CC0 人體為底的角色流程：依自己的參考圖校正尺度，調身形、縫衣與布料、安排手握道具，再以同尺度輪廓與局部比對修正；支援 51 種表情與 GLB 變形，Studio 可疊參考、調身體與顏色。例：從自有角色三視圖做穿毛衣的人物，再逐輪修臉與衣服比例，並非一次還原。新增 CPU anime 舞台與無聲分鏡短片，MP4 需 FFmpeg；1080×1920 每格約需 3.5 GB，記憶體不足要減並行。火焰效果不隨 GLB／OBJ／STL 匯出，燈與火焰不投影、影片沒有動態模糊；衣褶仍保留製作姿勢。沿用 Rust 或 Studio、助手與本機運算，沒有必要的付費 3D 生成 API。追蹤版本也保存所需 Rhai 模組，改善日後重建。",
    "head": "beed6f052a77d2a7e6a4c8393c46b05ee5066e56",
    "previous": "768e60556d993fe4c73654ce45ce9b436d0ba829"
  },
  {
    "slug": "nb3-pixel-character-craft",
    "repo": "cayden970207/nb3-pixel-craft",
    "skillPath": "skills/nb3-pixel-scene-craft/SKILL.md",
    "text": "場景新增第三條路線：先決定能走、坐下與遮擋人的空間，再用互相重疊的 384×216 像素視窗逐區繪製地面，會動或遮人的物件分層，小物直接畫進完成場景。輸入與參考都放大七倍，生成前後檢查格線，以遮罩放回並檢查是否切邊；例：先做圖書館走道與座位，再逐區補書櫃及桌上小物。需要 Python 與圖像模型服務，作者案例每張約 US$0.025 屬歷史說明，應先確認張數與當次價格。夜景範例是白天圖調色加燈，不代表可重新打光的 3D 場景。新展示與 game/ 圖片保留權利，本站不複製，沿用原有已核對的 CC0 寵物圖。",
    "head": "532beffb69c577d1834813aa3d137dec07f5605c",
    "previous": "4735224b41d8a8e888bca3c7c32e063b5e872add"
  }
];
export function applyDecember31Updates(articles) {
 for(const u of updates){
  const a=articles.find(a=>a.slug===u.slug);if(!a)throw Error(u.slug);
  a.update=(a.update?a.update+'\n\n':'')+'2026-12-31：'+u.text;a.updated='2026-12-31';
  a.source=`https://github.com/${u.repo}/blob/${u.head}/README.md`;
  a.skill=`https://github.com/${u.repo}/blob/${u.head}/${u.skillPath}`;
  a.extraSource=`https://github.com/${u.repo}/compare/${u.previous}...${u.head}`;a.extraSourceLabel='本次核實的預設分支差異';
 }
 const mesh=articles.find(a=>a.slug==='meshy-3d-agent');
 mesh.costs='技能採 MIT；Free 帳號透過瀏覽器登入也可能建立 CLI 任務，是否能執行或保存檔案依該請求、模型與方案判定，不能一概說要 Pro 才能生成。生成、修復與後製仍依服務耗點；檔案下載可能計次或需升級。免費列印檢查及本機準備不代表整條流程免費，助手與硬體另計。';
 const geo=articles.find(a=>a.slug==='geomeshy');geo.process+=' 人形角色先用內建人體與縫衣工具，校正自有參考圖的高度和輪廓，再迭代形體與服裝；以數值和同尺度圖共同檢查。';
 geo.outputs+=' 新人形路線可交付骨架、權重及表情變形；CPU anime 舞台可輸出靜態圖或無聲分鏡短片，舞台火焰等效果不等於引擎可用的 GLB 效果。';
 const nb=articles.find(a=>a.slug==='nb3-pixel-character-craft');nb.process+=' 場景另有逐視窗繪製的平面路線，先定空間與互動物件，再分波完成地面、分層物件和小物，生成前後都檢查像素格線。';
}

