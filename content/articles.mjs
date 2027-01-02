import {newArticles as december3Articles} from './new-2026-12-03.mjs';
import {newArticles as december2Articles} from './new-2026-12-02.mjs';
import {newArticles as december1Articles} from './new-2026-12-01.mjs';
import {newArticles as november30Articles} from './new-2026-11-30.mjs';
import {newArticles as november26Articles} from './new-2026-11-26.mjs';
import {newArticles as november25Articles} from './new-2026-11-25.mjs';
import {newArticles as november24Articles} from './new-2026-11-24.mjs';
import {newArticles as november23Articles} from './new-2026-11-23.mjs';
import {newArticles as november20Articles} from './new-2026-11-20.mjs';
import {newArticles as november19Articles} from './new-2026-11-19.mjs';
import {newArticles as november18Articles} from './new-2026-11-18.mjs';
import {newArticles as november17Articles} from './new-2026-11-17.mjs';
import {newArticles as november16Articles} from './new-2026-11-16.mjs';
import {newArticles as november15Articles} from './new-2026-11-15.mjs';
import {newArticles as november14Articles} from './new-2026-11-14.mjs';
import {newArticles as november13Articles} from './new-2026-11-13.mjs';
import {newArticles as november12Articles} from './new-2026-11-12.mjs';
import {newArticles as november11Articles} from './new-2026-11-11.mjs';
import {newArticles as november10Articles} from './new-2026-11-10.mjs';
import {applyNovember10Updates} from './updates-2026-11-10.mjs';
import {newArticles as november9Articles} from './new-2026-11-09.mjs';
import {applyNovember9Updates} from './updates-2026-11-09.mjs';
import {newArticles as november8Articles} from './new-2026-11-08.mjs';
import {applyNovember8Updates} from './updates-2026-11-08.mjs';
import {newArticles as november7Articles} from './new-2026-11-07.mjs';
import {applyNovember7Updates,applyNovember7Corrections} from './updates-2026-11-07.mjs';
import {newArticles as november6Articles} from './new-2026-11-06.mjs';
import {applyNovember6Updates} from './updates-2026-11-06.mjs';
import {newArticles as november5Articles} from './new-2026-11-05.mjs';
import {applyNovember5Updates} from './updates-2026-11-05.mjs';
import {newArticles as november4Articles} from './new-2026-11-04.mjs';
import {applyTodayUpdates} from './updates-2026-11-04.mjs';
import {newArticles as novemberArticles} from './new-2026-11-03.mjs';
import {applyNovemberUpdates} from './updates-2026-11-03.mjs';
import {newArticles as newOctober31Articles} from './new-2026-10-31.mjs';
import {applyUpdates} from './updates-2026-10-31.mjs';
// Original Traditional Chinese editorial summaries. Repository statistics live in snapshot.json.
// Every example prompt below is an editorial suggestion, not a claimed test result.
import {newArticles} from './new-2026-10-21.mjs';
import {newArticles as todayArticles} from './new-2026-10-22.mjs';
import {newArticles as latestArticles} from './new-2026-10-23.mjs';
import {newArticles as newOctober24Articles} from './new-2026-10-24.mjs';
import {newArticles as newOctober25Articles} from './new-2026-10-25.mjs';
import {newArticles as newOctober26Articles} from './new-2026-10-26.mjs';
import {newArticles as newOctober27Articles} from './new-2026-10-27.mjs';
import {newArticles as newOctober28Articles} from './new-2026-10-28.mjs';
import {newArticles as newOctober29Articles} from './new-2026-10-29.mjs';
import {newArticles as newOctober30Articles} from './new-2026-10-30.mjs';
export const articles = [
 ...december2Articles,
 ...december1Articles,
 ...november30Articles,
 ...november26Articles,
 ...november25Articles,
 ...november24Articles,
 ...november23Articles,
 ...november20Articles,
 ...november19Articles,
 ...november18Articles,
  ...november17Articles,
 ...november16Articles,
 ...november15Articles,
 ...november14Articles,
 ...november13Articles,
 ...november12Articles,
 ...november11Articles,
 ...november10Articles,
 ...november9Articles,
 ...november8Articles,
 ...november7Articles,
  ...november6Articles,
  ...november5Articles,
  ...november4Articles,
  ...novemberArticles,
  ...newOctober31Articles,
  ...newOctober30Articles,
  ...newOctober29Articles,
  ...newOctober28Articles,
  ...newOctober27Articles,
  ...newOctober26Articles,
  ...newOctober25Articles,
  ...newOctober24Articles,
  ...latestArticles,
  ...todayArticles,
  ...newArticles,
  {
    slug:'mengto-illustration', repo:'MengTo/Skills', name:'MengTo Illustration', category:'插畫與圖解', kind:'Skill 合集', featured:true,
    title:'讓一整組插畫，像同一個人畫的', short:'一整組同畫風插畫',
    dek:'14 種 SVG 畫風，從溫暖動物到墨水速寫，讓文章、簡報與產品插圖有一致的表情。',
    image:'mengto-gouache.jpg', imageAlt:'MengTo 作者提供的顆粒粉彩動物插畫範例',
    intro:'需要的往往不只一張漂亮插畫，而是一組擺在一起仍然協調的作品。MengTo 的插畫分區把畫風整理成可重複使用的作法：配色、線條、陰影、人物姿態與構圖，都有具體規則。',
    process:'每一種風格都有三張原作者範例，以及自己的繪圖工具、配色資料與檢查流程。AI 先畫 SVG，再把圖渲染出來，對照範例修正。合集涵蓋扁平人物、等距單色、單線條、墨水速寫與顆粒粉彩等十四種路線。',
    example:'用 illustration-grainy-gouache 畫三張同畫風的小插圖：貓咪整理資料、熊邀請朋友、狐狸完成作品。保留一致配色，交付可編輯 SVG。',
    fit:'適合需要系列配圖的產品設計師、品牌編輯與插畫工作者。比起只探索單張畫面，它更適合持續維持同一套視覺語言。',
    requirements:'能寫程式並看圖的 AI agent、Node；渲染檢查另需 playwright-core 與 Chromium。',
    costs:'SVG 繪圖路線沒有必需的額外生圖 API；AI agent 用量依你的方案計算。',
    outputs:'可編輯 SVG、渲染預覽圖',
    caveat:"星數屬於整個 MengTo/Skills 合集，不是子技能各自的人氣。本篇主圖與主要介紹仍聚焦插畫分區；HTML Reel 是本次補充的合集新能力，沒有以本站主圖冒充影片成果。本站未執行候選程式。",
    source:'https://github.com/MengTo/Skills/tree/main/agent-skills/illustration',
    skill:'https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-grainy-gouache/SKILL.md',
    extraImage:'mengto-styles.jpg',
    updated:"2026-10-26",
    extraSource:"https://github.com/MengTo/Skills/blob/a45892d2fdadab75b31fb16abecc02f101b31c43/agent-skills/media/html-reel/SKILL.md",
    extraSourceLabel:"合集新增 HTML Reel",
    update:"2026-10-26：同一合集新增 HTML Reel，可把貼文、網頁或影片轉成跟隨口播的 9:16 直式短片，沿用來源字體、配色與事實，讓大字和切鏡落在說到的詞上。先做本機預覽，再透過 Fil MCP 組片；後補真人錄影時，可依實際詞語時間重新對齊。需要 Node、Python、ffmpeg、瀏覽器與 Fil；ElevenLabs 合成語音及 Fil 字幕等用量另計，螢幕錄影路線另用 DreamCut。本篇原有十四種 SVG 插畫仍在，新增的是另一項影片工作流程，未增加插畫畫風。"
  },
  {
    slug:'pixel-art-studio', repo:'Gamezxz/pixel-art-studio', name:'Pixel Art Studio', category:'像素與遊戲', kind:'單一 Skill', featured:true,
    title:'從一隻水豚，做出走路動畫', short:'會走路的像素角色',
    dek:'讓 AI 直接安排像素、檢視動作，再交付 GIF 與遊戲用精靈圖。',
    image:'pixel-capybara.gif', imageAlt:'Pixel Art Studio 原作者提供的水豚走路動畫',
    intro:'像素圖的重點，是每一格色塊都有理由。Pixel Art Studio 讓 AI 用 Python 和 Pillow 直接畫像素，再看自己的預覽、找問題、修改程式。',
    process:'除了從零繪製，它也能整理既有圖片的像素格線、透明邊緣與配色。角色動畫會以逐格圖像組成；輸出精靈圖與 JSON，便於接進遊戲流程。',
    example:'畫一隻 32×32、戴綠色圍巾的水豚，做四方向走路動畫。每個方向四格，所有動作共用同一套調色盤。',
    fit:'適合獨立遊戲、小型角色動畫與想反覆修改像素素材的人。作者示範包含水豚、史萊姆和角色動作。',
    requirements:'Python、Pillow，以及可執行程式並檢視圖片的 agent。README 主要以 Claude Code 為例，安裝路徑需配合環境調整。',
    costs:'直接繪製不需生圖 API；若採混合路線使用外部生圖，另依提供者計費。',
    outputs:'PNG、動畫 GIF、sprite sheet＋JSON',
    caveat:'目前屬小眾候選。本站沒有實測跨 agent 相容性，也沒有以此技能重做作者的動畫。',
    skill:'https://github.com/Gamezxz/pixel-art-studio/blob/main/SKILL.md'
  },
  {
    slug:'anatomy', repo:'wheresryan22/anatomy', name:'Anatomy', category:'插畫與圖解', kind:'單一 Skill', featured:true,
    title:'把機械內部，畫給人看懂', short:'看得懂的機械剖解',
    dek:'用等距插畫與互動標示，解釋真實機械、設備與複雜系統。',
    image:'anatomy-engine.webp', imageAlt:'Anatomy 原作者提供的 Raptor 引擎運作示意圖',
    intro:'引擎、管線或大型設備，常常很難只靠文字說清楚。Anatomy 專門把真實系統畫成有細節的等距插畫，讓讀者沿著結構與標籤理解它如何運作。',
    process:'它以 SVG 為主要圖形形式，並可加入 WebGL 效果與互動。最近的列印指引支援 A4 或 Letter：海報、技術圖及多頁細節版，讓螢幕上的說明也能帶到紙上。',
    example:'把咖啡機畫成等距剖解圖，標示水箱、幫浦、鍋爐與沖煮頭，說明水的行進路徑，並附一頁 A4 圖解。',
    fit:'適合科普、產品機構介紹與需要把設備原理畫清楚的人。',
    requirements:'能寫程式並檢視圖片的 agent、Node 20.10+、Chrome 或 Chromium。',
    costs:'主要成本是 agent 的使用量；是否使用其他生成服務視工作而定。',
    outputs:'互動 SVG／HTML、列印 PDF；WebGL 畫面以影像輸出',
    caveat:'機械結構仍須核對原始資料；可選的 3D 路線仍屬 beta。',
    skill:'https://github.com/wheresryan22/anatomy/blob/main/SKILL.md',
    update:'2026-10-21：較前次增加 744 星；主分支未變更。PDF 列印並非本日新增功能。'
  },
  {
    slug:'diagram-design', repo:'cathrynlavery/diagram-design', name:'Diagram Design', category:'插畫與圖解', kind:'單一 Skill', featured:true,
    title:'把複雜關係，排成清楚的圖', short:'能交付的關係圖',
    dek:'用品牌配色與字體製作流程、架構及比較圖，保留 HTML 與 SVG。',
    image:'diagram-flowchart.webp', imageAlt:'Diagram Design 原作者提供的流程圖範例',
    intro:'會議裡的流程、系統之間的關係，或方案的比較，都需要讀者一眼找到方向。Diagram Design 提供圖表類型與排版規則，讓 AI 依內容選擇合適的圖，而不是把所有事情都塞進同一種框。',
    process:'圖形以單一 HTML 與 SVG 組成，可使用既有品牌的配色與字體。專案也提供匯入與匯出工具，方便接續既有流程圖，或把成品放進簡報。',
    example:'把「提案、草稿、美術審查、修改、交付」畫成流程圖，標出退回修改的路徑，沿用我們品牌的綠色與中文字體。',
    fit:'適合簡報、流程溝通、產品文件與視覺編輯。',
    requirements:'支援 Agent Skills 的 agent；不同匯入、匯出工具的需求請依專案說明設定。',
    costs:'技能本身可取得，agent、字體或其他外部資源依你使用的服務計費。',
    outputs:'HTML＋SVG，另可依工具匯出圖片',
    caveat:'作者提供的範例不代表本站已實際測試所有圖表類型。',
    skill:"https://github.com/cathrynlavery/diagram-design/blob/0cf73c3fcc56667ad91a9a04c439ac6ccfabc9d1/skills/diagram-design/SKILL.md",
    source:"https://github.com/cathrynlavery/diagram-design/blob/0cf73c3fcc56667ad91a9a04c439ac6ccfabc9d1/README.md",
    extraSource:"https://github.com/cathrynlavery/diagram-design/blob/0cf73c3fcc56667ad91a9a04c439ac6ccfabc9d1/skills/diagram-design/references/type-scatter.md#box-plot",
    extraSourceLabel:"新增箱形圖與資料檢查規則",
    updated:"2026-10-28",
    update:"2026-10-28：2.6.136 新增橫向箱形圖，讓三至八組資料共用同一把尺，比較中位數、集中範圍和離群值。例如比較五款遊戲的關卡完成時間，不只看平均值，也能看出哪款遊戲的玩家差異最大。這是 Scatter 類別的新變體，並非另外增加一個頂層圖表類型。隨附檢查器會核對箱體、中央線、鬚線和離群點是否對得上資料，並限制一組重點色；不應為排版好看而挪動數據位置。同批修正主連接線與箭頭顏色不一致、單引號 SVG 屬性漏檢、爆炸圖 CSS 位移漏檢，以及 Windows 換行造成檢查測試失敗。原有 draw.io 角括號文字與 Excalidraw 群組匯入修正仍保留。成本與工具條件沿用原文；本次核實文件及差異，未執行候選檢查器。",
  },
  {
    slug:'logo-design', repo:'kaankiziltug/logo-design-skill', name:'Logo Design Skill', category:'品牌與設計', kind:'單一 Skill', featured:true,
    title:'從三個標誌方向，走向品牌套件', short:'從概念到品牌標誌',
    dek:'先看概念，再選方向；用小尺寸、單色與反白檢查標誌是否成立。',
    image:'logo-examples.png', imageAlt:'Logo Design Skill 原作者提供的標誌設計示例總覽',
    intro:'品牌標誌不只是一張漂亮圖。這個 Skill 把訪談、概念發想、SVG 幾何繪製與實際尺寸測試放在同一個流程裡。',
    process:'它先研究需求與類別慣例，提出概念並做三個 SVG 方向，檢查縮小、單色及反白等情境。到概念檢視點會停下來，讓你選擇後才延伸完整品牌套件。',
    example:'為一家專做木作修復的工作室提出三個標誌方向。先用黑白 SVG 呈現，檢查 16px 圖示與招牌應用，等我選方向後再做品牌套件。',
    fit:'適合品牌初期方向探索、識別設計與需要可編輯向量交付的人。',
    requirements:'支援 Agent Skills 並能看圖的 agent、Python 工具；部分輸出依專案設定。',
    costs:'主要依 agent 方案計算；參考庫用來研究構成，不代表可直接挪用既有標誌。',
    outputs:'SVG 標誌、概念比較圖、品牌規範及圖示套件',
    caveat:'原作者範例中的品牌是虛構 brief。實際品牌仍須自行確認原創性與適用性。',
    skill:'https://github.com/kaankiziltug/logo-design-skill/blob/main/skills/logo-design/SKILL.md',
    updated:'2026-10-21',
    update:'2026-10-21：1.4.5 修正 SVG 標題含 & 或角括號時的處理，屬輸出可靠性改善，沒有新增設計風格。'
  },
  {
    slug:'taste-skill', image:'taste-coffee.webp', imageAlt:'Taste Skill 原作者的咖啡店網站範例', repo:'Leonxlnx/taste-skill', name:'Taste Skill', category:'網頁與介面', kind:'單一 Skill', featured:true,
    title:'讓 AI 做網頁時，有美術方向', short:'網頁也需要美術指導',
    dek:'從版面、字體、圖片到瀏覽器檢查，把網站做成有明確方向的作品。',
    intro:'Taste Skill 像是替寫網頁的 AI 加一位美術指導。它先讀懂主題，再選擇視覺方向、安排字體與版面，搭配真正的圖片，把想法落實成可使用的網頁。',
    process:'它會在實際瀏覽器檢查不同寬度的畫面，再看截圖修正問題。網站和儀表板各有自己的規則；儀表板重視清楚的資料與操作，宣傳頁重視主題、內容與構圖。',
    example:'替陶藝工作室做作品網站，以窯燒過程與器物照片建立方向。桌機、平板、手機都要檢查，並修正最明顯的三個問題。',
    fit:'適合作品集、品牌官網、產品頁與希望改善 AI 網頁視覺品質的人。',
    requirements:'Node 22+、Chrome／Edge／Chromium，以及可建立網站的 agent；尋找圖片需網路。',
    costs:'不需要額外 API key；仍會使用 agent 額度。',
    outputs:'實際前端網站、響應式版面與檢查截圖',
    caveat:'生圖用的品牌板與介面圖工作流程，已移至 imagegen-skills。',
    skill:'https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md',
    source:'https://github.com/Leonxlnx/taste-skill/blob/12af471f627f866411b4bd785b19646d3672784c/README.md',
    extraSource:'https://github.com/Leonxlnx/taste-skill/blob/12af471f627f866411b4bd785b19646d3672784c/CHANGELOG.md',
    extraSourceLabel:'版本變更紀錄',
    updated:'2026-10-25',
    update:'2026-10-25：2.1.5 修正同屬平板尺寸的截圖互相覆蓋；例如 1024px 與 768px 現在各自保留。也改善省略文字的邊界誤判與斜體載入，將圖表及標題中的外來文字安全地當文字顯示，補強鍵盤操作與控制名稱，並要求最後檢查正式建置頁面。這些是檢查可靠性與無障礙指引改善，沒有新增畫風；本站沒有更新你的本機技能，也未執行候選程式。'
  },
  {
    slug:'guizang-material-illustration', repo:'op7418/guizang-material-illustration', name:'歸藏材質插畫', category:'插畫與圖解', kind:'單一 Skill',
    title:'把中文概念，畫成有材質的圖解', short:'有中文標籤的圖解',
    dek:'把文章、教學與產品機制轉成帶短標籤和箭頭的中心配圖。',
    intro:'一篇文章有時只缺一張能把意思講清楚的圖。歸藏材質插畫先找出概念中的關係，再用短標籤、箭頭與材質感呈現，讓圖片承擔解釋的工作。',
    process:'流程從理解材料、補查必要參考開始，再交給可用的生圖工具。最後核對中文、數據、裁切及小尺寸可讀性；若需要整張社群卡片，則需接續其他排版工作。',
    example:'把槓桿原理做成一張教學插畫，標示支點、施力點與阻力點。字要短，箭頭方向要清楚，先核對概念再出圖。',
    fit:'適合中文教學、工作報告、知識文章與簡報中心配圖。',
    requirements:'能使用圖片生成工具的 agent；必要時能查找參考資料。',
    costs:'依所用的生圖工具或方案計費，專案沒有固定生成價格。',
    outputs:'提示詞與點陣圖片',
    caveat:'材質的 3D 感是畫風，並不交付 3D 模型。API 未辨識授權，採用前請查看作者最新說明。',
    skill:'https://github.com/op7418/guizang-material-illustration/blob/main/SKILL.md'
  },
  {
    slug:'ian-xiaohei', image:'ian-breakpoints.png', imageAlt:'Ian Xiaohei 原作者的兩個斷點手繪配圖', repo:'helloianneo/ian-xiaohei-illustrations', name:'Ian Xiaohei Illustrations', category:'插畫與圖解', kind:'單一 Skill',
    title:'讓小黑，把抽象觀點演出來', short:'白底手繪的文章配圖',
    dek:'用白底手繪、少量中文註記與一個忙碌的小角色，解釋文章裡的關鍵意思。',
    intro:'這套插畫把抽象觀點變成具體動作。小黑不是擺在角落的裝飾，而是畫面中正在搬運、分類、連接或改造東西的角色。',
    process:'AI 先讀文章，找值得配圖的認知轉折，整理分鏡清單。每張圖只表達一件事，再各自生成、核對白底、留白、動作與中文註記。',
    example:'替一篇談「建立信任」的文章規劃四張配圖。小黑用一塊塊證據鋪出橋，每張只放一個短註記。先給配圖清單。',
    fit:'適合中文作者、知識型內容與希望維持個人視覺辨識度的人。',
    requirements:'有圖片生成能力的 agent；只規劃配圖時可先不生圖。',
    costs:'實際圖片生成依模型或方案計費。',
    outputs:'16:9 PNG、配圖位置與 shot list',
    caveat:'不是可編輯 SVG；中文錯字和多餘標題需要生成後核對。',
    skill:'https://github.com/helloianneo/ian-xiaohei-illustrations/blob/main/ian-xiaohei-illustrations/SKILL.md'
  },
  {
    slug:'blender-game-skills', repo:'majidmanzarpour/blender-game-skills', name:'Blender Game Skills', category:'3D 與材質', kind:'Skill 合集',
    title:'沿著概念圖，做出遊戲 3D 資產', short:'概念圖到遊戲資產',
    dek:'從大形、拓樸、UV、綁定到匯出，每個階段都回頭核對參考圖。',
    intro:'概念圖變成 3D 資產，中間有很多需要判斷的步驟。這個合集目前以 blender-image-to-3d 為主，指導 AI 在 Blender 裡依參考圖逐步建模。',
    process:'它把工作切成 brief、校準、粗模、形體、拓樸、UV 與烘焙、綁定、動畫、匯出及驗收。每個階段要用渲染與可量測的證據確認，而非只憑視窗裡看起來還行。',
    example:'依這張正側面機器人設定圖，在 Blender 建立遊戲用模型。先核對剪影與比例，確認後再做 UV、材質、簡單綁定和 GLB 匯出。',
    fit:'適合遊戲美術、概念設計師與願意分階段審查 3D 資產的人。',
    requirements:'Blender 4.2+、可執行腳本的 agent，Python／Pillow 檢查；MCP 為可選項。',
    costs:'Blender 本身可免費使用；agent 用量另計。',
    outputs:'Blender 工作成果、GLB／FBX 等遊戲資產',
    caveat:'是參考導向的建模流程，不是按一下就精準重建的神經模型。',
    skill:'https://github.com/majidmanzarpour/blender-game-skills/blob/main/skills/blender-image-to-3d/SKILL.md'
  },
  {
    slug:'dream-loop', image:'dream-vesper.gif', imageAlt:'Dream Loop 原作者的 Vesper 等距場景示範', repo:'achimala/dream-loop', name:'Dream Loop', category:'3D 與材質', kind:'單一 Skill',
    title:'先看理想畫面，再反覆做近它', short:'用目標圖反覆修畫面',
    dek:'把生圖、實作與視覺評比串成循環，適合場景、遊戲與視覺原型。',
    intro:'有些視覺需求很難用一句「再漂亮一點」說明。Dream Loop 先生成想達到的目標畫面，接著實作，再讓另一個 AI 對照目前畫面與目標，指出差距。',
    process:'這個循環會反覆建置、截圖與修改；需要時也重新生成更好的目標。若想製作自訂 3D 模型，作者建議搭配 Blender 與腳本或 MCP。',
    example:'做一個等距視角的雨夜小場景。先生成目標圖，再在瀏覽器實作角色、反光地面與燈光，每輪都對照目標修正。',
    fit:'適合視覺原型、互動場景與可接受多輪實驗的創作者。',
    requirements:'生圖能力、視覺輸入；分工 agent 非必需但作者強烈建議。自訂 3D 才需要 Blender。',
    costs:'多輪生圖與 agent 使用都會消耗額度。',
    outputs:'依 brief 製作的場景、遊戲或應用原型',
    caveat:'目標圖與實際成果仍可能有差異。這是工作循環，不保證一次達標。'
  },
  {
    slug:'holo-card-studio', repo:'EverettFish/holo-card-studio', name:'Holo Card Studio', category:'3D 與材質', kind:'單一 Skill',
    title:'讓角色卡，隨角度閃起來', short:'可以翻轉的全息卡',
    dek:'把角色、背景、線稿和文字拆成圖層，做成 Blender 工程與互動網頁。',
    intro:'Holo Card Studio 把卡面當成可以操作的材質作品。角色和背景在空間上略微分開，再加入隨角度變化的全息效果，形成可旋轉、翻面的卡片。',
    process:'全息路線使用背景、主體、線稿與文字四層圖，建立 Blender 場景，再用 Three.js 做瀏覽器查看器。專案也有雙圖光柵路線，讓兩張完整卡面隨角度切換。',
    example:'用這張原創角色圖做一張金色邊框的收藏卡，保留角色臉型與構圖，分開文字層，交付可調材質的 Blender 工程和手機可看的網頁。',
    fit:'適合遊戲角色卡、紀念卡、材質研究與互動展示。',
    requirements:'Python 3＋Pillow、Node.js＋npm；流程可取得官方 Blender 便攜版，也能使用現有 Blender。',
    costs:'圖層素材若需生圖，依工具計費；執行和渲染需要本機資源。',
    outputs:'.blend、分層素材、互動網頁與渲染圖',
    caveat:'網頁與 Blender 離線燈光不同，顏色和輝光可能有差異；授權請直接查看專案。',
    skill:'https://github.com/EverettFish/holo-card-studio/blob/main/SKILL.md'
  },
  {
    slug:'scenario-skills', repo:'scenario-labs/skills', name:'Scenario Skills', category:'像素與遊戲', kind:'Skill 合集',
    title:'把遊戲美術需求，接成生成流程', short:'遊戲素材的生成工作台',
    dek:'從角色、精靈圖與材質，到分鏡、影片與 3D，依任務選擇工作方法。',
    intro:'Scenario Skills 是一整套創意工作流程，讓 agent 知道何時選哪種生成方式、如何使用參考，以及如何維持角色或品牌的一致性。',
    process:'可從圖像、遊戲資產、精靈動畫、材質與 3D 等任務挑選技能。Scenario 生成路線透過 MCP 連線；另外的 DCC 專家工具則驅動本機 Blender、Maya 等軟體，需求不同。',
    example:'替一款森林橫向遊戲規劃主角、三種敵人與背景素材，先鎖定畫風，再分批生成並檢查角色比例與透明背景。',
    fit:'適合需要一系列遊戲素材或跨媒體製作流程的人。',
    requirements:'Scenario 路線需帳號與 MCP 連線；DCC 專家工具依軟體家族另行設定。',
    costs:'生成服務依帳號方案與模型消耗計費，執行前應先確認報價。',
    outputs:'依子技能交付圖片、動畫、材質、影片或 3D 資產',
    caveat:'這是大型合集，建議只選眼前工作需要的子技能。',
    updated:"2026-10-27",
    update:"2026-10-27：0.60.0 新增影片動作捕捉 Skill，可把手機拍攝的人體動作轉成角色動畫，或只取標準骨架上的動作再重定向。既有角色骨架要保留時，應走動作檔與骨骼對應流程；自動綁定路線不會直接沿用原骨架。例如將八秒舞蹈交給遊戲角色，先檢查全身與腳掌是否入鏡，再檢查朝向、落腳及循環接點。另補上綠／藍幕去背：透明成品選 WebM 或 ProRes 4444 MOV，MP4 只能合成實色背景。純文字 3D 路線也已寫入指引，可直接描述寶箱並命名蓋子、箱體和鎖；圖片轉 3D 仍有較多可選模型。Blender 匯出新增實際尺寸與落地樞紐、金屬度／粗糙度貼圖檢查，以及減面時避免 UV 接縫裂開。生成、動捕及影片處理按模型與片長計費，需 Scenario MCP 與帳號；本次只核實文件與差異，未執行生成。",
    source:"https://github.com/scenario-labs/skills/blob/72b763c162266948f06f299b8aecfdf9f74a4779/README.md",
    skill:"https://github.com/scenario-labs/skills/blob/72b763c162266948f06f299b8aecfdf9f74a4779/skills/scenario-video-to-motion/SKILL.md",
    extraSource:"https://github.com/scenario-labs/skills/compare/e0a051cd6e3a7ce3b27b607f4f859611de0c49df...72b763c162266948f06f299b8aecfdf9f74a4779",
    extraSourceLabel:"動作捕捉、去背與 3D 交付更新",
  },
  {
    slug:'fal-skills', repo:'fal-ai-community/skills', name:'fal.ai Skills', category:'影像與影片', kind:'Skill 合集',
    title:'把角色、影像與影片工作串起來', short:'生成模型的任務配方',
    dek:'用任務知識配合 genmedia，找到端點、看規格、執行並取回成果。',
    intro:'fal.ai 的模型種類很多，真正困難的往往是如何選擇、如何串接。這套 Skills 把角色設計、攝影語言、故事與遊戲素材等經驗整理給 agent 使用。',
    process:'主要執行路徑是 genmedia CLI。AI 先找模型端點、閱讀輸入規格，再執行並查詢狀態。character-design 關注身分參考，fal-gamedev 關注角色、精靈圖與背景。',
    example:'以這張原創角色設定為身分參考，規劃三個鏡頭的短片。先列出模型與預估用量，再生成關鍵畫面，核對角色一致性。',
    fit:'適合已使用 fal.ai，想讓生成流程更有條理的人。',
    requirements:'fal API key、genmedia CLI 與支援技能的 agent。',
    costs:'模型呼叫會產生費用，依 fal 服務的實際價格計算。',
    outputs:'依任務產生圖片、影片、音訊或 3D 相關成果',
    caveat:'README 標示 MIT，但先前 API 授權欄為空；採用前應核對最新授權檔。'
  },
  {
    slug:'comfyui-mcp', image:'comfyui-demo.jpg', imageAlt:'ComfyUI MCP 原作者的工作流操作畫面', repo:'artokun/comfyui-mcp', name:'ComfyUI MCP', category:'影像與影片', kind:'工具與 Skills',
    title:'用自然語言，接近 ComfyUI 工作流', short:'讓 agent 操作 ComfyUI',
    dek:'把工作流、生成任務與現有圖表操作接到 agent，保留 ComfyUI 的控制能力。',
    intro:'ComfyUI 的節點很有彈性，但管理工作流也需要時間。這個專案以 MCP 服務和側邊 agent 為核心，搭配 Skills 協助建立、調整與執行工作流。',
    process:'它是工具與技能的組合。agent 可以讀取現有圖表、安排任務與調整節點；實際可做的內容取決於你的 ComfyUI、模型與安裝環境。',
    example:'讀取我目前的角色生成工作流，說明每個重要節點，再幫我加入固定種子與批次輸出的步驟，先檢查後執行。',
    fit:'適合已經使用 ComfyUI，希望保留工作流控制權的美術與技術美術。',
    requirements:'可用的 ComfyUI、模型和相容的 agent／MCP 設定；依選擇的本機或雲端環境配置。',
    costs:'本機生成使用硬體資源；雲端、模型與 agent 服務依實際方案計費。',
    outputs:'ComfyUI 工作流，以及依模型產生的影像、影片或音訊',
    caveat:'並非單一免設定生圖 Skill。模型與節點環境仍需要準備。作者已移除先前有限維護的公告，這不代表本站已驗證新的維護承諾。',
    source:"https://github.com/artokun/comfyui-mcp/blob/5bfe534ed114c3037137b3fabd209011238e9d10/README.md",
    extraSource:"https://github.com/artokun/comfyui-mcp/compare/c96916b6f284ee4bbe75e6b9cced9a71a642fbeb...5bfe534ed114c3037137b3fabd209011238e9d10",
    extraSourceLabel:"pi 連線與 Windows 設定判讀修正",
    updated:"2026-10-27",
    update:"2026-10-27：pi 後端修正兩種誤判：Windows PowerShell 寫出的設定若帶 UTF-8 BOM，不再被錯認為沒有可用憑證；使用者已替 pi 設好 MCP 橋接時，也不再一概告訴模型「沒有 ComfyUI 工具」，而是依實際取得的工具清單操作。沒有橋接的原始 pi 仍維持原限制。適合遇到連線明明已設好、agent 卻拒絕操作的人留意；這不是新增生圖模型，也不保證設定檔存在就代表伺服器連線成功。",
    skill:"https://github.com/artokun/comfyui-mcp/blob/c96916b6f284ee4bbe75e6b9cced9a71a642fbeb/plugin/skills/comfyui-core/SKILL.md"
  },
  {
    slug:'comfyui-custom-nodes', repo:'jtydhr88/comfyui-custom-node-skills', name:'ComfyUI Custom Node Skills', category:'像素與遊戲', kind:'Skill 合集',
    title:'替美術流程，寫自己的 ComfyUI 節點', short:'製作自己的 ComfyUI 節點',
    dek:'把重複處理素材的需求，做成工作流裡可重複使用的工具。',
    intro:'有些工作不需要再找一個大模型，而是需要一個符合自己流程的小節點。這個合集提供 ComfyUI 自訂節點開發知識，讓 agent 協助撰寫與維護程式。',
    process:'內容涵蓋較新的 V3 與舊版 V1 節點 API。重點是節點定義、輸入輸出與系統整合，而非直接提供美術成品。',
    example:'幫我做一個 ComfyUI 節點，把批次輸出的角色圖依名稱分資料夾，並檢查輸入型別、錯誤訊息與版本相容性。',
    fit:'適合技術美術、工作流維護者與願意檢視 Python 程式的人。',
    requirements:'ComfyUI 開發環境、Python 與可寫程式的 agent。',
    costs:'主要是開發與 agent 用量，若節點呼叫外部服務則另計。',
    outputs:'自訂節點程式與整合方式',
    caveat:'偏向開發用途，不是直接產出插畫的工具。'
  },
  {
    slug:'remotion', repo:'remotion-dev/skills', name:'Remotion Skills', category:'影像與影片', kind:'Skill 合集',
    title:'把設計元素，編排成可修改的短片', short:'用程式編排動態短片',
    dek:'從字卡、字幕與節奏，到預覽及輸出，讓 agent 掌握 Remotion 的做法。',
    intro:'如果影片需要大量字卡、圖表與可重複修改的版型，程式化製作很有幫助。Remotion 的官方 Skills 指導 agent 建立、預覽與輸出 React 影片。',
    process:'技能包含建立影片、標記與排版、字幕、互動時間軸、地圖、預覽與渲染。最近的更新加強了鏡頭、字幕和音效該如何分組，讓編輯時更容易一起移動或裁切。',
    example:'做一支 20 秒的展覽宣傳片，包含開場字卡、三件作品、展期和地址。字卡與鏡頭要能各自修改，字幕跟對應鏡頭一起移動。',
    fit:'適合動態設計、資訊影片與需要常換內容的宣傳素材。',
    requirements:'Remotion／React 專案與對應 Node 環境、可寫程式的 agent。',
    costs:'agent 與渲染環境另計；Remotion 的商業授權條件請以官方規定為準。',
    outputs:'影片程式、預覽、影片或靜態畫面',
    caveat:'技能是製作指引，並不取代影片引擎和相關授權。',
    updated:"2026-10-27",
    update:"2026-10-27：4.0.539 的技能文件補齊色階、調色曲線及 Studio 操作。例如替展覽短片提亮中間調，再只調整紅色通道，保持透明區域；圖形編輯器可顯示直方圖並拖曳曲線點。指引明確說這些引擎功能從 4.0.537 已可使用，這次是教學補強，不能說今天才新增調色器。色階數值與曲線強度可在 Studio 設關鍵影格，曲線控制點動畫則需程式處理。React／Remotion 與渲染環境仍需準備，商業授權另依官方條件。",
    source:"https://github.com/remotion-dev/skills/blob/30d4553ecd46fbc5212fd0ff006ae43af522158b/README.md",
    skill:"https://github.com/remotion-dev/skills/blob/30d4553ecd46fbc5212fd0ff006ae43af522158b/skills/remotion-markup/SKILL.md",
    extraSource:"https://github.com/remotion-dev/skills/blob/30d4553ecd46fbc5212fd0ff006ae43af522158b/skills/remotion-markup/color-correction.md",
    extraSourceLabel:"色階與曲線調色指引",
  },
  {
    slug:'imagegen-skills', repo:'Leonxlnx/imagegen-skills', name:'Imagegen Skills', category:'品牌與設計', kind:'Skill 合集',
    title:'先做出設計圖，再決定怎麼實作', short:'介面與品牌的設計草圖',
    dek:'網站分區圖、手機畫面、品牌板，還有從設計圖片走向程式的流程。',
    intro:'有時候想先看一張設計圖再開工。Imagegen Skills 把網站、手機介面與品牌板的生圖需求，整理成四條明確的工作路線。',
    process:'前三個技能分別做網站分區設計圖、手機畫面與品牌規範板；image-to-code 則先生成圖片，再研究並實作相近的網站。這些技能原本位於 Taste Skill，現在獨立維護。',
    example:'替一家獨立書店做品牌方向板，包含標誌方向、字體、配色和包裝應用。先交付設計圖片，等選定後再進行網站實作。',
    fit:'適合品牌方向探索、介面概念與想先確認畫面再寫程式的人。',
    requirements:'能生圖的 agent；image-to-code 另需寫程式能力。',
    costs:'圖片生成依模型與方案計費。',
    outputs:'設計點陣圖；image-to-code 可延伸為前端程式',
    caveat:'品牌板上的標誌圖不保證是可編輯 SVG。這個新倉庫目前仍在早期觀察。'
  },
  {
    slug:'garden-skills', image:'garden-article.webp', imageAlt:'Garden Skills 原作者的視覺文章範例', repo:'ConardLi/garden-skills', name:'Garden Skills', category:'影像與影片', kind:'Skill 合集',
    title:'把內容、設計與動態，放進同一套工具箱', short:'內容與設計的工具箱',
    dek:'涵蓋生圖、文章呈現、網頁設計與短片的創作流程合集。',
    intro:'Garden Skills 以內容創作與設計為主軸，把不同任務拆成各自的技能。你可以從文章、視覺呈現或動態製作其中一條開始。',
    process:'目前 README 列出 motion-showreel、web-video-presentation、web-design-engineer、gpt-image-2、beautiful-article 等項目。motion-showreel 用程式安排圖形、文字與介面動態，再逐格擷取成影片；現在也能按章節處理最長 20 分鐘的內容，保留完成章節，修改時只重建需要的部分。',
    example:"把我提供的三分鐘展覽錄音做成三章圖形動畫。先確認風格，再逐章打開工作區預覽，調低背景音樂、裁短音效，讓我確認畫面與聲音後再匯出 MP4，保留可修改原始檔。",
    fit:'適合跨文章、網頁與動態素材工作的內容設計者。',
    requirements:'依子技能準備生圖、瀏覽器或程式執行能力。motion-showreel 需要 Node 18+、ffmpeg／ffprobe、Playwright 與 Chromium；作者設定使用 sh 腳本，Windows 需相容的 shell。',
    costs:'agent 和所選外部服務各自計費。動態與內建音樂合成可在本機處理，使用自己的錄音不必呼叫 TTS；選 Gemini、MiniMax 等語音服務時需 API 設定並依服務計費。',
    outputs:'依子技能交付文章頁、設計圖、網頁或影片',
    caveat:'合集的星數不能直接當作某個子技能的成品品質評分。主圖仍是作者的視覺文章示例，並非本次長片功能的實測畫面；長片速度與實際語音服務未經本站測試。',
    source:"https://github.com/ConardLi/garden-skills/blob/2b9a89340b70f632d31c0f1c69fce94a7912423e/README.md",
    skill:"https://github.com/ConardLi/garden-skills/blob/2b9a89340b70f632d31c0f1c69fce94a7912423e/skills/motion-showreel/SKILL.md",
    extraSource:"https://github.com/ConardLi/garden-skills/blob/2b9a89340b70f632d31c0f1c69fce94a7912423e/skills/motion-showreel/references/editor.md",
    extraSourceLabel:"預覽與音軌工作區",
    authorExample:'https://github.com/ConardLi/garden-skills/blob/ce64df677d4c55a3d1d86805147ff973cd11803f/skills/motion-showreel/README.md',
    updated:"2026-10-26",
    update:"2026-10-26：motion-showreel 新增預設剪輯工作區，完成場景後先預覽真實畫面與聲音，確認後再匯出 MP4。可逐格檢查，分別調整口播、配樂與音效音量，也能拖動、切分與裁剪配樂及音效，支援復原與保存。口播位置仍鎖定；已混成一軌的音訊不能拆回獨立聲音。多頁長片須逐章預覽，並非整片跨頁連播。另可按需提早觀看製作進度，匯出保留檢查紀錄；本機工作區本身沒有新增遠端帳號或生圖費用。"
  },
  {
    slug:'baoyu-skills', image:'baoyu-fresh.webp', imageAlt:'Baoyu Skills 原作者的 fresh 配圖風格示例', repo:'JimLiu/baoyu-skills', name:'Baoyu Skills', category:'插畫與圖解', kind:'Skill 合集',
    title:'替文章，規劃封面與配圖', short:'文章封面與配圖工作流',
    dek:'把文章內容轉成圖像需求，再選擇合適的圖解與生成路線。',
    intro:'Baoyu Skills 是面向內容工作的技能合集。對美術使用者而言，值得先看的是文章配圖、封面、資訊圖與漫畫等任務的流程。',
    process:'這些流程先理解內容與受眾，再選風格、規劃圖片，最後交給可用的生成工具。不同技能的輸出、設定與 provider 需求各不相同。',
    example:'為這篇介紹工作習慣的文章規劃一張封面和三張配圖。先列出每張圖要說的意思，再決定用情境插畫還是資訊圖。',
    fit:'適合文章作者、內容編輯與社群視覺工作者。',
    requirements:'依子技能準備可用的圖片生成服務與 agent 環境。',
    costs:'生圖 provider 與 agent 依各自方案計費。',
    outputs:'依技能產出封面、插畫、資訊圖或其他內容素材',
    caveat:'本篇為合集導覽；實際操作請先讀選定子技能的設定說明。'
  },
  {
    slug:'ui-ux-pro-max', image:'uiux-website.png', imageAlt:'UI UX Pro Max 原作者的網站介面範例', repo:'nextlevelbuilder/ui-ux-pro-max-skill', name:'UI UX Pro Max', category:'網頁與介面', kind:'單一 Skill',
    title:'為介面，找到合適的設計組合', short:'介面的設計參考庫',
    dek:'讓 agent 從樣式、配色、字體與互動準則出發，建立較有依據的介面。',
    intro:'當你需要畫面能被實際操作，設計就不只看氣氛。UI UX Pro Max 將多種介面樣式、字體配對與使用原則整理成可供 agent 查找的資料。',
    process:'它依產品種類與需求提供設計參考，協助建立介面和設計系統，並提醒可讀性、互動與實作上的常見問題。',
    example:'為展覽票務後台建立設計系統，包含清楚的表格、手機導覽、票種狀態與可讀的數字排版，並解釋配色選擇。',
    fit:'適合產品設計、介面實作與需要快速建立設計基準的人。',
    requirements:'支援技能的 coding agent；搜尋工具依專案安裝說明設定。',
    costs:'主要依 agent 使用量計算，外部服務另計。',
    outputs:'設計系統建議與介面程式',
    caveat:'仍需使用真實內容檢查可用性；資料庫建議不等於經過使用者測試。',
    updated:"2026-10-27",
    update:"2026-10-27：搜尋 React 3D 介面或 React 2FA 驗證畫面時，不再把 3d、2fa 的開頭數字誤認為 React 3／2 版本，避免只查到過時建議或沒有結果。另修正舊版下載成功後暫存目錄未清理。屬於查詢與維護修正，沒有新增設計風格；本站未執行候選程式。",
    source:"https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/28b3b8dee8c976df4fa3e94aed4e092ad43fcb03/README.md",
    extraSource:"https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/compare/d14efff8ed1faa4187f004f79926f428c8074ec7...28b3b8dee8c976df4fa3e94aed4e092ad43fcb03",
    extraSourceLabel:"3D 與 2FA 搜尋字詞修正",
  },
  {
    slug:'stitch-skills', repo:'google-labs-code/stitch-skills', name:'Stitch Design Skills', category:'網頁與介面', kind:'Skill 合集',
    title:'從介面設計，走向可實作的畫面', short:'串接 Stitch 的設計流程',
    dek:'用設計、建置與輔助技能，把 Google Stitch 接進 agent 的工作方式。',
    intro:'Stitch Skills 的重點是讓 agent 會使用 Google Stitch，並把設計與建置步驟接起來。它依工作分成設計、建置及輔助工具幾組。',
    process:'使用前必須先設定 Stitch MCP 與需要的認證。有些技能彼此有相依關係，挑選安裝時要連同所需的技能一起準備。',
    example:'用 Stitch 為工作室預約服務探索手機畫面，先整理視覺系統，再依選定的方向做主要流程與可重複使用元件。',
    fit:'適合已使用 Stitch，想把介面探索與後續建置銜接的人。',
    requirements:'設定完成的 Stitch MCP、相關認證，以及相容的 agent。',
    costs:'依 Stitch、agent 及相關服務當前方案計算。',
    outputs:'依技能完成設計、元件或實作輔助成果',
    caveat:'需要服務連線，並不是下載後就能單獨畫圖的資料夾。'
  },
  {
    slug:'anthropic-skills', repo:'anthropics/skills', name:'Anthropic Skills', category:'官方與工具', kind:'Skill 合集',
    title:'從官方範例，理解 Skill 能做什麼', short:'創意與文件的官方範例',
    dek:'創意、設計、文件與開發工作，各有可讀取與研究的技能範例。',
    intro:'如果剛開始接觸 Skills，這個倉庫能展示一個技能通常如何組成：指令、腳本與參考資源放在一起，讓 AI 在特定工作上遵循可重複的方法。',
    process:'內容跨創意設計、開發、溝通和文件處理。對美術工作者來說，可以先從品牌、創作與文件類任務理解它如何安排工作，再選擇真正需要的單項技能。',
    example:'先閱讀適合視覺創作的技能說明，挑一項處理品牌視覺或文件的工作，並告訴我需要什麼工具與交付格式。',
    fit:'適合認識技能格式、尋找官方案例與建立自己工作方法的人。',
    requirements:'依技能與平台準備環境，並實際測試所需能力。',
    costs:'平台用量依方案計算。',
    outputs:'依選定技能交付創作、文件或程式成果',
    caveat:'倉庫是示範與參考。多數技能開源，但部分文件技能為 source-available；授權須逐項查看。'
  },
  {
    slug:'openai-skills', repo:'openai/skills', name:'OpenAI Skills Catalog', category:'官方與工具', kind:'歷史技能目錄',
    title:'舊技能目錄，現在該從哪裡開始', short:'OpenAI 技能目錄的遷移',
    dek:'這個目錄已標示停用；尋找最新範例時，改看作者指定的 Plugins 倉庫。',
    intro:'這個倉庫曾用來集中 Codex 的技能範例與安裝來源。本次重新閱讀 README 時，頁首先明確標示 deprecated，並指向 OpenAI Plugins 倉庫。',
    process:'舊內容仍有助於理解技能的資料夾結構，但新增技能或尋找目前的官方範例，應從維護中的 Plugins 與官方指南出發。',
    example:'先查看目前的 OpenAI Plugins 倉庫，找適合圖片或文件工作的官方範例，核對最新安裝方式，不沿用舊目錄的步驟。',
    fit:'適合已收藏舊連結，需要確認後續入口的人。',
    requirements:'依新官方來源與所選技能的要求準備。',
    costs:'依使用的產品、模型與方案計算。',
    outputs:'這是目錄與參考入口，並非單一美術技能',
    caveat:'星數來自歷史累積，不代表此舊目錄仍在維護。',
    source:'https://github.com/openai/skills',
    extraSource:'https://github.com/openai/plugins',
    update:'2026-10-20：重讀 README，確認已標示 deprecated，新增目前的 Plugins 入口。'
  }
];

