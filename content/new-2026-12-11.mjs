export const newArticles = [
  {
    "slug": "shader-art-coding",
    "repo": "gokayfem/shader-skills",
    "name": "Shader Art Coding",
    "category": "3D 與材質",
    "kind": "Skill",
    "published": "2026-12-11",
    "title": "把海岸、雲與玻璃，寫成可以調整的畫面",
    "short": "可調參數的風景與程序材質",
    "dek": "用 GLSL 程式搭建山海、雲霧與材質，保留色彩、光線與動作控制，再用檢查視圖逐步修整。",
    "intro": "Shader Art Coding 讓 AI 助手用程式畫出風景、材質與抽象圖案。你可以從「夕陽下的海岸」開始，逐步安排山形、水面折射與雲層，再改光線、顏色和速度。它有真正的製作指引、數學積木庫與範例，主要交付可修改的 shader 程式。",
    "process": "先確定主體、鏡頭、構圖、材質與動作，挑接近的作者範例。從一個形狀與一盞燈開始，再依構圖、材質、光線和效能順序精修。需要的函式會打包成單一 GLSL 檔；除錯模式可以分別檢查形狀距離、表面方向、材質與光線，最後在目標尺寸看實際畫面。",
    "example": "做一幅可放在音樂網站首頁的海岸動態背景：先用低解析預覽確認地平線與文字留白，提供水色、波浪速度、太陽高度和品質設定，並附上可修改的 GLSL 程式與檢查視圖。這是本站需求範例，未執行驗證。",
    "fit": "適合互動網頁設計師、技術美術與創意程式設計師，也適合想用可調參數學習材質與風景的人。可製作幾何海報、山谷背景、玻璃小物與程序紋理；願意看圖和調整參數會更有幫助。",
    "requirements": "主要工具只需 Python 3 標準庫，畫面目標是 Shadertoy、WebGL2 與 GLSL ES 3.00，需要可用的瀏覽器和 GPU。glslangValidator 是額外編譯檢查工具，自動瀏覽器測試另需 Playwright。npx 安裝路線要求 Node 22.20+；本次未安裝。作者效能例使用 Apple M4 與 Chrome，Windows 的工具與效能未經本站實測。",
    "costs": "主庫與範例採 MIT，沒有強制付費生圖模型或雲端生成 API。AI 助手訂閱或 API、GPU 運算和等待時間仍有成本；Claude 付費評測屬選用。額外 WebGPU 世界保留各自 MIT 聲明，使用其他外部範例也需另查條款。",
    "outputs": "可直接貼入 Shadertoy 的 GLSL 程式、可調整的美術常數、除錯視圖與調參說明。可用於瀏覽器畫面，並非直接輸出可編輯 3D 模型檔。",
    "caveat": "2026-12-11 首次收錄，觀察為 786 星；儲存庫 6 月 20 日建立，預設分支最後提交為 12 月 6 日，並非今日發布。README 列 197 個不同函式名、21 模組與 27 個互動研究。泡沫與焦散有美術近似，高度場不等於洞穴建模，也不直接適用 Unity ShaderLab 或 HLSL。主圖是作者提供的 GLSL 靜物渲染，本站未執行候選或重製作品。",
    "source": "https://github.com/gokayfem/shader-skills/blob/69352bd2edcb4a1cdaeb023edcf4edb8d15a8862/README.md",
    "skill": "https://github.com/gokayfem/shader-skills/blob/69352bd2edcb4a1cdaeb023edcf4edb8d15a8862/skills/shader-art-coding/SKILL.md",
    "extraSource": "https://github.com/gokayfem/shader-skills/blob/69352bd2edcb4a1cdaeb023edcf4edb8d15a8862/CREDITS.md",
    "extraSourceLabel": "原創實作與技術來源聲明",
    "authorExample": "https://github.com/gokayfem/shader-skills/blob/69352bd2edcb4a1cdaeb023edcf4edb8d15a8862/gallery/raymarch-sdf.glsl",
    "image": "shader-art-coding-still-life.png",
    "imageAlt": "gokayfem／Shader Art Coding 原作者 Studio Still Life：以 GLSL 程序形狀、光線與材質渲染的靜物範例，MIT；非本站生成或實測"
  }
];
