const updates={
  "scenario-skills": {
    "path": "skills/scenario-blender/SKILL.md",
    "text": "0.63.2 修正 Blender 的 Render Image／Video 步驟，分清場景、首格、報價與 Spark 額外付費生成；音樂影片工具轉用 MediaPipe 1.x，預算容許時改用 Scenario 影片去背，Apple Vision 留作 macOS 免費路線，移除舊 MediaPipe 去背。工作流報價也不再誤當成子工作成本總和。例如做角色音樂短片時，應逐格檢查頭髮與手持物，並按實際報價控制花費；作者測試仍有丟失物件的影格。需 Scenario 帳號、MCP／Blender 擴充與各影片相依工具，雲端生成及去背可能花點數，本站未執行。"
  },
  "diagram-design": {
    "path": "skills/diagram-design/SKILL.md",
    "text": "2.6.235 新增「問題調查拆解」：把已確認的問題整理為三至六個調查問題，標出共享資訊、已知與未知，最後匯入一個整合問題。例如分析遊戲新手流失，可顯示教學理解與操作失敗的證據怎麼匯合，而不先假裝找到答案。附檢查器與靜態替代圖；也修正舊編碼終端顯示及引號內 > 被錯算為標籤文字的問題。沿用 Python／瀏覽器，PNG 檢查另需 Playwright／Chromium，無必要付費生圖 API。"
  },
  "mengto-illustration": {
    "path": "agent-skills/illustration/illustration-isometric-v2/SKILL.md",
    "text": "新增等角機構剖面插畫 Skill：用同一個數值驅動滑桿、線圈鐵芯、指針與讀值，並附可操作 HTML 及靜態 SVG。另加入可讀書脊的 3D 書、賽博龐克室內、環境線索謎題，以及把照片分成深度層後在 Blender 重新打光的流程。例：把收音機原理做成可操作的小圖，或讓概念稿有小幅鏡頭位移。等角插畫主要用 SVG／瀏覽器；深度分層需 Blender、對齊的深度／法線／遮罩，指南指定的生成服務需帳號與費用，不能把 2.5D 投影當完整場景重建。字幕路線另用 Python／Pillow，影片用 FFmpeg。"
  },
  "blender-agent-skills": {
    "path": "skills/blender-core/SKILL.md",
    "text": "2.0.0 將 28 份指南增為 32 份，新增鏡頭構圖、合成、高斯點雲與匯出回讀檢查，並提供 45 個可在背景執行的工具。例：交付角色跑步 GLB 前，先逐格看鏡頭有沒有裁掉腳，再在另一個程序重新匯入，比較幾何與變形。執行器會明確回報工具失敗及驗收未通過，批次與回讀流程也避免覆寫輸入。作者記錄驗證 Blender 5.2.5、5.3.0、5.3.1；原生高斯點雲需 5.3，MCP 可選。既有展示圖不是本次四項新功能的實測，本站未更新本機 Skill 或執行候選。"
  },
  "impeccable": {
    "path": "skill/SKILL.src.md",
    "text": "main 修正截圖上傳的選擇：讀取設定不再順便啟用上傳，critique 與 screenshots 分開詢問，舊版自動遷移開啟的截圖設定也會停用。也改善 JSONC MCP 設定保留註解與備份，以及 macOS 登入儲存的提示問題。例：用本機頁面做視覺評論時，可明確決定是否傳送截圖；這是使用方式與隱私行為修正，沒有宣稱新增畫風。仍需原專案環境／瀏覽器，服務權限和費用依方案；核對的是預設分支程式，並未確認各發行通路已同步。"
  },
  "meshy-3d-agent": {
    "path": "skills/meshy-3d-printing/SKILL.md",
    "text": "Skills 1.0.2 釐清多色列印尺寸：自帶模型未要求改大小時保留原尺寸，重拓樸後再量測；指定寬或深時依實際 GLB 比例換算，並在 3MF 檢查正確座標軸。例如做 12 公分寬的公仔，不能把接近 12 公分的任意軸當作合格。另分清免登入本機處理與付費雲端工作，改進 DeepSeek Harness 背景結果與登入恢復。需 Meshy CLI 1.x 至少 1.0.1；雲端生成、重拓樸或改尺寸可能花點數，須量測與人工檢查，本站未呼叫服務。"
  },
  "sprite-stacking": {
    "path": "skills/sprite-stacking/SKILL.md",
    "text": "新增可遞迴連動的父子關節、轉角限制與檢查圖，像翅膀帶著武器、車輪帶著轉向都能共用深度排序；新增無執行期依賴的 JS 播放工具、像素特效影格、圖集合併與多軸逆向取樣，改善細腿傾斜時破洞。例如做會轉向和開門的像素車，先檢查鉸鏈、碰撞與接地，再看前後角度。製作端仍用 Python、Pillow、NumPy，預覽用瀏覽器，無必要付費生圖 API；它保留像素薄片表現，仍非一般 3D 網格。"
  },
  "shader-art-coding": {
    "path": "skills/shader-art-coding/SKILL.md",
    "text": "新增可離線開啟的單檔 WebGL2 預覽與品質預設檢查；獨立檢查模式不再偷偷補上遺漏函式，也能要求真正編譯器，分清 lint 與已編譯。地形界限與雲層著色／效能有調整，指南要求固定鏡頭、時間、解析度後量測。例如交付海岸背景時，可附能離線看的 HTML 和低／中／高品質設定。Python 標準庫與 WebGL2 瀏覽器即可走基本路線，真正編譯需 glslangValidator；單 pass 預覽不含外部紋理或回饋。作者 M4 的效能數字不代表其他 GPU，無必要付費生成服務。"
  }
};
const heads={"scenario-labs/skills":{"head":"a0dcdb3e8fddec61804d28351c930729b98ea398","old":"65cdc363ac004173c644c0758265946c1fcdef22"},"artokun/comfyui-mcp":{"head":"3d1ef0b21b9096c535091767fa8e854374bee30a","old":"8cca55401fb2b217bddd2c43af3b0d25ed0d5323"},"cathrynlavery/diagram-design":{"head":"65ed6104138fe07f21a5dd044241b81fa58d91a3","old":"00d7c9184b119eb91205d659e19917bd97c5720e"},"MengTo/Skills":{"head":"ff2e339f75fcfcf4f331e0d87a674feebdf66c3b","old":"05c9baf082f31086c43b7d1d4824bba89c2974b4"},"EL4CTEO/blender-skills":{"head":"ab56338e2c785a959d99fbaf31424e3dbae301fd","old":"6a3a46fe136f07a00f27ac961d6cb3762057e7a0"},"pbakaus/impeccable":{"head":"8693e5f8046858886ab24a99ab1051b2ef0797ae","old":"31e4a1377910aad082ea04a4a638c79195bba67a"},"meshy-dev/meshy-3d-agent":{"head":"f61c2ab7c1b0ef1a011f0a6c593d25a4456de8ad","old":"734cd5c9877aa51b7c95349438e15d4c6d595c97"},"danielwh2/sprite-stacking":{"head":"4293acec55c96c79c74c641f3bde5e8e6d07bf4c","old":"9cdad390731c235c1fab6f743f5e1c0d6647e23d"},"gokayfem/shader-skills":{"head":"b57fd269565ac76c9a53acea7cf9fced1c74ba43","old":"69352bd2edcb4a1cdaeb023edcf4edb8d15a8862"}};
export function applyDecember12Updates(articles){for(const a of articles){const u=updates[a.slug];if(!u)continue;a.update=(a.update?a.update+"\n\n":"")+"2026-12-12："+u.text;a.updated="2026-12-12";a.source="https://github.com/"+a.repo+"/blob/"+heads[a.repo].head+"/README.md";a.skill="https://github.com/"+a.repo+"/blob/"+heads[a.repo].head+"/"+u.path;a.extraSource="https://github.com/"+a.repo+"/compare/"+heads[a.repo].old+"..."+heads[a.repo].head;a.extraSourceLabel="本次核實的預設分支差異";if(a.slug==="meshy-3d-agent")a.requirements="Node.js 22.12+、Meshy CLI 1.x（至少 1.0.1），以及能執行工具的 AI 助手。純本機整理與開啟切片器不需登入；雲端生成、修復與多色轉換需網路、帳號或 API 金鑰及足夠點數。列印需相容切片器與實際尺寸驗收。";}}