applyUpdates(articles);

export const assetSources = [
 {file:'svg-skills-moon-flight.png',repo:'syi0808/svg-skills',url:'https://raw.githubusercontent.com/syi0808/svg-skills/61265b82d7800728a0c6521eb4cd89bc2b9451c2/examples/moon-flight/preview.png',title:'Yein Sung 原作 Moon Flight 火箭與月球插畫，SVG 渲染預覽；MIT，未修改，非本站生成或實測。',license:'MIT'},
{"file":"pixelfx-godot-montage.gif","repo":"winkidney/pixelfx-godot","url":"https://raw.githubusercontent.com/winkidney/pixelfx-godot/88eeaaf3033987843265eb81f6061510c0dd664d/docs/readme/montage.gif","title":"作者 README 的原始 pixelfx 特效蒙太奇：火焰、瀑布、傳送門與魔法；非本站生成或 Godot 實測","license":"MIT"},
 {file:'cc-blender-desk-lamp.webp',repo:'RobLe3/cc-blender-skill',url:'https://raw.githubusercontent.com/RobLe3/cc-blender-skill/a2634b588e80265e796aa53f8ab178d75105c2af/plugin/skills/text-to-blender/assets/v1.1.0-validation/desk_lamp_emission.webp',title:'RobLe3 作者的 Blender 桌燈驗證圖：燈罩發光與桌面照明。v1.1.0 原作，MIT；非新版新作或本站實測。',license:'MIT'},
 {"file":"claude-blender-night.jpg","repo":"mromidev/claude-blender-skills","url":"https://raw.githubusercontent.com/mromidev/claude-blender-skills/567116bf3514ce0e469c2cb5cb04fa974fca217a/docs/img/night_final.jpg","title":"Mr omi 原作：Blender 夜城無人機短片畫面；示例使用第三方場景素材，素材不隨程式提供，詳見作者 README credits。非本站生成或實測。","license":"MIT"},
 {file:'pixel-master-sakura.gif',repo:'424431185/pixel-asset-master-skills',url:'https://raw.githubusercontent.com/424431185/pixel-asset-master-skills/33d891c421a9ad3608f5a09af97271388ca923af/sakura_preview.gif',title:'Pixel Asset Master 原作者的櫻花樹六格動畫；非本站生成或實測',license:'MIT'},
{"file":"anidoodle-styles.jpg","repo":"alexgreensh/anidoodle","url":"https://raw.githubusercontent.com/alexgreensh/anidoodle/4ae27d2c281fcfd01bce87ab13dc5ad4df81a795/assets/styles.jpg","title":"Alex Greenshpun 作者以程式繪製的 32 種畫風總覽；非本站生成或實測。","license":"Apache-2.0","noticeURL":"https://raw.githubusercontent.com/alexgreensh/anidoodle/4ae27d2c281fcfd01bce87ab13dc5ad4df81a795/NOTICE"},
 {"file":"creator-generalist-mill.gif","repo":"codepawl/creator-generalist","url":"https://raw.githubusercontent.com/codepawl/creator-generalist/7235f50780ef7f125881e6bc790098e5c53d35d9/assets/mill.gif","title":"CodePawl 作者使用本合集製作的水車剖面動畫，呈現水輪、齒輪和磨盤；非本站生成或實測。 水車使用 Poly Haven 與 Quaternius 的 CC0 模型／材質；作者 README 已列來源。","license":"MIT"},
 {file:'claude-drawing-autumn.jpg',repo:'cloveric/claude-drawing-skill',url:'https://raw.githubusercontent.com/cloveric/claude-drawing-skill/6af36dc717b63d6ddafb54d2eaa120cacd99ab4d/examples/watercolor_autumn.jpg',title:'cloveric 原作者的秋日湖畔水彩：觀察橙黃樹冠的透明疊色、紙面紋理與湖中柔化倒影，紅色小舟形成視覺焦點，對應程序化水彩的構圖與材質控制；靜態圖不證明 GIF 或其他 82 種畫風效果，非本站生成',license:'MIT'},
 {"file":"impeccable-with.webp","title":"Paul Bakaus 原作者「使用 Impeccable」的旅館網站：注意整版海岸夜景如何與大字、朱紅行動按鈕共同建立方向；作者同模型同需求的獨立生成比較，非本站實測","repo":"pbakaus/impeccable","url":"https://raw.githubusercontent.com/pbakaus/impeccable/fead7938331bb92129e3c5ce14f600611067bd06/docs/images/readme-with.webp","license":"Apache-2.0","noticeURL":"https://raw.githubusercontent.com/pbakaus/impeccable/fead7938331bb92129e3c5ce14f600611067bd06/NOTICE.md"},
 {"file":"impeccable-without.webp","title":"Paul Bakaus 原作者「未使用 Impeccable」的對照：米白背景、細襯線字與左右分欄插畫；比較的是構圖選擇，不能從這張圖判定效能、無障礙或整站品質","repo":"pbakaus/impeccable","url":"https://raw.githubusercontent.com/pbakaus/impeccable/fead7938331bb92129e3c5ce14f600611067bd06/docs/images/readme-without.webp","license":"Apache-2.0","noticeURL":"https://raw.githubusercontent.com/pbakaus/impeccable/fead7938331bb92129e3c5ce14f600611067bd06/NOTICE.md"},
 {"file":"rossark-reveal.gif","repo":"rossark0/rossark-motion-skill","url":"https://raw.githubusercontent.com/rossark0/rossark-motion-skill/9b20964e32f07f8ac7e2948cd175746fa4a7712f/demo/reveal.gif","title":"rossark0 原作者示例：男孩降落、踢球與揮手，以程式繪製並動畫，非本站實測。","license":"MIT"},
{"file":"claude-animation-skills-author.jpg","repo":"artemnovitckii/claude-animation-skills","url":"https://raw.githubusercontent.com/artemnovitckii/claude-animation-skills/5dbea55c23aa6a5c93dc3cfb5583840513b56b94/docs/skills.jpg","title":"作者提供的六種動畫模板總覽（非本站實測）","license":"MIT"},
{"file":"arjun-blender.png","repo":"arjun988/blender-skills","url":"https://raw.githubusercontent.com/arjun988/blender-skills/8f778d2405a214b508d4c7d80742be8e43acdd52/assets/Blender.png","title":"blender-skills contributors / 作者 README 的太空船模型示例；MIT，未修改，非本站實測","license":"MIT"},
{"file":"codixel-gem.gif","repo":"mankidev/codixel","url":"https://raw.githubusercontent.com/mankidev/codixel/604a9dcbcc4e386bc48188b5f7f49099f5d04db7/images/gem.gif","title":"mankidev / Codixel 作者 README 的紅寶石旋轉動畫，MIT；非本站實測","license":"MIT"},
{"file":"pixelfx-acts.gif","repo":"patch-gg/pixelfx","url":"https://raw.githubusercontent.com/patch-gg/pixelfx/a84159688af3ca37a4be05a0d422b94451b2e24e/docs/readme/acts.gif","title":"Patch / pixelfx 作者動作展示；MIT，非本站實測","license":"MIT"},
  {file:'srt-whiteboard-monkey.gif',repo:'geeklee/srt-whiteboard-animation',url:'https://raw.githubusercontent.com/geeklee/srt-whiteboard-animation/696a7243c0e6ffb6827676e539c2ca5ebae2bf6b/examples/scene-01-monkey-mountain-stream.gif',title:'江哥是老登啊 / SRT 白板動畫作者的猴子山搶香蕉示例，MIT；非本站實測',license:'MIT'},
  {"file":"sprite-gen-paladin.gif","repo":"aldegad/sprite-gen","url":"https://raw.githubusercontent.com/aldegad/sprite-gen/419f02cd54b4181e33689759d4ee9c1ef0006301/docs/assets/attack-paladin.gif","title":"Alex Kim / Sprite Gen 作者提供的聖騎士攻擊循環；Apache-2.0，非本站實測","license":"Apache-2.0","noticeUrl":"https://github.com/aldegad/sprite-gen/blob/419f02cd54b4181e33689759d4ee9c1ef0006301/NOTICE"},
  {"file":"pixel2motion-horizon.gif","repo":"nolangz/pixel2motion","url":"https://raw.githubusercontent.com/nolangz/pixel2motion/e9faedb28930df0da2acf17da00c80730a78cfe8/docs/gifs/claude-horizon.gif","title":"Nolan Lai / Pixel2Motion 作者 README 的 Horizon 標誌動畫，MIT；非本站實測","license":"MIT"},
  {file:'brand-identity-fernhill.jpg',repo:'fatihaydost/brand-identity-skill',url:'https://raw.githubusercontent.com/fatihaydost/brand-identity-skill/532742d7477dba3b744433adf92845642953dc28/docs/images/fernhill-board.jpg',title:"Fatih Aydost 原作者的虛構書店 Fernhill Books 比較板：三欄各自配對標誌、字體、色盤與網頁片段，展示整套品牌方向如何並排選擇；圖中為提案草稿；非本站生成",license:'MIT'},
  {file:'sprite-stacking-showcase.gif',repo:'danielwh2/sprite-stacking',url:'https://raw.githubusercontent.com/danielwh2/sprite-stacking/6fecdfd0d6e5a0595f979550e05f4b1fcde550fe/media/showcase.gif',title:'Daniel White 原作者六個像素堆疊道具旋轉展示，MIT；非本站生成或實測',license:'MIT'},
  {file:'diorama-pool.gif',repo:'sloemo01/diorama',url:'https://raw.githubusercontent.com/sloemo01/diorama/37739e804f67f4bcb445da635e6bedb060c704c6/media/pool.gif',title:'Nehal Kanak / Diorama 作者提供的泳池場景動畫，MIT；非本站生成',license:'MIT'},
  {"file":"3dicon-timer.webp","repo":"samyost1/3dicon","url":"https://raw.githubusercontent.com/samyost1/3dicon/9539d3a79ae6937205bf44f6b102af5ea15b9d49/skills/3dicon/examples/timer/timer.webp","title":"Sam Yost / 3dicon 作者隨附碼錶透明循環動畫，MIT；非本站生成","license":"MIT"},
  {"file":"iart-motion-showcase.gif","repo":"iart-ai/motion-design-skills","url":"https://raw.githubusercontent.com/iart-ai/motion-design-skills/3c129f769d90a1328c209c386492333c9ac62312/showcase.gif","title":"iart.ai 作者 README 的動態設計展示，MIT；非本站實測","license":"MIT"},
  {file:'pixel-style-poster-lily.png',repo:'v92388375-gif/pixel-style-poster-skill',url:'https://raw.githubusercontent.com/v92388375-gif/pixel-style-poster-skill/b93066b52fc2f32bf9ec3a9a6d379b4088d6fd7b/examples/mint-night-lily.png',title:'Pixel Style Poster Skill 原作者的 Mint Night Lily 百合網點海報；非本站生成',license:'MIT'},
  {file:'blender-concrete.webp',repo:'EL4CTEO/blender-skills',url:'https://raw.githubusercontent.com/EL4CTEO/blender-skills/71d031dab8bc6729504d11a78cbe91945401045f/docs/comparison/media/concrete-hero-skill.webp',title:"EL4CTEO 原作者的水泥牆渲染：看斜光下的細孔、粗糙度與表面起伏，對應 PBR 材質製作；不代表遊戲匯出或最新資產檢查器的驗證結果；非本站生成",license:'MIT'},
  {file:'blender-blanket.webp',repo:'EL4CTEO/blender-skills',url:'https://raw.githubusercontent.com/EL4CTEO/blender-skills/71d031dab8bc6729504d11a78cbe91945401045f/docs/comparison/media/blanket-skill-poster.webp',title:'EL4CTEO 原作者的床單模擬展示；非本站實測',license:'MIT'},
  {file:'illo-bridge.png',repo:'tmchow/illo-skill',url:'https://raw.githubusercontent.com/tmchow/illo-skill/0b0abee9214d9cef3c9f42d5c739a0d63cb618e6/_assets/illo/05-bridgeswap-ink-punch.png',title:'Illo by Trevin Chow. 原作者的零停機換橋概念插畫',license:'MIT',noticeURL:'https://raw.githubusercontent.com/tmchow/illo-skill/0b0abee9214d9cef3c9f42d5c739a0d63cb618e6/skills/illo/NOTICE'},
  {file:'aseprite-slime.gif',repo:'with-pebbly/aseprite-ai-artist',url:'https://raw.githubusercontent.com/with-pebbly/aseprite-ai-artist/main/gallery/generations/2026-10-18-jelly-slime-spike-slam/jelly-slime-spike-slam.gif',title:"Aseprite AI Artist 原作者的史萊姆攻擊動畫：留意蓄力、跳起砸地、尖刺伸出到回復的姿態變化，對應逐格像素動畫；不代表 0.8.3 審稿修正已由本站實測；非本站生成",license:'MIT'},
  {"file":"taste-coffee.webp","repo":"Leonxlnx/taste-skill","url":"https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/examples/v2/coffee-storefront.webp","title":"Taste Skill 原作者早期 v2 咖啡店網站：大字招牌、店面主視覺與螢光綠營業資訊建立同一方向；這張圖可看構圖，不能驗證 2.5.1 的手機或完稿檢查；非本站生成","license":"MIT"},
  {"file":"ian-breakpoints.png","repo":"helloianneo/ian-xiaohei-illustrations","url":"https://raw.githubusercontent.com/helloianneo/ian-xiaohei-illustrations/main/examples/images/01-two-breakpoints.png","title":"Ian Xiaohei 原作者的兩個斷點手繪配圖","license":"MIT"},
  {"file":"dream-vesper.gif","repo":"achimala/dream-loop","url":"https://raw.githubusercontent.com/achimala/dream-loop/main/assets/vesper-preview.gif","title":"Dream Loop 原作者的 Vesper 等距場景示範","license":"MIT"},
  {"file":"comfyui-demo.jpg","repo":"artokun/comfyui-mcp","url":"https://raw.githubusercontent.com/artokun/comfyui-mcp/main/docs/images/demo-poster.jpg","title":"ComfyUI MCP 原作者的工作流操作畫面","license":"MIT"},
  {"file":"garden-article.webp","repo":"ConardLi/garden-skills","url":"https://raw.githubusercontent.com/ConardLi/garden-skills/main/dist/imgs/covers/beautiful-article.webp","title":"Garden Skills 原作者的視覺文章範例","license":"MIT"},
  {"file":"baoyu-fresh.webp","repo":"JimLiu/baoyu-skills","url":"https://raw.githubusercontent.com/JimLiu/baoyu-skills/main/screenshots/xhs-images-styles/fresh.webp","title":"Baoyu Skills 原作者的 fresh 配圖風格示例","license":"MIT"},
  {"file":"uiux-website.png","repo":"nextlevelbuilder/ui-ux-pro-max-skill","url":"https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/screenshots/website.png","title":"UI UX Pro Max 原作者的網站介面範例","license":"MIT"},
  {file:'studio-specimen.svg',repo:'MengTo/Skills',url:'https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-isometric-mono/examples/design-studio.svg',title:'等距單色設計工作室插畫',license:'MIT'},
  {file:'mengto-gouache.jpg',repo:'MengTo/Skills',url:'https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-grainy-gouache/demo/preview.jpg',title:"MengTo 原作者的顆粒粉彩 SVG 範例：狐狸、水獺、貓頭鷹沿用粉紅背景、暗紫陰影與顆粒邊緣，展示系列配圖的一致性；不代表後續新增的影片或 AI 分身成果；非本站生成",license:'MIT'},
  {file:'mengto-styles.jpg',repo:'MengTo/Skills',url:'https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/styles.jpg',title:'十四種插畫風格總覽',license:'MIT'},
  {file:'pixel-capybara.gif',repo:'Gamezxz/pixel-art-studio',url:'https://raw.githubusercontent.com/Gamezxz/pixel-art-studio/main/docs/assets/capy_walk_down.gif',title:'水豚走路動畫',license:'MIT'},
  {file:'anatomy-engine.webp',repo:'wheresryan22/anatomy',url:'https://raw.githubusercontent.com/wheresryan22/anatomy/main/.github/assets/raptor-engine-firing.webp',title:'Raptor 引擎運作圖解',license:'MIT'},
  {file:'diagram-flowchart.webp',repo:'cathrynlavery/diagram-design',url:'https://raw.githubusercontent.com/cathrynlavery/diagram-design/main/docs/screenshots/thumbs/flowchart.webp',title:'流程圖範例',license:'MIT'},
  {file:'logo-examples.png',repo:'kaankiziltug/logo-design-skill',url:'https://raw.githubusercontent.com/kaankiziltug/logo-design-skill/main/docs/images/hero.png',title:'標誌概念範例',license:'MIT'}
];

