export const newArticles = [
  {
    "slug": "spotkit",
    "repo": "Devesh-Shirsath/spotkit",
    "name": "Spotkit",
    "category": "插畫與圖解",
    "kind": "單一 Skill",
    "published": "2026-12-21",
    "title": "把產品功能畫成一整套安靜、可編輯的 SVG 插畫",
    "short": "產品功能與空狀態的向量插畫",
    "dek": "十二種構圖與統一色彩規格，讓文件、功能卡片和空狀態看起來屬於同一套。",
    "intro": "Spotkit 讓 AI 助手把功能描述拆成簡單介面元素，再直接撰寫 SVG。例如用幾張卡片、連線與權限標記表達團隊存取，而不是畫一張完整產品截圖。它提供固定的線條、陰影、留白與十二種構圖，適合連續製作多張小插畫。",
    "process": "先說清楚功能在做什麼，再選分組、連接、審核或前後狀態等關係。從最接近的作者構圖修改內容，用二到五種主要元素表達重點；最後檢查線寬、陰影、邊界與整組構圖是否過度重複。",
    "example": "「替 SaaS 文件做三張小插畫：API 版本管理、角色權限、帳單審核。沿用同一組暖灰與綠色，三張使用不同合適構圖；交付 SVG、明暗配色與網頁內嵌建議。」這是本站建議需求，沒有執行候選。",
    "fit": "適合產品／UX 設計師、前端工程師、SaaS 團隊與文件維護者，尤其是要補齊多個功能卡片或空狀態的人。目前只有一套完整視覺預設；大型敘事插畫仍需另外設計。",
    "requirements": "需要能讀取技能文件並撰寫 SVG 的助手，例如 Claude Code、Codex 或其他支援 Agent Skills 的工具。瀏覽器可看圖；Python 3 用於重新產生範例及檢查，作者表示無其他必要依賴。Figma 可匯入已展平色彩的 SVG。",
    "costs": "技能與範例以 MIT 提供，Phosphor 圖示另保留其 MIT 聲明。基本流程由助手寫向量程式，沒有必要的付費生圖 API；助手方案可能有費用，Figma 依使用者方案。外部圖像模型只在主動選擇時另計。",
    "outputs": "可編輯 SVG、單檔明暗主題、已展平色彩的輸出，以及功能解讀與構圖說明。原作者提供十二張插畫、明暗範例、瀏覽器圖庫與檢查工具。",
    "caveat": "2026-12-21 首次收錄，核對時 183 星；專案建立於 2026-09-08，並非今天發布。CSS 變數主題要用 inline SVG；img 或 object 不會繼承外部變數，需使用 flat 版本。多張內嵌圖需替 ID 加不同後綴，避免遮罩串用；Figma 不保留 SVG 濾鏡陰影。小於約 96px 時細線可能消失。作者也承認語意是否易懂仍需人工判斷。本站僅閱讀文件，未安裝或執行。",
    "image": "spotkit-contact-light.svg",
    "imageAlt": "Devesh Shirsath／Spotkit 原作者十二張產品功能 SVG 插畫合輯，MIT，含 Phosphor 圖示；非本站生成或實測",
    "source": "https://github.com/Devesh-Shirsath/spotkit/blob/f9b6a611e14c68a88fae44b4c67777a25b9c1d2c/README.md",
    "skill": "https://github.com/Devesh-Shirsath/spotkit/blob/f9b6a611e14c68a88fae44b4c67777a25b9c1d2c/SKILL.md",
    "authorExample": "https://github.com/Devesh-Shirsath/spotkit/blob/f9b6a611e14c68a88fae44b4c67777a25b9c1d2c/examples/contact-light.svg",
    "extraSource": "https://github.com/Devesh-Shirsath/spotkit/blob/f9b6a611e14c68a88fae44b4c67777a25b9c1d2c/SPEC.md",
    "extraSourceLabel": "作者構圖與品質規格"
  }
];
