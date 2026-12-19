const updates={
  "ui-ux-pro-max": {
    "path": ".claude/skills/brand/SKILL.md",
    "text": "品牌同步修正兩個容易弄亂既有設計的問題：保留使用者品牌名稱，以及原本的 coral／purple／mint 色盤，避免畫面還引用紫色色碼、色盤卻被刪除。字型檢查也能抓到只寫一個字體或未加引號的硬編碼宣告；@font-face 定義另行排除。例如替咖啡店更新主色時，可保住手動建立的薄荷色按鈕。選用標誌供應商 UberLLM 已改名 MartLLM，來源改用 api.martllm.com；舊 provider 旗標與憑證變數名稱保留。適合維護品牌網站與設計系統的人；沿用助手、Python／Node 環境，只有選用雲端生圖另計費。本站僅讀文件與差異，未執行。"
  },
  "diagram-design": {
    "path": "skills/diagram-design/SKILL.md",
    "text": "預設分支的 2.6.263–2.6.265 修正品牌交接與預設樣式：手動核准的顏色、字體會套到實際生效的樣式列；load default／reset 在找到本版已驗證原始樣式時，能刷新過期的內建快照。例如用品牌紫色重畫流程圖，避免設定看似改好、圖仍沿用舊色。匯入 balanced 文件也統一為最多 9 個節點、12 條連線，這是既有預算的說明修正。適合簡報與品牌圖解製作者；沿用助手及依匯出方式所需的 Python／瀏覽器等工具，沒有新增必要付費生成。本站未執行候選。"
  },
  "comfyui-custom-nodes": {
    "path": "plugins/comfyui-custom-nodes/skills/comfyui-node-datatypes/SKILL.md",
    "text": "開發指南跟進 ComfyUI 0.49 與前端 1.62：影片節點補上 ProRes／MOV 和 4:4:4、4:2:2、4:2:0 色度選擇；多工作流程會在等待非同步節點時交錯執行，節點狀態須按 prompt 分開。前端則提醒每個分頁有自己的圖，切換後不要沿用舊圖物件。例如開發供剪輯師使用的影片輸出節點，可明確指定 ProRes／MOV，並避免另一分頁的進度或狀態混進來。這是寫節點的知識更新，不是安裝後就多一個影片生成模型；需相符版本的 ComfyUI、Python／前端開發環境，運算與選用模型費用另計。本站未執行。"
  },
  "sprite-gen": {
    "path": "SKILL.md",
    "text": "4.5.0 的透明輸出會拒絕無色度背景（如純白、灰或黑）及幾乎整張被去掉的結果，避免把角色一起擦掉仍交付空圖；原本已有透明背景的圖另行判斷。也能把 Antigravity 存成流程供應商，或自行把 OpenAI 設為預設並指定精確尺寸，最大邊到 3840、總像素與比例另有限制。例如做 3840×2160 遊戲標題圖，可先確認尺寸與費用，再預覽白色服裝是否保住。直接 gen 未指定 provider 時只讀環境預設，不讀流程儲存的 image-provider；雲端路線拒絕本機專用 size 參數。尺寸不是畫質保證，供應商／模型可用性及費用依帳號確認；沿用 Python、影像與選用影片工具。作者舊配圖不是新版模型測試，本站未生成。",
    "fields": {
      "caveat": "首次收錄為 2026-10-29，本次核對 SKILL 與 README 為 4.5.0；過往 4.0 未發布字樣僅屬歷史紀錄。模型與供應商可用性、尺寸及計費仍須依實際帳號確認。Aseprite 匯出為相容 JSON，不是 .aseprite 原檔；去背和補格仍要人工逐格預覽，作者配圖不是新版模型的對照測試。"
    }
  },
  "creator-generalist": {
    "path": "plugins/3d-generalist/skills/visualize-in-3d/SKILL.md",
    "text": "本次 main 移除 make-pixel-splats 技能與其腳本，README 和安裝清單也已撤下該入口。11 月 23 日介紹的像素堆疊流程屬歷史版本，不能再當作目前合集可用功能。例如若要把 GLB 車模轉成可旋轉像素切片，應先確認現有專案保留哪些舊檔；本站另收錄的 ply2d 是獨立專案，需要另外整合。原有 3D 視覺化、2D 解說與遊戲製作仍在，工具與成本依所選路線維持原條件。這次是功能移除，沒有新生成能力；未改動本機已安裝技能。"
  },
  "comfyui-mcp": {
    "path": "plugin/skills/report-bug/SKILL.md",
    "text": "CHANGELOG 於 12 月 18 日列出 1.0.0，作者明說從 0.52.214 升上來，工具、技能包與設定不變；因此這是版本里程碑，不能說多了新的生圖能力。錯誤回報說明改指向此專案自己的 GitHub／Discord，自動回報仍停用。例如工作流程失敗，助手仍可協助排查，若要回報則由使用者自行前往管道。適合已在使用 ComfyUI 面板的人；沿用 Node、ComfyUI、模型與助手環境，沒有新增必要付費服務。本站未安裝或驗證發行包。"
  }
};
const metadata={"nextlevelbuilder/ui-ux-pro-max-skill":{"sha":"babcba7506f82f64221d38b2899698dcd046bced","previous":"b8120d26abb98dd435d8fdc47f780e44475b357b"},"artokun/comfyui-mcp":{"sha":"fb31d8b9d0e864947a4fdfbeb8550864c8f83001","previous":"648e4d50d5dd0de0f5c587267d44aa386a609c6d"},"cathrynlavery/diagram-design":{"sha":"ff5f21a83c6d9376c111024d0fa8f375c01627fd","previous":"f2013f5efdaedc65706aaf4fecedce7687c1223e"},"jtydhr88/comfyui-custom-node-skills":{"sha":"e1b7796dbef4cdf4cd76ccd49ea8cda1ad93f4ff","previous":"afb2d781a41b4cf42307733c430ecfe5a4b6aac4"},"aldegad/sprite-gen":{"sha":"58727c80c8e9ef93872867d6654145f700d80bb7","previous":"42a5a497358b1647b2ac6d5b1a80d3dffdcaacf4"},"pbakaus/impeccable":{"sha":"e27f603ee6259fd7a7bc1429b9006a1bb3f16bca","previous":"71fe3b32d1ecbef3dd3bc081d559de5b2d584f37"},"codepawl/creator-generalist":{"sha":"95833556165788fc6683257a830b1d8ebdced299","previous":"edec7f1a0437a7f79f16265b7476c14bf260ee1e"},"skulitom/Pixelbolt":{"sha":"d5f21edf1f062ae8ed5c1e955c631f8f8a2f5106","previous":"3bbad61506189b4bfa3d41cb7323cb35892f1166"},"Sunghwan0112/spritecast":{"sha":"be1f71d6d08d1de04a07e181bfb52112c34e73ae","previous":"514e929dcc842a85d4d951baea03812782258509"}};
export function applyDecember19Updates(articles){for(const [slug,u] of Object.entries(updates)){const a=articles.find(a=>a.slug===slug);if(!a)throw Error(slug);Object.assign(a,u.fields||{});a.update=(a.update?a.update+"\n\n":"")+"2026-12-19："+u.text;a.updated="2026-12-19";const r=metadata[a.repo];a.skill="https://github.com/"+a.repo+"/blob/"+r.sha+"/"+u.path;a.source="https://github.com/"+a.repo+"/blob/"+r.sha+"/README.md";a.extraSource="https://github.com/"+a.repo+"/compare/"+r.previous+"..."+r.sha;a.extraSourceLabel="本次核實的預設分支差異";}}