applyNovemberUpdates(articles);

applyTodayUpdates(articles);

applyNovember5Updates(articles);

applyNovember6Updates(articles);

applyNovember7Updates(articles);

applyNovember7Corrections(articles);

applyNovember8Updates(articles);

applyNovember9Updates(articles);

applyNovember10Updates(articles);

import {applyNovember12Updates} from './updates-2026-11-12.mjs';
applyNovember12Updates(articles);
import {applyNovember13Updates} from './updates-2026-11-13.mjs';
applyNovember13Updates(articles);

import {applyNovember14Updates} from './updates-2026-11-14.mjs';
applyNovember14Updates(articles);

import {applyNovember15Updates} from './updates-2026-11-15.mjs';
applyNovember15Updates(articles);
import {applyNovember16Updates} from './updates-2026-11-16.mjs';
applyNovember16Updates(articles);
import {applyNovember17Updates} from './updates-2026-11-17.mjs';
applyNovember17Updates(articles);

import {applyNovember18Updates} from './updates-2026-11-18.mjs';
applyNovember18Updates(articles);

import {applyNovember19Updates} from './updates-2026-11-19.mjs';
applyNovember19Updates(articles);

import {applyNovember20Updates} from './updates-2026-11-20.mjs';
applyNovember20Updates(articles);

