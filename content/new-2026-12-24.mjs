export const newArticles = [
  {
    "slug": "nb3-pixel-character-craft",
    "repo": "cayden970207/nb3-pixel-character-craft",
    "name": "NB3 Pixel Character Craft",
    "category": "像素與遊戲",
    "kind": "Skill",
    "published": "2026-12-24",
    "title": "把角色與貓狗寵物，整理成可用於遊戲的像素行走表",
    "short": "角色換裝、四足寵物與多向精靈表",
    "dek": "先確認角色，再借助姿勢模板生成動作，拆成透明像素影格與引擎用圖集；需另備 Nano Banana 3 生圖服務。",
    "intro": "這個 Skill 把像素角色製作分成角色造型、動作模板和圖集整理。除了人類的等距八向、俯視四向與橫向角色，V3 還提供貓、柴犬、小豬與靈狐的四足模板，可調頭身、腿長、耳朵和尾巴，避免所有動物都套同一副身形。生圖由作者稱為 Nano Banana 3 的外部工具負責，隨附 Python 會協助去底色、拆格與合成。",
    "process": "先選視角、尺寸和人形／動物模板，確定要從自己的角色或作者起始圖改造。先確認角色定稿和代表方向的試作，才批次生成其他方向；四足詳細流程還要求檢查 SE 與 E。生成大尺寸姿勢卡後，再按原生格距取回像素、清除底色，將部分方向鏡像，最後播放檢查腳底、輪廓和幀間閃動。",
    "example": "「為我的牧場遊戲做一隻三花貓伙伴，64×64、八方向行走；先確認臉型與側面步態，再完成其他方向。保留長尾巴和毛色，交付透明 PNG 精靈表、方向／腳底基準資料，以及 Godot 匯入說明。」這是本站建議需求，沒有執行或付費生成。",
    "fit": "適合獨立遊戲美術、RPG／牧場遊戲原型作者，以及已有角色設計、想補齊行走和簡單日常動作的人。它能提供一致規格與姿勢參照，成品仍需要人看圖修正；非對稱裝備也需人工檢查鏡像後是否合理。",
    "requirements": "需要能讀檔、看圖與執行 Python 的助手，另備可接收參考圖的 Nano Banana 3 服務或網頁介面。整理工具使用 Python、Pillow、NumPy，作者示例透過 uv 執行；瀏覽器可看本機圖庫，接入遊戲另需 Godot、Unity、Phaser 或 RPG Maker。自動 API 與人工網頁轉交是兩條路線；本站未核實服務名稱對應的固定模型 ID，也沒有驗證跨平台安裝。",
    "costs": "程式、文件與檢視器採 MIT；LICENSE 明列 mannequins/、samples/ 美術素材採 CC0-1.0。README 也把 starters 宣告為 CC0，但 LICENSE 的資料夾範圍沒有逐字列到 starters，若要大量再散布該目錄宜先釐清。生圖服務的帳號、額度或 API 依使用者方案計費，人工網頁路線也不等於免費。作者估算八方向一個動作循環生成五個方向、另三個鏡像，角色定稿與重試另加；四足試作有兩個方向，不能把所有預算都當兩次生圖。",
    "outputs": "透明 PNG 精靈表、各方向影格、.meta.json 與 .qc.json，以及遊戲引擎的格子大小、方向順序、腳底基準和播放建議。一般行走可用八格，橫向套組用四格並產生左右兩向；另外附喝茶、聊天、揮手等十四種日常動作模板。",
    "caveat": "2026-12-24 首次收錄，核對時 1,625 星；儲存庫建立於 2026-12-13，預設分支最後提交為 12 月 18 日，並非今天發布。0 漏色、0 裁切與節省 37.5% 等數字是作者案例／估算，不是本站測試或所有輸出的保證。生圖仍可能改動毛色、臉部或左右特徵，PNG 品質與引擎內的動作銜接應分別確認。主圖來自 samples/，依其明列 CC0 聲明保存；非本站生成或實測。",
    "image": "nb3-quad-pets.gif",
    "imageAlt": "cayden970207／NB3 Pixel Character Craft 作者三種四足像素寵物動作示例，samples/ 採 CC0-1.0；非本站生成或實測",
    "source": "https://github.com/cayden970207/nb3-pixel-character-craft/blob/519beae0b306bdc26e19b371b8ad16fd8456d641/README.md",
    "skill": "https://github.com/cayden970207/nb3-pixel-character-craft/blob/519beae0b306bdc26e19b371b8ad16fd8456d641/SKILL.md",
    "authorExample": "https://github.com/cayden970207/nb3-pixel-character-craft/blob/519beae0b306bdc26e19b371b8ad16fd8456d641/samples/gifs/demo_quad_pets_showcase.gif",
    "extraSource": "https://github.com/cayden970207/nb3-pixel-character-craft/blob/519beae0b306bdc26e19b371b8ad16fd8456d641/LICENSE",
    "extraSourceLabel": "素材 CC0 與程式 MIT 的分開授權聲明"
  }
];
