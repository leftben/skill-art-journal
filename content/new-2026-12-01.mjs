export const newArticles = [
  {
    "slug": "svg-skills",
    "repo": "syi0808/svg-skills",
    "name": "SVG Skills",
    "category": "插畫與圖解",
    "kind": "3 項 Skill 合集",
    "published": "2026-12-01",
    "title": "讓插畫保留可修改的線條與部件",
    "short": "插畫規劃、SVG 繪製與圖片轉向量",
    "dek": "把火箭、月球與窗戶分成可修改的向量部件，改圖後再渲染檢查。",
    "intro": "想把自己畫的火箭圖轉成放大不糊、窗戶還能單獨修改的 SVG？SVG Skills 把視覺規劃、向量繪製和圖片轉向量分成三項技能，讓助手先看清楚形狀與比例，再建立真正可編輯的線條。也能從文字需求開始畫新插畫，或只改既有 SVG 的一個部件。",
    "process": "新作品先整理構圖、色彩和物件關係，再用有名稱的路徑與群組畫 SVG。圖片轉換則直接依原圖重建輪廓、留白和顏色；不把點陣圖嵌入 SVG 冒充向量。完成後檢查結構、渲染預覽，對照原圖修正最明顯的差異。三項能力可分開使用，不必每次都走完全部流程。",
    "example": "把我自己的火箭 PNG 轉成可編輯 SVG，保持原比例、底色與月球位置；再只放大火箭窗戶，交付 SVG 和預覽圖。這是本站需求範例，未執行專案。",
    "fit": "適合製作網站插畫、圖示、小型品牌素材，以及希望日後能分件改色、改尺寸的設計師。",
    "requirements": "需要能讀取 Skill、編輯檔案和查看圖片的 AI 助手。規劃與檢查用 Python 3.10+；渲染需 rsvg-convert 或 CairoSVG，比較圖片另需 Pillow。作者測試過的 npx 安裝路徑需 Node 22.20+，這不是向量繪製本身的必要條件。",
    "costs": "本專案原創內容採 MIT，需保留聲明；基本繪製與轉換不必呼叫生圖 API、使用 GPU 或付費描圖服務。助手本身額度另計；若自行選用額外生圖參考，才依供應商計費。",
    "outputs": "可分件編輯的 SVG、PNG 預覽；多物件工作可另附記錄構圖與部件對應的 scene.json。",
    "caveat": "2026-12-01 首次收錄，儲存庫建立於 2026-08-28，不是今天發布；核實 7 星，屬小眾候選。這不是 Chat2SVG 官方研究模型，也不提供照片無損轉向量的保證。內附工具支援的是有限的靜態 SVG 範圍，例如不支援模糊濾鏡。作者只展示單一範例與工具檢查；結構通過不代表畫得好，本站未執行候選。主圖是 Yein Sung 的 Moon Flight 原作預覽，非本站生成。",
    "source": "https://github.com/syi0808/svg-skills/blob/61265b82d7800728a0c6521eb4cd89bc2b9451c2/README.md",
    "skill": "https://github.com/syi0808/svg-skills/blob/61265b82d7800728a0c6521eb4cd89bc2b9451c2/vector-illustration/SKILL.md",
    "authorExample": "https://github.com/syi0808/svg-skills/blob/61265b82d7800728a0c6521eb4cd89bc2b9451c2/examples/moon-flight/review.md",
    "image": "svg-skills-moon-flight.png",
    "imageAlt": "Yein Sung 原作 Moon Flight：深藍底上的珊瑚紅火箭、薄荷色窗戶與淡黃月球；SVG 渲染預覽，非本站生成或實測"
  }
];
