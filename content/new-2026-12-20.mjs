export const newArticles = [
  {
    "slug": "blender-cinematic-loops",
    "repo": "amirmushichge/blender-cinematic-loops",
    "name": "Blender Cinematic Loops",
    "category": "3D 與材質",
    "kind": "單一 Skill",
    "published": "2026-12-20",
    "title": "用 Blender 導演循環短片，也交代畫面怎麼做出來",
    "short": "鏡頭、循環接縫與製作拆解",
    "dek": "先驗證低解析動態，再做材質、燈光與成片，保留可編輯場景。",
    "intro": "這個給 Codex 等本機助手使用的技能，把一句動畫需求拆成動作、鏡頭、光線與交付檢查。重點是讓鏡頭中的主角看得清楚、動作有重量，循環播放時不突然跳回起點；也能製作從幾何、線框到成片的同步拆解。",
    "process": "先確認主角、動作、情緒、比例與秒數，用簡單幾何和低解析動畫確認節奏。最難的角度與循環前後先看過，再補材質和反射。乾淨成片與拆解版分開保存，最後重新開啟場景、解碼實際輸出，核對影格數、尺寸、聲音及接縫。",
    "example": "「做一段六秒直式循環：金屬甲蟲在黑膠唱片上展翅，鏡頭從唱針旁升起，再回到開場反射。先給低解析動態測試，保留甲蟲輪廓；交付 .blend、乾淨 MP4 與線框拆解版。」這是本站建議需求，未執行候選。",
    "fit": "適合動態設計師、3D 美術與想做作品集短片的人。需要願意看低解析測試並調整鏡頭；不會只靠一句指令保證電影品質。作者 Undertow Night 車街短片展示方法，隨附範例實際建立的是另一個動態雕塑，並未附送車街場景。",
    "requirements": "作者範例使用 Blender 5.2、Python 3、FFmpeg 與 ffprobe，命令以 PowerShell 撰寫，不需 Blender 外掛。需要可操作本機檔案的 AI 助手；渲染可用 CPU，支援的顯示卡後端依硬體選擇，先測一格的時間與記憶體。",
    "costs": "工作流程沒有必要的付費生圖 API；助手方案、本機渲染時間、電力與硬碟空間仍有成本。自行選用 Tripo 或其他生成資產才另有服務費。此庫目前沒有明確 LICENSE，不能把公開可讀當作可自由再散布；商用或複製技能程式前需確認權利。",
    "outputs": "可編輯 .blend、逐格 PNG、乾淨 MP4、線框／追蹤／燈光拆解版及檢查紀錄。隨附渲染工具輸出 8-bit PNG；需要 HDR 調色、精細遮罩或可相加的燈光分層，應另建線性 EXR 流程。",
    "caveat": "2026-12-20 首次收錄，89 星，是小型專案而非熱門保證；庫於 12 月 12 日建立。循環範例多算一張比對影格，例如算 73 張、只輸出 72 張；數值檢查無法取代實際播放。續算會核對場景與工具，但不雜湊外部素材，換貼圖後需另建輸出批次。原作車模含 CC BY 4.0 署名要求，其他素材各有條件；沒有明確再利用授權，因此本站只連結作者影片，配圖是本站功能示意，未安裝或渲染測試。",
    "source": "https://github.com/amirmushichge/blender-cinematic-loops/blob/917a4d72e690675896f2bd01255b315871838a45/README.md",
    "skill": "https://github.com/amirmushichge/blender-cinematic-loops/blob/917a4d72e690675896f2bd01255b315871838a45/skills/blender-cinematic-loops/SKILL.md",
    "authorExample": "https://github.com/amirmushichge/blender-cinematic-loops#blender-cinematic-loops",
    "extraSource": "https://github.com/amirmushichge/blender-cinematic-loops/blob/917a4d72e690675896f2bd01255b315871838a45/skills/blender-cinematic-loops/references/production.md",
    "extraSourceLabel": "作者渲染、續算與影片檢查說明"
  }
];