import {applyNovember23Updates} from './updates-2026-11-23.mjs';
applyNovember23Updates(articles);

import {applyNovember24Updates} from './updates-2026-11-24.mjs';
applyNovember24Updates(articles);

import {applyNovember25Updates} from './updates-2026-11-25.mjs';
applyNovember25Updates(articles);

import {applyNovember26Updates} from './updates-2026-11-26.mjs';
applyNovember26Updates(articles);

import {applyNovember30Updates} from './updates-2026-11-30.mjs';
applyNovember30Updates(articles);

import {applyDecember1Updates} from './updates-2026-12-01.mjs';
applyDecember1Updates(articles);

import {applyDecember2Updates} from './updates-2026-12-02.mjs';
applyDecember2Updates(articles);

articles.unshift(...december3Articles);
import {applyDecember3Updates} from './updates-2026-12-03.mjs';
applyDecember3Updates(articles);

import {newArticles as december4Articles} from "./new-2026-12-04.mjs";
articles.unshift(...december4Articles);
import {applyDecember4Updates} from "./updates-2026-12-04.mjs";
applyDecember4Updates(articles);
assetSources.push({"file":"line-art-walker.gif","repo":"JDhruv14/line-art-animation","url":"https://raw.githubusercontent.com/JDhruv14/line-art-animation/f9be468823ce9efa763be038dca1a90077d2404e/media/walker.gif","title":"Line-Art Animation 原作者的細線條人物行走動畫；MIT，非本站生成或實測","license":"MIT"});

