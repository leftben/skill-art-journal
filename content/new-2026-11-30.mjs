export const newArticles = [
  {
    "slug": "pixelfx-godot",
    "repo": "winkidney/pixelfx-godot",
    "name": "pixelfx for Godot",
    "category": "像素與遊戲",
    "kind": "單項 Skill",
    "published": "2026-11-30",
    "title": "把像素火焰、魔法與受擊節奏帶進 Godot",
    "short": "244 種程式像素特效與圖集烘焙",
    "dek": "選現成效果、調色與時機，再烘焙成 Godot 可用的動畫素材。",
    "intro": "做了一個像素法師，招式卻像貼上去的亮片？pixelfx for Godot 不只放光，也把出招前搖、命中停頓和收招節奏一起交代。它是 Patch 的 pixelfx 的 Godot 移植版，附有讓助手查找、使用與修整效果的真正 Skill。",
    "process": "先從 244 種效果挑選，換色、改種子或翻轉；把效果節點放到角色腳邊或命中點，再按角色動作對齊時間。預設 BAKED 首次繪製後共享影格，也可輸出透明 PNG 圖集、帶時機資料的 JSON 與 SpriteFrames。另一個原生粒子專案用 GPU 粒子及 shader 重建效果，並提供部分合成音效；它不是逐像素相同的移植。",
    "example": "替冰法師做紫色冰霜新星：先看三種候選，挑輪廓清楚的一種；讓角色抬手後爆發，命中時停頓，再烘焙成 AnimatedSprite2D 使用的 SpriteFrames。這是本站需求範例，未執行專案。",
    "fit": "適合 Godot 像素遊戲開發者、技術美術，以及想把命中感和特效節奏一起設計的小團隊。",
    "requirements": "Godot 4.4 以上，作者標示測試於 4.7；可讀取 Skill 的助手。Node 18+ 僅供與原始 JavaScript 比對，FFmpeg 僅供 GIF／MP4 預覽。指令範例採 shell，Windows 的指令環境需自行確認。",
    "costs": "程式與效果採 MIT，需保留聲明；Godot 免費，沒有必須呼叫的付費生圖 API。助手本身額度另計。gallery/fonts 的 Patch Pixel 字型保留權利，不能當 MIT 字型另行使用；本站沒有複製該字型。",
    "outputs": "Godot 效果節點、透明 PNG 圖集、Aseprite 風格 JSON、SpriteFrames，以及選用的預覽影片與原生粒子音效。",
    "caveat": "2026-11-30 首次收錄，儲存庫建立於 2026-11-06，不是今天發布；本次核實 312 星。LIVE 每幀由 CPU 繪製，複雜效果可能很慢；BAKED 的首次繪製與顯存也有成本。README 效能數據是作者特定硬體測量，本站未實測。主圖是 README 沿用的原始 pixelfx 效果蒙太奇，不是 Godot 原生粒子的逐像素驗證，也不是本站生成。",
    "source": "https://github.com/winkidney/pixelfx-godot/blob/88eeaaf3033987843265eb81f6061510c0dd664d/README.md",
    "skill": "https://github.com/winkidney/pixelfx-godot/blob/88eeaaf3033987843265eb81f6061510c0dd664d/godot/skills/pixelfx-godot/SKILL.md",
    "authorExample": "https://github.com/winkidney/pixelfx-godot/blob/88eeaaf3033987843265eb81f6061510c0dd664d/docs/readme/montage.gif",
    "image": "pixelfx-godot-montage.gif",
    "imageAlt": "作者 README 的原始 pixelfx 特效蒙太奇：火焰、瀑布、傳送門與魔法；非本站生成或 Godot 實測"
  }
];

