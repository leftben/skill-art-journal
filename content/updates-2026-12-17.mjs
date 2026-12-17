const updates={
  "stitch-skills": {
    "path": "plugins/stitch-design/skills/generate-design/SKILL.md",
    "text": "補上 V1 生成逾時的復原方法：先保留回傳的畫面 ID，直接取得畫面；沒有 ID 時稍候查一次，仍缺少就開啟 Stitch 專案讓清單刷新，避免重送生成造成重複頁。React 轉碼檢查也不再把只用於條件判斷的色碼誤認為寫死樣式。例如作品集生成等候太久，先找已完成畫面再繼續。需原 Stitch 帳號／MCP，轉碼需 Node 環境，服務用量照舊；這是復原指南與檢查修正，本站未執行。"
  },
  "ui-ux-pro-max": {
    "path": ".claude/skills/ui-ux-pro-max/SKILL.md",
    "text": "搜尋新增巴西葡萄牙文別名，並在同時指定同等明確的多個風格時視為歧義，避免默選其中一種。品牌素材清單修正 Windows 反斜線造成已登錄圖片仍被報缺少；CLI 強制初始化也改為保留非自身作者標記的 Skill 資料夾。例如 Windows 上整理展覽品牌橫幅，可減少路徑誤報。需原 Python／Node 工具環境，沒有新增必要付費生成；僅核實 main 差異，本站未安裝或更新本機 Skills。"
  },
  "comfyui-mcp": {
    "path": "plugin/skills/comfyui-core/SKILL.md",
    "text": "已發布至 0.52.214：恢復 ChatGPT、Ollama、xAI API 工作階段時會保存並載入對話，避免重啟後忘記先前製作內容；0.52.213 也會替換被 Cloudflare 刪除的臨時隧道，並辨識已有的受 token 保護連線。前幾版另修金鑰與遠端節點更新錯誤說明。例如遠端做素材時網路中斷或工具重啟，較能延續工作。需 ComfyUI、模型與原 Node／MCP 環境，硬體、雲端和 API 成本照舊；恢復對話不是保證所有後端工作狀態完整，本站未執行。"
  },
  "blender-agent-skills": {
    "path": "skills/blender-export-pipelines/SKILL.md",
    "text": "2.1.1 修正多版本 Blender 的選擇，補上 Windows Steam／x86 安裝位置，空的場景檔參數會先報錯；匯出會拒絕以覆寫參數關閉選取範圍，避免說只交付選中模型卻把整個場景輸出。動畫烘焙／重定向找不到物件時也給較清楚的錯誤。例如只匯出商店招牌給遊戲時，可減少把整條街一起帶出的意外。沿用 Blender、Python 與原助手環境，本機處理無新增必要付費 API；本站未執行。"
  },
  "impeccable": {
    "path": "skill/SKILL.src.md",
    "text": "main 新增 GitLab Code Quality 報告輸出，方便在合併請求看設計規則問題；來源碼檢查仍不等於瀏覽器實際畫面的對比檢查。方向提案的說明也明確寫出：沒有生圖工具時，用產品真實內容製作 HTML 首屏草圖；這是既有退路的提示一致化，不是今天才新增的草圖能力。另修 Windows 雜湊工具選擇與登入提示。例如不接生圖服務也能比較作品集方向。需原助手、本機專案與瀏覽器，Pro／Loop 沿用原方案；main 不保證各安裝入口已同步，本站未安裝或實測。"
  }
};
export function applyDecember17Updates(articles){for(const [slug,u] of Object.entries(updates)){const a=articles.find(a=>a.slug===slug);if(!a)throw Error(slug);a.update=(a.update?a.update+"\n\n":"")+"2026-12-17："+u.text;a.updated="2026-12-17";const r=metadata[a.repo];a.skill="https://github.com/"+a.repo+"/blob/"+r.sha+"/"+u.path;a.source="https://github.com/"+a.repo+"/blob/"+r.sha+"/README.md";a.extraSource="https://github.com/"+a.repo+"/compare/"+r.previous+"..."+r.sha;a.extraSourceLabel="本次核實的預設分支差異";}}
const metadata={"google-labs-code/stitch-skills":{"sha":"10b1e077b1f59054af29a3bce87988741f4784e3","previous":"c2faa51f051dcb233ab1d94a4360db716563b6f3"},"nextlevelbuilder/ui-ux-pro-max-skill":{"sha":"a998fdd65285114bf17fd79e608201307db60550","previous":"425e9b04ff3f37abb03b75401cb1861e521681fa"},"artokun/comfyui-mcp":{"sha":"648e4d50d5dd0de0f5c587267d44aa386a609c6d","previous":"8a95f8bc6c730f7bb5e52a72c1cc896c24bf83b0"},"cathrynlavery/diagram-design":{"sha":"f2013f5efdaedc65706aaf4fecedce7687c1223e","previous":"739d2bba724681a50109c940cc59299a9045e73d"},"MengTo/Skills":{"sha":"30252786b11773f8249648198b13e3a5cdf2c408","previous":"f83641b8d988b3fb63e20365fd3d47d9cb29dbb7"},"EL4CTEO/blender-skills":{"sha":"164b01d081a3a45920402b527c0dddb4b02a3b14","previous":"1c54784c5d8fa96e542fa0d570c0db1124cf7073"},"pbakaus/impeccable":{"sha":"e3f7ad851177ad61d699dfcb036a9337c5ba16f6","previous":"1139187a15c7177f082f1f9ab3f0ca08affa8773"},"emilkowalski/skills":{"sha":"2f93ed7588b98677c9c7906ff60f9691dc4dd50a","previous":"8660acef2380863cd8a6f40febd208e4f396d0d2"},"skulitom/Pixelbolt":{"sha":"177c9fb1cd386c35d5af68d09e217323accd0501","previous":"3fdad09f68a3d83ea610c274327568fc78acba39"}};