import {newArticles as december7Articles} from "./new-2026-12-07.mjs";
articles.unshift(...december7Articles);
import {applyDecember7Updates} from "./updates-2026-12-07.mjs";
applyDecember7Updates(articles);
import {applyDecember8Updates} from './updates-2026-12-08.mjs';
applyDecember8Updates(articles);
assetSources.push({"file":"pixelcore-glasshouse.png","repo":"xikhar/pixelcore","url":"https://raw.githubusercontent.com/xikhar/pixelcore/d6ed15e496217985402e6ef0f6c37bb6d35d7b42/skills/pixelcore/assets/gallery/made-with-engine/glasshouse-afternoon@2x.png","title":"Shikhar／pixelcore，作者提供的代理使用隨附引擎製作成果；非本站實測，也非圖像模型生成示意：午後溫室與格柵光影（MIT）","license":"MIT"});

import {newArticles as december8Articles} from "./new-2026-12-08.mjs";
articles.unshift(...december8Articles);
assetSources.push({"file":"plotter-iris.png","repo":"pasqualevitiello/plotter","url":"https://raw.githubusercontent.com/pasqualevitiello/plotter/a45da59517cac99d7905c3b25fc394858ed7a662/.github/assets/iris-aperture.png","title":"Pasquale Vitiello／Plotter 原作者光圈線稿示例（MIT）；非本站生成或實測","license":"MIT"});

