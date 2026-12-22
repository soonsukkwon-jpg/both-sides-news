/* 양쪽 시선 뉴스 — standalone static web edition (BYOK · GitHub Pages)
 * No backend. API keys and analysis stay in the visitor's own browser localStorage.
 * Zero build step: served as-is by GitHub Pages.
 */
(function(){
  'use strict';

  /* ============================================================
   *  Storage keys (all browser-local; never sent anywhere except
   *  the visitor's own chosen AI provider endpoint)
   * ============================================================ */
  var AI_CONFIG_KEY = 'bsn_web_ai_config';
  var LANG_KEY = 'bsn_web_lang';
  var TAB_KEY = 'bsn_web_tab';
  var DAY_PREFIX = 'bsn_web_day.';
  var LOOKUPS_KEY = 'bsn_web_lookups_v1';

  /* 2026-12-22 verified edition — inline fallback (also served from data/editions.json) */
  var FALLBACK_EDITIONS = {"2026-12-22":{"date":"2026-12-22","kr":{"updatedAt":"2026-12-22 08:05 ET","headline":"이재명 대통령, 귀국 첫 국무회의서 '3대 민생 프로젝트' 50조 원 확정…'체감 민생' 중심 국정 전환 선언","summary":"연합뉴스와 정책브리핑(12월 22일) 보도에 따르면, 이재명 대통령이 주재한 청와대 제54회 국무회의에서 정부가 내년 일자리·서민금융·주거 분야에 총 50조 원(올해보다 16조 원 증액)을 투입하는 '3대 민생 프로젝트'와 2027년 경제정책방향을 확정·발표했다. 한겨레(12월 22일) 보도에 따르면 정부는 일자리·훈련 기회 239만 명+α, 서민금융 31조 원 공급(207만 명), 공적주택 119만 호 공급(내년 21만 8천 호) 등을 제시하며 약 700만 명이 혜택을 볼 것으로 추산했다. 이 대통령은 전날(21일) 5박 9일 미국·페루 순방을 마치고 귀국했는데, 같은 날 발표된 리얼미터 주간 조사(아시아경제 의뢰)에서 국정수행 긍정평가는 29.3%로 취임 후 처음 20%대로 내려앉았다.","keyPoints":["3대 민생 프로젝트 재정: 일자리 11조 5,000억 원 · 서민금융 3조 7,000억 원 · 주거 35조 원 = 50조 원 (전년 대비 +16조 원)","2027년 성장률 전망 3.9%, 소비자물가 상승률 2.4% 전망 (기획재정부, 12월 22일)","리얼미터(아시아경제 의뢰, 12월 14~18일, 유권자 2,517명): 긍정 29.3% / 부정 68.9%"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-22","headline":"'일자리·서민금융·주거'에 50조 투입…3.9% 성장 전망에도 양극화 심화","point":"반도체 호황으로 올해 1~3분기 실질성장률은 3.7%였지만 실질임금은 0.6% 증가에 그쳤고 11월까지 청년 고용률은 전년보다 1.3%p 하락했다며 '성장의 온기가 퍼지지 않는다'는 정부의 문제의식에 무게를 뒀다. 같은 날 사설은 '바람직한 방향'이라면서도 공공일자자의 한계와 구조적 대책을 요구했다.","url":"https://www.hani.co.kr/arti/economy/economy_general/1293087.html"},{"name":"프레시안","date":"2026-12-22","headline":"李대통령 \"눈앞의 혼돈과 시련에 흔들리지 않고…성과로 평가받아야\"","point":"이 대통령이 국무회의 모두발언에서 한준호 장관 임명·조희대 대법원장 탄핵 파장을 직접 언급하지 않고 경제 성과와 '모두의 AI'를 강조했다고 보도했다. 같은 매체는 박지원 더불어민주당 의원이 라디오에서 '지지율 20%대는 중대 사태', '너무 나간 것 같다'고 쓴소리했다는 내용도 전했다.","url":"https://www.pressian.com/pages/articles/2026122211045918291"},{"name":"한겨레","date":"2026-12-21","headline":"'첫 20%대' 이 대통령 지지율 반토막…40대·중도·사무직 돌아섰다","point":"리얼미터 29.3%를 두고 취임 첫 조사(2025년 6월) 59.7%에서 1년 6개월 만에 절반으로 떨어졌으며 40대·중도층·사무관리직의 이탈이 두드러진다고 분석했다. 사설은 '대통령과 여당이 전면 쇄신에 나서야 한다'고 촉구했다.","url":"https://www.hani.co.kr/arti/politics/politics_general/1292910.html"}]},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"조선비즈","date":"2026-12-21","headline":"[정치 인사이드] 李대통령, 국내 현안 산적... 연말연시 정국 가시밭길","point":"한준호 행안부 장관 임명 후폭풍, 대법원장 탄핵이 촉발한 대학가 시국선언, 한국은행 지방 이전 논란을 '뇌관'으로 꼽으며 연말 정국을 '가시밭길'로 전망했다. 22일 발표되는 '3대 민생 프로젝트'를 지지율 반등의 첫 시험대로 봤다.","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/21/QM46ZXYIORBR7EUL6BXNLIHYZY/"},{"name":"TV조선","date":"2026-12-21","headline":"李, 불통 인사·탄핵 역풍 속 5박 9일 '빈손 귀국'…연말 정국 첩첩산중","point":"핵추진잠수함·전작권 전환 등 안보 현안의 구체적 진전 없이 트럼프 대통령의 방위비 증액과 대미 투자 압박만 떠안았다고 비판했다. 같은 매체는 22일 '정부, 내년 민생에 50조원 푼다…일자리·주거·지역경제 3대 프로젝트'를 보도했다.","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/21/2026122190012.html"},{"name":"디지털타임스","date":"2026-12-22","headline":"[사설] 내년 민생회복에 50조… 포퓰리즘 돈풀기여선 절대 안 돼","point":"50조 원 세부 내역을 '현금·금융 퍼주기'로 규정하며 825조 원 슈퍼예산과 1,500조 원을 넘는 국가채무 우려, 도덕적 해이를 비판했다. '일시적인 현금 살포로는 주거 불안도, 양극화도 해결할 수 없다'며 민간 투자·노동·규제 개혁을 주문했다.","url":"https://www.dt.co.kr/article/12102033"}]},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"@hampi2","source":"X","date":"2026-12-22","text":"이재명 대통령이 12월 22일 국무회의에서 체감 민생 중심 국정 패러다임 전환을 선언했습니다. 3대 민생 프로젝트에 50조 원 투입, 저신용자 긴급 대출, 119만 가구 주거 공급 등 핵심 내용을…","url":"https://x.com/hampi2/status/2135352570143297615"},{"who":"@ang_camus","source":"X","date":"2026-12-22","text":"국민을 위하는 리더. 진심으로 존경함.. 이재명 대통령 최고!!","url":"https://x.com/ang_camus/status/2135355815410491678"},{"who":"@gift_all","source":"X","date":"2026-12-22","text":"이재명 대통령님 연임하셔야 합니다. 정말 국정운영 잘하시고 계십니다. 지지율 신경쓰지 마세요. 잘 하셔서 지지율이 낮은 겁니다. 늘 반대만 하는 부류들이 답한 여론조사일 뿐…","url":"https://x.com/gift_all/status/2135348981891010864"},{"who":"@zxbex7","source":"X","date":"2026-12-22","text":"모든 언론들이 탄핵을 반대하는 학생들만 대변한다… 공정한 언론 MBC 마저 국민을 실망시키나?","url":"https://x.com/zxbex7/status/2135357662640714011"}]},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"국민의힘 장동혁 대표","source":"최고위원회의·SNS (뉴데일리)","date":"2026-12-21","text":"\"안 하느니 못한 정상회담이었다\" — 회담 결과를 '외교적 납패'로 규정하고 외교라인 문책을 요구했다. SNS에서는 \"하루빨리 이재명 정권을 끝내야 한다\"고 썼다.","url":"https://www.newdaily.co.kr/site/data/html/2026/12/21/2026122150354.html"},{"who":"@Love_1ov2","source":"X","date":"2026-12-22","text":"헌법 수호의 의무를 지닌 제1 책무자 대한민국의 최고 공무원 '대통령' 이재명 대통령의 조속한 입장 표명을 요구합니다. #삼권분립수호 #대법원장탄핵규탄","url":"https://x.com/Love_1ov2/status/2135354813546394090"},{"who":"@2JM_2MB","source":"X","date":"2026-12-22","text":"한준호 임명하면 지지율 폭삭 망한다고 했더니… 이대로 가면 총선 말아먹는거 백퍼인데","url":"https://x.com/2JM_2MB/status/2135331131906261056"},{"who":"@sonsarang3814","source":"X","date":"2026-12-22","text":"리얼미터 조사에서 이재명 대통령 지지율이 29.3%로 취임 후 처음 20%대에 진입했고… 호남과 진보층에서조차 과반이 무너진 상황임. 조희대 탄핵 강행, 인사 문제 등이…","url":"https://x.com/sonsarang3814/status/2135345565202543075"}]}},"also":[{"title":"리얼미터 국정 지지율 29.3%, 취임 후 첫 20%대","detail":"부정평가 68.9%로 취임 후 최고치. 호남 긍정평가는 한 주 새 14.2%p 하락한 44.6%.","source":"리얼미터·아시아경제 (12월 21일)"},{"title":"조희대 대법원장 탄핵심판, 국회 측 증인 신청","detail":"국회 측이 전·현직 대법관과 이 대통령 파기환송심 관련 판사 등에 대한 증인을 신청.","source":"연합뉴스 (12월 22일)"},{"title":"23일 2차 공공기관 지방 이전 발표…한국은행 반발","detail":"이 대통령은 '수도권 잔류 최소화' 방침을 재확인. 한국은행 직원들은 20일 거리 시위에 나섰고 노조는 법적 대응을 예고.","source":"뉴스핌 (12월 21일)"},{"title":"이 대통령, 한미정상회담 '성과 없음' 지적 반박","detail":"'왜 부당한 요구를 당했느냐는 식으로 문제 삼아 공격하면 결코 국익에 부합하지 못한다'고 말해.","source":"프레시안 (12월 22일)"}],"links":[{"outlet":"한겨레","title":"'일자리·서민금융·주거'에 50조 투입…3.9% 성장 전망에도 양극화 심화","url":"https://www.hani.co.kr/arti/economy/economy_general/1293087.html"},{"outlet":"한겨레","title":"이 대통령 “국정 패러다임 전면 전환…민생 개선에 역량 집중”","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293086.html"},{"outlet":"한겨레 (사설)","title":"[사설] “양극화 대응에 50조”, 속도 높이고 근본대책도 마련을","url":"https://www.hani.co.kr/arti/opinion/editorial/1293199.html"},{"outlet":"프레시안","title":"李대통령 \"눈앞의 혼돈과 시련에 흔들리지 않고…성과로 평가받아야\"","url":"https://www.pressian.com/pages/articles/2026122211045918291"},{"outlet":"연합뉴스","title":"李대통령 \"패러다임 전면 전환…민생 개선·양극화 완화 집중\"(종합)","url":"https://www.yna.co.kr/view/AKR20261222069951001"},{"outlet":"대한민국 정책브리핑","title":"내년 민생에 50조 원 투입…소득·금융·주거 '3대 프로젝트' 추진","url":"https://www.korea.kr/news/policyNewsView.do?newsId=148978482"},{"outlet":"조선비즈","title":"[정치 인사이드] 李대통령, 국내 현안 산적... 연말연시 정국 가시밭길","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/21/QM46ZXYIORBR7EUL6BXNLIHYZY/"},{"outlet":"TV조선","title":"李, 불통 인사·탄핵 역풍 속 5박 9일 '빈손 귀국'…연말 정국 첩첩산중","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/21/2026122190012.html"},{"outlet":"TV조선","title":"정부, 내년 민생에 50조원 푼다…일자리·주거·지역경제 '3대 프로젝트'","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/22/2026122290234.html"},{"outlet":"디지털타임스 (사설)","title":"[사설] 내년 민생회복에 50조… 포퓰리즘 돈풀기여선 절대 안 돼","url":"https://www.dt.co.kr/article/12102033"},{"outlet":"뉴데일리","title":"'트럼프 청구서' 안고 돌아온 李 … 기다린 건 지지율 20%대 추락","url":"https://www.newdaily.co.kr/site/data/html/2026/12/21/2026122150354.html"},{"outlet":"중앙일보","title":"탄핵·한준호 거리두는 李…‘재정지원’ 강조하며 ‘성과부족’ 질타","url":"https://www.joongang.co.kr/article/25489917"},{"outlet":"아이뉴스24","title":"3대 민생 프로젝트 50조원 투입…70%는 주거, 대부분 기존 공적주택 재원","url":"https://www.inews24.com/view/9990851"}]},"us":{"updatedAt":"2026-12-22 08:05 ET","ko":{"headline":"트럼프 행정부, 적십자 본부 부지(감정가 1억 1,100만 달러↑)를 트럼프 도서관 재단에 2,500만 달러에 매각 합의…민주당 '저지하겠다'","summary":"워싱턴포스트가 12월 21일(현지시간) 보도한 바에 따르면, 미 연방 총무청(GSA)이 백악관 인근 한 블록 전체에 걸쳐 적십자 본부가 들어선 3개 동 건물을 도널드 트럼프 대통령의 대통령도서관 재단에 2,500만 달러에 팔기로 합의했다. 워싱턴DC 당국은 이 부지의 감정가를 1억 1,100만 달러 이상으로 책정했지만, GSA는 매각가가 자체 감정가보다 45% 높고 적법한 절차를 따랐으며 적십자도 계속 입주할 수 있다고 밝혔다. 1913년 의회가 적십자 영구 본부로 지정하고 미 정부가 소유권을 유지하도록 한 이 건물에 대해 적십자는 '협의받지 못했고 매각할 법적 근거가 없다'고 반발했으며(AP, 12월 22일), 트럼프 대통령은 워싱턴포스트와의 통화에서 이 부지를 '웨스트윙 확장' 또는 '도서관 박물관(트럼프 도서관 박물관)'으로 쓰는 방안을 검토 중이라고 말했다. 내년 1월 의회 권력을 넘겨받는 민주당 지도부는 거래를 저지하겠다고 밝혔다(워싱턴포스트·BBC, 12월 22일).","keyPoints":["매각가 2,500만 달러 vs 워싱턴DC 감정가 1억 1,100만 달러 이상 / GSA: 매각가는 자체 감정가보다 45% 높음","GSA는 2005년 통합세출법 제412조를 근거로 제시 / 1913년 제정된 연방법(36 U.S.C. § 300108)은 적십자 본부에 대해 미 정부가 '소유권을 유지해야 한다(shall retain ownership)'고 규정","12월 21일 계약 체결, 90일 안에 거래 종료 예정 / 적십자: 협의받지 못했으며 백악관과 회동 추진"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"워싱턴포스트","date":"2026-12-21","headline":"트럼프 행정부, 적십자 본부를 대통령 도서관 재단에 매각 합의","point":"트럼프 대통령이 임명한 인사들이 이끄는 GSA와 대통령 도서관 재단 간의 비공개 협상 끝에 2,500만 달러에 매각하기로 합의했다고 최초 보도했다. 트럼프 대통령이 해당 부지에 '웨스트윙 확장' 또는 '트럼프 도서관 박물관'을 구상 중이라고 전했다.","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"name":"워싱턴포스트","date":"2026-12-22","headline":"민주당, 트럼프 재단의 적십자 본부 2,500만 달러 거래 저지하겠다고 밝혀","point":"차기 하원 민주당 원내대표 해킴 제프리스가 '트럼프 행정부가 트럼프 가족에게 파는 이른바 매각은 부패한 자기거래의 전형'이라고 비판했고, 차기 법사위원장 제이미 래스킨은 '세출권·감독권·입법권을 모두 동원해 막겠다'고 말했다고 보도했다.","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"name":"CNN","date":"2026-12-22","headline":"민주당 지도부, 적십자 본부 매각 계획 저지 다짐","point":"민주당의 반대를 중심으로 보도하고, 래스킨 의원이 CNN에 출연해 '어느 수준에서도 용납되지 않을 것'이라고 말한 인터뷰와 보수 논평가 스콧 제닝스가 '법원과 의회의 판단을 지켜보겠다'고 말한 내용을 전했다.","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"}]},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"폭스뉴스 (LiveNOW from FOX)","date":"2026-12-22","headline":"트럼프 행정부, 감정가 밑으로 적십자 본부 매각 추진","point":"적십자가 '뜻밖의 소식에 당황했다(caught off guard)'는 입장을 전하면서도, GSA의 '매각가가 자체 감정가보다 45% 높고, GSA는 제412조 권한에 따라 행동했으며 적십자는 계속 건물에 남을 수 있다'는 해명을 함께 실었다.","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"name":"워싱턴이그재미너","date":"2026-12-22","headline":"적십자, 본부 매각 논의에서 협의받지 못했다고 밝혀","point":"적십자가 협의받지 못했고 매각할 '법적 근거가 없다'고 밝힌 데 초점을 맞췄다. 워싱턴포스트가 보도한 '2,500만 달러는 감정가(1억 1,100만 달러)의 25% 미만'이라는 내용도 인용했다.","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"name":"브라이트바트","date":"2026-12-21","headline":"MS NOW 스틸, 적십자 건물을 트럼프 도서관으로 바꾸는 것은 '혐오스러운 일'이라고 비판","point":"MS NOW 공동진행자 마이클 스틸의 '혐오스럽다(abomination)' 발언, 로자 델라우로 의원의 '트럼프가 건물을 훔치고 있다'는 비판 등 진보 진영의 반발을 전하면서, GSA가 '모든 거래에 경쟁 입찰이 필요한 것은 아니다'라고 밝혔다고 덧붙였다.","url":"https://www.beloud.com/news/153623495"}],"note":"12월 22일 오전(미 동부시간)까지 확인된 보수 매체 보도는 거래의 적법성에 관한 GSA 해명과 적십자 측 반발을 전하는 사실 보도 중심이었으며, 거래를 적극 옹호하는 사설·논평은 확인되지 않았습니다."},"reactions":{"left":{"label":"진보 성향·민주당 측 반응","items":[{"who":"해킴 제프리스 (차기 하원 민주당 원내대표)","source":"X 게시물 (워싱턴포스트 인용)","date":"2026-12-22","text":"\"트럼프 행정부가 트럼프 가족에게 파는 이른바 매각은 부패한 자기거래(self-dealing)의 전형입니다. 허용하지 않겠습니다.\""},{"who":"제이미 래스킨 (차기 하원 법사위원장)","source":"CNN","date":"2026-12-22","text":"\"자기 가족과 재단에 2,500만 달러에 팔 수 있다면 25달러에도 팔 수 있다… 법 밖의 일이다… 세출권과 감독권, 입법권을 모두 동원해 막겠다. 어느 수준에서도 용납되지 않을 것이다.\""},{"who":"퍼블릭 시티즌 (시민단체)","source":"성명","date":"2026-12-21","text":"\"불법적인 무입찰·시세 훨씬 이하 이전… 명백히 불법인 거래로, 법원과 의회가 막을 것이다.\""},{"who":"@BrittanyinTexas","source":"X","date":"2026-12-22","text":"트럼프가 미 적십자 본부를 '자기 자신의' 대통령도서관 재단에 단 2,500만 달러에 팔고 있다. 부지는 1억 1,100만 달러 이상의 가치다. 제이미 래스킨은 이것이 불법적이고 위헌적이라고 말한다.","url":"https://x.com/BrittanyinTexas/status/2135359141007048930"},{"who":"@BuckyNoseBest","source":"X","date":"2026-12-22","text":"트럼프 가족이 미국 국민에게서 남북전쟁 기념물을 22센트/달러에 사들이고 있다. 100년 넘게 그곳에 있어온 적십자는 신문을 보고서야 거래 사실을 알았다.","url":"https://x.com/BuckyNoseBest/status/2135358014500876329"}]},"right":{"label":"보수 성향 반응","items":[{"who":"스콧 제닝스 (보수 논평가)","source":"CNN (데일리비스트 인용)","date":"2026-12-22","text":"\"적십자가 그대로 남고 흥미로운 박물관이나 교육재단이 들어온다면, 그게 왜 문제인지 모르겠다.\" \"소송이 되겠지만, 오늘 밤에 사기라고 부르기엔 아직 이른 것 같다.\""},{"who":"마이클 태머로 (GSA 대변인)","source":"워싱턴포스트에 보낸 성명","date":"2026-12-21","text":"\"연방 재산 처분에 관한 모든 관련 법률을 준수했고, 적십자 영구 본부 지위를 보존하는 1913년 법률 조항과 이 재산에 관한 모든 역사적 보호 조치를 그대로 유지한다.\""},{"who":"도널드 트럼프 대통령","source":"워싱턴포스트","date":"2026-12-21","text":"이 부지에 \"웨스트윙 확장\" 또는 \"도서관 박물관(트럼프 도서관 박물관)\"을 고려 중이라고 말함."},{"who":"애덤 킨징거 (전 공화당 하원의원)","source":"X 게시물 (GoMcGillMedia 인용)","date":"2026-12-22","text":"새로 구성되는 민주당 의회에 적십자 본부가 있는 부지 매각을 중단해 달라고 촉구."}],"note":"12월 22일 오전(미 동부시간) 기준, 보수 성향 지지층의 이 거래 지지 공개 게시물은 X에서 확인되지 않음 — 미확인."}},"also":[{"title":"상원, 1조 1,500억 달러 국방수권법(NDAA) 56-42로 부결…65년 연속 통과 기록 깨져","detail":"트럼프 대통령은 12월 21일 트루스소셜에 '이란은 졌고 협상을 원한다. 민주당이 국방수권법을 막아 이란에 희망 증서(Hope Certificate)를 줬다'며 '시간과 생명을 잃게 될 것'이라고 썼다(알자지라·폭스뉴스 12월 21일).","source":"알자지라 · 폭스뉴스 · AP (12월 20~21일)"},{"title":"AI 칩 수출 제한 법안, 하원 331-0 통과…트럼프 서명만 남아","detail":"상원도 주말 회의에서 통과했고, 하원이 331-0으로 가결해 트럼프 대통령 책상으로 넘어갔다(NBC뉴스·허프포스트 12월 21일).","source":"NBC News · HuffPost (12월 21일)"},{"title":"의회, 트럼프의 '엡스타인 파일 공개법' 거부권을 연방의회 역사상 최대 표차로 무효화","detail":"하원 415-5, 상원도 수시간 뒤 뒤따라 무효화. 물러나는 마이크 존슨 하원의장은 CNN에서 '하원의 체면을 지키는 게 맞다고 판단했다'고 말했다(아이리시타임스 12월 21일).","source":"The Irish Times (12월 21일)"},{"title":"스페이스X 주식 2주, 수백만 명 아동의 '트럼프 계좌'에 도착","detail":"스페이스X가 계좌당 1주를 기부하고 일론 머스크가 1주를 더 얹었다. 재무부는 7,000만 개 넘는 계좌가 개설됐고 900만 개 넘게 청구됐다고 밝혔다(AP 12월 21일).","source":"AP (12월 21일)"},{"title":"트럼프, 22일 마러라고에서 이스라엘 새 총리 에이젠콧과 회담","detail":"이란 전쟁, 가자 평화 구상, 레바논·시리아 완충지대, 이스라엘-사우디 관계 정상화가 의제(아이리시타임스 12월 21일).","source":"The Irish Times (12월 21일)"}],"links":[{"outlet":"The Washington Post","title":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"outlet":"The Washington Post","title":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"outlet":"AP","title":"Red Cross says it will meet with White House following report its headquarters will be sold","url":"https://apnews.com/article/trump-library-red-cross-headquarters-sale-27a6939aa3258be9dc492d9846bba645"},{"outlet":"BBC","title":"Democrats vow to block reported sale of American Red Cross HQ to Trump library foundation","url":"https://www.bbc.com/news/articles/ck5yy3p0py7qo"},{"outlet":"CNN","title":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"},{"outlet":"Fox News (LiveNOW from FOX)","title":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"outlet":"Washington Examiner","title":"Red Cross says it was not consulted on reported GSA sale of headquarters","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"outlet":"The Hill","title":"Trump administration moves to sell Red Cross headquarters to presidential library","url":"https://thehill.com/homenews/administration/6296171-trump-library-buys-red-cross-hq/"},{"outlet":"The Daily Beast","title":"Kaitlan Collins Corners Scott Jennings on Trump's Brazen Land Grab","url":"https://www.thedailybeast.com/obsessed/kaitlan-collins-corners-scott-jennings-on-trumps-brazen-land-grab"},{"outlet":"Public Citizen","title":"Selling of Red Cross Building to Trump's Presidential Library 'Patently Illegal'","url":"https://www.citizen.org/news/selling-of-red-cross-building-to-trumps-presidential-library-patently-illegal/"},{"outlet":"Al Jazeera","title":"Trump says Iran given 'hope certificate' after Pentagon funding bill fails","url":"https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails"},{"outlet":"Fox News","title":"Senate's overnight scramble ends with historic Pentagon setback and last-minute wins for Trump","url":"https://www.foxnews.com/politics/senate-overnight-scramble-ends-historic-pentagon-setback-last-minute-wins-trump"},{"outlet":"AP","title":"Defense bill fails to advance despite a 6-decade streak of passage in Congress","url":"https://apnews.com/article/senate-approve-defense-bill-ndaa-iran-war-a05558a7b161da1850f05771858df0cc"},{"outlet":"NBC News","title":"House passes AI chip export restrictions, sending bill to Trump's desk","url":"https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847"},{"outlet":"The Irish Times","title":"US House speaker Mike Johnson defends decision to override Trump veto of Epstein files","url":"https://www.irishtimes.com/world/us/2026/12/21/us-house-speaker-mike-johnson-defends-decision-to-override-trump-veto-of-epstein-files/"},{"outlet":"AP","title":"2 SpaceX shares arrive in millions of Trump Accounts for children","url":"https://apnews.com/article/trump-accounts-spacex-61b3e0651c152c93bdcd662261932d46"}]},"en":{"headline":"Trump administration agrees to sell Red Cross headquarters block to his library foundation for $25M — Democrats vow to block","summary":"The Washington Post reported on Dec. 21 that the General Services Administration (GSA) agreed to sell a three-building complex on a full city block near the White House, home to the American Red Cross headquarters, to President Donald Trump's presidential library foundation for $25 million; the District assesses the property at more than $111 million, while the GSA says the price was 45% higher than its appraisal and that the sale followed applicable laws. The Red Cross, whose site Congress designated in 1913 as its permanent headquarters with the U.S. government retaining ownership, said it was not consulted and sees 'no legal basis' for the sale (AP, Dec. 22). Trump told The Washington Post he is considering 'an expansion of the West Wing' or 'a library museum, the Trump library museum,' and incoming Democratic leaders vowed to block the deal once they take control of Congress in January (The Washington Post and BBC, Dec. 22).","keyPoints":["Sale price $25 million vs. D.C. assessed value of more than $111 million; GSA says the price was 45% above its own appraisal","GSA cites Section 412 of the Consolidated Appropriations Act of 2005; 36 U.S.C. § 300108 says the U.S. government 'shall retain ownership' of the Red Cross headquarters","Deal signed Dec. 21, closing expected in 90 days; Red Cross says it was not consulted and is seeking a meeting with the White House"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"The Washington Post","date":"2026-12-21","headline":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","point":"Broke the story: the GSA agreed to sell the city block for $25 million after closed-door negotiations between an agency run by Trump's appointees and the president's library foundation, and reported that Trump is considering 'an expansion of the West Wing' or 'a library museum, the Trump library museum' there.","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"name":"The Washington Post","date":"2026-12-22","headline":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","point":"Quoted incoming House Minority Leader Hakeem Jeffries calling it 'the classic definition of corrupt self-dealing' and incoming Judiciary Chairman Jamie Raskin saying Democrats will use 'the appropriations power, the oversight power, and our lawmaking power' to shut it down.","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"name":"CNN","date":"2026-12-22","headline":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","point":"Focused on Democratic opposition; also aired a CNN interview in which Raskin said 'It will not stand at any level' and conservative commentator Scott Jennings said he would wait to see what 'the courts and the Congress' have to say.","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"}]},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Fox News (LiveNOW from FOX)","date":"2026-12-22","headline":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","point":"Reported the deal and the Red Cross saying it was 'caught off guard,' while carrying the GSA's response that the $25 million price was 45% higher than the property's appraised value, that GSA acted under Section 412 authority, and that the Red Cross would still be allowed to remain on the property.","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"name":"Washington Examiner","date":"2026-12-22","headline":"Red Cross says it was not consulted on reported GSA sale of headquarters","point":"Led with the Red Cross's statement that it was not informed and sees 'no legal basis' for the sale, citing The Washington Post's report that the $25 million price is less than 25% of the property's assessed value.","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"name":"Breitbart","date":"2026-12-21","headline":"MS NOW's Steele: Turning Red Cross Building into Library for Trump an 'Abomination'","point":"Covered liberal criticism of the deal, including MS NOW co-host Michael Steele calling it an 'abomination' and Rep. Rosa DeLauro (D-Conn.) saying Trump is 'stealing' the building, while noting the GSA's statement that competitive bidding is not required for every transaction.","url":"https://www.beloud.com/news/153623495"}],"note":"As of the morning of Dec. 22 (ET), the right-leaning coverage reviewed was mainly factual reporting on the GSA's legal defense and the Red Cross's objection; no editorials actively defending the deal were identified."},"reactions":{"left":{"label":"Progressive-leaning and Democratic reactions","items":[{"who":"Rep. Hakeem Jeffries (incoming House Speaker)","source":"X post (via The Washington Post)","date":"2026-12-22","text":"\"The so-called sale by the Trump administration to the Trump family is the classic definition of corrupt self-dealing. We will not let it stand.\""},{"who":"Rep. Jamie Raskin (incoming House Judiciary chair)","source":"CNN","date":"2026-12-22","text":"\"If he can sell it to his own family and foundation for $25 million, he can sell it to his own family and foundation for $25. It's outside of the law... We're going to use the appropriations power, the oversight power, and our lawmaking power to shut this down. It will not stand at any level.\""},{"who":"Public Citizen (advocacy group)","source":"Statement","date":"2026-12-21","text":"\"An illegal, no-bid, far-below-market transfer to the Trump Presidential Library Foundation... a patently illegal transaction that will be blocked by the courts and Congress.\""},{"who":"@BrittanyinTexas","source":"X","date":"2026-12-22","text":"Trump is selling the American Red Cross HQ to HIS OWN PRESIDENTIAL LIBRARY FOUNDATION for just $25M. The property is worth more than $111M. Jamie Raskin says this is ILLEGAL AND UNCONSTITUTIONAL.","url":"https://x.com/BrittanyinTexas/status/2135359141007048930"},{"who":"@BuckyNoseBest","source":"X","date":"2026-12-22","text":"The Trump family is buying a Civil War memorial from the American people for 22 cents on the dollar and the Red Cross, which has called it home for more than a century, had to read about the deal in the newspaper.","url":"https://x.com/BuckyNoseBest/status/2135358014500876329"}]},"right":{"label":"Conservative-leaning reactions","items":[{"who":"Scott Jennings (conservative commentator)","source":"CNN (via The Daily Beast)","date":"2026-12-22","text":"\"If the Red Cross gets to stay and some interesting museum or educational foundation goes in there, I don't know why that would be a problem.\" He also said, \"It sounds like there's going to be litigation... To call it fraudulent tonight might be a little soon.\""},{"who":"Michael Tammero (GSA spokesperson)","source":"Statement to The Washington Post","date":"2026-12-21","text":"The sale \"followed all applicable laws governing federal property disposal, retained the preexisting 1913 statute that preserves the facility as the permanent headquarters of the American Red Cross, and leaves in force all historic protections associated with this property.\""},{"who":"President Donald Trump","source":"The Washington Post","date":"2026-12-21","text":"Said he is considering \"an expansion of the West Wing\" or a \"library museum, the Trump library museum\" for the complex."},{"who":"Adam Kinzinger (former Republican congressman)","source":"X post (via GoMcGillMedia)","date":"2026-12-22","text":"Urged the incoming Democratic Congress to stop the sale of the city block where the Red Cross headquarters sits."}],"note":"No clearly supportive public posts from right-leaning supporters on this deal were identified on X as of Dec. 22 morning (ET) — marked unverified."}},"also":[{"title":"Senate blocks $1.15T NDAA in 56-42 vote, ending 65-year streak","detail":"Trump wrote on Truth Social on Dec. 21 that Iran was 'losing badly and desperate to surrender, or make a deal, and the Democrats have just given them a Hope Certificate by, incredibly, blocking the annual Defense Authorization Bill... This move will cost us time and lives' (Al Jazeera, Fox News; Dec. 21).","source":"Al Jazeera · Fox News · AP (Dec. 20-21)"},{"title":"House passes AI chip export limits 331-0, sending bill to Trump's desk","detail":"The Senate passed the narrower bill in a rare weekend session; the House followed 331-0, so it now goes to President Trump for his signature (NBC News, HuffPost; Dec. 21).","source":"NBC News · HuffPost (Dec. 21)"},{"title":"Congress overrides Trump's veto of Epstein Files Transparency Act","detail":"The House voted 415-5 and the Senate followed hours later — the biggest veto override vote in congressional history. Outgoing Speaker Mike Johnson defended the override on CNN (The Irish Times, Dec. 21).","source":"The Irish Times (Dec. 21)"},{"title":"Two SpaceX shares arrive in millions of Trump Accounts for children","detail":"SpaceX donated one share to each account and CEO Elon Musk matched it. Treasury Secretary Scott Bessent said more than 70 million accounts have been set up and more than 9 million claimed (AP, Dec. 21).","source":"AP (Dec. 21)"},{"title":"Trump to meet Israel's new PM Gadi Eisenkot at Mar-a-Lago on Tuesday","detail":"Agenda includes the war with Iran, the Gaza peace plan, Israel's buffer zones in Lebanon and Syria, and Israel-Saudi normalization (The Irish Times, Dec. 21).","source":"The Irish Times (Dec. 21)"}],"links":[{"outlet":"The Washington Post","title":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"outlet":"The Washington Post","title":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"outlet":"AP","title":"Red Cross says it will meet with White House following report its headquarters will be sold","url":"https://apnews.com/article/trump-library-red-cross-headquarters-sale-27a6939aa3258be9dc492d9846bba645"},{"outlet":"BBC","title":"Democrats vow to block reported sale of American Red Cross HQ to Trump library foundation","url":"https://www.bbc.com/news/articles/ck5yy3p0py7qo"},{"outlet":"CNN","title":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"},{"outlet":"Fox News (LiveNOW from FOX)","title":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"outlet":"Washington Examiner","title":"Red Cross says it was not consulted on reported GSA sale of headquarters","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"outlet":"The Hill","title":"Trump administration moves to sell Red Cross headquarters to presidential library","url":"https://thehill.com/homenews/administration/6296171-trump-library-buys-red-cross-hq/"},{"outlet":"The Daily Beast","title":"Kaitlan Collins Corners Scott Jennings on Trump's Brazen Land Grab","url":"https://www.thedailybeast.com/obsessed/kaitlan-collins-corners-scott-jennings-on-trumps-brazen-land-grab"},{"outlet":"Public Citizen","title":"Selling of Red Cross Building to Trump's Presidential Library 'Patently Illegal'","url":"https://www.citizen.org/news/selling-of-red-cross-building-to-trumps-presidential-library-patently-illegal/"},{"outlet":"Al Jazeera","title":"Trump says Iran given 'hope certificate' after Pentagon funding bill fails","url":"https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails"},{"outlet":"Fox News","title":"Senate's overnight scramble ends with historic Pentagon setback and last-minute wins for Trump","url":"https://www.foxnews.com/politics/senate-overnight-scramble-ends-historic-pentagon-setback-last-minute-wins-trump"},{"outlet":"AP","title":"Defense bill fails to advance despite a 6-decade streak of passage in Congress","url":"https://apnews.com/article/senate-approve-defense-bill-ndaa-iran-war-a05558a7b161da1850f05771858df0cc"},{"outlet":"NBC News","title":"House passes AI chip export restrictions, sending bill to Trump's desk","url":"https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847"},{"outlet":"The Irish Times","title":"US House speaker Mike Johnson defends decision to override Trump veto of Epstein files","url":"https://www.irishtimes.com/world/us/2026/12/21/us-house-speaker-mike-johnson-defends-decision-to-override-trump-veto-of-epstein-files/"},{"outlet":"AP","title":"2 SpaceX shares arrive in millions of Trump Accounts for children","url":"https://apnews.com/article/trump-accounts-spacex-61b3e0651c152c93bdcd662261932d46"}]}}}};
  var FALLBACK_DEFAULT_DATE = '2026-12-22';

  var CHATGPT_URL = 'https://chatgpt.com/';
  var GEMINI_URL = 'https://gemini.google.com/app';

  /* ============================================================
   *  UI strings
   * ============================================================ */
  var UI = {
    ko: {
      updated: '최근 업데이트',
      summary: '핵심 팩트 요약',
      left: '진보·좌파 측 보도',
      right: '보수·우파 측 보도',
      reactions: '지지층 · 여론 반응',
      reactLeft: '진보 성향 지지층 반응',
      reactRight: '보수 성향 지지층 반응',
      also: '다른 주요 소식',
      links: '참고 기사 출처',
      source: '출처',
      noDay: '이 날짜의 소식이 아직 정리되지 않았습니다.',
      noUs: '이 날짜의 미국 소식은 아직 정리되지 않았습니다.',
      listTitle: '저장된 분석',
      listCount: '건',
      keyword: '키워드',
      url: '기사 링크',
      qEmpty: '키워드나 기사 링크를 입력해 주세요.',
      qLong: '너무 깁니다. 500자 이내로 입력해 주세요.',
      viewArticle: '원문 기사 보기 ↗',
      viewSource: '출처 보기 ↗'
    },
    en: {
      updated: 'Updated',
      summary: 'Key facts',
      left: 'Left / progressive coverage',
      right: 'Right / conservative coverage',
      reactions: 'Reactions across camps',
      reactLeft: 'Progressive-leaning reactions',
      reactRight: 'Conservative-leaning reactions',
      also: 'Other top stories today',
      links: 'Sources',
      source: 'Source',
      noDay: 'No edition is available for this date yet.',
      noUs: 'No U.S. edition is available for this date yet.',
      viewArticle: 'Read the original article ↗',
      viewSource: 'View source ↗'
    }
  };

  /* ============================================================
   *  State
   * ============================================================ */
  var state = { tab: 'kr', lang: 'ko', date: null, openLookupId: null, aiBusy: false };
  var baseEditions = {};
  var cachedDays = {};
  var lookups = [];
  var dates = [];
  var aiConfig = null;
  var toastTimer = null;

  /* ============================================================
   *  Small helpers
   * ============================================================ */
  function $(id){ return document.getElementById(id); }

  function el(tag, cls, text){
    var n = document.createElement(tag);
    if (cls) {
      var parts = String(cls).split(' ');
      for (var i = 0; i < parts.length; i++) if (parts[i]) n.classList.add(parts[i]);
    }
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }

  function put(parent, tag, cls, text){
    var n = el(tag, cls, text);
    parent.appendChild(n);
    return n;
  }

  function clear(node){
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function readJSON(key){
    try {
      var s = localStorage.getItem(key);
      return s ? JSON.parse(s) : null;
    } catch (e) { return null; }
  }

  function writeRaw(key, value){
    try { localStorage.setItem(key, value); return true; } catch (e) { return false; }
  }

  function keysByPrefix(prefix){
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) out.push(k);
      }
    } catch (e) {}
    return out;
  }

  function pad2(n){ return (n < 10 ? '0' : '') + n; }

  function todayStr(){
    var d = new Date();
    return String(d.getFullYear()) + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function nowStamp(){
    var d = new Date();
    return todayStr() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function normQuery(raw){
    return String(raw == null ? '' : raw).trim().replace(/\s+/g, ' ');
  }

  function detectKind(q){
    if (/^https?:\/\//i.test(q)) return 'url';
    if (/^www\./i.test(q)) return 'url';
    if (/https?:\/\//i.test(q)) return 'url';
    return 'keyword';
  }

  function safeUrl(u){
    if (!u) return '';
    var s = String(u).trim();
    if (/^https?:\/\//i.test(s)) return s;
    if (/^www\./i.test(s)) return 'https://' + s;
    return '';
  }

  function on(id, ev, fn){
    var n = $(id);
    if (n && n.addEventListener) n.addEventListener(ev, fn);
  }

  function toast(msg){
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.classList.remove('is-on'); }, 3400);
  }

  /* ============================================================
   *  Editions (data/editions.json + inline fallback + local edits)
   * ============================================================ */
  function loadStored(){
    baseEditions = {};
    var fa = FALLBACK_EDITIONS || {};
    for (var k in fa) if (Object.prototype.hasOwnProperty.call(fa, k)) baseEditions[k] = fa[k];

    cachedDays = {};
    var dks = keysByPrefix(DAY_PREFIX);
    for (var i = 0; i < dks.length; i++) {
      var d = dks[i].slice(DAY_PREFIX.length);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
      var o = readJSON(dks[i]);
      if (o && typeof o === 'object') cachedDays[d] = o;
    }

    lookups = [];
    var arr = readJSON(LOOKUPS_KEY);
    if (arr && typeof arr === 'object' && arr.length) {
      for (var j = 0; j < arr.length; j++) if (arr[j] && typeof arr[j] === 'object') lookups.push(arr[j]);
    }
    sortLookups();

    state.date = null;
    rebuildDates();

    var sl = null, st = null;
    try { sl = localStorage.getItem(LANG_KEY); } catch (e1) {}
    state.lang = sl === 'en' ? 'en' : 'ko';
    try { st = localStorage.getItem(TAB_KEY); } catch (e2) {}
    state.tab = (st === 'us' || st === 'lookup') ? st : 'kr';
    state.openLookupId = null;

    loadAiConfig();
  }

  function rebuildDates(){
    var seen = {}, out = [];
    var k;
    for (k in baseEditions) if (Object.prototype.hasOwnProperty.call(baseEditions, k) && !seen[k]) { seen[k] = 1; out.push(k); }
    for (k in cachedDays) if (Object.prototype.hasOwnProperty.call(cachedDays, k) && !seen[k]) { seen[k] = 1; out.push(k); }
    out.sort();
    dates = out.length ? out : [FALLBACK_DEFAULT_DATE];
    if (!state.date || dates.indexOf(state.date) < 0) state.date = dates[dates.length - 1];
  }

  function fetchEditions(){
    if (typeof fetch !== 'function') return Promise.resolve(false);
    return fetch('data/editions.json', { cache: 'no-cache' })
      .then(function(res){
        if (!res || !res.ok) throw new Error('http ' + (res ? res.status : '?'));
        return res.json();
      })
      .then(function(data){
        if (data && data.editions && typeof data.editions === 'object') {
          var added = false;
          for (var k in data.editions) {
            if (Object.prototype.hasOwnProperty.call(data.editions, k) && data.editions[k]) {
              baseEditions[k] = data.editions[k];
              added = true;
            }
          }
          if (added) rebuildDates();
          return added;
        }
        return false;
      })
      .catch(function(){ return false; });
  }

  function getDay(date){
    var base = baseEditions[date] || null;
    var sav = cachedDays[date] || null;
    if (!base && !sav) return null;
    if (!sav) return base;
    if (!base) return sav;
    return { date: date, kr: sav.kr || base.kr, us: sav.us || base.us };
  }

  function saveDayOverride(date, patch){
    var cur = cachedDays[date] || {};
    var next = { date: date };
    if (patch.kr || cur.kr) next.kr = patch.kr || cur.kr;
    if (patch.us || cur.us) next.us = patch.us || cur.us;
    cachedDays[date] = next;
    writeRaw(DAY_PREFIX + date, JSON.stringify(next));
    rebuildDates();
  }

  function pickKR(leader){
    if (!leader) return null;
    return { content: leader, lang: 'ko', updatedAt: leader.updatedAt || '' };
  }

  function pickUS(us){
    if (!us) return null;
    if (us.ko || us.en) {
      if (state.lang === 'en' && us.en) return { content: us.en, lang: 'en', updatedAt: us.updatedAt || us.en.updatedAt || '' };
      if (us.ko) return { content: us.ko, lang: 'ko', updatedAt: us.updatedAt || us.ko.updatedAt || '' };
      return { content: us.en, lang: 'en', updatedAt: us.updatedAt || us.en.updatedAt || '' };
    }
    return { content: us, lang: state.lang === 'en' ? 'en' : 'ko', updatedAt: us.updatedAt || '' };
  }

  function pickLookup(lk){
    if (!lk) return null;
    if (state.lang === 'en' && lk.en) return { content: lk.en, lang: 'en' };
    if (lk.ko) return { content: lk.ko, lang: 'ko' };
    if (lk.en) return { content: lk.en, lang: 'en' };
    return { content: lk, lang: 'ko' };
  }

  function getOpenLookup(){
    if (!state.openLookupId) return null;
    for (var i = 0; i < lookups.length; i++) {
      if (String(lookups[i].id) === String(state.openLookupId)) return lookups[i];
    }
    return null;
  }

  function langAvailable(){
    if (state.tab === 'us') {
      var d = getDay(state.date);
      return !!(d && d.us && d.us.en && d.us.ko);
    }
    if (state.tab === 'lookup') {
      var lk = getOpenLookup();
      return !!(lk && lk.en && lk.ko);
    }
    return false;
  }

  function sortLookups(){
    lookups.sort(function(x, y){
      var kx = String((x && (x.updatedAt || x.date)) || '');
      var ky = String((y && (y.updatedAt || y.date)) || '');
      if (kx !== ky) return kx < ky ? 1 : -1;
      return String(x.id) < String(y.id) ? -1 : 1;
    });
  }

  function saveLookups(){
    sortLookups();
    writeRaw(LOOKUPS_KEY, JSON.stringify(lookups));
  }

  function slugify(q){
    var s = String(q || '').toLowerCase();
    s = s.replace(/^https?:\/\//, '').replace(/^www\./, '');
    s = s.replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-+|-+$/g, '');
    if (s.length > 48) s = s.slice(0, 48).replace(/-+$/g, '');
    return s || 'q';
  }

  function makeLookupId(q){
    return todayStr() + '-' + slugify(q);
  }

  /* ============================================================
   *  Rendering
   * ============================================================ */
  function externalLink(href, text, cls){
    var a = el('a', cls, text);
    a.setAttribute('href', href);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
    return a;
  }

  function renderEdition(container, c, u){
    if (!c) return;
    if (c.summary || (c.keyPoints && c.keyPoints.length)) {
      var sum = el('section', 'card section');
      put(sum, 'h2', 'card-h', u.summary);
      if (c.summary) put(sum, 'p', 'summary', c.summary);
      if (c.keyPoints && c.keyPoints.length) {
        var pts = put(sum, 'ul', 'points');
        for (var i = 0; i < c.keyPoints.length; i++) put(pts, 'li', null, c.keyPoints[i]);
      }
      container.appendChild(sum);
    }

    if (c.left || c.right) {
      container.appendChild(renderSides(c, u, 'outlets'));
    }

    if (c.reactions && (c.reactions.left || c.reactions.right)) {
      put(container, 'h2', 'block-h', u.reactions);
      container.appendChild(renderSides(c.reactions, u, 'reactions'));
    }

    if (c.also && c.also.length) {
      var also = el('section', 'card section');
      put(also, 'h2', 'card-h', u.also);
      var aul = put(also, 'ul', 'also-list');
      for (var j = 0; j < c.also.length; j++) {
        var a = c.also[j] || {};
        var ali = put(aul, 'li', 'also-item');
        put(ali, 'div', 'also-title', a.title || '');
        if (a.detail) put(ali, 'p', 'also-detail', a.detail);
        if (a.source) put(ali, 'div', 'also-src', u.source + ': ' + a.source);
      }
      container.appendChild(also);
    }

    if (c.links && c.links.length) {
      var links = el('section', 'card section');
      put(links, 'h2', 'card-h', u.links);
      var lul = put(links, 'ul', 'links-list');
      for (var m = 0; m < c.links.length; m++) {
        var L = c.links[m] || {};
        var lli = put(lul, 'li', 'link-item');
        put(lli, 'span', 'link-outlet', L.outlet || '');
        var lu = safeUrl(L.url);
        if (lu) {
          lli.appendChild(externalLink(lu, L.title || lu, 'link-title link-a'));
        } else {
          put(lli, 'span', 'link-title', L.title || '');
        }
      }
      container.appendChild(links);
    }
  }

  function renderSides(obj, u, kind){
    var duo = el('div', 'duo');
    duo.appendChild(renderSideCard(obj.left, 'left', u, kind, kind === 'outlets' ? u.left : u.reactLeft));
    duo.appendChild(renderSideCard(obj.right, 'right', u, kind, kind === 'outlets' ? u.right : u.reactRight));
    return duo;
  }

  function renderSideCard(side, sideCls, u, kind, defaultLabel){
    var card = el('section', 'card side side-' + sideCls);
    put(card, 'div', 'side-tag', (side && side.label) || defaultLabel);

    if (kind === 'outlets') {
      var list = (side && side.outlets) || [];
      var ul = put(card, 'ul', 'outlets');
      for (var i = 0; i < list.length; i++) {
        var o = list[i] || {};
        var li = put(ul, 'li', 'outlet');
        var head = put(li, 'div', 'outlet-head');
        put(head, 'span', 'outlet-name', o.name || '미확인');
        if (o.date) put(head, 'span', 'outlet-date', o.date);
        if (o.headline) put(li, 'div', 'outlet-headline', o.headline);
        if (o.point) put(li, 'p', 'outlet-point', o.point);
        var ou = safeUrl(o.url);
        if (ou) li.appendChild(externalLink(ou, o.name ? (o.name + ' ' + u.viewArticle) : u.viewArticle, 'src-link'));
      }
    } else {
      var items = (side && side.items) || [];
      var rul = put(card, 'ul', 'reactions');
      for (var j = 0; j < items.length; j++) {
        var r = items[j] || {};
        var rli = put(rul, 'li', 'reaction');
        var who = put(rli, 'div', 'who-row');
        put(who, 'span', 'who', r.who || '미확인');
        var meta = [];
        if (r.source) meta.push(r.source);
        if (r.date) meta.push(r.date);
        if (meta.length) put(who, 'span', 'who-meta', meta.join(' · '));
        put(rli, 'p', 'reaction-text', r.text || '');
        var ru = safeUrl(r.url);
        if (ru) rli.appendChild(externalLink(ru, u.viewSource, 'src-link'));
      }
    }

    if (side && side.note) put(card, 'p', 'side-note', side.note);
    return card;
  }

  function renderDay(){
    $('dayView').hidden = false;
    $('lookupView').hidden = true;

    var body = $('dayBody');
    clear(body);

    var day = getDay(state.date);
    var leader = day ? day[state.tab] : null;
    var picked = state.tab === 'us' ? pickUS(leader) : pickKR(leader);

    if (!picked || !picked.content) {
      $('dayUpdated').textContent = '';
      $('dayHeadline').textContent = state.tab === 'us' ? UI.ko.noUs : UI.ko.noDay;
      put(body, 'p', 'empty-note', state.tab === 'us' ? UI.ko.noUs : UI.ko.noDay);
      return;
    }

    var c = picked.content;
    var u = UI[picked.lang] || UI.ko;
    $('dayUpdated').textContent = u.updated + ': ' + (picked.updatedAt || '미확인');
    $('dayHeadline').textContent = c.headline || '';
    renderEdition(body, c, u);
  }

  function renderLookupList(){
    var list = $('lookupList');
    clear(list);
    $('lookupCount').textContent = lookups.length ? (lookups.length + UI.ko.listCount) : '';
    $('lookupEmpty').hidden = lookups.length > 0;

    for (var i = 0; i < lookups.length; i++) {
      (function(lk){
        var pk = pickLookup(lk);
        var item = el('button', 'lk-item');
        item.setAttribute('type', 'button');
        item.setAttribute('data-lookup-id', String(lk.id || ''));
        var top = put(item, 'div', 'lk-top');
        put(top, 'span', 'lk-badge', lk.kind === 'url' ? UI.ko.url : UI.ko.keyword);
        if (lk.date) put(top, 'span', 'lk-badge', lk.date);
        if (lk.en && lk.ko) put(top, 'span', 'lk-badge', '한글 · EN');
        var title = (pk && pk.content && pk.content.headline) || lk.title || lk.query || '분석';
        put(item, 'div', 'lk-title', title);
        var meta = [];
        if (lk.query) meta.push('요청: ' + lk.query);
        if (lk.updatedAt) meta.push('업데이트 ' + lk.updatedAt);
        if (meta.length) put(item, 'div', 'lk-meta', meta.join(' · '));
        item.addEventListener('click', function(){ openLookup(lk.id); });
        list.appendChild(item);
      })(lookups[i]);
    }
  }

  function renderLookup(){
    $('dayView').hidden = true;
    $('lookupView').hidden = false;

    var lk = getOpenLookup();
    if (lk) {
      $('lookupListWrap').hidden = true;
      $('lookupDetail').hidden = false;

      var pk = pickLookup(lk);
      var c = pk.content || {};
      var u = UI[pk.lang] || UI.ko;
      $('lookupUpdated').textContent = u.updated + ': ' + (lk.updatedAt || '미확인');
      $('lookupHeadline').textContent = c.headline || lk.title || lk.query || '분석';
      var body = $('lookupBody');
      clear(body);
      renderEdition(body, c, u);
    } else {
      $('lookupListWrap').hidden = false;
      $('lookupDetail').hidden = true;
      renderLookupList();
    }
  }

  function render(){
    $('dateLabel').textContent = state.date || FALLBACK_DEFAULT_DATE;
    var di = dates.indexOf(state.date);
    $('datePrev').disabled = (di <= 0);
    $('dateNext').disabled = (di < 0 || di >= dates.length - 1);
    $('dateRow').hidden = (state.tab === 'lookup');
    if ($('dateMeta')) $('dateMeta').textContent = (di >= 0 ? ((di + 1) + ' / ' + dates.length) : '');

    var tabs = { kr: 'tabKr', us: 'tabUs', lookup: 'tabLookup' };
    for (var t in tabs) {
      if (!Object.prototype.hasOwnProperty.call(tabs, t)) continue;
      var node = $(tabs[t]);
      if (!node) continue;
      var isOn = (state.tab === t);
      node.classList.toggle('is-on', isOn);
      node.setAttribute('aria-selected', isOn ? 'true' : 'false');
    }

    var la = langAvailable();
    $('langSeg').hidden = !la;
    $('langKo').classList.toggle('is-on', state.lang === 'ko');
    $('langEn').classList.toggle('is-on', state.lang === 'en');

    if (state.tab === 'lookup') renderLookup();
    else renderDay();
  }

  /* ============================================================
   *  Navigation actions
   * ============================================================ */
  function hideUpdatePanels(){
    var dp = $('dayUpdatePanel');
    if (dp) dp.hidden = true;
    var lp = $('lookupUpdatePanel');
    if (lp) lp.hidden = true;
    setUpdStatus('dayUpdateStatus', '', '');
    setUpdStatus('lookupUpdateStatus', '', '');
  }

  function setTab(tab){
    state.tab = tab;
    state.openLookupId = null;
    writeRaw(TAB_KEY, tab);
    hideUpdatePanels();
    setResultBox('qResult', '', '');
    setQMsg('', false);
    render();
  }

  function setLang(l){
    state.lang = (l === 'en') ? 'en' : 'ko';
    writeRaw(LANG_KEY, state.lang);
    render();
  }

  function stepDate(delta){
    var i = dates.indexOf(state.date) + delta;
    if (i < 0 || i >= dates.length) return;
    state.date = dates[i];
    hideUpdatePanels();
    render();
  }

  function openLookup(id){
    state.openLookupId = id;
    hideUpdatePanels();
    fillUpdateActions($('lookupUpdateActions'), lookupTaskPrompt, runLookupUpdate);
    render();
  }

  /* ============================================================
   *  Update panels + zero-key copy flows
   * ============================================================ */
  function setQMsg(text, isErr){
    var m = $('qMsg');
    if (!m) return;
    m.textContent = text || '';
    m.classList.toggle('is-err', !!isErr);
    m.classList.toggle('is-ok', !isErr && !!text);
  }

  function setResultBox(id, text, kind){
    var n = $(id);
    if (!n) return;
    n.textContent = text || '';
    n.className = 'ai-result' + (kind ? ' is-' + kind : '');
    n.hidden = !text;
  }

  function setUpdStatus(id, text, kind){
    var n = $(id);
    if (!n) return;
    n.textContent = text || '';
    n.className = 'update-status' + (kind ? ' is-' + kind : '');
  }

  function fillUpdateActions(box, taskFn, runFn){
    if (!box) return;
    clear(box);
    var cfg = aiConfig || defaultAiConfig();
    if (hasUsableKey(cfg)) {
      var b = el('button', 'btn-primary btn-sm', '✨ ' + providerLabel(cfg) + '로 지금 업데이트');
      b.setAttribute('type', 'button');
      b.addEventListener('click', runFn);
      box.appendChild(b);
    } else {
      var s = el('button', 'btn-ghost btn-sm', '⚙️ AI 키 연결하기');
      s.setAttribute('type', 'button');
      s.addEventListener('click', openAiModal);
      box.appendChild(s);
    }
    var b1 = el('button', 'btn-ghost btn-sm', '📋 질문 복사 + ChatGPT 열기');
    b1.setAttribute('type', 'button');
    b1.addEventListener('click', function(){ var t = taskFn(); if (t) openWithCopy(t, 'chatgpt', null); });
    box.appendChild(b1);
    var b2 = el('button', 'btn-ghost btn-sm', '📋 질문 복사 + Gemini 열기');
    b2.setAttribute('type', 'button');
    b2.addEventListener('click', function(){ var t = taskFn(); if (t) openWithCopy(t, 'gemini', null); });
    box.appendChild(b2);
  }

  function toggleDayUpdatePanel(){
    var p = $('dayUpdatePanel');
    if (!p) return;
    if (p.hidden) {
      p.hidden = false;
      setUpdStatus('dayUpdateStatus', '', '');
      fillUpdateActions($('dayUpdateActions'), dayTaskPrompt, runDayUpdate);
    } else {
      p.hidden = true;
    }
  }

  function toggleLookupUpdatePanel(){
    var p = $('lookupUpdatePanel');
    if (!p) return;
    if (p.hidden) {
      p.hidden = false;
      setUpdStatus('lookupUpdateStatus', '', '');
      fillUpdateActions($('lookupUpdateActions'), lookupTaskPrompt, runLookupUpdate);
    } else {
      p.hidden = true;
    }
  }

  function dayFullPrompt(){
    return dayTaskPrompt();
  }

  function dayTaskPrompt(){
    var tab = state.tab === 'us' ? 'us' : 'kr';
    var day = getDay(state.date);
    var leader = day ? day[tab] : null;
    var picked = tab === 'us' ? pickUS(leader) : pickKR(leader);
    var headline = (picked && picked.content && picked.content.headline) || '';
    return NEUTRAL_RULES + '\n\n[요청 작업]\n' + buildDayPrompt(tab, state.date, headline);
  }

  function lookupTaskPrompt(){
    var lk = getOpenLookup();
    if (lk) return NEUTRAL_RULES + '\n\n[요청 작업]\n' + buildLookupPrompt(lk.query, lk.kind);
    var q = $('qInput') ? normQuery($('qInput').value) : '';
    if (!q) return '';
    return NEUTRAL_RULES + '\n\n[요청 작업]\n' + buildLookupPrompt(q, detectKind(q));
  }

  function copyTextSync(text){
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.left = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return !!ok;
    } catch (e2) { return false; }
  }

  function openWithCopy(text, which, onDone){
    var url = which === 'chatgpt' ? CHATGPT_URL : GEMINI_URL;
    var label = which === 'chatgpt' ? 'ChatGPT' : 'Gemini';
    var finished = false;
    function finish(ok){
      if (finished) return;
      finished = true;
      try { window.open(url, '_blank', 'noopener'); } catch (e) {}
      toast(ok ? ('질문을 복사했습니다 — ' + label + '에 붙여넣고 전송하세요') : '복사가 막혔습니다 — 한 번 더 눌러 주세요');
      if (typeof onDone === 'function') onDone(ok);
    }
    if (copyTextSync(text)) { finish(true); return; }
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function(){ finish(true); }, function(){ finish(false); });
    } else {
      finish(false);
    }
  }

  function lookupCopyTo(which){
    var q = normQuery($('qInput').value);
    if (!q) { setQMsg(UI.ko.qEmpty, true); return; }
    if (q.length > 500) { setQMsg(UI.ko.qLong, true); return; }
    var kind = detectKind(q);
    var full = NEUTRAL_RULES + '\n\n[요청 작업]\n' + buildLookupPrompt(q, kind);
    openWithCopy(full, which, function(ok){
      if (ok) {
        setQMsg('질문을 복사했습니다 — 열린 ' + (which === 'chatgpt' ? 'ChatGPT' : 'Gemini') + '에 붙여넣고 전송하세요. 같은 질문을 이 페이지에서 바로 받으려면 ⚙️ AI 설정에서 API 키를 연결하세요.', false);
      } else {
        setQMsg('클립보드 복사가 차단되었습니다. 브라우저 권한을 확인한 뒤 다시 눌러 주세요.', true);
      }
    });
  }

  /* ============================================================
   *  BYOK AI configuration (localStorage only)
   * ============================================================ */
  function defaultAiConfig(){
    return {
      provider: 'gemini',
      geminiKey: '',
      geminiModel: 'gemini-2.5-flash',
      geminiSearch: true,
      openaiKey: '',
      openaiModel: 'gpt-4o-mini'
    };
  }

  function loadAiConfig(){
    var c = readJSON(AI_CONFIG_KEY);
    var d = defaultAiConfig();
    if (c && typeof c === 'object') {
      d.provider = c.provider === 'openai' ? 'openai' : 'gemini';
      d.geminiKey = typeof c.geminiKey === 'string' ? c.geminiKey : '';
      d.geminiModel = (typeof c.geminiModel === 'string' && c.geminiModel.trim()) ? c.geminiModel.trim() : 'gemini-2.5-flash';
      d.geminiSearch = c.geminiSearch !== false;
      d.openaiKey = typeof c.openaiKey === 'string' ? c.openaiKey : '';
      d.openaiModel = (typeof c.openaiModel === 'string' && c.openaiModel.trim()) ? c.openaiModel.trim() : 'gpt-4o-mini';
    }
    aiConfig = d;
    updateAiBadge();
    return d;
  }

  function hasUsableKey(c){
    if (!c) return false;
    return c.provider === 'openai' ? !!(c.openaiKey && String(c.openaiKey).trim()) : !!(c.geminiKey && String(c.geminiKey).trim());
  }

  function providerLabel(c){
    return (c && c.provider === 'openai') ? 'OpenAI' : 'Gemini';
  }

  function modelLabel(c){
    return (c && c.provider === 'openai') ? (c.openaiModel || 'gpt-4o-mini') : (c.geminiModel || 'gemini-2.5-flash');
  }

  function updateAiBadge(){
    var live = hasUsableKey(aiConfig);
    var dot = $('aiDot'), badge = $('aiBadge'), btn = $('aiOpenBtn');
    if (dot) dot.hidden = !live;
    if (badge) badge.hidden = !live;
    if (btn) {
      btn.classList.toggle('is-live', live);
      btn.setAttribute('title', live ? ('AI 연결됨: ' + providerLabel(aiConfig) + ' · ' + modelLabel(aiConfig) + ' (이 브라우저에만 저장)') : 'Gemini 또는 OpenAI API 키를 연결하세요 (이 브라우저에만 저장)');
    }
  }

  function syncProviderFields(){
    var p = $('aiProvider').value === 'openai' ? 'openai' : 'gemini';
    $('geminiFields').hidden = (p !== 'gemini');
    $('openaiFields').hidden = (p !== 'openai');
  }

  function openAiModal(){
    var c = aiConfig || defaultAiConfig();
    $('aiProvider').value = c.provider;
    $('geminiKey').value = c.geminiKey || '';
    $('geminiModel').value = c.geminiModel || 'gemini-2.5-flash';
    $('geminiSearch').checked = c.geminiSearch !== false;
    $('openaiKey').value = c.openaiKey || '';
    $('openaiModel').value = c.openaiModel || 'gpt-4o-mini';
    syncProviderFields();
    setAiStatus('', '');
    $('aiModal').hidden = false;
  }

  function closeAiModal(){
    $('aiModal').hidden = true;
  }

  function readModalConfig(){
    return {
      provider: $('aiProvider').value === 'openai' ? 'openai' : 'gemini',
      geminiKey: String($('geminiKey').value || '').trim(),
      geminiModel: String($('geminiModel').value || '').trim() || 'gemini-2.5-flash',
      geminiSearch: !!$('geminiSearch').checked,
      openaiKey: String($('openaiKey').value || '').trim(),
      openaiModel: String($('openaiModel').value || '').trim() || 'gpt-4o-mini'
    };
  }

  function setAiStatus(text, kind){
    var n = $('aiStatus');
    if (!n) return;
    n.textContent = text || '';
    n.className = 'ai-status' + (kind ? ' is-' + kind : '');
  }

  function refreshAfterConfigChange(){
    updateAiBadge();
    var dp = $('dayUpdatePanel');
    if (dp && !dp.hidden) fillUpdateActions($('dayUpdateActions'), dayTaskPrompt, runDayUpdate);
    var lp = $('lookupUpdatePanel');
    if (lp && !lp.hidden) fillUpdateActions($('lookupUpdateActions'), lookupTaskPrompt, runLookupUpdate);
  }

  function saveAiConfig(){
    var c = readModalConfig();
    aiConfig = c;
    writeRaw(AI_CONFIG_KEY, JSON.stringify(c));
    refreshAfterConfigChange();
    if (hasUsableKey(c)) {
      setAiStatus('✅ 저장했습니다. ' + providerLabel(c) + ' (' + modelLabel(c) + ') 키는 이 브라우저에만 저장됩니다.', 'ok');
      toast('AI 설정을 저장했습니다');
    } else {
      setAiStatus('⚠️ ' + providerLabel(c) + ' API 키가 비어 있습니다. 키를 입력하거나 제공자를 바꿔 주세요.', 'err');
    }
  }

  function clearAiKeys(){
    aiConfig = defaultAiConfig();
    try { localStorage.removeItem(AI_CONFIG_KEY); } catch (e) {}
    $('geminiKey').value = '';
    $('openaiKey').value = '';
    refreshAfterConfigChange();
    setAiStatus('키를 삭제했습니다. 이 브라우저에 저장된 API 키가 없습니다.', 'ok');
    toast('API 키를 삭제했습니다');
  }

  function testAiConnection(){
    var c = readModalConfig();
    if (!hasUsableKey(c)) {
      setAiStatus('테스트할 API 키가 없습니다. 먼저 키를 입력해 주세요.', 'err');
      return;
    }
    setAiStatus(providerLabel(c) + ' (' + modelLabel(c) + ') 연결을 확인하는 중…', '');
    var btn = $('aiTestBtn');
    if (btn) btn.disabled = true;
    callAI(c, '당신은 연결 테스트용 도우미입니다.', '연결 테스트입니다. JSON {"ok": true} 만 출력하세요.', { test: true, noSearch: true })
      .then(function(){
        if (btn) btn.disabled = false;
        setAiStatus('✅ 연결 성공 — ' + providerLabel(c) + ' (' + modelLabel(c) + ')가 응답했습니다. 이제 분석을 실행할 수 있어요.', 'ok');
      })
      .catch(function(err){
        if (btn) btn.disabled = false;
        setAiStatus('⚠️ ' + errMessage(err), 'err');
      });
  }

  /* ============================================================
   *  Prompts (neutral, attributed, JSON-only)
   * ============================================================ */
  var CONTENT_SCHEMA = '{"headline":"헤드라인","summary":"핵심 팩트 요약 2~4문장","keyPoints":["핵심 포인트 1","핵심 포인트 2","핵심 포인트 3"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"매체명","date":"12월 22일","headline":"기사 제목","point":"핵심 보도 내용 1~2문장","url":"https://..."}]},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"매체명","date":"12월 22일","headline":"기사 제목","point":"핵심 보도 내용 1~2문장","url":"https://..."}],"note":"보수 매체 보도가 적으면 그 사실을 적음"},"reactions":{"left":{"label":"진보 성향 지지층 반응","items":[{"who":"누가","source":"매체·플랫폼","date":"12월 22일","text":"반응 요약","url":"https://..."}]},"right":{"label":"보수 성향 지지층 반응","items":[{"who":"누가","source":"매체·플랫폼","date":"12월 22일","text":"반응 요약","url":"https://..."}]}},"also":[{"title":"다른 주요 소식","detail":"설명","source":"출처 (날짜)"}],"links":[{"outlet":"매체명","title":"기사 제목","url":"https://..."}]}';

  var NEUTRAL_RULES = [
    '당신은 중립적인 뉴스 비교 분석가입니다. 특정 정당·정치인·진영을 지지하거나 반대하지 말고, 진보·좌파와 보수·우파 언론의 보도, 그리고 각 지지층의 공개 반응을 나란히 정리하세요.',
    '',
    '규칙:',
    '1. 어느 쪽 편도 들지 말고, 모든 주장·수치·인용에 매체명(또는 발화자·출처)과 날짜를 붙이세요.',
    '2. 확인할 수 없는 내용은 "미확인"이라고 쓰세요. 기사 제목·인용·수치·URL을 지어내지 말고, 확실하지 않은 URL은 빼세요.',
    '3. 사실(언론이 보도한 내용)과 여론 반응(지지층·네티즌·정치인의 공개 게시물/발언)을 구분해 쓰세요. 반응은 특정 개인을 공격하지 말고, 누가·어디서·언제 말했는지 함께 적으세요.',
    '4. 반드시 유효한 JSON 객체 하나만 출력하세요. 마크다운 코드블록(```)이나 부연 설명을 붙이지 마세요.',
    '5. 출력 언어: 한국 이슈는 한국어. 미국·국제·영어권 이슈는 한국어(ko)와 영어(en)를 모두 제공하세요.',
    '',
    '[콘텐츠 JSON 스키마]',
    CONTENT_SCHEMA
  ].join('\n');

  var SYSTEM_PROMPT = NEUTRAL_RULES;

  function buildDayPrompt(tab, date, prevHeadline){
    var today = todayStr();
    if (tab === 'kr') {
      return [
        '오늘은 ' + today + '입니다. 지금 보고 있는 주제는 한국의 "이재명 대통령" 관련 이슈입니다.',
        '기존 헤드라인: ' + (prevHeadline || '미확인'),
        '웹에서 지금(오늘 기준) 확인되는 최신 보도와 반응을 찾아, [콘텐츠 JSON 스키마] 형식의 콘텐츠 객체 1개만 출력하세요.',
        '- 진보·좌파 측 언론 보도 3건과 보수·우파 측 언론 보도 3건을 각각 매체명·날짜·기사 제목·핵심 내용·실제 기사 URL로 정리하세요.',
        '- 진보 성향 지지층 반응 3~4건, 보수 성향 지지층 반응 3~4건을 공개 게시물·발언 중심으로 정리하세요.',
        '- 다른 주요 소식(also) 3~5건과 참고 기사 출처(links)를 포함하세요.',
        '- 모든 내용은 한국어로 작성하고, 기존 헤드라인과 크게 달라진 점이 있으면 headline에 반영하세요.',
        '- 출력은 {"headline": ... }로 시작하는 JSON 객체 하나만 (설명·코드블록 금지).'
      ].join('\n');
    }
    return [
      '오늘은 ' + today + '입니다. 지금 보고 있는 주제는 미국의 "트럼프 대통령" 관련 이슈입니다.',
      '기존 헤드라인(한국어): ' + (prevHeadline || '미확인'),
      '웹에서 지금 확인되는 최신 보도와 반응을 찾아 {"ko": {콘텐츠 스키마}, "en": {콘텐츠 스키마}} 형식의 JSON 객체 1개만 출력하세요.',
      '- ko: 진보·리버럴 측 보도 3건, 보수·컨서버티브 측 보도 3건, 각 지지층 반응 3~4건, keyPoints, also(3~5건), links를 모두 한국어로 정리하세요.',
      '- en: 같은 내용을 영어로 정리하세요. 라벨은 "Left / progressive coverage", "Right / conservative coverage", "Progressive-leaning reactions", "Conservative-leaning reactions", "Other top stories today", "Sources"를 쓰세요.',
      '- 모든 항목에 매체명·날짜·출처를 붙이고, 확인되지 않으면 "미확인"(영어는 "Unconfirmed")으로 쓰세요.',
      '- 출력은 {"ko": ... }로 시작하는 JSON 객체 하나만 (설명·코드블록 금지).'
    ].join('\n');
  }

  function buildLookupPrompt(query, kind){
    var today = todayStr();
    var lines = [];
    lines.push('오늘은 ' + today + '입니다.');
    if (kind === 'url') {
      lines.push('아래 뉴스 기사 링크를 참고해, 그 기사가 다루는 이슈에 대한 양쪽 진영의 시선을 정리하세요.');
      lines.push('기사 URL: ' + query);
    } else {
      lines.push('아래 키워드와 관련된 최신 뉴스 이슈를 찾아, 양쪽 진영의 시선을 정리하세요.');
      lines.push('키워드: ' + query);
    }
    lines.push('출력은 {"title":"간결한 제목","ko": {콘텐츠 스키마}, "en": {콘텐츠 스키마(선택)}} 형식의 JSON 객체 1개만 출력하세요.');
    lines.push('- ko는 필수: headline, summary, keyPoints(3개 내외), 진보·좌파 측 보도 3건(left), 보수·우파 측 보도 3건(right, 부족하면 note), 각 지지층 반응 3건 내외(reactions), also 2~4건, 실제 기사 출처 URL(links).');
    lines.push('- 이슈가 미국·국제·영어권 중심이면 en도 같은 스키마로 작성하세요. 한국 이슈면 en은 생략해도 됩니다.');
    lines.push('- 모든 내용에 매체명과 날짜를 붙이고, 확인되지 않으면 "미확인"이라고 쓰세요.');
    return lines.join('\n');
  }

  /* ============================================================
   *  AI API calls (direct from the visitor's browser)
   * ============================================================ */
  function extractJson(text){
    if (!text) return null;
    var s = String(text).trim();
    var fenced = s.replace(/^```(?:json|JSON)?\s*/, '').replace(/\s*```$/, '').trim();
    try { return JSON.parse(fenced); } catch (e1) {}
    var a = fenced.indexOf('{'), b = fenced.lastIndexOf('}');
    if (a >= 0 && b > a) {
      try { return JSON.parse(fenced.slice(a, b + 1)); } catch (e2) {}
    }
    var a2 = s.indexOf('{'), b2 = s.lastIndexOf('}');
    if (a2 >= 0 && b2 > a2) {
      try { return JSON.parse(s.slice(a2, b2 + 1)); } catch (e3) {}
    }
    return null;
  }

  function apiError(provider, status, data, raw){
    var msg = '';
    if (data && data.error) msg = data.error.message || (typeof data.error === 'string' ? data.error : '');
    if (!msg && raw) msg = String(raw).slice(0, 200);
    var low = String(msg).toLowerCase();
    if (status === 400 && (low.indexOf('api key') >= 0 || low.indexOf('api_key') >= 0 || low.indexOf('invalid key') >= 0 || low.indexOf('invalid argument') >= 0)) {
      if (low.indexOf('api key') >= 0 || low.indexOf('api_key') >= 0 || low.indexOf('invalid key') >= 0) {
        return new Error(provider + ' API 키가 올바르지 않습니다. ⚙️ AI 설정에서 키를 다시 확인해 주세요.');
      }
    }
    if (status === 401 || status === 403) {
      return new Error(provider + ' 인증 오류 (' + status + '): API 키가 거부되었거나 권한·결제 설정이 필요합니다.' + (msg ? ' [' + msg + ']' : ''));
    }
    if (status === 429) {
      return new Error(provider + ' 요청 한도를 초과했습니다 (429 · 할당량/속도 제한). 잠시 후 다시 시도하거나 다른 모델을 선택해 주세요.');
    }
    if (status === 404) {
      return new Error(provider + ' 모델을 찾을 수 없습니다 (404). ⚙️ AI 설정의 모델 이름을 확인해 주세요.' + (msg ? ' [' + msg + ']' : ''));
    }
    if (status >= 500) {
      return new Error(provider + ' 서버에 일시적인 오류가 있습니다 (' + status + '). 잠시 후 다시 시도해 주세요.');
    }
    return new Error(provider + ' 요청 오류 (' + status + '): ' + (msg || '알 수 없는 오류'));
  }

  function errMessage(err){
    if (!err) return '알 수 없는 오류가 발생했습니다.';
    var m = err.message || String(err);
    return m;
  }

  function callGemini(cfg, systemPrompt, userPrompt, opts){
    opts = opts || {};
    var key = String(cfg.geminiKey || '').trim();
    if (!key) return Promise.reject(new Error('Gemini API 키가 없습니다. ⚙️ AI 설정에서 키를 입력해 주세요.'));
    var model = String(cfg.geminiModel || 'gemini-2.5-flash').replace(/^models\//i, '');
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(key);
    var withSearch = !!cfg.geminiSearch && !opts.noSearch;
    var body = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: { temperature: 0.25 }
    };
    if (opts.test) body.generationConfig.maxOutputTokens = 64;
    if (withSearch) {
      body.tools = [{ google_search: {} }];
    } else if (!opts.test) {
      body.generationConfig.responseMimeType = 'application/json';
    }

    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).catch(function(){
      throw new Error('브라우저에서 Gemini API로 연결하지 못했습니다 (네트워크 오류 또는 CORS 차단). 인터넷 연결과 방화벽을 확인해 주세요.');
    }).then(function(res){
      return res.text().then(function(txt){
        var data = null;
        try { data = JSON.parse(txt); } catch (e) {}
        if (!res.ok) throw apiError('Gemini', res.status, data, txt);
        var cand = data && data.candidates && data.candidates[0];
        if (!cand) {
          var block = data && data.promptFeedback && data.promptFeedback.blockReason;
          throw new Error('Gemini가 응답을 만들지 못했습니다' + (block ? ' (차단 사유: ' + block + ')' : '') + '. 다른 모델이나 질문으로 다시 시도해 주세요.');
        }
        var parts = (cand.content && cand.content.parts) || [];
        var text = '';
        for (var i = 0; i < parts.length; i++) if (parts[i] && typeof parts[i].text === 'string') text += parts[i].text;
        var parsed = extractJson(text);
        if (!parsed && !opts.test) {
          throw new Error('응답에서 JSON을 찾지 못했습니다. 다시 시도하거나 ⚙️ AI 설정에서 "Google Search 그라운딩"을 끄고 시도해 보세요.');
        }
        var sources = [];
        var meta = cand.groundingMetadata;
        var chunks = (meta && meta.groundingChunks) || [];
        for (var j = 0; j < chunks.length; j++) {
          var w = chunks[j] && chunks[j].web;
          if (w && w.uri) sources.push({ title: w.title || w.uri, url: w.uri });
        }
        return { parsed: parsed, text: text, sources: sources };
      });
    });
  }

  function callOpenAI(cfg, systemPrompt, userPrompt, opts){
    opts = opts || {};
    var key = String(cfg.openaiKey || '').trim();
    if (!key) return Promise.reject(new Error('OpenAI API 키가 없습니다. ⚙️ AI 설정에서 키를 입력해 주세요.'));
    var model = String(cfg.openaiModel || 'gpt-4o-mini').trim();
    var url = 'https://api.openai.com/v1/chat/completions';

    function send(useJsonMode){
      var body = {
        model: model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.25
      };
      if (useJsonMode) body.response_format = { type: 'json_object' };
      if (opts.test) body.max_tokens = 32;
      return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
        body: JSON.stringify(body)
      }).catch(function(){
        throw new Error('브라우저에서 OpenAI API로 연결하지 못했습니다 (네트워크 오류 또는 CORS 차단). 인터넷 연결을 확인해 주세요.');
      }).then(function(res){
        return res.text().then(function(txt){
          var data = null;
          try { data = JSON.parse(txt); } catch (e) {}
          return { res: res, data: data, txt: txt };
        });
      });
    }

    var useJson = !opts.test;
    return send(useJson).then(function(r){
      if (!r.res.ok && useJson && r.res.status === 400) {
        var em = (r.data && r.data.error && r.data.error.message) || r.txt || '';
        if (/response_format|json_object/i.test(String(em))) return send(false);
      }
      return r;
    }).then(function(r){
      if (!r.res.ok) throw apiError('OpenAI', r.res.status, r.data, r.txt);
      var data = r.data;
      var choice = data && data.choices && data.choices[0];
      var text = (choice && choice.message && choice.message.content) || '';
      var parsed = extractJson(text);
      if (!parsed && !opts.test) throw new Error('응답에서 JSON을 찾지 못했습니다. 다시 시도해 주세요.');
      return { parsed: parsed, text: text, sources: [] };
    });
  }

  function callAI(cfg, systemPrompt, userPrompt, opts){
    if (cfg.provider === 'openai') return callOpenAI(cfg, systemPrompt, userPrompt, opts);
    return callGemini(cfg, systemPrompt, userPrompt, opts);
  }

  function appendSources(content, sources){
    if (!content || !sources || !sources.length) return;
    if (!content.links) content.links = [];
    var seen = {};
    for (var i = 0; i < content.links.length; i++) {
      var l = content.links[i];
      if (l && l.url) seen[String(l.url).split('#')[0]] = true;
    }
    for (var j = 0; j < sources.length; j++) {
      var s = sources[j];
      if (!s || !s.url) continue;
      var key = String(s.url).split('#')[0];
      if (seen[key]) continue;
      seen[key] = true;
      content.links.push({ outlet: '검색 근거', title: s.title || s.url, url: s.url });
    }
  }

  /* ============================================================
   *  AI-driven updates
   * ============================================================ */
  function runDayUpdate(){
    if (state.aiBusy) return;
    var cfg = aiConfig || defaultAiConfig();
    if (!hasUsableKey(cfg)) {
      setUpdStatus('dayUpdateStatus', '먼저 ⚙️ AI 설정에서 API 키를 연결해 주세요.', 'err');
      return;
    }
    var tab = state.tab === 'us' ? 'us' : 'kr';
    var date = state.date;
    var day = getDay(date);
    var leader = day ? day[tab] : null;
    var picked = tab === 'us' ? pickUS(leader) : pickKR(leader);
    var prevHeadline = (picked && picked.content && picked.content.headline) || '';
    var prompt = buildDayPrompt(tab, date, prevHeadline);

    state.aiBusy = true;
    setUpdStatus('dayUpdateStatus', '⏳ ' + providerLabel(cfg) + ' (' + modelLabel(cfg) + ')에 최신 보도·반응을 요청하는 중… (10~40초 걸릴 수 있어요)', 'busy');

    callAI(cfg, SYSTEM_PROMPT, prompt).then(function(result){
      state.aiBusy = false;
      applyDayUpdate(tab, date, result);
      setUpdStatus('dayUpdateStatus', '✅ 업데이트 완료 — 이 브라우저에만 저장했습니다 (' + nowStamp() + ')', 'ok');
      render();
    }).catch(function(err){
      state.aiBusy = false;
      setUpdStatus('dayUpdateStatus', '⚠️ ' + errMessage(err), 'err');
    });
  }

  function applyDayUpdate(tab, date, result){
    var parsed = (result && result.parsed) || {};
    var stamp = nowStamp();
    var sources = (result && result.sources) || [];
    if (tab === 'us') {
      var ko = parsed.ko || (parsed.headline ? parsed : null);
      var en = parsed.en || null;
      if (!ko || !ko.headline) throw new Error('응답 형식이 올바르지 않습니다 (ko/headline 없음). 다시 시도해 주세요.');
      appendSources(ko, sources);
      if (en) appendSources(en, sources);
      saveDayOverride(date, { us: { updatedAt: stamp, ko: ko, en: en || undefined } });
    } else {
      var c = parsed.kr || (parsed.headline ? parsed : null);
      if (!c || !c.headline) throw new Error('응답 형식이 올바르지 않습니다 (headline 없음). 다시 시도해 주세요.');
      appendSources(c, sources);
      c.updatedAt = stamp;
      saveDayOverride(date, { kr: c });
    }
  }

  function runLookupAnalyze(){
    if (state.aiBusy) return;
    var q = normQuery($('qInput').value);
    if (!q) { setQMsg(UI.ko.qEmpty, true); return; }
    if (q.length > 500) { setQMsg(UI.ko.qLong, true); return; }
    setQMsg('', false);
    var cfg = aiConfig || defaultAiConfig();
    if (!hasUsableKey(cfg)) {
      setResultBox('qResult', '⚠️ AI 키가 연결되어 있지 않습니다. ⚙️ AI 설정에서 Gemini 또는 OpenAI 키를 연결하거나, 아래 ‘📋 질문 복사 + ChatGPT/Gemini 열기’ 버튼을 사용하세요.', 'err');
      return;
    }
    var kind = detectKind(q);
    state.aiBusy = true;
    setResultBox('qResult', '⏳ ' + providerLabel(cfg) + ' (' + modelLabel(cfg) + ')에 양쪽 시선 분석을 요청하는 중… (15~45초 걸릴 수 있어요)', '');
    callAI(cfg, SYSTEM_PROMPT, buildLookupPrompt(q, kind)).then(function(result){
      state.aiBusy = false;
      var entry = applyLookupResult(q, kind, result);
      setResultBox('qResult', '✅ 분석 완료 — 이 브라우저(localStorage)에 저장하고 바로 열었습니다.', 'ok');
      openLookup(entry.id);
    }).catch(function(err){
      state.aiBusy = false;
      setResultBox('qResult', '⚠️ ' + errMessage(err), 'err');
    });
  }

  function applyLookupResult(q, kind, result){
    var parsed = (result && result.parsed) || {};
    var ko = parsed.ko || (parsed.headline ? parsed : null);
    var en = parsed.en || null;
    if (!ko || !ko.headline) throw new Error('응답 형식이 올바르지 않습니다 (headline 없음). 다시 시도해 주세요.');
    appendSources(ko, (result && result.sources) || []);
    if (en) appendSources(en, (result && result.sources) || []);
    var id = makeLookupId(q);
    var entry = {
      id: id,
      kind: kind,
      query: q,
      title: parsed.title || ko.headline || q,
      date: todayStr(),
      updatedAt: nowStamp(),
      ko: ko,
      en: en || null
    };
    var replaced = false;
    for (var i = 0; i < lookups.length; i++) {
      if (String(lookups[i].id) === String(id)) { lookups[i] = entry; replaced = true; break; }
    }
    if (!replaced) lookups.unshift(entry);
    saveLookups();
    return entry;
  }

  function runLookupUpdate(){
    if (state.aiBusy) return;
    var lk = getOpenLookup();
    if (!lk) return;
    var cfg = aiConfig || defaultAiConfig();
    if (!hasUsableKey(cfg)) {
      setUpdStatus('lookupUpdateStatus', '먼저 ⚙️ AI 설정에서 API 키를 연결해 주세요.', 'err');
      return;
    }
    state.aiBusy = true;
    setUpdStatus('lookupUpdateStatus', '⏳ ' + providerLabel(cfg) + ' (' + modelLabel(cfg) + ')에 최신 양쪽 시선을 다시 요청하는 중… (15~45초 걸릴 수 있어요)', 'busy');
    callAI(cfg, SYSTEM_PROMPT, buildLookupPrompt(lk.query, lk.kind)).then(function(result){
      state.aiBusy = false;
      var parsed = (result && result.parsed) || {};
      var ko = parsed.ko || (parsed.headline ? parsed : null);
      if (!ko || !ko.headline) throw new Error('응답 형식이 올바르지 않습니다 (headline 없음). 다시 시도해 주세요.');
      var en = parsed.en || null;
      var sources = (result && result.sources) || [];
      appendSources(ko, sources);
      if (en) appendSources(en, sources);
      lk.ko = ko;
      if (en) lk.en = en;
      if (parsed.title) lk.title = parsed.title;
      lk.updatedAt = nowStamp();
      saveLookups();
      setUpdStatus('lookupUpdateStatus', '✅ 업데이트 완료 — 이 브라우저에만 저장했습니다 (' + lk.updatedAt + ')', 'ok');
      render();
    }).catch(function(err){
      state.aiBusy = false;
      setUpdStatus('lookupUpdateStatus', '⚠️ ' + errMessage(err), 'err');
    });
  }

  /* ============================================================
   *  Bind + init
   * ============================================================ */
  function bind(){
    on('tabKr', 'click', function(){ setTab('kr'); });
    on('tabUs', 'click', function(){ setTab('us'); });
    on('tabLookup', 'click', function(){ setTab('lookup'); });
    on('datePrev', 'click', function(){ stepDate(-1); });
    on('dateNext', 'click', function(){ stepDate(1); });
    on('langKo', 'click', function(){ setLang('ko'); });
    on('langEn', 'click', function(){ setLang('en'); });
    on('dayUpdateBtn', 'click', toggleDayUpdatePanel);
    on('lookupUpdateBtn', 'click', toggleLookupUpdatePanel);
    on('lookupBack', 'click', function(){ state.openLookupId = null; hideUpdatePanels(); render(); });
    on('qAnalyze', 'click', runLookupAnalyze);
    on('qCopyChatgpt', 'click', function(){ lookupCopyTo('chatgpt'); });
    on('qCopyGemini', 'click', function(){ lookupCopyTo('gemini'); });
    on('qInput', 'keydown', function(e){
      if (e && e.key === 'Enter') {
        if (e.preventDefault) e.preventDefault();
        runLookupAnalyze();
      }
    });
    on('aiOpenBtn', 'click', openAiModal);
    on('aiCloseBtn', 'click', closeAiModal);
    on('aiProvider', 'change', syncProviderFields);
    on('aiSaveBtn', 'click', saveAiConfig);
    on('aiClearBtn', 'click', clearAiKeys);
    on('aiTestBtn', 'click', testAiConnection);

    var modal = $('aiModal');
    if (modal && modal.addEventListener) {
      modal.addEventListener('click', function(e){ if (e && e.target === modal) closeAiModal(); });
    }
    if (document.addEventListener) {
      document.addEventListener('keydown', function(e){
        if (e && e.key === 'Escape' && $('aiModal') && !$('aiModal').hidden) closeAiModal();
      });
    }
  }

  function init(){
    loadStored();
    bind();
    render();
    fetchEditions().then(function(changed){ if (changed) render(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
