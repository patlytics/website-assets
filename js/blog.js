/* Patlytics blog post template scripts v1 - load with defer. Locale text runs only on /jp /kr /tw posts. */

/* [blog embed db6162be] */
;(function(){try{
/* Blog locale text: patlytics-vs-patsnap (JP, KR, TW). Nov 15 2026. Table and list cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='patlytics-vs-patsnap')return;
var K=[],A=[];`Enterprise requirement¦企業としての要件¦기업 요구 사항¦企業需求
Organize assets for a business question¦ビジネス上の問いに沿って資産を整理する¦비즈니스 질문에 맞춰 자산 정리¦依業務問題整理資產
Classification applies your own taxonomy, with categories you can approve, edit, or remove. Clustering groups related technical themes for portfolio exploration.¦分類機能は自社のタクソノミーを適用し、カテゴリーの承認、編集、削除が可能です。クラスタリングは関連する技術テーマをまとめ、ポートフォリオの探索に役立てます。¦분류 기능은 자체 분류 체계를 적용하며, 카테고리를 승인, 편집, 삭제할 수 있습니다. 클러스터링은 관련 기술 주제를 묶어 포트폴리오 탐색을 돕습니다.¦分類功能套用您自己的分類體系，類別可核准、編輯或移除。分群功能將相關技術主題歸組，便於探索專利組合。
Analytics lists Application Domain Classification and Technology Topic Classification among its basic data categories. Workspace separately supports patent indexing, relevance voting, and task assignment across IP and research and development teams.¦Analyticsは、基本データカテゴリーとして「適用分野分類」と「技術トピック分類」を挙げています。Workspaceは別途、知財部門と研究開発部門をまたいだ特許のインデックス付け、関連性の投票、タスク割り当てに対応しています。¦Analytics는 기본 데이터 카테고리로 적용 분야 분류와 기술 주제 분류를 제시합니다. Workspace는 별도로 IP 팀과 연구개발 팀 간의 특허 인덱싱, 관련성 투표, 작업 할당을 지원합니다.¦Analytics 將「應用領域分類」與「技術主題分類」列為基本資料類別。Workspace 另外支援跨智慧財產與研發團隊的專利索引、相關性投票與任務指派。
Connect portfolio review to products¦ポートフォリオのレビューを製品と結び付ける¦포트폴리오 검토를 제품과 연결¦將專利組合審查與產品連結
Portfolio Analysis supports patent-to-product mapping across the portfolio. Patent Pruning surfaces assets with weak or no current product coverage for a practitioner’s claim-relevance assessment.¦ポートフォリオ分析は、ポートフォリオ全体で特許と製品の対応付けを支援します。特許プルーニングは、現行製品との対応が弱い、またはない資産を抽出し、実務家によるクレーム関連性の評価につなげます。¦포트폴리오 분석은 포트폴리오 전반에서 특허와 제품의 매핑을 지원합니다. 특허 정리는 현재 제품과의 연관성이 약하거나 없는 자산을 찾아내 실무자가 청구항 관련성을 평가할 수 있게 합니다.¦專利組合分析支援在整個專利組合中進行專利與產品的對應。專利精簡會找出目前與產品關聯薄弱或沒有關聯的資產，供實務人員評估請求項的相關性。
Analytics Premium includes product-patent mapping information. That capability belongs in the comparison when product coverage drives the assignment.¦Analytics Premiumには製品と特許の対応情報が含まれます。製品との対応が業務の中心となる場合、この機能も比較に含めるべきです。¦Analytics Premium에는 제품-특허 매핑 정보가 포함되어 있습니다. 제품 연관성이 업무의 핵심이라면 이 기능도 비교에 포함해야 합니다.¦Analytics Premium 包含產品與專利的對應資訊。若產品涵蓋範圍是任務的核心，這項功能也應納入比較。
Explore patterns and select a focused set¦傾向を探り、対象を絞り込む¦패턴을 탐색하고 대상 자산 선별¦探索趨勢並篩選重點資產
Portfolio Heatmap supports multi-patent analysis. Its Infringement variant screens patent sets against target products or companies, helping identify assets for deeper claim work. Classification separately organizes assets under your team’s technology taxonomy.¦ポートフォリオ・ヒートマップは複数特許の分析に対応しています。侵害検知版では、特許群を対象製品や企業と照らし合わせてスクリーニングし、より詳細なクレーム分析に進むべき資産の特定を助けます。分類機能は別途、自社チームの技術タクソノミーに沿って資産を整理します。¦포트폴리오 히트맵은 여러 특허를 함께 분석할 수 있습니다. 침해 탐지 버전은 특허 묶음을 대상 제품이나 기업과 대조해 선별하며, 심층적인 청구항 분석이 필요한 자산을 찾는 데 도움이 됩니다. 분류 기능은 별도로 팀의 기술 분류 체계에 따라 자산을 정리합니다.¦專利組合熱圖支援多件專利的分析。其侵權檢測版本會將專利組合與目標產品或公司比對篩選，協助找出值得深入進行請求項分析的資產。分類功能則另外依您團隊的技術分類體系整理資產。
Analytics supports custom technology reports, filing-trend analysis, and monitoring of office actions and key players.¦Analyticsは、カスタム技術レポート、出願動向の分析、審査通知や主要プレイヤーのモニタリングに対応しています。¦Analytics는 맞춤형 기술 보고서, 출원 동향 분석, 심사 통지 및 주요 기업 모니터링을 지원합니다.¦Analytics 支援客製化技術報告、申請趨勢分析，以及審查意見與主要業者的監測。
Develop source-linked patent work¦出典に紐づいた特許業務を進める¦출처와 연결된 특허 업무 수행¦產出附有出處的專利工作成果
Infringement produces Detection Reports with cited, editable claim charts.¦侵害検知は、引用付きで編集可能なクレームチャートを含む検出レポートを作成します。¦침해 탐지는 인용이 포함된 편집 가능한 청구항 차트와 함께 탐지 보고서를 생성합니다.¦侵權檢測會產出偵測報告，內含附引用且可編輯的請求項對照表。
Eureka agents cover novelty search, freedom to operate (FTO), design FTO, patent drafting, office-action response, and standard-essential patent (SEP) claim charting. Novelty Search provides feature-level evidence; FTO Search provides claim-level evidence with legal-status context. Design FTO Search compares product appearance with design registrations. The Open Platform marketplace lists 30+ Model Context Protocol (MCP) servers, with 33 in its catalog.¦Eurekaのエージェントは、新規性調査、FTO（freedom to operate）、意匠FTO、特許ドラフト作成、拒絶理由通知への応答、標準必須特許（SEP）のクレームチャート作成をカバーします。Novelty Searchは特徴レベルの証拠を、FTO Searchは法的ステータスを踏まえたクレームレベルの証拠を提供します。Design FTO Searchは製品の外観を意匠登録と比較します。Open Platformのマーケットプレイスには30以上のModel Context Protocol（MCP）サーバーが掲載され、カタログには33件があります。¦Eureka 에이전트는 신규성 검색, FTO(freedom to operate), 디자인 FTO, 특허 명세서 작성, 의견제출통지서 대응, 표준필수특허(SEP) 청구항 차트 작성을 다룹니다. Novelty Search는 특징 수준의 증거를, FTO Search는 법적 상태를 반영한 청구항 수준의 증거를 제공합니다. Design FTO Search는 제품 외관을 디자인 등록과 비교합니다. Open Platform 마켓플레이스에는 30개 이상의 Model Context Protocol(MCP) 서버가 등록되어 있으며, 카탈로그에는 33개가 있습니다.¦Eureka 代理涵蓋新穎性檢索、自由實施（FTO）、設計 FTO、專利撰寫、審查意見答覆，以及標準必要專利（SEP）請求項對照表製作。Novelty Search 提供特徵層級的證據；FTO Search 提供附法律狀態背景的請求項層級證據。Design FTO Search 將產品外觀與設計註冊進行比較。Open Platform 市集列出 30 多個 Model Context Protocol（MCP）伺服器，目錄中共有 33 個。
Security credentials and status¦セキュリティ認証とステータス¦보안 인증 및 현황¦安全認證與狀態
SOC 2 Type II attestation; ISO 27001 and ISO 42001 certifications.¦SOC 2 Type IIの保証報告書、ISO 27001およびISO 42001の認証。¦SOC 2 Type II 인증 보고서, ISO 27001 및 ISO 42001 인증.¦SOC 2 Type II 認證報告；ISO 27001 與 ISO 42001 認證。
ISO/IEC 27001:2022 and ISO 37301 certifications; SOC 2 Type I attestation covering 5 core products; SOC 2 Type II in progress.¦ISO/IEC 27001:2022およびISO 37301の認証、主要5製品を対象とするSOC 2 Type Iの保証報告書。SOC 2 Type IIは取得手続き中。¦ISO/IEC 27001:2022 및 ISO 37301 인증, 5개 핵심 제품을 대상으로 한 SOC 2 Type I 인증 보고서. SOC 2 Type II는 진행 중.¦ISO/IEC 27001:2022 與 ISO 37301 認證；涵蓋 5 項核心產品的 SOC 2 Type I 認證報告；SOC 2 Type II 進行中。
Next assignment¦次の業務¦다음 업무¦下一項任務
Patlytics work product¦Patlyticsの成果物¦Patlytics 작업 결과물¦Patlytics 工作成果
Invalidity and Claim Construction¦無効資料調査とクレーム解釈¦무효 분석 및 청구항 해석¦無效分析與請求項解釋
Invalidity produces limitation-by-limitation charts against prior-art references. Claim Construction proposes constructions with pin cites, or pinpoint references, to the specification. You can edit the constructions and re-run the chart.¦無効資料調査は、先行技術文献に対して構成要件ごとのチャートを作成します。クレーム解釈は、明細書の該当箇所を示すピンサイト付きで解釈案を提示します。解釈は編集でき、チャートを再実行できます。¦무효 분석은 선행 기술 문헌을 대상으로 구성요소별 차트를 작성합니다. 청구항 해석은 명세서의 해당 위치를 가리키는 핀 인용과 함께 해석안을 제시합니다. 해석을 편집한 뒤 차트를 다시 실행할 수 있습니다.¦無效分析針對先前技術文獻逐一限制條件製作對照表。請求項解釋提出附說明書精確出處引用的解釋建議。您可以編輯解釋內容並重新產生對照表。
Global Office Actions¦グローバルな拒絶理由通知対応¦글로벌 의견제출통지서 대응¦全球審查意見答辯
Upload an office action, claims, and specification from any patent office for jurisdiction and language detection and analysis in your chosen output language. Application-number lookup retrieves the latest office action, claims, and specification from the Japan Patent Office (JPO) and Korea’s Ministry of Intellectual Property (MOIP). Response templates cover Japan, Korea, China, Taiwan, Brazil, and Canada.¦どの特許庁の拒絶理由通知、クレーム、明細書でもアップロードすると、法域と言語を自動判定し、選択した出力言語で分析します。出願番号で検索すると、日本国特許庁（JPO）と韓国知識財産処（MOIP）から最新の拒絶理由通知、クレーム、明細書を取得できます。応答テンプレートは日本、韓国、中国、台湾、ブラジル、カナダに対応しています。¦어느 특허청의 의견제출통지서, 청구항, 명세서든 업로드하면 관할과 언어를 감지하고 선택한 출력 언어로 분석합니다. 출원번호 조회를 통해 일본 특허청(JPO)과 한국 지식재산처(MOIP)에서 최신 의견제출통지서, 청구항, 명세서를 가져옵니다. 대응 템플릿은 일본, 한국, 중국, 대만, 브라질, 캐나다를 지원합니다.¦上傳任何專利局的審查意見、請求項與說明書，即可偵測管轄區與語言，並以您選擇的輸出語言進行分析。輸入申請號即可從日本特許廳（JPO）與韓國知識產權處（MOIP）取得最新的審查意見、請求項與說明書。答辯範本涵蓋日本、韓國、中國、台灣、巴西與加拿大。
Native Word drafting¦Wordネイティブのドラフト作成¦Word 기반 명세서 작성¦原生 Word 撰寫
New Patent Drafting and Office Actions records use a native Word (.docx) editor. Office Actions formatting carries through to download. Patent Drafting supports tracked changes and comments, with AI edits you can accept or reject. §112 Check supports written-description, enablement, and definiteness review.¦新しい特許ドラフト作成と拒絶理由通知対応のレコードでは、Word（.docx）ネイティブのエディターを使用します。拒絶理由通知対応の書式はダウンロード時もそのまま保持されます。特許ドラフト作成は変更履歴とコメントに対応し、AIによる編集を承認または却下できます。§112 Checkは、記載要件、実施可能要件、明確性のレビューを支援します。¦새로운 특허 명세서 작성 및 의견제출통지서 대응 기록은 Word(.docx) 기반 편집기를 사용합니다. 의견제출통지서 대응의 서식은 다운로드 시에도 유지됩니다. 특허 명세서 작성은 변경 내용 추적과 댓글을 지원하며, AI 편집을 수락하거나 거부할 수 있습니다. §112 Check는 기재 요건, 실시 가능 요건, 명확성 검토를 지원합니다.¦新的專利撰寫與審查意見答辯紀錄採用原生 Word（.docx）編輯器。審查意見答辯的格式在下載時完整保留。專利撰寫支援追蹤修訂與註解，AI 修改可接受或拒絕。§112 Check 支援書面說明、可實施性與明確性審查。
Agent and Skills¦AgentとSkill¦Agent 및 Skill¦Agent 與 Skill
Patlytics Agent provides 200+ prebuilt Skills with defined review instructions and work products, including an IP due-diligence Skill for deal-room materials. Module conversations appear in searchable Agent history. Chats can be shared view-only and duplicated for follow-on work.¦Patlytics Agentは、レビュー手順と成果物が定義された200以上の既製Skillを提供しており、ディールルーム資料向けの知財デューデリジェンスSkillも含まれます。モジュールでの会話は検索可能なAgent履歴に表示されます。チャットは閲覧専用で共有でき、続きの作業のために複製することもできます。¦Patlytics Agent는 검토 지침과 결과물이 정의된 200개 이상의 기본 Skill을 제공하며, 여기에는 딜룸 자료를 위한 IP 실사 Skill도 포함됩니다. 모듈 대화는 검색 가능한 Agent 기록에 표시됩니다. 채팅은 보기 전용으로 공유하고 후속 작업을 위해 복제할 수 있습니다.¦Patlytics Agent 提供 200 多項預建 Skill，各有明確的審查指示與工作成果，包括用於交易資料室文件的智慧財產盡職調查 Skill。模組中的對話會出現在可搜尋的 Agent 歷史紀錄中。對話可設為僅供檢視分享，也可複製以進行後續工作。
Business decision¦ビジネス上の判断¦비즈니스 의사결정¦業務決策
Inspectable work product¦検証可能な成果物¦검증 가능한 결과물¦可檢視的工作成果
Substantive review¦実質的なレビュー¦실질 검토¦實質審查
Next use¦次の活用¦다음 활용¦後續用途
Does the portfolio address the roadmap?¦ポートフォリオはロードマップをカバーしているか¦포트폴리오가 로드맵을 뒷받침하는가?¦專利組合是否涵蓋產品路線圖？
Account-management asset list, category rationale, and mappings to current and planned features¦アカウント管理の資産リスト、カテゴリーの根拠、現行機能と計画中の機能への対応付け¦계정 관리 자산 목록, 카테고리 근거, 현재 및 계획된 기능과의 매핑¦帳戶管理資產清單、類別依據，以及與現有和規劃中功能的對應
IP and engineering reconcile the category labels and product descriptions with the roadmap¦知財部門とエンジニアリング部門が、カテゴリー名と製品説明をロードマップと突き合わせる¦IP 팀과 엔지니어링 팀이 카테고리 라벨과 제품 설명을 로드맵과 대조¦智慧財產與工程團隊將類別標籤和產品說明與路線圖核對
A focused coverage discussion with the product team¦製品チームとの、対象を絞ったカバレッジの議論¦제품 팀과의 집중적인 커버리지 논의¦與產品團隊進行聚焦的涵蓋範圍討論
Which assets need retention attention?¦維持の判断が必要な資産はどれか¦어떤 자산의 유지 여부를 검토해야 하는가?¦哪些資產需要檢討是否維持？
Assets with weak current product mappings, alongside the reviewed claim relevance and future-product context¦現行製品との対応が弱い資産と、レビュー済みのクレーム関連性および将来製品の状況¦현재 제품 매핑이 약한 자산과 검토된 청구항 관련성 및 향후 제품 맥락¦目前與產品對應薄弱的資產，以及已審查的請求項相關性與未來產品背景
The IP leader considers roadmap relevance, licensing context, and jurisdiction-specific rights¦知財責任者が、ロードマップとの関連性、ライセンスの状況、法域ごとの権利を検討する¦IP 책임자가 로드맵 관련성, 라이선스 상황, 관할별 권리를 검토¦智慧財產主管考量路線圖相關性、授權背景與各管轄區的權利
A reasoned maintenance recommendation¦根拠を示した維持の推奨¦근거를 갖춘 유지 권고안¦有依據的維持建議
Does a selected claim merit a licensing investigation?¦選んだクレームはライセンス調査に値するか¦선택한 청구항이 라이선스 조사를 진행할 가치가 있는가?¦所選請求項是否值得進行授權調查？
Limitation-level chart, product disclosures, source locations, and unresolved evidence gaps¦構成要件レベルのチャート、製品の開示情報、出典の所在、未解決の証拠の不足¦구성요소 수준 차트, 제품 공개 자료, 출처 위치, 해결되지 않은 증거 공백¦限制條件層級的對照表、產品揭露資料、出處位置，以及尚未解決的證據缺口
Counsel assesses the claim language and whether each cited passage supports the proposed reading¦弁護士がクレームの文言と、引用した各箇所が提案した解釈を裏付けるかを評価する¦변호사가 청구항 문언과 인용된 각 구절이 제안된 해석을 뒷받침하는지 평가¦律師評估請求項文字，以及每段引用內容是否支持所提出的解讀
A bounded investigation brief for outside counsel¦外部弁護士向けの、範囲を絞った調査依頼書¦외부 변호사를 위한 범위가 정해진 조사 의뢰서¦提供給外部律師、範圍明確的調查摘要`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block db6162be',err)}})();

/* [blog embed d4e7be5b] */
;(function(){try{
/* Blog locale text: analogous-art-invalidity-reference-screening (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies, plus a stray "</SEGMENT 19]" translation artifact (removed). One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='analogous-art-invalidity-reference-screening')return;
var K=[],A=[];`<\/SEGMENT 19]¦¦¦
Record item¦記録項目¦기록 항목¦紀錄項目
Evidence to preserve¦保全すべき証拠¦보존할 증거¦應保存的證據
Target and perspective¦対象と観点¦대상과 관점¦目標與觀點
Claim text and number, construction, proceeding, relevant date, and skilled-artisan perspective.¦クレームの文言と番号、解釈、手続、関連する日付、当業者の観点。¦청구항 문언과 번호, 해석, 절차, 관련 날짜, 통상의 기술자 관점.¦請求項文字與編號、解釋、程序、相關日期，以及通常知識者的觀點。
Exact candidate¦候補文献の特定¦후보 문헌 특정¦候選文獻的確切資訊
Publication identifier or title, version, date, source copy, and pinpoint passages or figures.¦公報番号またはタイトル、版、日付、原本の写し、該当箇所または図。¦공개 번호 또는 제목, 버전, 날짜, 원본 사본, 해당 구절 또는 도면.¦公開編號或標題、版本、日期、來源副本，以及精確的段落或圖式。
Prior-art basis¦先行技術としての根拠¦선행 기술 근거¦先前技術依據
Applicable statutory route, supporting date or availability evidence, and unresolved exceptions or priority questions.¦適用される法定の根拠、日付または入手可能性を裏付ける証拠、未解決の例外や優先権の問題。¦적용되는 법적 근거, 날짜 또는 입수 가능성을 뒷받침하는 증거, 미해결 예외 또는 우선권 쟁점.¦適用的法定依據、支持日期或可取得性的證據，以及尚未解決的例外或優先權問題。
Field comparison¦分野の比較¦분야 비교¦領域比較
Each document’s field, supporting functions and structures, proposed overlap, and competing field description.¦各文献の分野、裏付けとなる機能と構造、主張する重複部分、対立する分野の説明。¦각 문헌의 분야, 뒷받침하는 기능과 구조, 제시된 중복 부분, 상충하는 분야 설명.¦各文件的領域、支持的功能與結構、主張的重疊部分，以及相異的領域描述。
Problem comparison¦課題の比較¦과제 비교¦問題比較
Each document’s problem or purpose, supporting passages, and the proposed technical connection.¦各文献の課題または目的、裏付けとなる箇所、主張する技術的な関連。¦각 문헌의 과제 또는 목적, 뒷받침하는 구절, 제시된 기술적 연관성.¦各文件的問題或目的、支持段落，以及主張的技術關聯。
Skilled-artisan bridge¦当業者による橋渡し¦통상의 기술자 연결 고리¦通常知識者的連結
Evidence explaining why that person would reasonably consult the reference for the identified problem. Include relevant technical literature or supported expert analysis.¦特定した課題について、当業者がその文献を参照することが合理的である理由を説明する証拠。関連する技術文献や裏付けのある専門家分析を含める。¦해당 기술자가 특정된 과제에 대해 그 문헌을 참조하는 것이 합리적인 이유를 설명하는 증거. 관련 기술 문헌이나 근거가 있는 전문가 분석을 포함합니다.¦說明該通常知識者為何會合理地針對所識別的問題參考該文獻的證據。應包含相關技術文獻或有依據的專家分析。
Contrary evidence¦反対の証拠¦반대 증거¦相反證據
Different operating conditions, purposes, scales, or assumptions, with an explanation of how each affects the asserted connection.¦異なる動作条件、目的、規模、前提と、それぞれが主張する関連にどう影響するかの説明。¦다른 작동 조건, 목적, 규모, 전제와 각각이 주장된 연관성에 미치는 영향에 대한 설명.¦不同的操作條件、目的、規模或假設，並說明各自如何影響所主張的關聯。
Reviewed disposition¦レビュー済みの判断¦검토된 처리 결정¦已審查的處置結論
Test relied on, rationale, unresolved evidence, attorney reviewer, and next action.¦依拠した基準、理由、未解決の証拠、レビュー担当弁護士、次の対応。¦적용한 기준, 이유, 미해결 증거, 검토 변호사, 다음 조치.¦所依據的檢驗標準、理由、尚未解決的證據、審查律師與下一步行動。
Inquiry¦検討事項¦검토 항목¦檢驗項目
Support for inclusion¦採用を支える根拠¦포함 근거¦納入的依據
Competing characterization or gap¦対立する見方または不足¦상충하는 해석 또는 공백¦相異的定性或缺口
Same field¦同一分野¦동일 분야¦相同領域
Both disclosures concern vents in sealed electronic enclosures exposed to water.¦いずれの開示も、水にさらされる密閉型電子機器筐体の通気口に関するものである。¦두 개시 모두 물에 노출되는 밀폐형 전자 인클로저의 통기구에 관한 것이다.¦兩份揭露內容都涉及暴露於水中的密封式電子外殼的通氣孔。
“Battery-pack safety” and “speaker enclosure design” describe different endeavors. Counsel needs structural and functional support for the proposed shared field.¦「バッテリーパックの安全性」と「スピーカー筐体の設計」は異なる分野を表す。共通分野と主張するには、構造的・機能的な裏付けが必要である。¦‘배터리 팩 안전’과 ‘스피커 인클로저 설계’는 서로 다른 분야를 나타낸다. 공통 분야라고 주장하려면 구조적·기능적 근거가 필요하다.¦「電池組安全」與「揚聲器外殼設計」屬於不同領域。律師需要結構與功能上的依據，才能主張兩者屬於共同領域。
Relevant problem¦関連する課題¦관련 과제¦相關問題
The patent’s ordinary-operation discussion and the guide’s p. 4 address pressure equalization with resistance to water entry.¦特許の通常動作に関する記述と、ガイドの4ページは、いずれも浸水を防ぎながら圧力を均等化することを扱っている。¦특허의 일반 작동 관련 설명과 가이드 4쪽은 모두 물의 침입을 막으면서 압력을 균형시키는 문제를 다룬다.¦專利中關於一般運作的說明，與指南第 4 頁皆討論在防止進水的同時達成壓力平衡。
A battery-failure framing emphasizes rapid gas release, while the guide describes slow equalization. Record which problem the claim and specification support.¦電池故障として捉えると急速なガス放出が重視されるが、ガイドは緩やかな均等化を記述している。クレームと明細書がどちらの課題を裏付けるかを記録する。¦배터리 고장으로 보면 급격한 가스 배출이 강조되지만, 가이드는 느린 균형화를 설명한다. 청구항과 명세서가 어느 과제를 뒷받침하는지 기록한다.¦若以電池故障的角度切入，重點在於快速排氣；但指南描述的是緩慢的壓力平衡。應記錄請求項與說明書支持的是哪一個問題。
The reference offers a potentially useful membrane teaching for the ordinary-operation problem.¦この文献は、通常動作時の課題に対して有用となり得る膜に関する教示を含んでいる。¦이 문헌은 일반 작동 과제에 유용할 수 있는 멤브레인 관련 교시를 담고 있다.¦該文獻對於一般運作問題提供了可能有用的薄膜教示。
The file lacks contemporaneous evidence explaining why a battery-enclosure designer would consult audio-enclosure vent literature.¦記録には、バッテリー筐体の設計者が音響機器筐体の通気口に関する文献を参照する理由を示す、当時の証拠がない。¦기록에는 배터리 인클로저 설계자가 오디오 인클로저 통기구 문헌을 참조할 이유를 설명하는 당시의 증거가 없다.¦檔案中缺乏當時的證據，無法說明電池外殼設計者為何會參考音響外殼通氣孔的文獻。
Next action¦次の対応¦다음 조치¦下一步行動
Retain the candidate for the reasonably-pertinent inquiry and seek evidence connecting the technical environments.¦「合理的に関連する」かどうかの検討のために候補を残し、両者の技術環境を結び付ける証拠を探す。¦‘합리적 관련성’ 검토를 위해 후보를 유지하고, 두 기술 환경을 연결하는 증거를 찾는다.¦保留該候選文獻以進行「合理相關」檢驗，並尋找連結兩種技術環境的證據。
Keep the disposition unresolved until counsel evaluates that evidence and the competing problem framing.¦弁護士がその証拠と対立する課題設定を評価するまで、判断は保留とする。¦변호사가 해당 증거와 상충하는 과제 설정을 평가할 때까지 처리를 보류한다.¦在律師評估該證據與相異的問題設定之前，處置結論暫不確定。`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0].replace('<\\/','</'));A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block d4e7be5b',err)}})();

/* [blog embed 22cbaf2e] */
;(function(){try{
/* Blog locale text: us-patent-term-extension-review (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='us-patent-term-extension-review')return;
var K=[],A=[];`Review question¦確認事項¦검토 질문¦審查問題
Records to assemble¦収集すべき記録¦수집할 기록¦應彙整的紀錄
Decision the record supports¦記録が裏付ける判断¦기록이 뒷받침하는 결정¦紀錄所支持的判斷
Which claims cover the approved product, use, or manufacture?¦承認された製品、用途、製造方法をカバーするクレームはどれか。¦승인된 제품, 용도 또는 제조를 커버하는 청구항은 무엇인가?¦哪些請求項涵蓋核准的產品、用途或製造方法？
Complete issued patent, claims, drawings, and a claim-to-product explanation supported by technical records¦発行済み特許の全文、クレーム、図面、および技術記録に裏付けられたクレームと製品の対応説明¦등록 특허 전문, 청구항, 도면, 기술 기록으로 뒷받침되는 청구항-제품 대응 설명¦完整的核准專利、請求項、圖式，以及有技術紀錄支持的請求項與產品對應說明
List each applicable claim and show how at least 1 claim in each relevant claim category reads on the approved subject matter¦該当する各クレームを列挙し、関連する各クレームカテゴリーで少なくとも1つのクレームが承認対象に読めることを示す¦해당 청구항을 모두 나열하고, 관련 청구항 범주마다 최소 1개 청구항이 승인 대상에 해당함을 보여줌¦列出每項適用的請求項，並說明每個相關請求項類別中至少 1 項請求項可讀取至核准標的
What is the patent’s existing expiration date?¦特許の現在の満了日はいつか。¦특허의 현재 만료일은 언제인가?¦專利目前的屆滿日為何？
Issue date, term calculation, PTA, terminal disclaimer, maintenance records, corrections, reexamination records, and any extension certificates¦発行日、存続期間の計算、PTA、ターミナルディスクレーマー、維持年金の記録、訂正、再審査の記録、延長証明書¦등록일, 존속기간 계산, PTA, 터미널 디스클레이머, 연차료 기록, 정정, 재심사 기록, 연장 증명서¦核准日、期限計算、PTA、期末拋棄聲明、維持費紀錄、更正、再審查紀錄及任何延長證書
Establish the starting expiration date and confirm the patent is unexpired at filing¦起点となる満了日を確定し、申請時に特許が満了していないことを確認する¦기준 만료일을 확정하고 신청 시점에 특허가 만료되지 않았음을 확인¦確定起始屆滿日，並確認申請時專利尚未屆滿
What product received permission, and under which law?¦どの製品が、どの法律に基づいて承認を受けたか。¦어떤 제품이 어떤 법률에 따라 승인을 받았는가?¦哪項產品依據哪部法律獲得許可？
Approval letter or order, application number, product identity, approved uses, active-ingredient approval history, and transmission record¦承認書または命令、申請番号、製品の特定、承認された用途、有効成分の承認履歴、送付記録¦승인서 또는 명령, 신청 번호, 제품 식별 정보, 승인된 용도, 유효성분 승인 이력, 송부 기록¦核准函或命令、申請編號、產品識別、核准用途、有效成分核准歷史及傳送紀錄
Resolve product identity, first permission, statutory pathway, and filing-clock start¦製品の特定、最初の承認、法定の経路、申請期限の起算点を確定する¦제품 식별, 최초 승인, 법적 경로, 신청 기한 기산점을 확정¦確定產品識別、首次許可、法定途徑及申請期限起算點
Which days belong in the review period?¦審査期間に含まれるのはどの日か。¦어떤 날짜가 심사 기간에 포함되는가?¦哪些日數屬於審查期間？
Agency milestone records, initial submission receipts, effective-date notices, and approval records¦当局のマイルストーン記録、初回提出の受領書、発効日の通知、承認記録¦규제기관 마일스톤 기록, 최초 제출 접수증, 효력 발생일 통지, 승인 기록¦主管機關里程碑紀錄、首次提交收據、生效日通知及核准紀錄
Establish the testing and approval phases, then separate days on or before patent issuance¦試験フェーズと承認フェーズを確定し、特許発行日以前の日数を分ける¦시험 단계와 승인 단계를 확정한 뒤 특허 등록일 이전의 날짜를 분리¦確定試驗階段與核准階段，再區分專利核准日當日或之前的日數
What happened during review?¦審査中に何があったか。¦심사 중에 무슨 일이 있었는가?¦審查期間發生了什麼？
Dated chronology of significant development and regulatory activities with supporting agency correspondence¦重要な開発・規制対応の活動を日付順にまとめた年表と、裏付けとなる当局とのやり取り¦주요 개발 및 규제 활동의 날짜별 연대표와 이를 뒷받침하는 규제기관 서신¦重大開發與法規活動的日期年表，以及佐證的主管機關往來文件
Support the activity description and address any due-diligence issue¦活動の説明を裏付け、相当の注意（デューデリジェンス）に関する問題に対応する¦활동 설명을 뒷받침하고 상당한 주의 의무 관련 쟁점에 대응¦支持活動說明，並處理任何盡職調查問題
Who can file?¦誰が申請できるか。¦누가 신청할 수 있는가?¦誰可以提出申請？
Owner-of-record information, relevant assignments, and agent authority¦登録上の権利者情報、関連する譲渡記録、代理人の権限¦등록 권리자 정보, 관련 양도 기록, 대리인 권한¦登記權利人資訊、相關讓與紀錄及代理人權限
Establish the applicant’s authority and access to the marketing applicant’s records¦申請人の権限と、販売承認申請者の記録へのアクセスを確認する¦신청인의 권한과 판매 승인 신청인 기록에 대한 접근 권한을 확인¦確認申請人的權限，以及取得上市申請人紀錄的管道
Calculation step¦計算ステップ¦계산 단계¦計算步驟
Synthetic result¦仮想の計算結果¦가상 계산 결과¦模擬結果
Half the testing phase plus the approval phase¦試験フェーズの半分と承認フェーズの合計¦시험 단계의 절반과 승인 단계의 합¦試驗階段的一半加上核准階段
1,900 days¦1,900日¦1,900일¦1,900 天
Apply the 5-year maximum¦上限5年を適用¦최대 5년 적용¦套用 5 年上限
September 15, 2036 to September 15, 2041 =¦2036年9月15日から2041年9月15日まで =¦2036년 9월 15일부터 2041년 9월 15일까지 =¦2036 年 9 月 15 日至 2041 年 9 月 15 日 =
1,826 days¦1,826日¦1,826일¦1,826 天
Apply the approval-plus-14-year ceiling¦承認日から14年の上限を適用¦승인일로부터 14년 상한 적용¦套用核准日加 14 年的上限
September 15, 2026 + 14 years =¦2026年9月15日 + 14年 =¦2026년 9월 15일 + 14년 =¦2026 年 9 月 15 日 + 14 年 =
September 15, 2040¦2040年9月15日¦2040년 9월 15일¦2040 年 9 月 15 日
Measure available extension from existing expiration¦現在の満了日から延長可能な期間を算出¦현재 만료일로부터 연장 가능한 기간 산정¦從目前屆滿日計算可延長的期間
September 15, 2036 to September 15, 2040 =¦2036年9月15日から2040年9月15日まで =¦2036년 9월 15일부터 2040년 9월 15일까지 =¦2036 年 9 月 15 日至 2040 年 9 月 15 日 =
1,461 days¦1,461日¦1,461일¦1,461 天
Apply both limits¦両方の上限を適用¦두 상한 모두 적용¦同時套用兩項上限
The shorter period is¦短い方の期間は¦더 짧은 기간은¦較短的期間為
, or 4 years¦、つまり4年¦, 즉 4년¦，即 4 年`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block 22cbaf2e',err)}})();

/* [blog embed f85ab5ef] */
;(function(){try{
/* Blog locale text: patent-portfolio-benchmarking-roadmap-gaps (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='patent-portfolio-benchmarking-roadmap-gaps')return;
var K=[],A=[];`Roadmap category¦ロードマップのカテゴリー¦로드맵 범주¦路線圖類別
Your portfolio¦自社ポートフォリオ¦자사 포트폴리오¦貴公司的專利組合
Peer A¦競合A¦경쟁사 A¦同業 A
Peer B¦競合B¦경쟁사 B¦同業 B
Electrode-web alignment¦電極ウェブの位置合わせ¦전극 웹 정렬¦電極捲材對位
Winding-tension control¦巻回張力制御¦권취 장력 제어¦捲繞張力控制
Tab-weld inspection¦タブ溶接検査¦탭 용접 검사¦極耳焊接檢測
Total scoped families¦対象ファミリー合計¦대상 패밀리 합계¦納入範圍的專利家族總數
Family / peer¦ファミリー / 企業¦패밀리 / 기업¦專利家族 / 企業
Claim evidence and category rationale¦クレーム上の根拠とカテゴリー分類の理由¦청구항 근거와 범주 분류 이유¦請求項依據與類別判斷理由
US status¦米国のステータス¦미국 상태¦美國狀態
Germany status¦ドイツのステータス¦독일 상태¦德國狀態
Y-W1 / yours¦Y-W1 / 自社¦Y-W1 / 자사¦Y-W1 / 貴公司
Y-W1, claim 1: electrode-web tension adjustment using roller-force feedback during cell winding¦Y-W1、クレーム1：セル巻回時のローラー荷重フィードバックによる電極ウェブ張力の調整¦Y-W1, 청구항 1: 셀 권취 중 롤러 힘 피드백을 이용한 전극 웹 장력 조정¦Y-W1，請求項 1：電芯捲繞時利用滾輪力回饋調整電極捲材張力
Granted¦登録¦등록¦已核准
Absent¦なし¦없음¦無
Y-W2 / yours¦Y-W2 / 自社¦Y-W2 / 자사¦Y-W2 / 貴公司
Y-W2, claim 4: feed-speed correction for measured electrode tension during winding¦Y-W2、クレーム4：巻回中に測定した電極張力に応じた送り速度の補正¦Y-W2, 청구항 4: 권취 중 측정된 전극 장력에 따른 이송 속도 보정¦Y-W2，請求項 4：依捲繞時量測的電極張力修正送料速度
Pending¦審査中¦심사 중¦審查中
Lapsed¦失効¦소멸¦已失效
A-W1 / Peer A¦A-W1 / 競合A¦A-W1 / 경쟁사 A¦A-W1 / 同業 A
A-W1, claim 1: winding-motor control from measured electrode-web tension¦A-W1、クレーム1：測定した電極ウェブ張力に基づく巻回モーター制御¦A-W1, 청구항 1: 측정된 전극 웹 장력에 기반한 권취 모터 제어¦A-W1，請求項 1：依量測的電極捲材張力控制捲繞馬達
A-W2 / Peer A¦A-W2 / 競合A¦A-W2 / 경쟁사 A¦A-W2 / 同業 A
A-W2, claim 3: winding-speed adjustment to maintain a programmed electrode-tension profile¦A-W2、クレーム3：設定された電極張力プロファイルを維持するための巻回速度の調整¦A-W2, 청구항 3: 설정된 전극 장력 프로파일을 유지하기 위한 권취 속도 조정¦A-W2，請求項 3：調整捲繞速度以維持預設的電極張力曲線
A-W3 / Peer A¦A-W3 / 競合A¦A-W3 / 경쟁사 A¦A-W3 / 同業 A
A-W3, claim 1: roller-position adjustment to regulate electrode-web tension¦A-W3、クレーム1：電極ウェブ張力を調整するためのローラー位置の調整¦A-W3, 청구항 1: 전극 웹 장력 조절을 위한 롤러 위치 조정¦A-W3，請求項 1：調整滾輪位置以控制電極捲材張力
B-W1 / Peer B¦B-W1 / 競合B¦B-W1 / 경쟁사 B¦B-W1 / 同業 B
B-W1, claim 2: synchronized electrode and separator feed for winding-tension control¦B-W1、クレーム2：巻回張力制御のための電極とセパレーターの同期送り¦B-W1, 청구항 2: 권취 장력 제어를 위한 전극과 분리막의 동기 이송¦B-W1，請求項 2：同步送入電極與隔離膜以控制捲繞張力
Roadmap dependency¦ロードマップ上の依存要素¦로드맵 의존 요소¦路線圖依賴項目
Reviewed evidence¦確認した根拠¦검토한 근거¦已審閱的證據
Gap conclusion¦ギャップの結論¦공백 결론¦缺口結論
Next action and owner¦次の対応と担当者¦다음 조치와 담당자¦下一步行動與負責人
German winding-tension-control process¦ドイツでの巻回張力制御プロセス¦독일 권취 장력 제어 공정¦德國捲繞張力控制製程
Y-W1 has no German member; Y-W2's German member lapsed. Peer A has 2 granted and 1 pending German family; Peer B has 1 pending.¦Y-W1にはドイツのファミリーメンバーがなく、Y-W2のドイツメンバーは失効している。競合Aはドイツで登録2件・審査中1件のファミリーを持ち、競合Bは審査中1件。¦Y-W1은 독일 패밀리 멤버가 없고, Y-W2의 독일 멤버는 소멸되었다. 경쟁사 A는 독일에 등록 2건, 심사 중 1건의 패밀리가 있고, 경쟁사 B는 심사 중 1건이 있다.¦Y-W1 沒有德國家族成員；Y-W2 的德國成員已失效。同業 A 在德國有 2 件已核准、1 件審查中的專利家族；同業 B 有 1 件審查中。
Territorial coverage gap within the defined cohort and category¦定義した比較対象とカテゴリー内での地域カバレッジのギャップ¦정의된 비교 대상과 범주 내 지역 커버리지 공백¦在既定比較群與類別內的地域涵蓋缺口
IP counsel assesses available protection paths for the planned process with the cell-manufacturing lead before production-line commitment.¦生産ライン確定前に、知財担当弁護士がセル製造責任者とともに、計画中のプロセスについて取り得る保護手段を評価する。¦생산 라인 확정 전에 IP 변호사가 셀 제조 책임자와 함께 계획 중인 공정에 대해 가능한 보호 방안을 평가한다.¦在確定產線之前，智財律師與電芯製造負責人共同評估規劃製程可採取的保護途徑。
US tab-weld-inspection capability¦米国でのタブ溶接検査機能¦미국 탭 용접 검사 기능¦美國極耳焊接檢測能力
Your 3 families map to the required weld-inspection functions; Peer A has 1 and Peer B has 2.¦自社の3ファミリーは必要な溶接検査機能に対応しており、競合Aは1件、競合Bは2件。¦자사의 3개 패밀리가 필요한 용접 검사 기능에 대응하며, 경쟁사 A는 1건, 경쟁사 B는 2건이다.¦貴公司的 3 個專利家族對應所需的焊接檢測功能；同業 A 有 1 個，同業 B 有 2 個。
Retain current priority, with claim relevance recorded¦クレームとの関連性を記録したうえで、現在の優先度を維持¦청구항 관련성을 기록하고 현재 우선순위 유지¦維持目前優先順序，並記錄請求項關聯性
IP lead records the rationale; no extra filing target arises from peer counts.¦知財責任者が理由を記録する。競合の件数だけを理由に追加出願の対象は生じない。¦IP 책임자가 근거를 기록한다. 경쟁사 건수만으로 추가 출원 대상이 생기지는 않는다.¦智財負責人記錄判斷理由；不會僅因同業件數而產生額外的申請目標。`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block f85ab5ef',err)}})();

/* [blog embed e374c866] */
;(function(){try{
/* Blog locale text: ipr-estoppel-invalidity-ground-audit (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies, a stray "</SEGMENT 19]" artifact and a leftover "In the" (both removed). Case names stay in English. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='ipr-estoppel-invalidity-ground-audit')return;
var K=[],A=[];`<\/SEGMENT 19]¦¦¦
In the¦¦¦
Claim¦クレーム¦청구항¦請求項
Ground¦無効理由¦무효 사유¦無效理由
References and evidence roles¦引用文献と証拠の役割¦인용 문헌과 증거의 역할¦引證文獻與證據角色
Proceeding and search record¦手続と調査の記録¦절차 및 검색 기록¦程序與検索紀錄
Counsel's audit treatment¦弁護士による監査上の取扱い¦변호사의 감사 처리¦律師的稽核處理
G1: §103, publications A + B¦G1：§103、文献A + B¦G1: §103, 문헌 A + B¦G1：§103，文獻 A + B
A and B supply the asserted technical disclosures.¦AとBが主張する技術的開示を提供する。¦A와 B가 주장하는 기술적 개시를 제공한다.¦A 與 B 提供所主張的技術揭露。
G1 was raised in the petition and addressed in the final written decision.¦G1は申立てで主張され、最終審決で判断された。¦G1은 신청서에서 제기되었고 최종 서면 결정에서 다루어졌다.¦G1 已於請求書中提出，並於最終書面決定中處理。
Mark G1 estopped for this petitioner and remove it from the proposed court grounds. Retain the underlying exhibits.¦この申立人についてG1に禁反言を適用し、裁判所で主張する理由から除外する。基礎となる証拠は保持する。¦이 신청인에 대해 G1을 금반언 대상으로 표시하고 법원 주장 사유에서 제외한다. 기초 증거는 보존한다.¦將 G1 標示為對此請求人適用禁反言，並自擬於法院主張的理由中移除。保留相關證物。
G2: §103, publications A + C¦G2：§103、文献A + C¦G2: §103, 문헌 A + C¦G2：§103，文獻 A + C
A and C form a different proposed combination.¦AとCは別の組み合わせを構成する。¦A와 C는 다른 결합을 구성한다.¦A 與 C 構成另一組主張的結合。
G2 was omitted. Historical report S2 identifies C before the petition; its treatment of the proposed combination needs analysis.¦G2は申立てから除外された。過去の調査報告S2は申立て前にCを特定しているが、組み合わせの扱いについては分析が必要である。¦G2는 누락되었다. 과거 검색 보고서 S2는 신청 전에 C를 특정했지만, 결합에 대한 처리는 분석이 필요하다.¦G2 未被提出。歷史報告 S2 在請求前已識別出 C，但其對此結合的處理仍需分析。
Flag omitted-ground estoppel. Connect S2, the claim mapping, and the combination analysis before assigning a disposition.¦主張しなかった理由による禁反言をフラグ付けする。判断を下す前に、S2、クレーム対比、組み合わせ分析を結び付ける。¦누락 사유 금반언을 표시한다. 처리를 결정하기 전에 S2, 청구항 대비, 결합 분석을 연결한다.¦標示未提出理由之禁反言。在決定處置前，先串連 S2、請求項對照與結合分析。
G3: §103, publications A + D¦G3：§103、文献A + D¦G3: §103, 문헌 A + D¦G3：§103，文獻 A + D
D supplies an additional claim limitation.¦Dは追加のクレーム要件を提供する。¦D는 추가 청구항 구성요소를 제공한다.¦D 提供另一項請求項限制。
D was first located after the petition. The current showing places it in a large, unnarrowed classification-result set.¦Dは申立て後に初めて発見された。現時点の立証では、絞り込まれていない大規模な分類検索結果の中にあるにすぎない。¦D는 신청 이후에 처음 발견되었다. 현재 입증으로는 좁혀지지 않은 대규모 분류 검색 결과 안에 있을 뿐이다.¦D 於請求後才首次發現。目前的舉證僅顯示它位於一個未經縮小的大型分類検索結果中。
Keep discoverability unresolved. Develop evidence of a reasonably diligent search path rather than deciding from result-set membership.¦発見可能性は未確定とする。検索結果に含まれるかどうかで判断せず、合理的な注意を払った調査の経路を示す証拠を整える。¦발견 가능성은 미정으로 둔다. 검색 결과에 포함되는지로 판단하지 말고 합리적으로 성실한 검색 경로의 증거를 마련한다.¦可發現性暫不確定。應建立合理盡職的検索路徑證據，而非以是否列於検索結果來判斷。
G4: §102, public use of Earbud Case X v2¦G4：§102、Earbud Case X v2の公然実施¦G4: §102, Earbud Case X v2의 공연 실시¦G4：§102，Earbud Case X v2 的公開使用
Physical sample, demonstration record, witness testimony, and manual B support configuration and use facts.¦現物サンプル、デモの記録、証人の証言、マニュアルBが構成と使用の事実を裏付ける。¦실물 샘플, 시연 기록, 증인 진술, 매뉴얼 B가 구성과 사용 사실을 뒷받침한다.¦實體樣品、展示紀錄、證人證詞與手冊 B 支持其配置與使用事實。
The proposed ground rests on a public-use event outside IPR's permitted grounds.¦この理由は、IPRで認められる理由の範囲外にある公然実施に基づいている。¦이 사유는 IPR에서 허용되는 사유 범위 밖의 공연 실시에 근거한다.¦此理由依據的是 IPR 允許理由以外的公開使用事件。
Identify the qualifying event and date, authenticate the configuration evidence, and assess the ground under the applicable §102 regime.¦該当する事象と日付を特定し、構成に関する証拠を認証したうえで、適用される§102の制度のもとで理由を評価する。¦해당 사건과 날짜를 특정하고 구성 증거의 진정성을 확인한 뒤, 적용되는 §102 체계에 따라 사유를 평가한다.¦確認符合條件的事件與日期，驗證配置證據，並依適用的 §102 制度評估此理由。
G5: §103, Earbud Case X v2 + A¦G5：§103、Earbud Case X v2 + A¦G5: §103, Earbud Case X v2 + A¦G5：§103，Earbud Case X v2 + A
Product evidence supplies one part of the proposed combination; A supplies another.¦製品の証拠が組み合わせの一部を、Aが別の部分を提供する。¦제품 증거가 결합의 일부를, A가 나머지를 제공한다.¦產品證據提供結合的一部分，A 提供另一部分。
The court theory combines product art with a publication also used in IPR.¦裁判での主張は、製品による先行技術とIPRでも使われた文献を組み合わせるものである。¦법원 주장은 제품 선행 기술과 IPR에서도 사용된 문헌을 결합한다.¦法院主張將產品先前技術與同樣用於 IPR 的文獻結合。
Explain the product's contribution, event facts, limitation mapping, and combination rationale. Analyze this ground separately from G1.¦製品の寄与、事象の事実、要件の対比、組み合わせの理由を説明する。この理由はG1とは別に分析する。¦제품의 기여, 사건 사실, 구성요소 대비, 결합 근거를 설명한다. 이 사유는 G1과 별도로 분석한다.¦說明產品的貢獻、事件事實、限制對照與結合理由。此理由應與 G1 分開分析。
G6: §103, publications A + B¦G6：§103、文献A + B¦G6: §103, 문헌 A + B¦G6：§103，文獻 A + B
The same publications address a separately asserted claim.¦同じ文献が、別途主張されたクレームに対して用いられる。¦같은 문헌이 별도로 주장된 청구항에 적용된다.¦相同文獻用於另一項被主張的請求項。
Claim 12 was outside this petition.¦クレーム12はこの申立ての対象外であった。¦청구항 12는 이 신청의 대상이 아니었다.¦請求項 12 不在此請求範圍內。
Keep its claim-scope analysis separate. Identify other proceedings, stipulations, or orders affecting the proposed defense.¦クレーム範囲の分析は分けて行う。主張する防御に影響する他の手続、合意、命令を特定する。¦청구항 범위 분석은 별도로 한다. 항변에 영향을 주는 다른 절차, 합의, 명령을 파악한다.¦請求項範圍分析應分開進行。確認影響所主張抗辯的其他程序、約定或命令。`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0].replace('<\\/','</'));A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block e374c866',err)}})();

/* [blog embed 70f6868f] */
;(function(){try{
/* Blog locale text: patent-budget-allocation-roadmap (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='patent-budget-allocation-roadmap')return;
var K=[],A=[];`Priority and decision¦優先度と判断¦우선순위와 결정¦優先順序與決定
Evidence driving the allocation¦配分の根拠¦배분 근거¦配置依據
2026 allocation and outcome¦2026年の配分と結果¦2026년 배분과 결과¦2026 年配置與結果
1. New catheter-steering family¦1. カテーテル操向の新規ファミリー¦1. 카테터 조향 신규 패밀리¦1. 導管導向新專利家族
Launch-critical mechanism; no relevant existing family; filing recommendation complete¦発売に不可欠な機構。関連する既存ファミリーなし。出願推奨は完了¦출시에 필수적인 메커니즘, 관련 기존 패밀리 없음, 출원 권고 완료¦上市關鍵機構；無相關既有專利家族；申請建議已完成
$35,000 funded through the first-filing gate¦初回出願までの費用として35,000ドルを配分¦최초 출원 단계까지 35,000달러 배정¦配置 35,000 美元至首次申請關卡
2. U.S. continuation¦2. 米国継続出願¦2. 미국 계속 출원¦2. 美國連續案
Supported claim objective addresses a planned catheter variant; required parent application remains pending¦裏付けのあるクレームの目的が計画中のカテーテル派生品に対応。必要な親出願は審査中¦뒷받침되는 청구항 목표가 계획 중인 카테터 변형 제품에 대응, 필요한 모출원은 심사 중¦有依據的請求項目標對應規劃中的導管變體；所需母案仍在審查中
$20,000 funded for filing and planned prosecution work¦出願と予定されている中間処理に20,000ドルを配分¦출원 및 예정된 심사 대응 업무에 20,000달러 배정¦配置 20,000 美元用於申請與規劃中的審查程序
3. National-phase entries for a core family¦3. 中核ファミリーの国内移行¦3. 핵심 패밀리의 국내 단계 진입¦3. 核心專利家族進入國家階段
2 selected jurisdictions correspond to the product's sales and manufacturing plan; local cost estimates complete¦選定した2つの法域は製品の販売・製造計画に対応。現地費用の見積もりは完了¦선정한 2개 관할권은 제품의 판매 및 제조 계획에 대응, 현지 비용 견적 완료¦所選 2 個法域對應產品的銷售與製造計畫；當地費用估算已完成
$45,000 funded across the selected entries¦選定した国内移行に合計45,000ドルを配分¦선정한 진입국에 총 45,000달러 배정¦所選國家階段共配置 45,000 美元
4. Retain selected deployment-mechanism patents¦4. 選定した展開機構特許の維持¦4. 선정한 전개 메커니즘 특허 유지¦4. 維持所選的展開機構專利
Current product relevance and remaining useful term support the payment¦現行製品との関連性と残存期間が支払いを裏付ける¦현재 제품과의 관련성과 남은 존속기간이 납부를 뒷받침¦與現有產品的關聯性及剩餘有效期限支持繳費
$20,000 funded for the identified renewals¦特定した年金納付に20,000ドルを配分¦확인된 연차료 납부에 20,000달러 배정¦配置 20,000 美元用於已確認的年費
New guidewire-exchange filing¦ガイドワイヤー交換の新規出願¦가이드와이어 교환 신규 출원¦導絲交換新申請案
5. New guidewire-exchange filing¦5. ガイドワイヤー交換の新規出願¦5. 가이드와이어 교환 신규 출원¦5. 導絲交換新申請案
Distinct mechanism and favorable filing recommendation; lower-priority roadmap milestone; filing can follow the next budget decision¦独自の機構で出願推奨も前向き。ただしロードマップ上の優先度は低く、出願は次回の予算判断後でもよい¦별개의 메커니즘이며 출원 권고도 긍정적, 단 로드맵 우선순위가 낮아 다음 예산 결정 이후 출원 가능¦獨立機構且申請建議正面；路線圖優先順序較低；可於下次預算決策後再申請
$15,000 request remains unfunded¦15,000ドルの申請は未配分¦15,000달러 요청은 미배정¦15,000 美元的申請尚未獲配置
Decline additional country entries¦追加の国内移行は見送る¦추가 국가 진입은 보류¦不再進入其他國家
No approved market or manufacturing objective for those destinations¦対象国について承認された市場または製造の目標がない¦해당 국가에 대해 승인된 시장 또는 제조 목표가 없음¦這些國家無經核准的市場或製造目標
$25,000 request declined¦25,000ドルの申請は却下¦25,000달러 요청 거절¦25,000 美元的申請遭駁回`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block 70f6868f',err)}})();

/* [blog embed 309386a9] */
;(function(){try{
/* Blog locale text: invalidity-contentions-evidence-guide (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. Quoted source passages are translated for readability. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='invalidity-contentions-evidence-guide')return;
var K=[],A=[];`Logged on¦記録日¦기록일¦記錄日期
Source and event¦資料と事象¦자료와 사건¦來源與事件
Date evidence retained¦保全した日付の証拠¦보존한 날짜 증거¦已保存的日期證據
Preserved record¦保全した記録¦보존한 기록¦已保存的紀錄
Decision or next owner¦判断または次の担当者¦결정 또는 다음 담당자¦決定或下一位負責人
October 5, 2026¦2026年10月5日¦2026년 10월 5일¦2026 年 10 月 5 日
S01 acquired from publisher archive¦S01を出版社のアーカイブから入手¦출판사 아카이브에서 S01 입수¦自出版商檔案庫取得 S01
Cover states January 12, 2026; public-release evidence pending¦表紙の記載は2026年1月12日。公開を示す証拠は未入手¦표지 기재일 2026년 1월 12일, 공개 증거는 미확보¦封面記載 2026 年 1 月 12 日；公開發行證據待取得
S01-original.pdf; acquisition record AC01¦S01-original.pdf、入手記録AC01¦S01-original.pdf, 입수 기록 AC01¦S01-original.pdf；取得紀錄 AC01
Researcher to obtain archive distribution record¦調査担当者がアーカイブの配布記録を入手する¦조사 담당자가 아카이브 배포 기록 확보¦由研究人員取得檔案庫發行紀錄
October 6, 2026¦2026年10月6日¦2026년 10월 6일¦2026 年 10 月 6 日
S02 acquired and indexed¦S02を入手し、索引を作成¦S02 입수 및 색인 작성¦取得 S02 並建立索引
Bulletin states February 3, 2026; dated catalog entry preserved¦公報の記載は2026年2月3日。日付付きのカタログ登録を保全¦게시물 기재일 2026년 2월 3일, 날짜가 있는 목록 항목 보존¦公報記載 2026 年 2 月 3 日；已保存標有日期的目錄條目
S02-original.pdf; catalog capture S02-D01¦S02-original.pdf、カタログのキャプチャS02-D01¦S02-original.pdf, 목록 캡처 S02-D01¦S02-original.pdf；目錄擷取 S02-D01
Counsel to resolve qualification and date position¦弁護士が先行技術適格性と日付の立場を確定する¦변호사가 선행 기술 적격성과 날짜 입장 확정¦由律師確定適格性與日期立場
October 7, 2026¦2026年10月7日¦2026년 10월 7일¦2026 年 10 月 7 日
S01 sequence reviewed¦S01の工程順序を確認¦S01 공정 순서 검토¦已審閱 S01 的製程順序
Page 6 places slitting before calendering¦6ページではスリットがカレンダー加工の前に置かれている¦6쪽에서는 슬리팅이 캘린더링보다 앞에 있음¦第 6 頁將分條排在輾壓之前
Excerpt E03; annotation AN01¦抜粋E03、注釈AN01¦발췌 E03, 주석 AN01¦摘錄 E03；註記 AN01
Technical reviewer flags conflict with limitation 1[d]¦技術レビュー担当者が要件1[d]との矛盾を指摘¦기술 검토자가 구성요소 1[d]와의 충돌을 표시¦技術審查人員標示與限制 1[d] 的衝突
October 8, 2026¦2026年10月8日¦2026년 10월 8일¦2026 年 10 月 8 日
S01 archive response received¦S01のアーカイブから回答を受領¦S01 아카이브 회신 수령¦收到 S01 檔案庫回覆
Publisher distribution record identifies January 12, 2026 release¦出版社の配布記録によ2026年1月12日の公開を確認¦출판사 배포 기록에서 2026년 1월 12일 공개 확인¦出版商發行紀錄確認 2026 年 1 月 12 日發行
S01-D01; correspondence preserved¦S01-D01、やり取りを保全¦S01-D01, 서신 보존¦S01-D01；已保存往來文件
Counsel to assess date evidence; G01 and G02 remain under review¦弁護士が日付の証拠を評価する。G01とG02は引き続き検討中¦변호사가 날짜 증거 평가, G01과 G02는 계속 검토 중¦由律師評估日期證據；G01 與 G02 仍在審查中
Row and limitation¦行と要件¦행과 구성요소¦列與限制
Source excerpt and locator¦資料の抜粋と該当箇所¦자료 발췌과 위치¦來源摘錄與位置
Mapping explanation¦対比の説明¦대비 설명¦對照說明
Ground¦無効理由¦무효 사유¦無效理由
Status and next owner¦ステータスと次の担当者¦상태와 다음 담당자¦狀態與下一位負責人
E01 · 1[a]: coat a current-collector foil with electrode material¦E01 · 1[a]：集電箔に電極材料を塗布する¦E01 · 1[a]: 집전체 포일에 전극 재료를 코팅¦E01 · 1[a]：在集電箔上塗佈電極材料
S01, p. 3, Fig. 2: “apply the electrode coating to the current-collector foil”¦S01、3ページ、図2：「電極コーティングを集電箔に塗布する」¦S01, 3쪽, 도 2: “전극 코팅을 집전체 포일에 도포한다”¦S01，第 3 頁，圖 2：「將電極塗層塗佈於集電箔」
Coating application maps to the coating step; construction of “current-collector foil” recorded as C01¦塗布は塗布工程に対応。「集電箔」の解釈をC01として記録¦도포는 코팅 단계에 대응, ‘집전체 포일’의 해석을 C01로 기록¦塗佈對應塗布步驟；「集電箔」的解釋記錄為 C01
Attorney accepted mapping under C01 on October 7, 2026¦2026年10月7日、弁護士がC01に基づく対比を承認¦2026년 10월 7일 변호사가 C01에 따른 대비를 승인¦律師於 2026 年 10 月 7 日依 C01 接受對照
E02 · 1[b]: dry the coating on that foil¦E02 · 1[b]：当該箔上のコーティングを乾燥させる¦E02 · 1[b]: 해당 포일 위의 코팅을 건조¦E02 · 1[b]：乾燥該箔上的塗層
S01, p. 4: “dry the coating on the current-collector foil”¦S01、4ページ：「集電箔上のコーティングを乾燥させる」¦S01, 4쪽: “집전체 포일 위의 코팅을 건조한다”¦S01，第 4 頁：「乾燥集電箔上的塗層」
Passage links drying to the same coated foil used for 1[a]¦当該箇所は、乾燥を1[a]で用いた同じ塗布済み箔に結び付けている¦해당 구절은 건조를 1[a]에 사용된 동일한 코팅 포일과 연결¦該段落將乾燥連結至 1[a] 所用的同一塗佈箔
E03 · 1[c]: calender the dried coating¦E03 · 1[c]：乾燥したコーティングをカレンダー加工する¦E03 · 1[c]: 건조된 코팅을 캘린더링¦E03 · 1[c]：輾壓已乾燥的塗層
S01, pp. 5–6: “pass the dried coated foil through calender rolls”¦S01、5-6ページ：「乾燥した塗布済み箔をカレンダーロールに通す」¦S01, 5-6쪽: “건조된 코팅 포일을 캘린더 롤에 통과시킨다”¦S01，第 5-6 頁：「使已乾燥的塗佈箔通過輾壓輪」
Compression of the dried coating is described; surrounding process sequence must stay attached¦乾燥したコーティングの圧縮が記載されている。前後の工程順序も併せて示す必要がある¦건조된 코팅의 압축이 기재됨, 전후 공정 순서도 함께 제시해야 함¦描述了已乾燥塗層的壓縮；前後製程順序必須一併附上
Technical reviewer retained sequence conflict on October 7, 2026¦2026年10月7日、技術レビュー担当者が工程順序の矛盾を未解決として保持¦2026년 10월 7일 기술 검토자가 순서 충돌을 미해결로 유지¦技術審查人員於 2026 年 10 月 7 日保留順序衝突
E04 · 1[d]: slit the electrode sheet after calendering¦E04 · 1[d]：カレンダー加工後に電極シートをスリットする¦E04 · 1[d]: 캘린더링 후 전극 시트를 슬리팅¦E04 · 1[d]：輾壓後分條電極片
S02, p. 9: “calender the dried coated foil before slitting the electrode sheet”¦S02、9ページ：「電極シートをスリットする前に、乾燥した塗布済み箔をカレンダー加工する」¦S02, 9쪽: “전극 시트를 슬리팅하기 전에 건조된 코팅 포일을 캘린더링한다”¦S02，第 9 頁：「在分條電極片之前輾壓已乾燥的塗佈箔」
S02 supplies the proposed sequence change; compatibility with S01's process and combination rationale remain open¦S02が工程順序の変更を提供する。S01のプロセスとの適合性と組み合わせの理由は未解決¦S02가 제안된 순서 변경을 제공, S01 공정과의 호환성 및 결합 근거는 미해결¦S02 提供所提出的順序變更；與 S01 製程的相容性及結合理由仍未解決
G02 only¦G02のみ¦G02만¦僅 G02
Technical expert owns compatibility question; attorney owns combination rationale¦適合性の問題は技術専門家、組み合わせの理由は弁護士が担当¦호환성 문제는 기술 전문가, 결합 근거는 변호사 담당¦相容性問題由技術專家負責；結合理由由律師負責
Handoff¦引き継ぎ¦인계¦交接
Material supplied¦提供する資料¦제공 자료¦提供資料
Decision returned¦戻される判断¦회신되는 결정¦回覆的決定
Researcher to chart drafter¦調査担当者からチャート作成者へ¦조사 담당자 → 차트 작성자¦研究人員至圖表撰寫人
Source copy, identity, date evidence, excerpt locators, acquisition log¦資料の写し、特定情報、日付の証拠、抜粋箇所、入手ログ¦자료 사본, 식별 정보, 날짜 증거, 발췌 위치, 입수 로그¦來源副本、識別資訊、日期證據、摘錄位置、取得日誌
Source record accepted or missing material assigned¦資料記録を承認、または不足資料を割り当て¦자료 기록 승인 또는 누락 자료 배정¦接受來源紀錄，或指派缺漏資料
Drafter to technical expert¦作成者から技術専門家へ¦작성자 → 기술 전문가¦撰寫人至技術專家
Exact limitation, construction, cited passage, explanation, process context¦要件の正確な文言、解釈、引用箇所、説明、プロセスの文脈¦구성요소의 정확한 문언, 해석, 인용 구절, 설명, 공정 맥락¦確切的限制、解釋、引用段落、說明與製程脈絡
Technical mapping or compatibility issue resolved with reasons¦技術的な対比または適合性の問題を理由とともに解決¦기술 대비 또는 호환성 문제를 이유와 함께 해결¦附理由解決技術對照或相容性問題
Technical expert to litigation counsel¦技術専門家から訴訟担当弁護士へ¦기술 전문가 → 소송 담당 변호사¦技術專家至訴訟律師
Proposed ground, matrix, technical explanation, unresolved factual issues¦主張する理由、マトリクス、技術的説明、未解決の事実問題¦제안 사유, 매트릭스, 기술 설명, 미해결 사실 문제¦擬主張理由、矩陣、技術說明與尚未解決的事實問題
Ground accepted, revised, held, or excluded¦理由を採用、修正、保留、または除外¦사유 채택, 수정, 보류 또는 제외¦理由獲採納、修改、保留或排除
Counsel to service team¦弁護士から送達チームへ¦변호사 → 송달 팀¦律師至送達團隊
Approved contentions and chart revisions, production crosswalk, designation instructions¦承認済みの主張書とチャートの修正、提出文書の対照表、秘密指定の指示¦승인된 주장서와 차트 수정본, 제출 문서 대조표, 지정 지침¦已核准的主張與圖表修訂、提出文件對照表、機密指定說明
Correct package assembled for service¦送達用の正しい一式を準備¦송달용 올바른 패키지 구성¦備妥正確的送達文件包`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block 309386a9',err)}})();

/* [blog embed e443393e] */
;(function(){try{
/* Blog locale text: patent-abandonment-status-review (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='patent-abandonment-status-review')return;
var K=[],A=[];`Record or event¦記録または事象¦기록 또는 사건¦紀錄或事件
Evidence to assemble¦収集すべき証拠¦수집할 증거¦應彙整的證據
Portfolio treatment¦ポートフォリオ上の扱い¦포트폴리오 처리¦專利組合處理方式
Next decision¦次の判断¦다음 결정¦下一項決定
Application marked abandoned after a missed requirement¦要件不履行により放棄扱いとなった出願¦요건 미이행으로 포기 처리된 출원¦因未履行要求而被標示為拋棄的申請案
Office action or notice, response period, extensions, submitted reply, filing receipt, and abandonment notice¦庭討通知または通知、応答期間、期間延長、提出した応答、受領証、放棄通知¦의견제출통지서 또는 통지, 대응 기간, 기간 연장, 제출한 답변, 접수증, 포기 통지¦審查意見或通知、答覆期限、展期、已提交的答覆、申請收據及拋棄通知
Record the application-level event and effective date¦出願単位の事象と効力発生日を記録する¦출원 단위 사건과 효력 발생일을 기록¦記錄申請案層級的事件與生效日
Determine whether the holding is erroneous or an unintentional-delay petition may be appropriate¦判断が誤りかどうか、または意図しない遅延に基づく申請が適切かを判断する¦판단이 잘못되었는지, 또는 비고의적 지연 청원이 적절한지 판단¦判斷該認定是否錯誤，或是否適合提出非故意延誤請求
Express abandonment¦明示的な放棄¦명시적 포기¦明示拋棄
Signed request, applicant authority, and USPTO recognition¦署名済みの申請書、出願人の権限、USPTOによる受理¦서명된 요청서, 출원인 권한, USPTO의 수리¦經簽署的請求、申請人權限及 USPTO 的確認
Record the recognized abandonment and instructions supporting it¦受理された放棄と、それを裏付ける指示を記録する¦수리된 포기와 이를 뒷받침하는 지시를 기록¦記錄已確認的拋棄及其依據指示
Resolve any mismatch between the authorized instruction and the office record¦承認された指示と特許庁の記録の食い違いを解消する¦승인된 지시와 특허청 기록 간의 불일치를 해소¦解決授權指示與專利局紀錄之間的任何不一致
Granted utility patent with an unpaid fee inside the grace period¦猶予期間内に未納の手数料がある登録済み特許¦유예 기간 내 미납 수수료가 있는 등록 특허¦寬限期內尚有未繳費用的已核准發明專利
Grant date, payment window, amount due, and payment history¦登録日、納付期間、納付額、納付履歴¦등록일, 납부 기간, 납부액, 납부 이력¦核准日、繳費期間、應繳金額與繳費紀錄
Record the fee as outstanding within the grace period¦手数料を猶予期間内の未納として記録する¦수수료를 유예 기간 내 미납으로 기록¦將費用記錄為寬限期內未繳
Route the payment decision before the applicable deadline¦該当する期限前に納付の判断を回す¦해당 기한 전에 납부 결정을 요청¦在適用期限前送交繳費決定
Granted patent expired for nonpayment¦未納により失効した登録特許¦미납으로 소멸된 등록 특허¦因未繳費而失效的已核准專利
Expiration event, payment history, receipts, and any delayed-payment petition and decision¦失効の事象、納付履歴、領収書、遅延納付の申請とその決定¦소멸 사건, 납부 이력, 영수증, 지연 납부 청원과 그 결정¦失效事件、繳費紀錄、收據，以及任何延遲繳費請求與決定
Record fee-related expiration separately from application abandonment¦手数料に関する失効は出願の放棄とは分けて記録する¦수수료 관련 소멸은 출원 포기와 구분하여 기록¦將費用相關失效與申請案拋棄分開記錄
Assess possible reinstatement and any intervening-rights issue¦回復の可能性と中用権の問題を評価する¦회복 가능성과 중용권 문제를 평가¦評估回復可能性及任何中間權利問題
Patent at its term endpoint¦存続期間の満了を迎えた特許¦존속기간이 끝난 특허¦已屆專利期限終點的專利
Filing chain, patent term adjustment or extension, and terminal disclaimer where applicable¦出願の系譜、特許期間の調整または延長、該当する場合はターミナルディスクレーマー¦출원 계보, 특허 존속기간 조정 또는 연장, 해당 시 터미널 디스클레이머¦申請鏈、專利期限調整或延長，以及適用時的期末拋棄聲明
Record term expiration and its basis¦存続期間の満了とその根拠を記録する¦존속기간 만료와 그 근거를 기록¦記錄期限屆滿及其依據
Resolve the term calculation and any separate historical-rights question¦存続期間の計算と、過去の権利に関する別個の問題を解決する¦존속기간 계산과 별도의 과거 권리 문제를 해결¦解決期限計算及任何單獨的過往權利問題
Summary label conflicts with a document or recent filing¦概要ラベルが文書や最新の提出書類と食い違う¦요약 라벨이 문서 또는 최근 제출 서류와 충돌¦摘要標籤與文件或近期提交內容不一致
Both versions, their dates, receipt details, and subsequent office action¦両方の版、その日付、受領の詳細、その後の特許庁の対応¦두 버전, 각 날짜, 접수 세부 정보, 이후 특허청 조치¦兩個版本、其日期、收件細節及後續審查意見
Keep the conflicting fact open¦食い違う事実は未確定のままにする¦충돌하는 사실은 미확정으로 유지¦將衝突事實保持為未決
Reconcile the discrepancy before approving a portfolio-status change¦ポートフォリオのステータス変更を承認する前に食い違いを解消する¦포트폴리오 상태 변경을 승인하기 전에 불일치를 해소¦在核准專利組合狀態變更前先調和差異
Family member¦ファミリーメンバー¦패밀리 구성원¦專利家族成員
Evidence in the review file¦レビューファイル内の証拠¦검토 파일의 증거¦審查檔案中的證據
Recorded position¦記録した立場¦기록된 입장¦記錄的立場
Assigned action¦割り当てた対応¦배정된 조치¦指派的行動
U.S. parent application A¦米国親出願A¦미국 모출원 A¦美國母案 A
Express-abandonment request recognized September 18, 2026; underlying applicant instruction retained¦明示的放棄の申請は2026年9月18日に受理。根拠となる出願人の指示を保管¦명시적 포기 요청 2026년 9월 18일 수리, 근거가 된 출원인 지시 보관¦明示拋棄請求於 2026 年 9 月 18 日獲確認；保留申請人的原始指示
Parent application abandoned¦親出願は放棄¦모출원 포기¦母案已拋棄
Close this application’s prosecution work under the approved instruction¦承認された指示に従い、この出願の権利化業務を終了する¦승인된 지시에 따라 이 출원의 심사 대응 업무 종료¦依核准的指示結束此申請案的審查程序工作
U.S. continuation B¦米国継続出願B¦미국 계속 출원 B¦美國連續案 B
Filing receipt dated August 25, 2026; benefit claim and filing chain reviewed; current prosecution record¦2026年8月25日付の受領証。優先権主張と出願の系譜は確認済み。最新の審査記録¦2026년 8월 25일자 접수증, 우선권 주장과 출원 계보 검토 완료, 최신 심사 기록¦申請收據日期為 2026 年 8 月 25 日；已審閱優先權主張與申請鏈；最新審查紀錄
Pending continuation¦審査中の継続出願¦심사 중인 계속 출원¦審查中的連續案
Keep its response obligations active¦応答義務を引き続き維持する¦대응 의무를 계속 유지¦持續履行其答覆義務
U.S. granted sibling C¦米国の登録済み姉妹特許C¦미국 등록 형제 특허 C¦美國已核准姊妹專利 C
Granted-patent record, term review, and maintenance statement showing the required fee paid¦登録特許の記録、存続期間の確認、必要な手数料の納付を示す維持年金の明細¦등록 특허 기록, 존속기간 검토, 필요한 수수료 납부를 보여주는 연차료 내역¦已核准專利紀錄、期限審查，以及顯示已繳納所需費用的維持費說明
Granted patent remains in force on the review date¦登録特許はレビュー日時点で有効¦등록 특허는 검토일 현재 유효¦已核准專利於審查日仍然有效
Retain its separate maintenance record¦個別の維持記録を保管する¦별도의 연차료 기록을 보관¦保留其獨立的維持紀錄
Foreign counterpart D¦外国対応出願D¦해외 대응 출원 D¦外國對應案 D
Family reference identified; local status evidence outstanding¦ファミリーの参照は特定済み。現地ステータスの証拠は未入手¦패밀리 참조 확인, 현지 상태 증거는 미확보¦已識別家族參照；當地狀態證據尚未取得
Local review open¦現地での確認は未完了¦현지 검토 미완료¦當地審查尚未完成
Obtain the jurisdiction-specific record before disposition¦処理を決める前に、法域ごとの記録を入手する¦처리 결정 전에 관할권별 기록을 확보¦在決定處置前取得該法域的紀錄`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block e443393e',err)}})();

/* [blog embed 7775523e] */
;(function(){try{
/* Blog locale text: paragraph-iv-patent-challenge (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='paragraph-iv-patent-challenge')return;
var K=[],A=[];`Checkpoint¦チェックポイント¦체크포인트¦檢查點
Timing rule¦期限ルール¦기한 규칙¦時限規則
Evidence to preserve¦保全すべき証拠¦보존할 증거¦應保存的證據
20-day initial notice¦20日以内の初回通知¦20일 내 최초 통지¦20 天內初始通知
After receipt of FDA's acknowledgment letter, within 20 days after its postmark.¦FDAの受理通知書を受領後、その消印日から20日以内。¦FDA의 수리 통지서를 받은 후, 그 소인일로부터 20일 이내.¦收到 FDA 受理函後，於其郵戳日後 20 天內。
Letter, postmark, receipt, and dispatch record.¦通知書、消印、受領証、発送記録。¦통지서, 소인, 수령증, 발송 기록.¦信函、郵戳、收據及寄送紀錄。
45-day suit window¦45日の提訴期間¦45일 제소 기간¦45 天起訴期間
Qualifying infringement suit within 45 days of notice receipt; each recipient's day 1 is the following day.¦通知受領から45日以内の要件を満たす侵害訴訟。各受領者の1日目は受領日の翌日。¦통지 수령 후 45일 이내 요건을 갖춘 침해 소송. 수령인별 1일차는 수령 다음 날.¦於收到通知後 45 天內提起符合要件的侵權訴訟；每位收件人的第 1 天為次日。
Recipient-specific receipts, complaint, and filing date.¦受領者ごとの受領証、訴状、提訴日。¦수령인별 수령증, 소장, 제소일.¦各收件人的收據、起訴狀及提訴日期。
30-month approval stay¦30か月の承認停止¦30개월 승인 정지¦30 個月核准暫停
Ordinarily runs from the later receipt by the patent owner or new drug application (NDA) holder.¦通常、特許権者または新薬承認申請（NDA）保有者のうち遅い方の受領日から起算。¦통상 특허권자 또는 신약 승인 신청(NDA) 보유자 중 늦은 수령일부터 기산.¦通常自專利權人或新藥申請（NDA）持有人較晚的收件日起算。
Controlling receipts and operative court orders.¦基準となる受領証と有効な裁判所の命令。¦기준이 되는 수령증과 유효한 법원 명령.¦具決定性的收據及有效的法院命令。
30-day receipt amendment¦30日以内の受領補正¦30일 내 수령 보정¦30 天內收件補正
Due within 30 days after the last required recipient receives notice.¦最後の必要受領者が通知を受領してから30日以内。¦마지막 필수 수령인이 통지를 받은 후 30일 이내.¦最後一位必要收件人收到通知後 30 天內。
Timely-sending proof, individual receipts, and dated Orange Book printout.¦期限内発送の証明、個別の受領証、日付入りのOrange Bookの印刷。¦기한 내 발송 증빙, 개별 수령증, 날짜가 표시된 Orange Book 출력본.¦按時寄送證明、個別收據及標有日期的 Orange Book 列印本。
Evidence lane¦証拠の系統¦증거 유형¦證據類別
What belongs in the record¦記録に含めるもの¦기록에 포함할 내용¦紀錄應包含的內容
Question to resolve before use¦使用前に解決すべき問い¦사용 전에 해결할 질문¦使用前應解決的問題
Noninfringement¦非侵害¦비침해¦不侵權
Exact claim limitation, construction, proposed product or labeling passage, specification range, and document version.¦クレーム要件の正確な文言、解釈、予定製品または添付文書の該当箇所、規格範囲、文書の版。¦청구항 구성요소의 정확한 문언, 해석, 예정 제품 또는 라벨링 해당 구절, 규격 범위, 문서 버전.¦確切的請求項限制、解釋、擬上市產品或仁標段落、規格範圍及文件版本。
Does the evidence address the product and use for which approval is sought?¦その証拠は、承認を求める製品と用途を対象としているか。¦증거가 승인을 구하는 제품과 용도를 다루고 있는가?¦證據是否針對申請核准的產品與用途？
Prior-art invalidity¦先行技術による無効¦선행 기술에 의한 무효¦先前技術無效
Claim limitation, reference identifier, pinpoint disclosure, relevant dates, and proposed ground.¦クレーム要件、文献の識別情報、具体的な開示箇所、関連する日付、主張する理由。¦청구항 구성요소, 문헌 식별 정보, 구체적 개시 위치, 관련 날짜, 제안 사유.¦請求項限制、文獻識別、精確揭露位置、相關日期及擬主張理由。
What supports both the technical mapping and the reference's legal qualification?¦技術的な対比と、文献の法的な先行技術適格性の両方を裏付けるものは何か。¦기술적 대비와 문헌의 법적 적격성을 모두 뒷받침하는 것은 무엇인가?¦什麼可同時支持技術對照與文獻的法律適格性？
Other invalidity or unenforceability¦その他の無効または権利行使不能¦기타 무효 또는 권리행사 불가¦其他無效或不可執行
Specific ground, supporting patent or prosecution documents, material facts, and contrary evidence.¦具体的な理由、裏付けとなる特許または審査経過の文書、重要な事実、反対の証拠。¦구체적 사유, 뒷받침하는 특허 또는 심사 경과 문서, 중요한 사실, 반대 증거.¦具體理由、佐證的專利或審查歷程文件、重要事實及相反證據。
Which elements of the theory remain unsupported?¦主張のうち裏付けがない要素はどれか。¦주장 중 뒷받침되지 않은 요소는 무엇인가?¦理論中哪些要素仍缺乏依據？
Notice and timing¦通知と期限¦통지와 기한¦通知與時限
Triggering event, original record, recipient, operative rule, calculation, and responsible counsel.¦起算事象、原本記録、受領者、適用ルール、計算、担当弁護士。¦기산 사건, 원본 기록, 수령인, 적용 규칙, 계산, 담당 변호사.¦觸發事件、原始紀錄、收件人、適用規則、計算方式及負責律師。
Which document establishes the event and controlling date?¦事象と基準日を確定する文書はどれか。¦사건과 기준일을 확정하는 문서는 무엇인가?¦哪份文件確立事件與具決定性的日期？
Field¦項目¦항목¦欄位
Illustrative value¦例示値¦예시 값¦示例值
Active ingredient¦有効成分¦유효성분¦有效成分
Example compound A¦例示化合物A¦예시 화합물 A¦示例化合物 A
Dosage form and strength¦剤形と含量¦제형과 함량¦劑型與劑量
Extended-release tablets, 50 mg¦徐放錠、50 mg¦서방정, 50 mg¦緩釋錠，50 mg
Reference listed drug and NDA¦参照新薬（RLD）とNDA¦대조약(RLD)과 NDA¦參考藥品（RLD）與 NDA
First Paragraph IV submission¦最初のParagraph IV申請¦최초 Paragraph IV 제출¦首次 Paragraph IV 提交
September 8, 2026¦2026年9月8日¦2026년 9월 8일¦2026 年 9 月 8 日
Potential first-applicant ANDAs¦最初の申請者となり得るANDA¦최초 신청인이 될 수 있는 ANDA¦可能具首次申請人資格的 ANDA
180-day status¦180日独占期間の状況¦180일 독점 상태¦180 天專屬期狀態
Blank¦空欄¦빈칸¦空白`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block 7775523e',err)}})();

/* [blog embed d87de460] */
;(function(){try{
/* Blog locale text: hatch-waxman-patent-exclusivity-review (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. The Orange Book title stays in English. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='hatch-waxman-patent-exclusivity-review')return;
var K=[],A=[];`Protection¦保護の種類¦보호 유형¦保護類型
General period¦一般的な期間¦일반 기간¦一般期間
Gate and scope¦制限と範囲¦제한과 범위¦限制與範圍
New chemical entity (NCE) exclusivity¦新有効成分（NCE）独占期間¦신규 화학 물질(NCE) 독점권¦新化學實體（NCE）專屬期
5 years¦5年¦5년¦5 年
Generally bars submission of ANDAs and 505(b)(2) applications containing the same active moiety, the pharmacologically active molecule or ion. A qualifying Paragraph IV application may be submitted after 4 years.¦同一の有効部分（薬理活性を持つ分子またはイオン）を含むANDAおよび505(b)(2)申請の提出を原則として禁止する。要件を満たすParagraph IV申請は4年経過後に提出できる。¦동일한 활성 부분(약리 활성을 갖는 분자 또는 이온)을 포함하는 ANDA 및 505(b)(2) 신청의 제출을 원칙적으로 금지한다. 요건을 갖춘 Paragraph IV 신청은 4년 후 제출할 수 있다.¦原則上禁止提交含有相同活性部分（具藥理活性的分子或離子）的 ANDA 與 505(b)(2) 申請。符合要件的 Paragraph IV 申請可於 4 年後提交。
New clinical investigation exclusivity¦新規臨床試験独占期間¦신규 임상시험 독점권¦新臨床試驗專屬期
3 years¦3年¦3년¦3 年
Restricts approval for protected conditions of approval or a protected change supported by qualifying new clinical investigations. Applications can be submitted during the period.¦要件を満たす新規臨床試験に裏付けられた、保護対象の承認条件または変更について承認を制限する。期間中も申請の提出は可能。¦요건을 갖춘 신규 임상시험으로 뒷받침되는 보호 대상 승인 조건 또는 변경에 대해 승인을 제한한다. 기간 중에도 신청 제출은 가능하다.¦限制由符合要件的新臨床試驗所支持之受保護核准條件或變更的核准。期間內仍可提交申請。
Pediatric exclusivity¦小児用独占期間¦소아 독점권¦兒童用藥專屬期
6 additional months¦追加6か月¦추가 6개월¦額外 6 個月
Attaches to qualifying existing patent-linked or regulatory protections. It can shift submission and approval dates.¦要件を満たす既存の特許リンケージまたは規制上の保護に付加される。申請日や承認日がずれることがある。¦요건을 갖춘 기존 특허 연계 또는 규제상 보호에 부가된다. 제출일과 승인일이 달라질 수 있다.¦附加於符合要件的既有專利連結或法規保護。可能使提交與核准日期往後移。
Paragraph IV first-applicant exclusivity¦Paragraph IV最初の申請者の独占期間¦Paragraph IV 최초 신청인 독점권¦Paragraph IV 首次申請人專屬期
180 days¦180日¦180일¦180 天
Can delay approval of subsequent ANDAs for the same drug. Eligibility, triggering, and forfeiture require a separate analysis.¦同一薬について後続のANDAの承認を遅らせることがある。受給資格、起算、喪失については別途分析が必要。¦동일 의약품에 대한 후속 ANDA의 승인을 지연시킬 수 있다. 자격, 개시, 상실은 별도 분석이 필요하다.¦可能延遲同一藥品後續 ANDA 的核准。資格、觸發與喪失需另行分析。
Certification¦証明の種類¦인증 유형¦證明類型
Applicant’s position¦申請者の立場¦신청인의 입장¦申請人立場
Planning consequence¦計画上の影響¦계획상 영향¦規劃影響
Paragraph I¦Paragraph I¦Paragraph I¦Paragraph I
Required patent information has not been submitted to FDA.¦必要な特許情報がFDAに提出されていない。¦필요한 특허 정보가 FDA에 제출되지 않았다.¦所需專利資訊尚未提交至 FDA。
Address the remaining approval requirements and other applicable barriers.¦残りの承認要件とその他の障壁に対応する。¦남은 승인 요건과 기타 장벽에 대응한다.¦處理其餘核准要求及其他適用障礙。
Paragraph II¦Paragraph II¦Paragraph II¦Paragraph II
The patent has expired.¦特許は満了している。¦특허가 만료되었다.¦專利已屆滿。
Address remaining exclusivities and approval requirements.¦残りの独占期間と承認要件に対応する。¦남은 독점권과 승인 요건에 대응한다.¦處理其餘專屬期與核准要求。
Paragraph III¦Paragraph III¦Paragraph III¦Paragraph III
The patent will expire on a specified date.¦特許は特定の日に満了する。¦특허가 특정일에 만료된다.¦專利將於指定日期屆滿。
Approval generally waits for that patent’s expiration and any applicable additional protection.¦承認は原則として、その特許の満了と該当する追加保護の終了を待つ。¦승인은 원칙적으로 해당 특허의 만료와 적용되는 추가 보호의 종료를 기다린다.¦核准通常須等待該專利屆滿及任何適用的額外保護結束。
Paragraph IV¦Paragraph IV¦Paragraph IV¦Paragraph IV
The patent is invalid, unenforceable, or will not be infringed.¦特許は無効、権利行使不能、または侵害されない。¦특허가 무효이거나 권리행사 불가능하거나 침해되지 않는다.¦專利無效、不可執行，或不會被侵害。
Prepare the notice, supporting analysis, and potential litigation strategy.¦通知、裏付けとなる分析、想定される訴訟戦略を準備する。¦통지, 뒷받침 분석, 예상 소송 전략을 준비한다.¦準備通知、佐證分析及潛在訴訟策略。
Record¦記録¦기록¦紀錄
Fields to preserve¦保全すべき項目¦보존할 항목¦應保存的欄位
Evidence to retain¦保管すべき証拠¦보관할 증거¦應保留的證據
Decision supported¦裏付ける判断¦뒷받침하는 결정¦所支持的決定
Product and application identity¦製品と申請の特定¦제품 및 신청 식별¦產品與申請案識別
RLD, NDA number, active ingredient, strength, dosage form, route, pathway, proposed indications¦RLD、NDA番号、有効成分、含量、剤形、投与経路、申請経路、予定効能¦RLD, NDA 번호, 유효성분, 함량, 제형, 투여 경로, 신청 경로, 예정 적응증¦RLD、NDA 編號、有效成分、劑量、劑型、給藥途徑、申請途徑、擬申請適應症
Dated Orange Book entry, approval letter, approved label, proposed product description¦日付入りのOrange Bookの掲載、承認書、承認済み添付文書、予定製品の説明¦날짜가 표시된 Orange Book 등재, 승인서, 승인된 라벨, 예정 제품 설명¦標有日期的 Orange Book 條目、核准函、核准仁標、擬上市產品說明
Whether the records concern the same product and proposed use¦記録が同一の製品と予定用途に関するものか¦기록이 동일 제품과 예정 용도에 관한 것인지¦紀錄是否涉及同一產品與擬用途
Patent rights¦特許権¦특허권¦專利權
Claims, filing chain, term, adjustments or extensions, ownership, relevant unlisted patents¦クレーム、出願の系譜、存続期間、調整または延長、権利帰属、未掲載の関連特許¦청구항, 출원 계보, 존속기간, 조정 또는 연장, 권리 귀속, 미등재 관련 특허¦請求項、申請鏈、期限、調整或延長、權利歸屬、未列載的相關專利
Patent text, prosecution history, term records, claim-to-product analysis¦特許公報、審査経過、存続期間の記録、クレームと製品の対比分析¦특허 전문, 심사 경과, 존속기간 기록, 청구항-제품 대비 분석¦專利全文、審查歷程、期限紀錄、請求項與產品對照分析
Claim scope and potential launch exposure¦クレーム範囲と発売時の潜在的リスク¦청구항 범위와 출시 시 잠재적 위험¦請求項範圍與上市潛在風險
Orange Book listing¦Orange Bookへの掲載¦Orange Book 등재¦Orange Book 列載
Patent number, submission date, expiration date, substance/product flags, use code¦特許番号、提出日、満了日、物質／製品フラグ、用途コード¦특허 번호, 제출일, 만료일, 물질/제품 표시, 용도 코드¦專利編號、提交日、屆滿日、物質／產品標記、用途代碼
Dated listing and available NDA-holder submission records¦日付入りの掲載情報と、入手可能なNDA保有者の提出記録¦날짜가 표시된 등재 정보와 확보 가능한 NDA 보유자 제출 기록¦標有日期的列載資訊及可取得的 NDA 持有人提交紀錄
Which listed patents require an applicant position; whether listing timing matters¦申請者が立場を示す必要がある掲載特許はどれか。掲載時期が問題となるか¦신청인이 입장을 밝혀야 하는 등재 특허는 무엇인지, 등재 시기가 중요한지¦哪些列載專利需要申請人表明立場；列載時點是否重要
Certification or statement¦証明または声明¦인증 또는 진술¦證明或聲明
Paragraph I–IV position by patent; section viii statement where applicable¦特許ごとのParagraph I-IVの立場。該当する場合はsection viii声明¦특허별 Paragraph I-IV 입장, 해당 시 section viii 진술¦各專利的 Paragraph I-IV 立場；適用時的 section viii 聲明
Application version, certification or statement, proposed labeling¦申請の版、証明または声明、予定添付文書¦신청 버전, 인증 또는 진술, 예정 라벨링¦申請版本、證明或聲明、擬用仁標
How the applicant addresses each relevant listed patent¦申請者が関連する各掲載特許にどう対応するか¦신청인이 관련 등재 특허 각각에 어떻게 대응하는지¦申請人如何處理每項相關列載專利
Regulatory exclusivity¦規制上の独占期間¦규제상 독점권¦法規專屬期
Type, protected scope, start and end dates; first-applicant status separately¦種類、保護範囲、開始日と終了日。最初の申請者の地位は別途記録¦유형, 보호 범위, 개시일과 종료일, 최초 신청인 지위는 별도 기록¦類型、保護範圍、起訖日期；首次申請人狀態另行記錄
Orange Book exclusivity entry, FDA approval correspondence and product-specific decisions¦Orange Bookの独占期間の掲載、FDAの承認関連文書、製品ごとの決定¦Orange Book 독점권 등재, FDA 승인 관련 서신, 제품별 결정¦Orange Book 專屬期條目、FDA 核准往來文件及產品專屬決定
Submission restriction, approval restriction, or subsequent-ANDA barrier¦申請の制限、承認の制限、または後続ANDAへの障壁¦제출 제한, 승인 제한 또는 후속 ANDA 장벽¦提交限制、核准限制或後續 ANDA 障礙
FDA approval status¦FDA承認の状況¦FDA 승인 상태¦FDA 核准狀態
Pending, tentative, or final; effective date and conditions¦審査中、仮承認、または最終承認。発効日と条件¦심사 중, 잠정 승인 또는 최종 승인, 효력 발생일과 조건¦審查中、暫定核准或最終核准；生效日與條件
FDA application correspondence and approval documentation¦FDAとの申請関連のやり取りと承認文書¦FDA 신청 관련 서신과 승인 문서¦FDA 申請往來文件與核准文件
Whether commercial marketing is authorized¦商業販売が認められているか¦상업적 판매가 허용되는지¦是否已獲准商業銷售
Litigation and permissions¦訴訟と許諾¦소송과 허락¦訴訟與授權
Relevant orders, judgments, licenses, settlement constraints¦関連する命令、判決、ライセンス、和解上の制約¦관련 명령, 판결, 라이선스, 화해 제약¦相關命令、判決、授權及和解限制
Filed decisions, operative orders, executed agreements¦提出された決定、有効な命令、締結済みの契約¦제출된 결정, 유효한 명령, 체결된 계약¦已提交的決定、有效命令及已簽署的協議
Whether patent or contractual barriers remain after final approval¦最終承認後も特許上または契約上の障壁が残るか¦최종 승인 후에도 특허 또는 계약상 장벽이 남는지¦最終核准後是否仍有專利或合約障礙`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block d87de460',err)}})();

/* [blog embed 515894be] */
;(function(){try{
/* Blog locale text: patent-acquisition-strategy-portfolio-gaps (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='patent-acquisition-strategy-portfolio-gaps')return;
var K=[],A=[];`Candidate and claim evidence¦候補とクレームの根拠¦후보와 청구항 근거¦候選專利與請求項依據
Connection to the requirement¦要件との関連¦요구 사항과의 연관성¦與需求的關聯
Addition to the baseline¦ベースラインへの上乗せ¦기준선 대비 추가 가치¦相對基準的新增涵蓋
Shortlist disposition¦候補リストでの判断¦최종 후보 처리¦入選名單處置
A-US, claim 1:¦A-US、クレーム1：¦A-US, 청구항 1:¦A-US，請求項 1：
aluminum-strip feeding, embossing between patterned rollers at 8–12 meters per minute, then tension-controlled rewinding.¦アルミストリップを供給し、パターンローラー間で毎分8-12メートルでエンボス加工した後、張力制御しながら巻き取る。¦알루미늄 스트립을 공급하고 패턴 롤러 사이에서 분당 8-12미터로 엠보싱한 뒤 장력을 제어하며 되감는다.¦送入鋁帶，在圖案滾輪間以每分鐘 8-12 公尺壓花，再以張力控制方式收捲。
M-26 §§2.1–2.3 provides a passage for each step, including embossing at 10 meters per minute.¦M-26の§§2.1-2.3には、毎分10メートルでのエンボス加工を含む各工程に対応する記述がある。¦M-26 §§2.1-2.3에는 분당 10미터 엠보싱을 포함해 각 단계에 해당하는 구절이 있다.¦M-26 §§2.1-2.3 為每個步驟提供對應段落，包括每分鐘 10 公尺的壓花。
Adds a claim mapping to the embossing step missing from P-26.¦P-26に欠けているエンボス工程へのクレーム対比を追加する。¦P-26에 없는 엠보싱 단계에 대한 청구항 대비를 추가한다.¦為 P-26 缺少的壓花步驟新增請求項對照。
Advance.¦次に進める。¦진행.¦推進。
The claim-to-need record supports an incremental-coverage rationale for diligence.¦クレームとニーズの対応記録が、デューデリジェンスにおける追加カバレッジの根拠を裏付ける。¦청구항-요구 대응 기록이 실사에서 추가 커버리지 근거를 뒷받침한다.¦請求項與需求的對應紀錄支持盡職調查中的新增涵蓋理由。
B-US, claim 1:¦B-US、クレーム1：¦B-US, 청구항 1:¦B-US，請求項 1：
the same process sequence, with embossing at 20–24 meters per minute.¦同じ工程順序で、毎分20-24メートルでエンボス加工する。¦동일한 공정 순서로 분당 20-24미터로 엠보싱한다.¦相同製程順序，以每分鐘 20-24 公尺壓花。
M-26 §2.2 specifies 10 meters per minute. The line-speed requirement conflicts with the selected claim.¦M-26の§2.2は毎分10メートルを指定している。ライン速度の要件が選定したクレームと矛盾する。¦M-26 §2.2는 분당 10미터를 지정한다. 라인 속도 요건이 선택한 청구항과 충돌한다.¦M-26 §2.2 規定每分鐘 10 公尺。產線速度要求與所選請求項衝突。
Falls outside the operating condition in the approved gap brief.¦承認済みのギャップブリーフにある動作条件の範囲外。¦승인된 공백 브리프의 작동 조건을 벗어난다.¦不在已核准缺口簡報的操作條件範圍內。
Reject for this gap.¦このギャップについては却下。¦이 공백에 대해서는 제외.¦就此缺口予以排除。
The documented line-speed mismatch controls the decision.¦記録されたライン速度の不一致が判断を決める。¦기록된 라인 속도 불일치가 결정을 좌우한다.¦已記錄的產線速度不符是決定關鍵。
C-US, claim 1:¦C-US、クレーム1：¦C-US, 청구항 1:¦C-US，請求項 1：
polymer-film feeding followed by tension-controlled winding.¦ポリマーフィルムを供給し、張力制御しながら巻き取る。¦폴리머 필름을 공급한 뒤 장력을 제어하며 권취한다.¦送入高分子薄膜，再以張力控制方式捲繞。
M-26 §2.1 specifies aluminum strip. The claim requires polymer film.¦M-26の§2.1はアルミストリップを指定しているが、クレームはポリマーフィルムを要件とする。¦M-26 §2.1은 알루미늄 스트립을 지정하지만, 청구항은 폴리머 필름을 요구한다.¦M-26 §2.1 規定為鋁帶，請求項則要求高分子薄膜。
Addresses polymer-film handling, already represented in P-26 rows 3 and 7, and conflicts with the required material.¦ポリマーフィルムの取扱いを対象としており、これはすでにP-26の3行目と7行目でカバーされ、必要な材料とも矛盾する。¦폴리머 필름 처리를 다루는데, 이는 이미 P-26의 3행과 7행에 반영되어 있고 필수 재료와도 충돌한다.¦涉及高分子薄膜處理，此部分已見於 P-26 第 3 與第 7 列，且與所需材料衝突。
The mandatory material requirement conflicts with the pilot.¦必須の材料要件がパイロットと矛盾する。¦필수 재료 요건이 파일럿과 충돌한다.¦強制性材料要求與試產線衝突。
Family D:¦ファミリーD：¦패밀리 D:¦專利家族 D：
D-JP claim 1 describes strip embossing; the U.S. claim document is absent.¦D-JPのクレーム1はストリップのエンボス加工を記載しているが、米国のクレーム文書がない。¦D-JP 청구항 1은 스트립 엠보싱을 기재하지만, 미국 청구항 문서는 없다.¦D-JP 請求項 1 描述帶材壓花；美國請求項文件仍缺。
Technical relevance is plausible, but S-26 leaves the offered U.S. member and its claims unresolved.¦技術的な関連性はあり得るが、S-26では提示された米国メンバーとそのクレームが未確定のままである。¦기술적 관련성은 있을 수 있으나, S-26에서는 제안된 미국 멤버와 그 청구항이 확정되지 않았다.¦技術相關性合理，但 S-26 尚未確定所提供的美國成員及其請求項。
Incremental U.S. coverage remains open.¦米国での追加カバレッジは未確定。¦미국 내 추가 커버리지는 미확정.¦美國新增涵蓋仍未確定。
Defer.¦保留。¦보류.¦暫緩。
The offer owner must obtain the offered U.S. identifier and claim document.¦提案元が、提示した米国出願の番号とクレーム文書を入手する必要がある。¦제안자는 제안한 미국 출원의 번호와 청구항 문서를 확보해야 한다.¦提案方必須取得所提供美國案的編號與請求項文件。`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block 515894be',err)}})();

/* [blog embed 41ab7c8c] */
;(function(){try{
/* Blog locale text: small leftover English lines in jpo-korea-prior-art-search-examination-quality, paul-lee-builders-podcast-n47, and ai-patent-search-guide (JP, KR, TW). Nov 15 2026. Product, podcast and certification names stay in English. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the posts are next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]],S=['jpo-korea-prior-art-search-examination-quality','paul-lee-builders-podcast-n47','ai-patent-search-guide'];if(!i||P[2]!=='blog'||S.indexOf(P[3])<0)return;
var K=[],A=[];`Scroll horizontally to inspect the full diagram.¦横にスクロールすると図の全体を確認できます。¦가로로 스크롤하면 전체 다이어그램을 볼 수 있습니다.¦橫向捲動即可查看完整圖表。
See what citation-backed patent analysis looks like on your own patents.¦根拠付きの特許分析を、貴社の特許でご覧ください。¦근거가 표시되는 특허 분석을 귀사의 특허로 확인해 보세요.¦用您自己的專利，親眼看看附引用依據的專利分析。
Book a Demo¦デモを予約¦데모 예약¦預約示範
Aspect¦観点¦구분¦面向
Traditional Patent Search¦従来の特許調査¦기존 특허 검색¦傳統專利検索
AI Patent Search¦AI特許調査¦AI 특허 검색¦AI 專利検索
Methodology¦手法¦방법론¦方法
Keyword matching and classification codes¦キーワード一致と分類コード¦키워드 매칭과 분류 코드¦關鍵字比對與分類號
Semantic understanding and conceptual matching¦意味の理解と概念マッチング¦의미 이해와 개념 매칭¦語意理解與概念比對
Speed¦速度¦속도¦速度
Slow, manual, labor-intensive¦遅く、手作業で手間がかかる¦느리고 수작업이며 노동 집약적¦緩慢、人工、耗費人力
Rapid, automated, near-instantaneous results¦高速・自動化され、ほぼ即座に結果が出る¦빠르고 자동화되어 거의 즉시 결과 제공¦快速、自動化、幾乎即時產出結果
Scope¦範囲¦범위¦範圍
Limited by search terms and classes¦検索語と分類によって限定される¦검색어와 분류에 의해 제한됨¦受限於検索詞與分類
Comprehensive, finding conceptually similar inventions regardless of terminology¦包括的。用語にかかわらず概念的に類似した発明を見つける¦포괄적이며 용어와 관계없이 개념적으로 유사한 발명을 찾음¦全面，不論用語皆可找到概念相似的發明
Accuracy¦精度¦정확도¦準確度
Prone to human error, bias, and keyword limitations¦人為的ミス、偏り、キーワードの限界の影響を受けやすい¦인적 오류, 편향, 키워드 한계에 취약¦易受人為錯誤、偏誤與關鍵字限制影響
Consistent, data-driven, capturing synonyms and related concepts¦一貫性がありデータに基づく。同義語や関連概念も捉える¦일관되고 데이터 기반이며 동의어와 관련 개념까지 포착¦一致、以資料為本，能捕捉同義詞與相關概念
Analysis Depth¦分析の深さ¦분석 깊이¦分析深度
Surface-level findings needing extensive human interpretation¦表面的な結果で、人による広範な解釈が必要¦표면적인 결과로 사람의 광범위한 해석이 필요¦僅為表面結果，需大量人工解讀
Deep insights with automatic categorization and relationship mapping¦自動分類と関係マッピングによる深い洞察¦자동 분류와 관계 매핑을 통한 깊이 있는 인사이트¦透過自動分類與關係對應取得深入洞察
Language Capability¦言語対応¦언어 지원¦語言能力
Limited by the searcher’s language skills¦調査担当者の語学力に左右される¦검색자의 언어 능력에 의해 제한됨¦受限於検索人員的語言能力
Multilingual capabilities with cross-language conceptual matching¦多言語に対応し、言語をまたいだ概念マッチングが可能¦다국어를 지원하며 언어 간 개념 매칭 가능¦支援多語言，可跨語言進行概念比對
FAQ¦よくある質問¦자주 묻는 질문¦常見問題`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block 41ab7c8c',err)}})();

/* [blog embed ef6b192a] */
;(function(){try{
/* Blog locale text: patent-sequence-search (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='patent-sequence-search')return;
var K=[],A=[];`Search purpose¦調査の目的¦검색 목적¦検索目的
Question to investigate¦調べるべき問い¦조사할 질문¦調查問題
Scope to record¦記録すべき範囲¦기록할 범위¦應記錄的範圍
Patentability¦特許性¦특허성¦可專利性
What earlier disclosures bear on the proposed invention?¦提案された発明に関わる先行開示は何か。¦제안된 발명과 관련된 선행 개시는 무엇인가?¦哪些先前揭露與擬申請發明相關？
Proposed claim concepts, relevant date rules, patents, and NPL¦想定クレームの概念、関連する日付ルール、特許文献、非特許文献（NPL）¦제안 청구항 개념, 관련 날짜 규칙, 특허, 비특허 문헌(NPL)¦擬議請求項概念、相關日期規則、專利與非專利文獻（NPL）
Invalidity¦無効¦무효¦無效
What evidence could support a challenge to specified claims?¦特定のクレームへの異議を裏付け得る証拠は何か。¦특정 청구항에 대한 다툼을 뒷받침할 수 있는 증거는 무엇인가?¦哪些證據可支持對特定請求項的挑戰？
Target claims, claim interpretation, jurisdiction, and applicable prior-art dates¦対象クレーム、クレーム解釈、法域、適用される先行技術の基準日¦대상 청구항, 청구항 해석, 관할권, 적용되는 선행 기술 기준일¦目標請求項、請求項解釋、法域及適用的先前技術日期
Freedom to operate (FTO)¦侵害予防調査（FTO）¦자유실시(FTO)¦自由實施（FTO）
Which patent rights may affect a defined product or activity?¦特定の製品や活動に影響し得る特許権はどれか。¦특정 제품이나 활동에 영향을 줄 수 있는 특허권은 무엇인가?¦哪些專利權可能影響特定產品或活動？
Product configuration, planned activities, territories, claim versions, and status date¦製品構成、予定している活動、地域、クレームの版、ステータスの基準日¦제품 구성, 계획된 활동, 지역, 청구항 버전, 상태 기준일¦產品配置、規劃活動、地域、請求項版本及狀態基準日
Landscape¦ランドスケープ¦랜드스케이프¦專利布局
Who is disclosing related sequences and technical approaches?¦関連配列や技術的アプローチを開示しているのは誰か。¦관련 서열과 기술적 접근을 개시하는 주체는 누구인가?¦誰在揭露相關序列與技術方法？
Technology boundaries, time window, family grouping, and inclusion criteria¦技術の境界、対象期間、ファミリーのまとめ方、対象基準¦기술 경계, 대상 기간, 패밀리 묶음, 포함 기준¦技術邊界、時間範圍、專利家族分組與納入標準
Pass¦検索工程¦검색 단계¦検索階段
What it investigates¦調べる対象¦조사 대상¦調查對象
What to preserve¦保全すべきもの¦보존할 내용¦應保存的內容
Exact full-length search, where supported¦全長完全一致検索（対応している場合）¦전체 길이 완전 일치 검색(지원되는 경우)¦全長精確検索（如支援）
Identical sequences across the defined length¦指定した長さ全体で同一の配列¦지정된 길이 전체에서 동일한 서열¦在指定長度內完全相同的序列
Exact-match definition, strand handling, and results¦完全一致の定義、鎖の扱い、結果¦완전 일치 정의, 가닥 처리 방식, 결과¦精確比對定義、股鏈處理方式與結果
Similarity search¦類似性検索¦유사성 검색¦相似性検索
Related sequences and local regions¦関連配列と局所領域¦관련 서열과 국소 영역¦相關序列與局部區域
Algorithm, identity and coverage filters, alignment coordinates, gaps, and scores¦アルゴリズム、同一性とカバレッジのフィルター、アライメント座標、ギャップ、スコア¦알고리즘, 동일성 및 커버리지 필터, 정렬 좌표, 갭, 점수¦演算法、相同度與覆蓋率篩選條件、比對座標、缺口與分數
Component or pattern search¦構成要素またはパターン検索¦구성 요소 또는 패턴 검색¦組成或模式検索
A domain, motif, fragment, or variable region¦ドメイン、モチーフ、断片、可変領域¦도메인, 모티프, 단편, 가변 영역¦結構域、模體、片段或可變區
Parent-query coordinates and the pattern or fragment searched¦親クエリ上の座標と、検索したパターンまたは断片¦상위 쿼리 좌표와 검색한 패턴 또는 단편¦母查詢座標及所検索的模式或片段
Patent-text and NPL search¦特許テキストとNPLの検索¦특허 텍스트 및 NPL 검색¦專利文字與 NPL 検索
Biological activity, target, construct, and use¦生物活性、標的、コンストラクト、用途¦생물학적 활성, 표적, 구조체, 용도¦生物活性、標靶、構築體與用途
Queries, date filters, classifications, and cited passages¦クエリ、日付フィルター、分類、引用箇所¦쿼리, 날짜 필터, 분류, 인용 구절¦查詢式、日期篩選、分類與引用段落
Candidate hit¦候補ヒット¦후보 히트¦候選命中
Single gap-free alignment¦ギャップなしの単一アライメント¦갭 없는 단일 정렬¦無缺口單一比對
Identity¦同一性¦동일성¦相同度
Query coverage¦クエリカバレッジ¦쿼리 커버리지¦查詢覆蓋率
Review priority¦レビューの優先度¦검토 우선순위¦審查優先順序
120 residues, 114 identical¦120残基中114が同一¦120개 잔기 중 114개 동일¦120 個殘基，114 個相同
Review full-length differences and the document’s sequence-related claims¦全長の差異と、文献の配列に関するクレームを確認する¦전체 길이의 차이와 문헌의 서열 관련 청구항을 검토¦審查全長差異及文件中與序列相關的請求項
18 residues, all identical¦18残基、すべて同一¦18개 잔기, 모두 동일¦18 個殘基，全部相同
Investigate the fragment’s role and any fragment-specific claim language¦断片の役割と、断片に特有のクレーム文言を調べる¦단편의 역할과 단편 특유의 청구항 문언을 조사¦調查片段的作用及任何針對片段的請求項用語
120 residues, all identical¦120残基、すべて同一¦120개 잔기, 모두 동일¦120 個殘基，全部相同
Retrieve the source listing, then distinguish disclosure from claim coverage¦原本の配列表を入手したうえで、開示とクレームのカバー範囲を区別する¦원본 서열목록을 확보한 뒤 개시와 청구항 커버 범위를 구분¦取得原始序列表後，區分揭露內容與請求項涵蓋範圍
Coverage gap¦カバレッジの不足¦커버리지 공백¦涵蓋缺口
Decision affected¦影響を受ける判断¦영향을 받는 결정¦受影響的決定
Next action to record¦記録すべき次の対応¦기록할 다음 조치¦應記錄的下一步
Published applications absent from a sequence source¦配列ソースに含まれていない公開出願¦서열 자료원에 없는 공개 출원¦序列來源中缺少的已公開申請案
Recent disclosures and pending-claim monitoring¦最近の開示と審査中クレームの監視¦최근 개시와 심사 중 청구항 모니터링¦近期揭露與審查中請求項監控
Add a source covering those publications and document the additional run¦それらの公開を含むソースを追加し、追加の検索実行を記録する¦해당 공개를 포함하는 자료원을 추가하고 추가 검색 실행을 기록¦加入涵蓋這些公開內容的來源，並記錄額外的検索
Short or modified query inadequately represented¦短いクエリや修飾されたクエリが十分に表現されていない¦짧거나 변형된 쿼리가 충분히 표현되지 않음¦短序列或修飾過的查詢未被充分表示
Fragment or modification relevance¦断片または修飾の関連性¦단편 또는 변형의 관련성¦片段或修飾的相關性
Assign a specialist search and retain its representation limits¦専門家による検索を割り当て、その表現上の制約も記録する¦전문 검색을 배정하고 표현상 한계를 기록¦指派專家検索，並保留其表示限制
Listing unavailable or inconsistent with the index¦配列表が入手できない、または索引と一致しない¦서열목록을 확보할 수 없거나 색인과 불일치¦序列表無法取得或與索引不符
Reliability of the sequence-to-document link¦配列と文献の紐づけの信頼性¦서열-문헌 연결의 신뢰성¦序列與文件連結的可靠性
Obtain the office record and resolve the discrepancy¦特許庁の記録を入手し、食い違いを解消する¦특허청 기록을 확보하고 불일치를 해소¦取得專利局紀錄並解決差異
Reported-hit limit reached¦表示ヒット数の上限に達した¦보고 히트 수 한도 도달¦已達回報命中數上限
Potential omission of lower-ranked candidates¦下位候補の見落としの可能性¦하위 후보 누락 가능성¦可能遺漏排名較低的候選
Partition the search or use an appropriate alternative method¦検索を分割するか、適切な代替手法を用いる¦검색을 분할하거나 적절한 대체 방법을 사용¦分批検索或採用適當的替代方法
Family claims or legal status unresolved¦ファミリーのクレームまたは法的状態が未確認¦패밀리 청구항 또는 법적 상태 미확인¦專利家族請求項或法律狀態未確認
Territorial claim relevance¦地域ごとのクレームの関連性¦지역별 청구항 관련성¦各地區請求項的相關性
Assign counsel review of the specified members and status date¦特定のメンバーとステータス基準日について弁護士のレビューを割り当てる¦특정 멤버와 상태 기준일에 대해 변호사 검토 배정¦指派律師審查指定成員與狀態基準日`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block ef6b192a',err)}})();

/* [blog embed 58cda864] */
;(function(){try{
/* Blog locale text: law-firm-ai-policy-patent-practice (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. Rule and opinion names stay in English. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='law-firm-ai-policy-patent-practice')return;
var K=[],A=[];`Data tier¦データ区分¦데이터 등급¦資料分級
Patent-practice examples¦特許実務での例¦특허 실무 예시¦專利實務範例
Recommended approval condition¦推奨される承認条件¦권장 승인 조건¦建議核准條件
Tier 0: Public¦区分0：公開¦등급 0: 공개¦第 0 級：公開
Published patents, public product manuals, and public technical papers¦公開特許、公開された製品マニュアル、公開技術論文¦공개 특허, 공개 제품 매뉴얼, 공개 기술 논문¦已公開專利、公開產品手冊及公開技術論文
Approved environment and task. Prompts contain no confidential matter context.¦承認済みの環境とタスク。プロンプトに案件の機密情報を含めない。¦승인된 환경과 작업. 프롬프트에 사건의 기밀 정보를 포함하지 않는다.¦經核准的環境與任務。提示詞不含案件機密脈絡。
Tier 1: Lower-sensitivity internal¦区分1：機密性の低い社内情報¦등급 1: 민감도가 낮은 내부 정보¦第 1 級：低敏感度內部資料
Generic administrative templates and internal summaries of public sources with no client strategy¦汎用的な事務テンプレートや、クライアント戦略を含まない公開情報の社内要約¦일반 행정 템플릿, 고객 전략이 없는 공개 자료의 내부 요약¦通用行政範本，以及不含客戶策略的公開資料內部摘要
Firm-managed access and an approved internal use. Client or matter identifiers may require a higher tier.¦事務所が管理するアクセスと承認済みの社内利用。クライアントや案件の識別情報を含む場合は上位の区分が必要なことがある。¦로펌이 관리하는 접근과 승인된 내부 용도. 고객이나 사건 식별 정보가 있으면 더 높은 등급이 필요할 수 있다.¦由事務所管理存取權限並限於核准的內部用途。客戶或案件識別資訊可能需要更高分級。
Tier 2: Sensitive client work product¦区分2：機密性の高いクライアント業務成果物¦등급 2: 민감한 고객 업무 산출물¦第 2 級：敏感的客戶工作成果
Prosecution strategy, draft claim charts, and confidential licensing analysis¦権利化戦略、クレームチャートの草案、機密のライセンス分析¦권리화 전략, 클레임 차트 초안, 기밀 라이선스 분석¦審查策略、請求項對照表草稿及機密授權分析
Matter-partner authorization, client-permission assessment, restricted access, and an approved environment for that category.¦案件担当パートナーの承認、クライアントの許可の確認、アクセス制限、その区分に承認された環境。¦사건 담당 파트너의 승인, 고객 허락 여부 평가, 접근 제한, 해당 등급에 승인된 환경.¦案件合夥人授權、客戶許可評估、限制存取，以及該類別經核准的環境。
Tier 3: Highly sensitive invention material¦区分3：機密性が極めて高い発明資料¦등급 3: 매우 민감한 발명 자료¦第 3 級：高度敏感的發明資料
Raw invention disclosures, unpublished application drafts, trade secrets, and nonpublic product specifications¦未加工の発明届出書、未公開の出願草案、営業秘密、非公開の製品仕様¦가공되지 않은 발명 제안서, 미공개 출원 초안, 영업비밀, 비공개 제품 사양¦原始發明揭露書、未公開申請草稿、營業秘密及非公開產品規格
Default hold until the matter partner and risk/security leads approve the exact use and data path.¦案件担当パートナーとリスク／セキュリティ責任者が具体的な用途とデータの経路を承認するまで、原則として保留。¦사건 담당 파트너와 리스크/보안 책임자가 구체적 용도와 데이터 경로를 승인할 때까지 기본적으로 보류.¦在案件合夥人與風險／資安負責人核准具體用途與資料路徑前，預設暫停。
Proposed AI-assisted task¦AIを活用する想定タスク¦AI 활용 예정 작업¦擬以 AI 輔助的任務
Permitted starting work¦許可される初期作業¦허용되는 초기 작업¦允許的初步工作
Required practitioner review before reliance¦依拠する前に必要な実務家のレビュー¦활용 전 필수 실무자 검토¦採用前必要的實務人員審查
Prior-art search¦先行技術調査¦선행 기술 조사¦先前技術検索
Candidate references and source summaries from approved inputs¦承認済みの入力に基づく候補文献と資料の要約¦승인된 입력 자료에서 도출한 후보 문헌과 자료 요약¦依核准輸入產生的候選文獻與來源摘要
Reference identity, relevant dates, cited passages, and search scope. The practitioner assesses relevance to patentability or invalidity.¦文献の特定、関連する日付、引用箇所、調査範囲。特許性または無効との関連性は実務家が評価する。¦문헌 식별, 관련 날짜, 인용 구절, 조사 범위. 특허성 또는 무효와의 관련성은 실무자가 평가한다.¦文獻識別、相關日期、引用段落與検索範圍。由實務人員評估其與可專利性或無效的關聯。
Patent application drafting¦特許ドラフト作成¦특허 명세서 작성¦專利撰寫
A claim hierarchy and specification draft from authorized invention materials¦許可された発明資料に基づくクレーム構成と明細書の草案¦승인된 발명 자료에서 작성한 청구항 체계와 명세서 초안¦依授權發明資料產生的請求項架構與說明書草稿
Technical accuracy, disclosure support, claim dependencies, and consistency with inventor instructions. Unsupported additions are resolved before use.¦技術的な正確性、開示による裏付け、クレームの従属関係、発明者の指示との整合性。裏付けのない追加は使用前に解消する。¦기술적 정확성, 개시 뒷받침, 청구항 종속 관계, 발명자 지시와의 일관성. 근거 없는 추가 내용은 사용 전에 해소한다.¦技術準確性、揭露支持、請求項依附關係，以及與發明人指示的一致性。缺乏依據的新增內容須在使用前解決。
Office action response, replying to an examiner’s rejection¦拒絶理由通知対応（審査官の拒絶への応答）¦의견제출통지서 대응(심사관의 거절에 대한 답변)¦審查意見答辩（回應審查官的核駁）
A proposed response using the actual office action, application, and cited references¦実際の拒絶理由通知、出願、引用文献を用いた応答案¦실제 의견제출통지서, 출원, 인용 문헌을 바탕으로 한 답변 초안¦使用實際審查意見、申請案與引證文獻的答辩草案
Rejection grounds, claim version, amendment support, citations, and legal arguments. The responsible practitioner approves the final response.¦拒絶理由、クレームの版、補正の根拠、引用、法的主張。最終的な応答は担当実務家が承認する。¦거절 이유, 청구항 버전, 보정 근거, 인용, 법적 주장. 최종 답변은 담당 실무자가 승인한다.¦核駁理由、請求項版本、修正依據、引證與法律論點。最終答辩由負責實務人員核准。
Infringement or invalidity claim chart¦侵害または無効のクレームチャート¦침해 또는 무효 클레임 차트¦侵權或無效請求項對照表
A first-pass mapping of claim elements to product evidence or prior art¦クレーム要素と製品の証拠または先行技術との一次対比¦청구항 구성요소와 제품 증거 또는 선행 기술의 1차 대비¦請求項要件與產品證據或先前技術的初步對照
Exact claim text, the meaning assigned to its terms, each source passage, and the reasoning for each mapping. Gaps remain explicit.¦クレームの正確な文言、用語に与えた意味、各資料の該当箇所、各対比の理由。不足点は明示したままにする。¦청구항의 정확한 문언, 용어에 부여한 의미, 각 자료의 해당 구절, 각 대비의 근거. 공백은 명시적으로 남겨 둔다.¦確切的請求項文字、對用語賦予的含義、各來源段落及每項對照的理由。缺口須明確標示。
Freedom to operate (FTO) review¦侵害予防調査（FTO）¦자유실시(FTO) 검토¦自由實施（FTO）審查
Candidate patents and mappings relevant to a defined product¦特定の製品に関連する候補特許と対比¦특정 제품과 관련된 후보 특허와 대비¦與特定產品相關的候選專利與對照
Jurisdiction, relevant claims, legal status, review date, and product configuration. Counsel makes any clearance or risk judgment.¦法域、関連クレーム、法的状態、レビュー日、製品構成。クリアランスやリスクの判断は弁護士が行う。¦관할권, 관련 청구항, 법적 상태, 검토일, 제품 구성. 실시 가능 여부나 위험 판단은 변호사가 한다.¦法域、相關請求項、法律狀態、審查日期與產品配置。任何排除或風險判斷由律師作出。`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block 58cda864',err)}})();

/* [blog embed cb14478b] */
;(function(){try{
/* Blog locale text: markush-structure-patent-search (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. Query strings, identifiers and document titles stay in English. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='markush-structure-patent-search')return;
var K=[],A=[];`Objective¦目的¦목적¦目的
Question¦問い¦질문¦問題
Scope to record¦記録すべき範囲¦기록할 범위¦應記錄的範圍
Attorney's next assessment¦弁護士による次の評価¦변호사의 다음 평가¦律師的下一步評估
Patentability¦特許性¦특허성¦可專利性
What earlier disclosures bear on the proposed chemical invention?¦提案された化学発明に関わる先行開示は何か。¦제안된 화학 발명과 관련된 선행 개시는 무엇인가?¦哪些先前揭露與擬申請的化學發明相關？
Proposed claim features, relevant dates, applicable jurisdiction, and patent plus non-patent literature¦想定クレームの特徴、関連する日付、適用される法域、特許文献および非特許文献¦제안 청구항의 특징, 관련 날짜, 적용 관할권, 특허 및 비특허 문헌¦擬議請求項特徵、相關日期、適用法域，以及專利與非專利文獻
Novelty, inventive step or nonobviousness, and other patentability requirements¦新規性、進歩性（非自明性）、その他の特許要件¦신규성, 진보성(비자명성), 기타 특허 요건¦新穎性、進步性（非显而易知性）及其他可專利要件
Freedom to operate (FTO)¦侵害予防調査（FTO）¦자유실시(FTO)¦自由實施（FTO）
What patent rights could affect the planned commercial activity?¦計画中の事業活動に影響し得る特許権は何か。¦계획된 상업 활동에 영향을 줄 수 있는 특허권은 무엇인가?¦哪些專利權可能影響規劃中的商業活動？
Product composition, process, formulation, intended use, countries, and planned activity date¦製品の組成、製法、製剤、用途、対象国、活動の予定日¦제품 조성, 공정, 제형, 용도, 국가, 활동 예정일¦產品組成、製程、配方、預期用途、國家及規劃活動日期
Current claims, claim interpretation, legal status, and product-to-claim mapping¦現行クレーム、クレーム解釈、法的状態、製品とクレームの対比¦현재 청구항, 청구항 해석, 법적 상태, 제품-청구항 대비¦現行請求項、請求項解釋、法律狀態與產品對請求項對照
Search approach¦検索手法¦검색 방식¦検索方式
What it retrieves¦検索されるもの¦검색 대상¦検索結果
What to preserve¦保全すべきもの¦보존할 내용¦應保存的內容
Review needed after retrieval¦検索後に必要なレビュー¦검색 후 필요한 검토¦検索後所需審查
Exact structure¦完全構造検索¦완전 구조 검색¦精確結構
Indexed molecules matching the specified identity rules¦指定した同一性ルールに一致する索引済み分子¦지정된 동일성 규칙에 맞는 색인된 분자¦符合指定同一性規則的已索引分子
Complete structure and handling of stereochemistry, isotopes, charge, and tautomers¦完全な構造と、立体化学・同位体・電荷・互変異性体の扱い¦완전한 구조와 입체화학, 동위원소, 전하, 토자이성질체 처리 방식¦完整結構以及立體化學、同位素、電荷與互變異構物的處理方式
Assess patent and chemical-index coverage¦特許と化学索引のカバー範囲を評価する¦특허 및 화학 색인 커버리지를 평가¦評估專利與化學索引的涵蓋範圍
Substructure¦部分構造検索¦부분 구조 검색¦子結構
Indexed molecules containing the specified atom-and-bond pattern¦指定した原子と結合のパターンを含む索引済み分子¦지정된 원자-결합 패턴을 포함하는 색인된 분자¦含有指定原子與鍵結模式的已索引分子
Retained scaffold, open attachment positions, bond rules, and relaxed constraints¦保持した骨格、開放した結合位置、結合ルール、緩和した制約¦유지한 골격, 열린 결합 위치, 결합 규칙, 완화한 제약¦保留的骨架、開放連接位置、鍵結規則與放寬的限制
Compare the full target with the disclosure and claims¦対象の全体を開示内容およびクレームと比較する¦전체 대상을 개시 내용 및 청구항과 비교¦將完整目標與揭露內容及請求項比較
Similarity¦類似検索¦유사도 검색¦相似性
Molecules ranked by a selected chemical similarity measure¦選択した化学的類似度指標で順位付けされた分子¦선택한 화학적 유사도 지표로 순위가 매겨진 분자¦依所選化學相似度指標排序的分子
Representation, metric, threshold, and returned score¦表現方法、指標、しきい値、返されたスコア¦표현 방식, 지표, 임계값, 반환된 점수¦表示方式、指標、閾值與回傳分數
Test structural correspondence separately from the similarity score¦構造的な対応を類似度スコアとは別に検証する¦구조적 대응을 유사도 점수와 별도로 검증¦將結構對應與相似度分數分開檢驗
Markush search¦マーカッシュ検索¦마쿠시 검색¦馬庫什検索
Generic definitions that match a molecule or structural query under the index's rules¦索引のルールのもとで分子または構造クエリに一致する上位概念の定義¦색인 규칙에 따라 분자 또는 구조 쿼리와 일치하는 일반식 정의¦依索引規則與分子或結構查詢相符的通式定義
Generic formula, variable definitions, dependencies, and matching settings¦一般式、変数の定義、依存関係、マッチング設定¦일반식, 변수 정의, 종속 관계, 매칭 설정¦通式、變數定義、依存關係與比對設定
Assess the complete claim and its legally operative scope¦クレーム全体とその法的に有効な範囲を評価する¦청구항 전체와 법적으로 유효한 범위를 평가¦評估完整請求項及其法律上有效的範圍
Record¦記録¦기록¦紀錄
Executed query and settings¦実行したクエリと設定¦실행한 쿼리와 설정¦執行的查詢與設定
Recorded result¦記録した結果¦기록된 결과¦記錄的結果
Evidentiary meaning¦証拠としての意味¦증거상 의미¦證據意義
PubChem SMILES-input fastidentity lookup using the complete structure above;¦上記の完全な構造を用いたPubChemのSMILES入力によるfastidentity検索；¦위의 완전한 구조를 사용한 PubChem SMILES 입력 fastidentity 조회;¦使用上述完整結構進行 PubChem SMILES 輸入 fastidentity 查詢；
The molecular input resolved to the celecoxib compound record under PubChem's identity settings¦PubChemの同一性設定により、入力した分子はセレコキシブの化合物レコードに対応付けられた¦PubChem의 동일성 설정에 따라 입력 분자가 셀레콕시브 화합물 레코드로 확인되었다¦依 PubChem 的同一性設定，輸入分子對應至塞來昵布化合物紀錄
Patent text search for¦特許テキスト検索：¦특허 텍스트 검색:¦專利文字検索：
, and¦、¦,¦、
; US documents published before January 1, 1996; relevance order; family deduplication¦；1996年1月1日より前に発行された米国文献；関連度順；ファミリー重複除去¦; 1996년 1월 1일 이전에 발행된 미국 문헌; 관련도순; 패밀리 중복 제거¦；1996 年 1 月 1 日前公開的美國文件；依相關性排序；專利家族去重
, appeared in the retrieved results¦が検索結果に含まれていた¦이(가) 검색 결과에 포함되었다¦出現於検索結果中
A text-retrieved document lead for passage and structure review¦記述と構造のレビューに向け、テキスト検索で得られた文献の手がかり¦구절 및 구조 검토를 위해 텍스트 검색으로 찾은 문헌 단서¦透過文字検索取得的文件線索，供段落與結構審查
PubMed search for¦PubMed検索：¦PubMed 검색:¦PubMed 検索：
; no date filter¦；日付フィルターなし¦; 날짜 필터 없음¦；無日期篩選
PubMed identifier (PMID) 9135032, Penning and colleagues, published April 25, 1997¦PubMed識別子（PMID）9135032、Penningら、1997年4月25日発行¦PubMed 식별자(PMID) 9135032, Penning 외, 1997년 4월 25일 발행¦PubMed 識別碼（PMID）9135032，Penning 等人，1997 年 4 月 25 日發表
A literature record linking the development code, chemical name, and celecoxib¦開発コード、化学名、セレコキシブを結び付ける文献記録¦개발 코드, 화학명, 셀레콕시브를 연결하는 문헌 기록¦連結開發代碼、化學名稱與塞來昵布的文獻紀錄
Formula I position¦式Iの位置¦식 I의 위치¦式 I 位置
Celecoxib assignment¦セレコキシブでの対応¦셀레콕시브 대응¦塞來昵布對應
Claim 1 language relevant to review¦レビューに関わるクレーム1の文言¦검토와 관련된 청구항 1 문언¦與審查相關的請求項 1 用語
Sulfamyl group, SO2NH2¦スルファモイル基、SO2NH2¦설파모일기, SO2NH2¦磺醝胺基，SO2NH2
R1 is sulfamyl¦R1はスルファモイル¦R1은 설파모일¦R1 為磺醝胺基
Trifluoromethyl group, CF3¦トリフルオロメチル基、CF3¦트리플루오로메틸기, CF3¦三氟甲基，CF3
R2 is haloalkyl¦R2はハロアルキル¦R2는 할로알킬¦R2 為鹵烷基
Hydrogen at the remaining pyrazole carbon¦残りのピラゾール炭素上の水素¦나머지 피라졸 탄소의 수소¦其餘吡唑碳上的氫
R3 permits hydrido or alkyl¦R3はヒドリドまたはアルキルを許容¦R3은 하이드리도 또는 알킬을 허용¦R3 可為氫或烷基
4-methylphenyl group¦4-メチルフェニル基¦4-메틸페닐기¦4-甲基苯基
R4 permits aryl with optional alkyl substitution¦R4はアルキル置換を任意で有するアリールを許容¦R4는 선택적 알킬 치환이 있는 아릴을 허용¦R4 可為任選烷基取代的芳基
Evidence¦証拠¦증거¦證據
Original-PDF locator¦原本PDF上の位置¦원본 PDF 위치¦原始 PDF 位置
Disclosure and reference path¦開示内容と引用経路¦개시 내용과 인용 경로¦揭露內容與引用路徑
Claim 1, Formula I¦クレーム1、式I¦청구항 1, 식 I¦請求項 1，式 I
PDF page 25/28, printed column 48¦PDF 25/28ページ、印刷上の第48欄¦PDF 25/28쪽, 인쇄본 48단¦PDF 第 25/28 頁，印刷第 48 欄
Generic formula and variable definitions mapped above¦上記で対比した一般式と変数の定義¦위에서 대비한 일반식과 변수 정의¦上述已對照的通式與變數定義
Claim 9¦クレーム9¦청구항 9¦請求項 9
PDF page 26/28, printed column 50¦PDF 26/28ページ、印刷上の第50欄¦PDF 26/28쪽, 인쇄본 50단¦PDF 第 26/28 頁，印刷第 50 欄
Named structural compound; claim path 9 → 8 → 7 and Formula II¦構造で特定された化合物。クレーム経路9 → 8 → 7と式II¦구조로 명명된 화합물, 청구항 경로 9 → 8 → 7 및 식 II¦以結構指名的化合物；請求項路徑 9 → 8 → 7 及式 II
Claim 11¦クレーム11¦청구항 11¦請求項 11
Target name: PDF page 26/28, printed column 50, lines 41–42¦対象名：PDF 26/28ページ、印刷上の第50欄、41-42行¦대상 명칭: PDF 26/28쪽, 인쇄본 50단, 41-42행¦目標名稱：PDF 第 26/28 頁，印刷第 50 欄，第 41-42 行
Named structural compound and acceptable salts; compound-reference path 11 → 3 → 2 → 1. The complete claim continues through columns 51–52.¦構造で特定された化合物と許容される塩。化合物の引用経路は11 → 3 → 2 → 1。クレーム全文は第51-52欄まで続く。¦구조로 명명된 화합물과 허용되는 염, 화합물 인용 경로 11 → 3 → 2 → 1. 청구항 전문은 51-52단까지 이어진다.¦以結構指名的化合物及可接受的鹽；化合物引用路徑 11 → 3 → 2 → 1。完整請求項延續至第 51-52 欄。
Claim 13¦クレーム13¦청구항 13¦請求項 13
Target name: PDF page 28/28, printed column 53, lines 15–16¦対象名：PDF 28/28ページ、印刷上の第53欄、15-16行¦대상 명칭: PDF 28/28쪽, 인쇄본 53단, 15-16행¦目標名稱：PDF 第 28/28 頁，印刷第 53 欄，第 15-16 行
Named structural compound and acceptable salts; compound-reference path 13 → 8 → 7. The complete claim continues into column 54.¦構造で特定された化合物と許容される塩。化合物の引用経路は13 → 8 → 7。クレーム全文は第54欄に続く。¦구조로 명명된 화합물과 허용되는 염, 화합물 인용 경로 13 → 8 → 7. 청구항 전문은 54단으로 이어진다.¦以結構指名的化合物及可接受的鹽；化合物引用路徑 13 → 8 → 7。完整請求項延續至第 54 欄。
Example 1c¦実施例1c¦실시예 1c¦實施例 1c
Target entry: PDF page 13/28, printed column 23, lines 11–14. Shared preparation statement: PDF page 12/28, printed column 22, lines 64–67.¦対象の記載：PDF 13/28ページ、印刷上の第23欄、11-14行。共通の調製の記述：PDF 12/28ページ、印刷上の第22欄、64-67行。¦대상 항목: PDF 13/28쪽, 인쇄본 23단, 11-14행. 공통 제조 설명: PDF 12/28쪽, 인쇄본 22단, 64-67행.¦目標條目：PDF 第 13/28 頁，印刷第 23 欄，第 11-14 行。共同製備說明：PDF 第 12/28 頁，印刷第 22 欄，第 64-67 行。
Synthesis and disclosure evidence, separate from the claim-reference paths. Examples 1a–1j use procedures similar to Example 1 with the appropriate acetophenone substituted. Example 1c records the target as a yellow solid with a melting point of 157–159 °C and elemental analytical data.¦クレームの引用経路とは別の、合成と開示の証拠。実施例1a-1jは、適切なアセトフェノンに置き換えて実施例1と同様の手順を用いる。実施例1cは対象を融点157-159 °Cの黄色固体として、元素分析データとともに記録している。¦청구항 인용 경로와는 별개의 합성 및 개시 증거. 실시예 1a-1j는 적절한 아세토페논으로 바꾸어 실시예 1과 유사한 절차를 사용한다. 실시예 1c는 대상을 융점 157-159 °C의 황색 고체로 원소 분석 데이터와 함께 기록한다.¦與請求項引用路徑分開的合成與揭露證據。實施例 1a-1j 以適當的苯乙酮替換，採用與實施例 1 類似的程序。實施例 1c 將目標物記錄為熔點 157-159 °C 的黃色固體，並附元素分析數據。
FTO¦FTO¦FTO¦FTO`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block cb14478b',err)}})();

/* [blog embed a129f259] */
;(function(){try{
/* Blog locale text: examiner-controlled-ai-patent-examination (JP, KR, TW). Nov 15 2026. Table cells left in English in the locale bodies. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='examiner-controlled-ai-patent-examination')return;
var K=[],A=[];`Responsibility¦責任¦책임¦職責
Assigned role¦担当¦담당 역할¦指派角色
Inspectable work product¦確認可能な成果物¦검증 가능한 산출물¦可檢視的工作成果
Define the search task¦調査タスクを定義する¦검색 과제 정의¦定義検索任務
Examiner or search examiner¦審査官または調査担当審査官¦심사관 또는 검색 심사관¦審查官或検索審查官
Application and claim version, technical concepts, relevant dates, languages, and sources to consider¦出願とクレームの版、技術概念、関連する日付、言語、検討すべき情報源¦출원 및 청구항 버전, 기술 개념, 관련 날짜, 언어, 검토할 자료원¦申請案與請求項版本、技術概念、相關日期、語言及應考量的來源
Establish the information boundary¦情報の境界を定める¦정보 경계 설정¦建立資訊邊界
Information-security and data-governance leads¦情報セキュリティおよびデータガバナンスの責任者¦정보 보안 및 데이터 거버넌스 책임자¦資訊安全與資料治理負責人
Permitted input categories, approved environment, access rules, retention terms, and incident route¦許可される入力の種類、承認済み環境、アクセス規則、保管条件、インシデント時の連絡経路¦허용되는 입력 유형, 승인된 환경, 접근 규칙, 보관 조건, 사고 대응 경로¦允許的輸入類別、核准環境、存取規則、保存條件與事件通報程序
Refine the search¦検索を絞り込む¦검색 정교화¦精修検索
Examiner, supported by search specialists where appropriate¦審査官（必要に応じて調査専門家が支援）¦심사관(필요시 검색 전문가 지원)¦審查官，必要時由検索專家協助
Query history, classifications, filters, selected text, and reasons for changes¦クエリ履歴、分類、フィルター、選択したテキスト、変更の理由¦쿼리 이력, 분류, 필터, 선택한 텍스트, 변경 이유¦查詢歷程、分類、篩選條件、所選文字及變更理由
Review suggested evidence¦提案された証拠を確認する¦제안된 증거 검토¦審查建議的證據
Examiner or designated search specialist¦審査官または指名された調査専門家¦심사관 또는 지정된 검색 전문가¦審查官或指定的検索專家
Source locators, relevant disclosures, missing features, date questions, and further-search actions¦資料の該当箇所、関連する開示、欠けている特徴、日付の問題、追加調査の対応¦자료 위치, 관련 개시, 누락된 특징, 날짜 문제, 추가 검색 조치¦來源位置、相關揭露、缺少的特徵、日期問題與進一步検索行動
Prepare required records and communications¦必要な記録と通知を作成する¦필요한 기록과 통지 준비¦準備所需紀錄與通知
Staff assigned under local procedures¦各庁の手続に従って割り当てられた職員¦각 기관 절차에 따라 배정된 직원¦依各局程序指派的人員
Search record and reviewed examination work, with required checks and approvals¦必要な確認と承認を経た調査記録と審査作業¦필요한 확인과 승인을 거친 검색 기록과 심사 업무¦經必要檢查與核准的検索紀錄與審查工作
Maintain the AI service¦AIサービスを維持管理する¦AI 서비스 유지 관리¦維護 AI 服務
AI program owner and technical team¦AIプログラム責任者と技術チーム¦AI 프로그램 책임자와 기술팀¦AI 計畫負責人與技術團隊
Identified service configuration, change history, and a route to investigate faulty outputs¦特定されたサービス構成、変更履歴、誤った出力を調査するための経路¦식별된 서비스 구성, 변경 이력, 오류 출력 조사 경로¦已識別的服務配置、變更歷程，以及調查錯誤輸出的程序
Record field¦記録項目¦기록 항목¦紀錄欄位
Example entry¦記入例¦예시 항목¦範例內容
Search task¦調査タスク¦검색 과제¦検索任務
Find the claimed sequence of redistribution-layer formation followed by laser release from the temporary carrier¦再配線層を形成した後に一時キャリアからレーザー剥離する、というクレーム上の順序を探す¦재배선층 형성 후 임시 캐리어에서 레이저로 박리하는, 청구된 순서를 찾는다¦尋找請求項所述「先形成重分佈層，再以雷射自暫時載板剥離」的順序
Input and refinement¦入力と絞り込み¦입력과 정교화¦輸入與精修
Claim 1 as reviewed on September 18, 2026; selected process steps refined with “carrier release” and “laser lift-off” terminology¦2026年9月18日に確認したクレーム1。選択した工程を「carrier release」「laser lift-off」の用語で絞り込み¦2026년 9월 18일 검토한 청구항 1, 선택한 공정 단계를 “carrier release”와 “laser lift-off” 용어로 정교화¦2026 年 9 月 18 日審閱的請求項 1；以「carrier release」與「laser lift-off」用語精修所選製程步驟
AI suggestion¦AIの提案¦AI 제안¦AI 建議
Reference A is proposed as disclosing laser debonding after redistribution-layer formation¦文献Aが、再配線層形成後のレーザー剥離を開示しているとして提案される¦문헌 A가 재배선층 형성 후 레이저 박리를 개시한다고 제안됨¦建議文獻 A 揭露了重分佈層形成後的雷射剥離
Source review¦資料の確認¦자료 검토¦來源審查
Paragraphs 24–28 describe laser release before the redistribution layer is formed. Paragraphs 41–44 describe a separate route with mechanical release after layer formation¦段褍24-28は、再配線層を形成する前のレーザー剥離を記載している。段褍41-44は、層形成後に機械的に剥離する別の方法を記載している¦단락 24-28은 재배선층 형성 전의 레이저 박리를 기재한다. 단락 41-44는 층 형성 후 기계적으로 박리하는 별도 방식을 기재한다¦第 24-28 段描述在形成重分佈層之前的雷射剥離。第 41-44 段描述另一種在形成該層後以機械方式剥離的路線
Supported relevance¦裏付けられた関連性¦뒷받침되는 관련성¦有依據的相關性
Record each route separately: the laser-release route supplies a lead on release technique; the mechanical-release route supplies a lead on process order¦各方法を分けて記録する。レーザー剥離の方法は剥離技術の手がかり、機械的剥離の方法は工程順序の手がかりとなる¦각 방식을 별도로 기록한다. 레이저 박리 방식은 박리 기술에 대한 단서를, 기계적 박리 방식은 공정 순서에 대한 단서를 제공한다¦各路線分開記錄：雷射剥離路線提供剥離技術的線索；機械剥離路線提供製程順序的線索
Further-search action¦追加調査の対応¦추가 검색 조치¦進一步検索行動
Search for laser release after redistribution-layer formation, keeping the release method and step order together in the query¦剥離方法と工程順序を一つのクエリに含めて、再配線層形成後のレーザー剥離を検索する¦박리 방식과 단계 순서를 하나의 쿼리에 함께 넣어 재배선층 형성 후 레이저 박리를 검색한다¦在查詢中同時保留剥離方法與步驟順序，検索重分佈層形成後的雷射剥離
Unresolved lead¦未解決の手がかり¦미해결 단서¦未解決的線索
Reference B's abstract mentions late-stage laser debonding; the full process description remains an open document request¦文献Bの要約は後工程でのレーザー剥離に触れているが、工程の詳細な記述は文書請求中のまま¦문헌 B의 초록은 후반 단계의 레이저 박리를 언급하지만, 전체 공정 설명은 문서 요청 중¦文獻 B 的摘要提及後段雷射剥離；完整製程說明仍待調閱文件
Record handoff¦記録の引き継ぎ¦기록 인계¦紀錄交接
Carry the route-specific passages and outstanding document request into the local search record, preserving which material was inspected¦方法ごとの該当箇所と未完了の文書請求を、どの資料を確認したかを保持したまま各庁の調査記録に引き継ぐ¦방식별 해당 구절과 미완료 문서 요청을, 어떤 자료를 검토했는지 유지한 채 각 기관의 검색 기록에 인계¦將各路線的相關段落與未完成的文件請求帶入各局的検索紀錄，並保留已審閱哪些資料`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block a129f259',err)}})();

/* [blog embed ec3d6c9a] */
;(function(){try{
/* Blog locale text: patlytics-vs-solve-intelligence (JP, KR, TW). Nov 15 2026. Comparison table cells left in English in the locale bodies. Company names and certifications stay in English; Patlytics feature names follow the site terminology. One row per string: English¦JP¦KR¦TW. Drafts pending native review. Move into the CMS bodies when the post is next edited. */
(function(){
var P=location.pathname.split('/'),i={jp:1,kr:2,tw:3}[P[1]];if(!i||P[2]!=='blog'||P[3]!=='patlytics-vs-solve-intelligence')return;
var K=[],A=[];`Comparison table: Workflow, Patlytics, Solve Intelligence.¦比較表：ワークフロー、Patlytics、Solve Intelligence。¦비교표: 워크플로, Patlytics, Solve Intelligence.¦比較表：工作流程、Patlytics、Solve Intelligence。
Workflow¦ワークフロー¦워크플로¦工作流程
Organize and landscape the portfolio¦ポートフォリオの整理とランドスケープ分析¦포트폴리오 정리 및 랜드스케이프 분석¦整理專利組合與布局分析
Classification¦分類¦분류¦分類
applies your team’s own taxonomy to patent assets in¦：チーム独自の分類体系を特許資産に適用（対象：¦: 팀 고유의 분류 체계를 특허 자산에 적용(대상:¦：將團隊自訂的分類體系套用於專利資產（範圍：
Patent Vault + Classification¦Patent Vault + 分類）¦Patent Vault + 분류)¦Patent Vault + 分類）
Clustering¦クラスタリング¦클러스터링¦分群
groups related patents for landscape work.¦：関連特許をまとめ、ランドスケープ分析に活用。¦: 관련 특허를 묶어 랜드스케이프 분석에 활용.¦：將相關專利分組，用於布局分析。
Portfolio Heatmaps¦ポートフォリオヒートマップ¦포트폴리오 히트맵¦專利組合熱圖
organize portfolio analysis by technology group, helping teams focus product searches on relevant categories.¦：技術グループごとにポートフォリオ分析を整理し、製品調査を関連カテゴリーに絞り込めるようにします。¦: 기술 그룹별로 포트폴리오 분석을 정리해 제품 검색을 관련 범주에 집중할 수 있게 합니다.¦：依技術群組整理專利組合分析，協助團隊將產品檢索聚焦於相關類別。
Supports portfolio searches,¦ポートフォリオ検索、¦포트폴리오 검색,¦支援專利組合檢索、
technology clustering¦技術クラスタリング¦기술 클러스터링¦技術分群
, competitor and landscape intelligence, and custom dashboards. Its analytics bring patent, citation, litigation, and prosecution information into portfolio views.¦、競合・ランドスケープ情報、カスタムダッシュボードに対応。分析機能により、特許、引用、訴訟、審査経過の情報をポートフォリオビューに集約します。¦, 경쟁사 및 랜드스케이프 인텔리전스, 맞춤형 대시보드를 지원합니다. 분석 기능은 특허, 인용, 소송, 심사 경과 정보를 포트폴리오 뷰에 모아 보여줍니다.¦、競爭者與布局情報，以及自訂儀表板。其分析功能將專利、引證、訴訟與審查歷程資訊整合至專利組合檢視中。
Connect assets to commercial decisions¦資産を事業上の意思決定に結び付ける¦자산을 사업 의사결정에 연결¦將資產連結至商業決策
Portfolio Analysis¦ポートフォリオ分析¦포트폴리오 분석¦專利組合分析
supports portfolio-level patent-to-product mapping for licensing priorities and IP due diligence in mergers and acquisitions.¦：ポートフォリオ単位で特許と製品を対応付け、ライセンスの優先順位付けやM&Aにおける知財デューデリジェンスを支援。¦: 포트폴리오 단위로 특허와 제품을 대응시켜 라이선스 우선순위 설정과 M&A IP 실사를 지원.¦：以專利組合層級進行專利與產品對應，支援授權優先順序與併購中的智財盡職調查。
Patent Pruning¦特許プルーニング¦특허 정리¦專利精簡
uses portfolio-level patent-to-product mapping to surface assets with weak or no current product coverage for claim-relevance assessment and retention decisions.¦：ポートフォリオ単位の特許と製品の対応付けにより、現行製品との対応が弱い、またはない資産を洗い出し、クレームの関連性評価と維持判断につなげます。¦: 포트폴리오 단위 특허-제품 대응을 통해 현재 제품과의 연관이 약하거나 없는 자산을 찾아 청구항 관련성 평가와 유지 결정에 활용합니다.¦：透過專利組合層級的專利與產品對應，找出與現有產品關聯薄弱或無關聯的資產，供請求項相關性評估與維持決策。
Maps claims against products, markets, and competing technologies in¦クレームを製品、市場、競合技術と対比（¦청구항을 제품, 시장, 경쟁 기술과 대비(¦將請求項與產品、市場及競爭技術對照（
cited portfolio-assessment charts¦引用付きポートフォリオ評価チャート）¦인용이 포함된 포트폴리오 평가 차트)¦附引用的專利組合評估圖表）
. Supports filing and continuation strategy, licensing and enforcement analysis, acquisition due diligence, and pruning and renewal decisions.¦。出願・継続出願戦略、ライセンス・権利行使の分析、買収時のデューデリジェンス、整理・更新の判断を支援。¦. 출원 및 계속 출원 전략, 라이선싱 및 권리 행사 분석, 인수 실사, 정리 및 갱신 결정을 지원합니다.¦。支援申請與連續案策略、授權與執行分析、收購盡職調查，以及精簡與維持決策。
Find patents and prior publications¦特許と先行文献を探す¦특허 및 선행 문헌 찾기¦檢索專利與先前公開文獻
Patent & NPL Search¦特許・NPL検索¦특허 및 NPL 검색¦專利與 NPL 檢索
searches patents and non-patent literature (NPL), including PubMed, with semantic queries and date boundaries. Selected references can inform Invalidity analysis, disclosure development, and application drafting.¦：PubMedを含む特許文献と非特許文献（NPL）を、セマンティック検索と日付範囲で検索。選んだ文献は無効資料調査、開示内容の検討、出願書類の作成に活用できます。¦: PubMed를 포함한 특허와 비특허 문헌(NPL)을 시맨틱 쿼리와 날짜 범위로 검색합니다. 선택한 문헌은 무효 분석, 개시 내용 작성, 출원 명세서 작성에 활용할 수 있습니다.¦：以語意查詢與日期範圍檢索專利與非專利文獻（NPL），包括 PubMed。所選文獻可用於無效分析、揭露內容撰寫與申請案撰寫。
Uses project files, attachments, and conversation context to plan searches across patents, literature, standards, web content, and patent-office records. Supports filtering,¦プロジェクトファイル、添付ファイル、会話の文脈をもとに、特許、文献、標準規格、ウェブコンテンツ、特許庁の記録を横断して検索を計画。絞り込み、¦프로젝트 파일, 첨부 파일, 대화 맥락을 바탕으로 특허, 문헌, 표준, 웹 콘텐츠, 특허청 기록을 아우르는 검색을 계획합니다. 필터링,¦運用專案檔案、附件與對話脈絡，規劃橫跨專利、文獻、標準、網路內容與專利局紀錄的檢索。支援篩選、
iterative searching¦反復的な検索¦반복 검색¦反覆檢索
, citation trails, relevant passages, and reference combinations for chart-based analysis.¦、引用の追跡、関連箇所の特定、チャート分析のための文献の組み合わせに対応。¦, 인용 추적, 관련 구절, 차트 기반 분석을 위한 문헌 결합을 지원합니다.¦、引證追蹤、相關段落，以及供圖表分析的文獻組合。
Develop invalidity and specification-support analysis¦無効分析と明細書サポート要件の分析¦무효 분석 및 명세서 뒷받침 분석¦無效分析與說明書支持分析
Invalidity¦無効資料調査¦무효 분석¦無效分析
produces limitation-level, citation-backed charts from subject claims and prior-art references, including obviousness combinations and motivations to combine.¦：対象クレームと先行技術文献から、要件ごとに引用で裏付けられたチャートを作成。自明性の組み合わせや組み合わせの動機付けも含みます。¦: 대상 청구항과 선행 기술 문헌으로부터 구성요소 단위의 인용 기반 차트를 생성합니다. 자명성 결합과 결합 동기도 포함합니다.¦：依標的請求項與先前技術文獻，產出逐限制、附引用依據的圖表，包括顯而易知性結合與結合動機。
§112 Check¦§112チェック¦§112 검토¦§112 檢查
analyzes written description, enablement, indefiniteness, claim dependency, and means-plus-function issues, with citation-supported results by terms and phrases or claims and limitations. Invalidity charts export to Word and Excel.¦：記載要件、実施可能要件、不明確性、クレームの従属関係、ミーンズ・プラス・ファンクションの問題を分析し、用語・語句ごと、またはクレーム・要件ごとに引用付きの結果を提示。無効チャートはWordとExcelに出力できます。¦: 기재 요건, 실시 가능 요건, 불명확성, 청구항 종속 관계, 기능식 청구항 문제를 분석하고, 용어·구별 또는 청구항·구성요소별로 인용 기반 결과를 제시합니다. 무효 차트는 Word와 Excel로 내보낼 수 있습니다.¦：分析書面描述、可實施性、不明確性、請求項依附關係與手段功能用語問題，並依用語與詞組或請求項與限制提供附引用的結果。無效圖表可匯出至 Word 與 Excel。
Generates claim-element charts with citations and reasoning from searched or uploaded patents. Supports US invalidity, European Patent Office (EPO) opposition, and Unified Patent Court (UPC)¦検索またはアップロードした特許から、引用と理由付きのクレーム要素チャートを生成。米国の無効、欧州特許庁（EPO）の異議申立、統一特許裁判所（UPC）の¦검색하거나 업로드한 특허로부터 인용과 근거가 포함된 청구항 구성요소 차트를 생성합니다. 미국 무효, 유럽특허청(EPO) 이의신청, 통합특허법원(UPC)¦依檢索或上傳的專利，產生附引用與推理的請求項要件圖表。支援美國無效、歐洲專利局（EPO）異議及統一專利法院（UPC）
revocation frameworks¦取消の枠組み¦취소 프레임워크¦撤銷架構
, with direct discussion and revision of the analysis.¦に対応し、分析について直接議論し修正できます。¦를 지원하며, 분석에 대해 직접 논의하고 수정할 수 있습니다.¦，並可直接討論與修改分析。
Set the claim interpretation¦クレーム解釈を定める¦청구항 해석 확정¦確定請求項解釋
Claim Construction¦クレーム解釈¦청구항 해석¦請求項解釋
proposes constructions with pin cites to the specification. The proposed constructions are editable, and the chart can be re-run using the revised constructions.¦：明細書の該当箇所を示して解釈を提案。提案された解釈は編集でき、修正後の解釈でチャートを再作成できます。¦: 명세서의 구체적 위치를 인용하여 해석을 제안합니다. 제안된 해석은 편집할 수 있으며 수정된 해석으로 차트를 다시 실행할 수 있습니다.¦：提出解釋並精確引用說明書位置。所提解釋可編輯，並可依修訂後的解釋重新產生圖表。
Provides¦¦¦
claim-construction charts¦クレーム解釈チャート¦청구항 해석 차트¦請求項解釋圖表
drawing on specifications, prosecution histories, and technical literature, with source-level citations and reasoning.¦を提供。明細書、審査経過、技術文献に基づき、出典単位の引用と理由を示します。¦를 제공합니다. 명세서, 심사 경과, 기술 문헌을 바탕으로 출처 단위 인용과 근거를 제시합니다.¦，依據說明書、審查歷程與技術文獻，提供來源層級的引用與推理。
Investigate products and build charts¦製品を調査しチャートを作成する¦제품 조사 및 차트 작성¦調查產品並建立圖表
Infringement¦侵害検知¦침해 탐지¦侵權檢測
works with uploaded evidence or evidence retrieved from public sources.¦：アップロードした証拠、または公開情報源から取得した証拠を使用。¦: 업로드한 증거 또는 공개 자료에서 가져온 증거를 사용합니다.¦：使用上傳的證據或從公開來源取得的證據。
Detection Report¦検出レポート¦탐지 리포트¦檢測報告
presents limitation-level evidence and citation-backed charts.¦：要件ごとの証拠と引用で裏付けられたチャートを提示。¦: 구성요소 단위 증거와 인용 기반 차트를 제시합니다.¦：呈現逐限制的證據與附引用依據的圖表。
Exhaustive mode¦徹底モード¦심층 모드¦深度模式
searches the broader technical context for additional support when coverage concerns call for deeper evidence discovery.¦：カバレッジに懸念があり、より深い証拠探索が必要な場合に、より広い技術的文脈から追加の裏付けを検索。¦: 커버리지가 우려되어 더 깊은 증거 탐색이 필요할 때 더 넓은 기술적 맥락에서 추가 근거를 검색합니다.¦：當涵蓋範圍有疑慮、需要更深入的證據發掘時，從更廣的技術脈絡檢索額外依據。
Claim Charting¦クレームチャート作成¦클레임 차트 작성¦請求項對照表製作
supports editable charts, with Word, Excel, and PDF export available for relevant outputs.¦：編集可能なチャートに対応し、該当する出力はWord、Excel、PDFに出力できます。¦: 편집 가능한 차트를 지원하며, 해당 결과물은 Word, Excel, PDF로 내보낼 수 있습니다.¦：支援可編輯圖表，相關產出可匯出為 Word、Excel 與 PDF。
supports product-exposure review, while¦：製品のリスク確認を支援。¦: 제품 노출 검토를 지원하고,¦：支援產品曝險審查；
supports claim-to-standard mapping.¦：クレームと標準規格の対応付けを支援。¦는 청구항-표준 대응을 지원합니다.¦：支援請求項與標準對應。
Produces infringement, invalidity, FTO, SEP, patentability, and portfolio-assessment charts. Infringement mappings draw on public product documentation and technical specifications. Charts include source-level citations, reasoning,¦侵害、無効、FTO、SEP、特許性、ポートフォリオ評価のチャートを作成。侵害の対応付けは公開された製品資料と技術仕様に基づきます。チャートには出典単位の引用、理由、¦침해, 무효, FTO, SEP, 특허성, 포트폴리오 평가 차트를 생성합니다. 침해 대응은 공개 제품 문서와 기술 사양을 바탕으로 합니다. 차트에는 출처 단위 인용, 근거,¦產出侵權、無效、FTO、SEP、可專利性與專利組合評估圖表。侵權對應依據公開的產品文件與技術規格。圖表包含來源層級引用、推理、
reusable templates¦再利用可能なテンプレート¦재사용 가능한 템플릿¦可重複使用的範本
, and grouped or collapsed columns.¦、グループ化または折りたたみ可能な列が含まれます。¦, 그룹화 또는 접기 가능한 열이 포함됩니다.¦，以及可分組或收合的欄位。
Turn inventor materials into an application¦発明者の資料を出願書類にする¦발명자 자료를 출원 명세서로¦將發明人資料轉為申請案
Invention Disclosures (IDF)¦発明届出書（IDF）¦발명 제안서(IDF)¦發明揭露書（IDF）
accepts inventor materials, slides, and spoken input, asks targeted follow-ups, and produces an editable disclosure.¦：発明者の資料、スライド、音声入力を受け付け、的を絞った追加質問を行い、編集可能な届出書を作成。¦: 발명자 자료, 슬라이드, 음성 입력을 받아 필요한 후속 질문을 하고 편집 가능한 제안서를 작성합니다.¦：接受發明人資料、簡報與語音輸入，提出針對性的追問，並產出可編輯的揭露書。
Patent Drafting¦特許ドラフト作成¦특허 명세서 작성¦專利撰寫
develops application drafts with configurable templates and prompts.¦：設定可能なテンプレートとプロンプトで出願書類の草案を作成。¦: 설정 가능한 템플릿과 프롬프트로 출원 초안을 작성합니다.¦：以可設定的範本與提示詞撰寫申請案草稿。
Supports interactive application drafting, custom drafting styles, figure generation and editing, and chemical-structure and biological-sequence editing.¦対話型の出願書類作成、独自の記述スタイル、図面の生成と編集、化学構造と生物配列の編集に対応。¦대화형 출원 작성, 맞춤형 작성 스타일, 도면 생성 및 편집, 화학 구조 및 생물 서열 편집을 지원합니다.¦支援互動式申請案撰寫、自訂撰寫風格、圖式產生與編輯，以及化學結構與生物序列編輯。
Inline document comments¦文書内コメント¦문서 내 인라인 코멘트¦文件內嵌註解
identify issues such as terminology consistency and antecedent basis, the connection between a term and its earlier introduction.¦：用語の一貫性や先行詞（用語とその最初の導入箇所との対応）などの問題を指摘。¦: 용어 일관성, 선행사 근거(용어와 처음 도입된 부분의 연결) 등의 문제를 지적합니다.¦：指出用語一致性與前置基礎（用語與其首次引入處的對應）等問題。
Prepare an office-action response¦拒絶理由通知への応答を準備する¦의견제출통지서 대응 준비¦準備審查意見答辩
Office Actions¦拒絶理由通知対応¦의견제출통지서 대응¦審查意見答辩
uses the office action, pending claims, specification, and cited art for rejection analysis and response drafting.¦：拒絶理由通知、審査中のクレーム、明細書、引用文献を用いて拒絶理由の分析と応答案の作成を行います。¦: 의견제출통지서, 심사 중인 청구항, 명세서, 인용 문헌을 바탕으로 거절 이유를 분석하고 답변을 작성합니다.¦：使用審查意見、待審請求項、說明書與引證文獻進行核駁分析與答辩撰寫。
Rejection Mapping¦拒絶理由マッピング¦거절 이유 매핑¦核駁理由對應
, response strategy options, propagated amendments, and an auto invention summary support preparation of an editable response. Published support includes US response templates and UK Intellectual Property Office (UKIPO) office-action analysis.¦、応答戦略の選択肢、補正の自動反映、発明要約の自動作成により、編集可能な応答の準備を支援。公開情報では、米国の応答テンプレートと英国知的財産庁（UKIPO）の拒絶理由分析に対応しています。¦, 답변 전략 옵션, 보정 자동 반영, 발명 요약 자동 생성으로 편집 가능한 답변 준비를 지원합니다. 공개된 지원 범위에는 미국 답변 템플릿과 영국 지식재산청(UKIPO) 의견제출통지서 분석이 포함됩니다.¦、答辩策略選項、修正自動同步及發明摘要自動產生，協助準備可編輯的答辩。公開支援範圍包括美國答辩範本與英國智慧財產局（UKIPO）審查意見分析。
Retrieves prosecution records directly¦審査記録を直接取得¦심사 기록을 직접 가져옴¦直接取得審查紀錄
from offices including the United States Patent and Trademark Office (USPTO), EPO, and Japan Patent Office (JPO). Supports jurisdiction-aware amendments, tracked changes or strikethrough-and-underline formatting, legal citations, and Microsoft Word-compatible responses.¦（米国特許商標庁（USPTO）、EPO、日本国特許庁（JPO）など）。法域に応じた補正、変更履歴または取り消し線・下線の書式、法的引用、Microsoft Word互換の応答に対応。¦(미국 특허상표청(USPTO), EPO, 일본 특허청(JPO) 등). 관할권에 맞는 보정, 변경 내용 추적 또는 취소선·밑줄 서식, 법적 인용, Microsoft Word 호환 답변을 지원합니다.¦（包括美國專利商標局（USPTO）、EPO 與日本特許廳（JPO））。支援依法域調整的修正、追蹤修訂或刪除線與底線格式、法律引證，以及相容 Microsoft Word 的答辩。
Comparison table: Area, Patlytics, Solve Intelligence.¦比較表：項目、Patlytics、Solve Intelligence。¦비교표: 항목, Patlytics, Solve Intelligence.¦比較表：項目、Patlytics、Solve Intelligence。
Area¦項目¦항목¦項目
Independent assurance¦第三者による保証¦독립적 검증¦獨立驗證
SOC 2 Type II attestation, ISO 27001 certification, and ISO 42001 certification.¦SOC 2 Type IIの証明、ISO 27001認証、ISO 42001認証。¦SOC 2 Type II 인증, ISO 27001 인증, ISO 42001 인증.¦SOC 2 Type II 證明、ISO 27001 認證及 ISO 42001 認證。
SOC 2 Type II attestation and ISO 27001 certification.¦SOC 2 Type IIの証明とISO 27001認証。¦SOC 2 Type II 인증과 ISO 27001 인증.¦SOC 2 Type II 證明與 ISO 27001 認證。
Its security page¦同社のセキュリティページ¦해당 기업의 보안 페이지¦其資安頁面
identifies ISO 42001 certification as in progress.¦では、ISO 42001認証は取得手続き中とされています。¦에서는 ISO 42001 인증을 진행 중으로 표시합니다.¦指出 ISO 42001 認證仍在進行中。
Model training¦モデルの学習¦모델 학습¦模型訓練
Patlytics does not use customer data to tune or train its models without explicit consent or necessity.¦Patlyticsは、明示的な同意または必要性がない限り、顧客データをモデルの調整や学習に使用しません。¦Patlytics는 명시적 동의나 필요성이 없는 한 고객 데이터를 모델 조정이나 학습에 사용하지 않습니다.¦除非獲得明確同意或有其必要，Patlytics 不會使用客戶資料調整或訓練其模型。
Customer data is not used to train or fine-tune its models or third-party foundation models.¦顧客データは、同社のモデルや第三者の基盤モデルの学習やファインチューニングに使用されません。¦고객 데이터는 자사 모델이나 제3자 파운데이션 모델의 학습 또는 파인튜닝에 사용되지 않습니다.¦客戶資料不會用於訓練或微調其模型或第三方基礎模型。
Data controls¦データ管理¦데이터 통제¦資料控管
Encryption at rest and in transit, customer-data segregation, and least-privilege access.¦保存時および転送時の暗号化、顧客データの分離、最小権限のアクセス。¦저장 및 전송 중 암호화, 고객 데이터 분리, 최소 권한 접근.¦靜態與傳輸中加密、客戶資料區隔，以及最小權限存取。
Encryption, customer-data isolation, zero-retention agreements with third-party AI providers, and US- or EU-based processing options selected by the customer.¦暗号化、顧客データの分離、第三者AIプロバイダーとのゼロ保持契約、顧客が選べる米国またはEUでの処理オプション。¦암호화, 고객 데이터 격리, 제3자 AI 제공업체와의 무보관 계약, 고객이 선택하는 미국 또는 EU 내 처리 옵션.¦加密、客戶資料隔離、與第三方 AI 供應商的零保留協議，以及由客戶選擇的美國或歐盟處理選項。`.split('\n').forEach(function(r){r=r.split('¦');if(r.length>3){K.push(r[0]);A.push(r[i])}});
if(!window.pfL10nT){window.pfL10nT=function(K,A){var M=new Map();K.forEach(function(k,i){if(A[i]!=null)M.set(k,A[i])});function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA')return;var v=n.nodeValue,k=v.replace(/\s+/g,' ').trim();if(!k)return;var r=M.get(k);if(r===undefined)return;var x=r===''?'':v.match(/^\s*/)[0]+r+v.match(/\s*$/)[0];if(x!==v)n.nodeValue=x}function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
window.pfL10nT(K,A);
})();
}catch(err){console.error('blog.js block ec3d6c9a',err)}})();

/* [blog embed 724694af] */
;(function(){try{
/* TW blog character fix. Nov 15 2026. Some Traditional Chinese draft rows in the blog locale text embeds used Japanese kanji forms (for example 検 instead of 檢). On /tw/blog/ pages only, swap those Japanese forms for the Traditional Chinese ones in text nodes. Safe because these forms never belong in Traditional Chinese copy. Remove once the TW rows are corrected at the source. */
(function(){
var P=location.pathname.split('/');if(P[1]!=='tw'||P[2]!=='blog')return;
var Mp={'検':'檢','険':'險','対':'對','図':'圖','発':'發','変':'變','実':'實','関':'關','応':'應','証':'證','価':'價','権':'權','拠':'據','済':'濟','経':'經','続':'續','読':'讀','処':'處','残':'殘'},R=new RegExp('['+Object.keys(Mp).join('')+']','g');
function T(n){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE')return;var v=n.nodeValue;if(!R.test(v))return;R.lastIndex=0;n.nodeValue=v.replace(R,function(c){return Mp[c]})}
function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}
function go(){setTimeout(function(){W(document.body)},0);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
}catch(err){console.error('blog.js block 724694af',err)}})();

/* [blog embed e1ae2391] */
;(function(){try{
/* Blog locale link restore. Nov 15 2026. Many JP and KR blog bodies (and a few others) were saved with every inline link as href="#". On /jp, /kr and /tw blog posts, if the body has any "#" links, this fetches the English post once, lines up the rich-text blocks (they match one to one), and copies each block's link targets in order, preferring an exact link-text match first. Internal links get the locale prefix; outside links open in a new tab. Remove once the CMS bodies carry the real links. */
(function(){
var P=location.pathname.split('/'),L=P[1];if(['jp','kr','tw'].indexOf(L)<0||P[2]!=='blog'||!P[3])return;
function main(d){var rs=[].slice.call(d.querySelectorAll('.w-richtext'));rs.sort(function(a,b){return b.querySelectorAll('a').length-a.querySelectorAll('a').length});return rs[0]}
function fix(href,a){var u;try{u=new URL(href,location.origin)}catch(e){return}var own=/(^|\.)patlytics\.ai$/.test(u.hostname)||u.hostname===location.hostname;if(own){var p=u.pathname;if(!/^\/(jp|kr|tw)(\/|$)/.test(p))p='/'+L+(p==='/'?'':p);a.setAttribute('href',p+u.search+u.hash)}else{a.setAttribute('href',u.href);a.setAttribute('target','_blank');a.setAttribute('rel','noopener')}}
function go(){var loc=main(document);if(!loc||!loc.querySelector('a[href="#"]'))return;fetch('/blog/'+P[3],{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){var en=main(new DOMParser().parseFromString(h,'text/html'));if(!en)return;var eb=en.children,lb=loc.children;if(eb.length!==lb.length)return;for(var i=0;i<lb.length;i++){var la=[].slice.call(lb[i].querySelectorAll('a')),ea=[].slice.call(eb[i].querySelectorAll('a'));if(!la.length||la.length!==ea.length)continue;var used={},todo=[];la.forEach(function(a,j){if(a.getAttribute('href')!=='#')return;var t=a.textContent.trim(),k=-1;ea.forEach(function(e,m){if(k<0&&!used[m]&&e.textContent.trim()===t)k=m});if(k>=0){used[k]=1;fix(ea[k].getAttribute('href'),a)}else todo.push(a)});var rest=ea.filter(function(e,m){return !used[m]&&la[m].getAttribute('href')==='#'});todo.forEach(function(a,j){if(rest[j])fix(rest[j].getAttribute('href'),a)})}}).catch(function(){})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
}catch(err){console.error('blog.js block e1ae2391',err)}})();

/* [blog embed 61a69bc1] */
;(function(){try{
/* Blog segment marker cleanup. Nov 15 2026. Some locale bodies contain leftover translation markers like "</SEGMENT 3]" (20 in the JP IPR estoppel post). On /jp, /kr and /tw blog posts, strip them from text nodes. Remove once the CMS bodies are cleaned. */
(function(){
var P=location.pathname.split('/');if(['jp','kr','tw'].indexOf(P[1])<0||P[2]!=='blog')return;
var R=/\s*<\/?SEGMENT\s*\d*\]\s*/g;
function T(n){var v=n.nodeValue;if(v.indexOf('SEGMENT')<0)return;var x=v.replace(R,' ').replace(/^ +| +$/g,function(s){return s?' ':''});if(x!==v)n.nodeValue=x}
function W(r){if(r.nodeType===3){T(r);return}if(r.nodeType!==1)return;var it=document.createTreeWalker(r,4),n;while(n=it.nextNode())T(n)}
function go(){W(document.body);new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData')T(mu.target);else mu.addedNodes.forEach(W)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
}catch(err){console.error('blog.js block 61a69bc1',err)}})();

/* [blog embed 2ad0a2ad] */
;(function(){try{
/* Product naming (Ken, Nov 15 2026): the product is "Agent", never "the Agent" or "Patlytics Agent", in every language, and the Skills count is 245+. Older post bodies in the CMS still say "Patlytics Agent" (and some "200+ prebuilt Skills"); this rewrites the rendered text and image alt text after the locale scripts run. Remove it once those bodies are edited at the source. */
(function(){var R=[[/Patlytics(?:\s| )*(?:Agent|エージェント|에이전트)/g,'Agent'],[/\bThe Agent (?=proposes)/g,'Agent '],[/\b200\+ prebuilt Skills/g,'245+ prebuilt Skills'],[/200(以上の既製Skill)/g,'245$1'],[/200(개 이상의 기본)/g,'245$1'],[/200( 多項預建 Skill)/g,'245$1']];function fx(s){R.forEach(function(r){s=s.replace(r[0],r[1])});return s}function W(root){var it=document.createTreeWalker(root,5),n;while(n=it.nextNode()){if(n.nodeType===3){var p=n.parentNode;if(p&&p.nodeName!=='SCRIPT'&&p.nodeName!=='STYLE'){var v=n.nodeValue,x=fx(v);if(x!==v)n.nodeValue=x}}else if(n.nodeName==='IMG'&&n.alt){var a=fx(n.alt);if(a!==n.alt)n.alt=a}}}function go(){setTimeout(function(){W(document.body)},0)}if(document.readyState==='complete')go();else window.addEventListener('load',go)})();
}catch(err){console.error('blog.js block 2ad0a2ad',err)}})();

/* [blog embed 95b93f00] */
;(function(){try{
/* Blog post behaviour, Nov 16: read time in the hero, a contents list built from the post's headings (beside the text on wide screens, behind a tap otherwise), and tables that stack on a phone, with a switch on two-way comparisons. Without this script the post reads as before. */
(function(){var d=document;function run(){
  var rt=d.querySelector('.rich-text-blog');if(!rt||rt.getAttribute('data-bl2-done'))return;rt.setAttribute('data-bl2-done','1');
  var each=function(l,f){Array.prototype.forEach.call(l,f)};
  var lang=(d.documentElement.lang||'en').toLowerCase(),cjk=/^(ja|ko|zh)/.test(lang);
  var L=lang.indexOf('ja')===0?['目次','分で読めます']:lang.indexOf('ko')===0?['목차','분 분량']:lang.indexOf('zh')===0?['目錄','分鐘閱讀']:['Contents','min read'];
  var text=(rt.textContent||'').trim();
  var mins=Math.max(1,Math.round(cjk?text.replace(/\s+/g,'').length/500:text.split(/\s+/).length/230));
  var meta=d.querySelector('[data-bl2="meta"]');
  if(meta){var s=d.createElement('span');s.setAttribute('data-bl2','time');s.textContent=mins+' '+L[1];meta.appendChild(s)}
  var hs=Array.prototype.filter.call(rt.children,function(k){return k.tagName==='H2'});
  if(hs.length>=3){var rail=d.createElement('div');rail.className='bl2-rail';var nav=d.createElement('nav');nav.className='bl2-toc';nav.setAttribute('aria-label',L[0]);
    var b=d.createElement('button');b.type='button';b.className='bl2-toc-tog';b.textContent=L[0];b.setAttribute('aria-expanded','false');nav.appendChild(b);
    var ul=d.createElement('ul'),links=[];
    hs.forEach(function(h,i){if(!h.id)h.id='section-'+(i+1);var li=d.createElement('li'),a=d.createElement('a');a.href='#'+h.id;a.textContent=(h.textContent||'').trim();li.appendChild(a);ul.appendChild(li);links.push(a)});
    nav.appendChild(ul);rail.appendChild(nav);
    b.addEventListener('click',function(){var o=nav.classList.toggle('is-open');b.setAttribute('aria-expanded',o?'true':'false')});
    rt.parentNode.classList.add('bl2-has-toc');rt.parentNode.insertBefore(rail,rt);
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=hs.indexOf(e.target);links.forEach(function(a,x){a.classList.toggle('is-now',x===i)})}})},{rootMargin:'-15% 0px -70% 0px'});hs.forEach(function(h){io.observe(h)})}}
  each(rt.querySelectorAll('table'),function(t){
    var hr=t.tHead&&t.tHead.rows[0];if(!hr||!t.tBodies[0])return;
    var head=Array.prototype.map.call(hr.cells,function(c){return (c.textContent||'').trim()});
    t.classList.add('bl2-table');
    each(t.tBodies[0].rows,function(r){each(r.cells,function(c,i){c.setAttribute('data-label',head[i]||'')})});
    if(head.length===3){t.classList.add('bl2-switch');t.setAttribute('data-show','1');
      var sw=d.createElement('div');sw.className='bl2-sw';sw.setAttribute('role','group');sw.setAttribute('aria-label',head[0]);
      [1,2].forEach(function(i){var x=d.createElement('button');x.type='button';x.textContent=head[i];x.setAttribute('aria-pressed',i===1?'true':'false');
        x.addEventListener('click',function(){t.setAttribute('data-show',String(i));each(sw.children,function(y,yi){y.setAttribute('aria-pressed',yi===i-1?'true':'false')})});sw.appendChild(x)});
      t.parentNode.insertBefore(sw,t)}
  });
}if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run()})();
}catch(err){console.error('blog.js block 95b93f00',err)}})();