import {newArticles as december9Articles} from "./new-2026-12-09.mjs";
articles.unshift(...december9Articles);
import {applyDecember9Updates} from "./updates-2026-12-09.mjs";
applyDecember9Updates(articles);
assetSources.push({"file":"papercraft-pine-forest.jpg","repo":"xikhar/papercraft","url":"https://raw.githubusercontent.com/xikhar/papercraft/30e9aaff8aa244e2237f3ea8921952dcd2e8cda8/skills/papercraft/assets/gallery/pine-forest.jpg","title":"Shikhar／Papercraft 原作者來源遊戲的紙雕松林畫面（MIT）；非本站生成或實測","license":"MIT"});

import {refreshDecember9SkillLinks} from "./updates-2026-12-09.mjs";
refreshDecember9SkillLinks(articles);

import {applyDecember10Updates} from "./updates-2026-12-10.mjs";
applyDecember10Updates(articles);

import {newArticles as december10Articles} from "./new-2026-12-10.mjs";
articles.unshift(...december10Articles);
assetSources.push({"file":"procedural-art-rain.jpg","repo":"dogum/procedural-art","url":"https://raw.githubusercontent.com/dogum/procedural-art/6da017e35e474dab30dfe1ea25ed441f9c2b8125/docs/media/pt_rain.jpg","title":"Greg（dogum）／Procedural Art 原作者 Rain at blue hour：Python 色塊構圖與模擬油彩筆觸，Apache-2.0；非本站生成或實測","license":"Apache-2.0"});

import {applyDecember11Updates} from "./updates-2026-12-11.mjs";
applyDecember11Updates(articles);
import {newArticles as december11Articles} from "./new-2026-12-11.mjs";
articles.unshift(...december11Articles);
assetSources.push({"file":"shader-art-coding-still-life.png","repo":"gokayfem/shader-skills","url":"https://raw.githubusercontent.com/gokayfem/shader-skills/69352bd2edcb4a1cdaeb023edcf4edb8d15a8862/gallery/raymarch-sdf.png","title":"gokayfem／Shader Art Coding 原作者 Studio Still Life：以 GLSL 程序形狀、光線與材質渲染的靜物範例，MIT；非本站生成或實測","license":"MIT"});

import {applyDecember12Updates} from "./updates-2026-12-12.mjs";
applyDecember12Updates(articles);
import {newArticles as december12Articles} from "./new-2026-12-12.mjs";
articles.unshift(...december12Articles);
assetSources.push({"file":"pixelbolt-library.gif","repo":"skulitom/Pixelbolt","url":"https://raw.githubusercontent.com/skulitom/Pixelbolt/fd1e37f47e4124afceda4d17b14f12cd4a12c4f8/showcase/gallery/library.gif","title":"skulitom／Pixelbolt 原作者像素圖書館動畫：書櫃、吊燈與貓，MIT；非本站生成或實測","license":"MIT"});
assetSources.push({"file":"geomeshy-crab.png","repo":"LucasLuchetta/GeoMeshy","url":"https://raw.githubusercontent.com/LucasLuchetta/GeoMeshy/6c61080385fcbc8b3dd648894e1d95e914961c24/docs/img/crab.png","title":"Lucas Luchetta／GeoMeshy 原作者 Mechanical crab 04 glow 多視角作品，MIT；非本站生成或實測","license":"MIT"});

import {applyDecember13Updates} from "./updates-2026-12-13.mjs";
applyDecember13Updates(articles);
import {newArticles as december13Articles} from "./new-2026-12-13.mjs";
articles.unshift(...december13Articles);
assetSources.push({"file":"mingfeng-pixel-art-studio-hud.png","repo":"MingfengHong/pixel-art-studio","url":"https://raw.githubusercontent.com/MingfengHong/pixel-art-studio/f5e5099f20eed1d13065e3900bcf2d1511e4eb44/skills/pixel-art-studio/assets/examples/side-scroller/hud/screens/hud.png","title":"MingfengHong／Pixel Art Studio 作者原創橫向卷軸場景與遊戲 HUD，MIT；非本站生成或實測","license":"MIT"});

import {applyDecember14Updates} from "./updates-2026-12-14.mjs";
applyDecember14Updates(articles);
import {newArticles as december14Articles} from "./new-2026-12-14.mjs";
articles.unshift(...december14Articles);
assetSources.push({"file":"inkworks-engine-figure.webp","repo":"Moh4696/inkworks-skill","url":"https://raw.githubusercontent.com/Moh4696/inkworks-skill/8769b7d4191088a94448294d7bd28ae84d34906c/examples/engine-figure.webp","title":"exploraX／Inkworks 原作者四缸引擎工程圖頁面，MIT；非本站生成或實測","license":"MIT"});

import {newArticles as december15Articles} from "./new-2026-12-15.mjs";
articles.unshift(...december15Articles);
import {applyDecember15Updates} from "./updates-2026-12-15.mjs";
import december15Snapshot from "./snapshot.json" with {type:"json"};
applyDecember15Updates(articles,december15Snapshot);
assetSources.push({"file":"generative-illustration-showcase.gif","repo":"iart-ai/generative-illustration-skills","url":"https://raw.githubusercontent.com/iart-ai/generative-illustration-skills/0663e9c405ebb3d9f06bdfbe212ab977a096ddd5/showcase.gif","title":"iart.ai 原作者動態插畫展示（MIT）；非本站生成或實測","license":"MIT"});

import {newArticles as december16Articles} from "./new-2026-12-16.mjs";
articles.unshift(...december16Articles);
import {applyDecember16Updates} from "./updates-2026-12-16.mjs";
applyDecember16Updates(articles);
assetSources.push({"file":"spritecast-chibi-pixel.gif","repo":"Sunghwan0112/spritecast","url":"https://raw.githubusercontent.com/Sunghwan0112/spritecast/7f40a7e6bcf4b68ee58791a9bd5e30ba1115bdd3/docs/chibi-pixel.gif","title":"Sunghwan Baek／SpriteCast 原作者四個 Q 版像素角色行走示例，MIT；非本站生成或實測","license":"MIT"});

import {newArticles as december17Articles} from "./new-2026-12-17.mjs";
articles.unshift(...december17Articles);
import {applyDecember17Updates} from "./updates-2026-12-17.mjs";
applyDecember17Updates(articles);
assetSources.push({"file":"oil-motion-author.webp","repo":"oil-oil/oil-motion","url":"https://raw.githubusercontent.com/oil-oil/oil-motion/e89f2344c6f532d3da2c71e66ddf84c801cc1662/assets/readme/source/hero-illustration-crop-v1.webp","title":"Lin Zhihuang／Oil Motion 原作者流程概念插畫：以旋鈕控制手機連續影格，MIT；不是實際動畫成果或本站生成","license":"MIT"});

import {newArticles as december18Articles} from "./new-2026-12-18.mjs";
articles.unshift(...december18Articles);
import {applyDecember18Updates} from "./updates-2026-12-18.mjs";
applyDecember18Updates(articles);

import {applyDecember19Updates} from "./updates-2026-12-19.mjs";
applyDecember19Updates(articles);

import {newArticles as december20Articles} from "./new-2026-12-20.mjs";
articles.unshift(...december20Articles);
import {applyDecember20Updates} from "./updates-2026-12-20.mjs";
applyDecember20Updates(articles);

import {newArticles as december21Articles} from "./new-2026-12-21.mjs";
articles.unshift(...december21Articles);
import {applyDecember21Updates} from "./updates-2026-12-21.mjs";
applyDecember21Updates(articles);
assetSources.push({"file":"spotkit-contact-light.svg","repo":"Devesh-Shirsath/spotkit","url":"https://raw.githubusercontent.com/Devesh-Shirsath/spotkit/f9b6a611e14c68a88fae44b4c67777a25b9c1d2c/examples/contact-light.svg","title":"Devesh Shirsath／Spotkit 原作者十二張產品功能 SVG 插畫，MIT；Phosphor 圖示 MIT；非本站生成或實測","license":"MIT"});

import {newArticles as december22Articles} from "./new-2026-12-22.mjs";
articles.unshift(...december22Articles);
import {applyDecember22Updates} from "./updates-2026-12-22.mjs";
applyDecember22Updates(articles);
import {refreshDecember22Body} from "./updates-2026-12-22.mjs"; refreshDecember22Body(articles);
import {newArticles as december23Articles} from './new-2026-12-23.mjs';
articles.unshift(...december23Articles);
import {applyDecember23Updates} from './updates-2026-12-23.mjs';
applyDecember23Updates(articles);
import {newArticles as december24Articles} from './new-2026-12-24.mjs';
articles.unshift(...december24Articles);
import {applyDecember24Updates} from './updates-2026-12-24.mjs';
applyDecember24Updates(articles);
assetSources.push({"file":"nb3-quad-pets.gif","repo":"cayden970207/nb3-pixel-character-craft","url":"https://raw.githubusercontent.com/cayden970207/nb3-pixel-character-craft/519beae0b306bdc26e19b371b8ad16fd8456d641/samples/gifs/demo_quad_pets_showcase.gif","title":"cayden970207／NB3 Pixel Character Craft 作者三種四足像素寵物動作示例，samples/ 採 CC0-1.0；非本站生成或實測","license":"CC0-1.0"});

import {newArticles as december25Articles} from './new-2026-12-25.mjs';
articles.unshift(...december25Articles);
import {applyDecember25Updates} from './updates-2026-12-25.mjs';
applyDecember25Updates(articles);
assetSources.push({"file":"blender-anything-examples.jpg","repo":"TiElixir/blender-anything","url":"https://raw.githubusercontent.com/TiElixir/blender-anything/6b7f37916a9d6ca59ec1fb385ed9f99f24a19459/docs/assets/examples.jpg","title":"BLENDER-ANYTHING contributors 原作者兩個合成測試場景，每組左為原測試影片、右為重建，MIT；非實拍或本站測試","license":"MIT"});

import {newArticles as december26Articles} from './new-2026-12-26.mjs';
articles.unshift(...december26Articles);
import {applyDecember26Updates} from './updates-2026-12-26.mjs';
applyDecember26Updates(articles);
assetSources.push({"file":"pixelbanana-bow-128.png","repo":"pkid9212/pixelbanana-skills","url":"https://raw.githubusercontent.com/pkid9212/pixelbanana-skills/ee772464eb9613e5959b90319d8e694ddd91b6a6/docs/bow/bow_128.png","title":"pkid9212／Pixelbanana 原作者 README 的 128 格弓箭示例，由 Gemini 生成，MIT；非本站生成或實測","license":"MIT"});
import {newArticles as december27Articles} from './new-2026-12-27.mjs';
articles.unshift(...december27Articles);
import {applyDecember27Updates} from './updates-2026-12-27.mjs';
applyDecember27Updates(articles);
assetSources.push({file:'paper-terrain-westport.jpg',repo:'alexanderchen/paper-terrain',url:'https://raw.githubusercontent.com/alexanderchen/paper-terrain/56717e29ea239ed4023925a077abd2ea233b0cb1/docs/previews/westport-ma.jpg',title:'Alexander Chen／Paper Terrain 原作者 Westport, MA 歷史地圖立體預覽；MIT，底圖與高程來源 USGS；非本站生成或實測',license:'MIT'});

import {newArticles as december28Articles} from './new-2026-12-28.mjs';
articles.unshift(...december28Articles);
import {applyDecember28Updates} from './updates-2026-12-28.mjs';
applyDecember28Updates(articles);

import {newArticles as december29Articles} from './new-2026-12-29.mjs';
articles.unshift(...december29Articles);
import {applyDecember29Updates} from './updates-2026-12-29.mjs';
applyDecember29Updates(articles);
assetSources.push({"file":"brand-system-brand-lock.png","repo":"amirmushichge/brand-system-skill","url":"https://raw.githubusercontent.com/amirmushichge/brand-system-skill/7ba851086f491beca840d93d0339d0ec7b36e9c0/assets/brand-lock.png","title":"Amir Mushich／Lovart Brand System Skill 原作者 Brand Lock 流程圖，CC BY 4.0；保留原圖未修改，非生成品牌成品或本站實測","license":"CC BY 4.0"});
import {newArticles as december30Articles} from './new-2026-12-30.mjs';
articles.unshift(...december30Articles);
import {applyDecember30Updates} from './updates-2026-12-30.mjs';
applyDecember30Updates(articles);

import {newArticles as december31Articles} from './new-2026-12-31.mjs';
articles.unshift(...december31Articles);
import {applyDecember31Updates} from './updates-2026-12-31.mjs';
applyDecember31Updates(articles);

import {newArticles as january1Articles} from './new-2027-01-01.mjs';
articles.unshift(...january1Articles);
import {applyJanuary1Updates} from './updates-2027-01-01.mjs';
applyJanuary1Updates(articles);
assetSources.push({"file":"blender-to-web-compare.jpg","repo":"cth9191/blender-to-web","url":"https://raw.githubusercontent.com/cth9191/blender-to-web/23c7eebd0b5b8d4ea537b1492a5c4a9c7f304470/docs/img/web-compare.jpg","title":"Chase AI 原作者引擎比較圖：Blender 原模型、166 萬三角面網頁版、32.8 萬三角面降級版；MIT，非本誌實測","license":"MIT"});

import {newArticles as january2Articles} from './new-2027-01-02.mjs';
articles.unshift(...january2Articles);
import {applyJanuary2Updates} from './updates-2027-01-02.mjs';
applyJanuary2Updates(articles);
assetSources.push({"file":"ian-xiaohei-scenes-overload.png","repo":"helloianneo/ian-xiaohei-scenes","url":"https://raw.githubusercontent.com/helloianneo/ian-xiaohei-scenes/32ad120ca50d7ab1395170801cb4888c1d5f779c/examples/images/02-message-overload.png","noticeURL":"https://raw.githubusercontent.com/helloianneo/ian-xiaohei-scenes/32ad120ca50d7ab1395170801cb4888c1d5f779c/NOTICE.md","title":"Ian／Ian Xiaohei Scenes 作者的訊息過載範例，由 Ian 生成並作為技能母版；MIT 及 NOTICE，原樣引用，非本誌實測","license":"MIT"});
