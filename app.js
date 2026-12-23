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

  /* 2026-12-23 verified editions — inline fallback (also served from data/editions.json) */
  var FALLBACK_EDITIONS = {"2026-12-22":{"date":"2026-12-22","kr":{"updatedAt":"2026-12-23 06:26 ET","headline":"이재명 대통령, 귀국 첫 국무회의서 '3대 민생 프로젝트' 50조 원 확정…'체감 민생' 중심 국정 전환 선언","summary":"연합뉴스와 정책브리핑(12월 22일) 보도에 따르면, 이재명 대통령이 주재한 청와대 제54회 국무회의에서 정부가 내년 일자리·서민금융·주거 분야에 총 50조 원(올해보다 16조 원 증액)을 투입하는 '3대 민생 프로젝트'와 2027년 경제정책방향을 확정·발표했다. 한겨레·경향신문(12월 22일) 보도에 따르면 정부는 일자리·훈련 기회 239만 명+α, 서민금융 31조 원 공급(207만 명 이상), 공적주택 119만 호 공급(내년 21만 8천 호) 등을 제시하며 약 700만 명이 혜택을 볼 것으로 추산했고, 동아일보(12월 23일)는 단기 공공일자리·현금성 지원에 그쳐 '대증요법'이라는 비판이 나왔다고 전했다. 12월 23일 후속 보도로 연합뉴스(12월 23일)는 이 대통령이 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재해 부동산감독원 설립 방안을 논의했고, 국민통합위원회 성과보고회 서면 축사에서 \"국민통합은 시대적 과제\"라고 밝혔으며, 오후 7시 30분 기준 조희대 대법원장 탄핵 규탄 전국 대학생 총궐기 집회에 주최 측 집계 약 4,600명이 모였다고 전했고, 한겨레·MBN(12월 23일)은 한국사회여론연구소(KSOI) 조사(12월 21~22일, 1,011명)의 국정운영 긍정 평가가 28.1%로 2주 전보다 9.6%포인트 하락하고 부정 평가가 68.4%였다고 전했으며, 연합뉴스(12월 23일)는 이 대통령의 \"전월세 물량이 늘고 있다\"는 국무회의 발언을 두고 국민의힘 정점식 원내대표가 \"완전히 딴 세상에 살고 있다\"고 비판했다고 보도했다.","keyPoints":["3대 민생 프로젝트 재정: 일자리 11조 5,000억 원 · 서민금융 3조 7,000억 원 · 주거 35조 원 = 50조 원 (전년 대비 +16조 원), 수혜 약 700만 명 (기획재정부, 12월 22일)","12월 23일 후속: 이 대통령, 오후 4시 부동산 불법투기 대책회의 주재(부동산감독원 설립 방안 논의) · 국민통합위원회 성과보고회(올해 151개 정책과제 제안) · 오후 7시 30분 기준 전국 대학생 총궐기 집회 주최 측 집계 약 4,600명(24개 대학 참여) (연합뉴스, 12월 23일)","KSOI 조사(12월 21~22일, 1,011명): 긍정 28.1% / 부정 68.4% — 2주 전 대비 긍정 9.6%p 하락, 민주당 28.5% vs 국민의힘 41.1% (12월 23일 발표)"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-23","headline":"이 대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 논의","point":"한겨레(12월 23일 19시 19분) 보도에 따르면 이 대통령이 이날 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황을 점검하며 부동산감독원 설립 방안을 논의했고, 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 관계 기관장들이 참석했다. 한겨레는 앞선 12월 22일 보도에서 정부가 50조 원을 투입하는 '3대 민생 프로젝트'를 발표했지만 반도체 호황 속 실질임금 증가율이 0.6%에 그치고 청년 고용률이 1.3%포인트 하락하는 등 '성장의 온기'가 퍼지지 않고 있다는 정부의 문제의식을 전했다.","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"name":"경향신문","date":"2026-12-22","headline":"'3대 민생' 50조 투입…'공적주택 21만호'에 30조5000억","point":"정부가 'K자 양극화' 완화를 위해 내년 주거·일자리·금융 분야에 50조 원을 투입한다고 보도했다. 내년 30조5000억 원을 들여 공적주택 21만8000호를 공급하고 2030년까지 119만호를 공급하며, 저소득·저신용자에게 생활안정자금 100만 원을 저금리로 빌려주는 제도를 신설한다는 내용과 함께, 경향신문은 12월 22일 사설에서 'K자형 양극화' 완화에 정책 역량을 집중하는 취지는 시의적절하다고 평가하면서도 단기 생활안정 지원을 넘어 구조적 원인을 얼마나 해소할 수 있을지는 의문이라고 지적했다.","url":"https://www.khan.co.kr/article/202612222102015/"},{"name":"오마이뉴스","date":"2026-12-22","headline":"내년 3.9% 성장한다는데, 정부가 일자리·빚·집에 50조 원 쓰는 이유","point":"정부가 내년 성장률을 3.9%로 전망하면서도 '2027년 경제정책방향'의 첫머리에 일자리·빚·집 문제를 놓고 일자리·직업훈련 11조 원, 서민금융 4조 원, 주거 35조 원 등 약 50조 원을 투입한다고 보도했다. 이형일 부총리가 '성장 지표는 좋은데 왜 온기가 국민의 삶에 닿지 않는가, 반도체 호황이 지나가면 무엇으로 성장할 것인가'를 정책의 출발점으로 삼았다고 전했다.","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003296367"}]},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"조선일보","date":"2026-12-23","headline":"새해 3대 민생 프로젝트에 50조 투입","point":"성장에서 민생으로의 경제정책 전환을 1면 톱으로 보도했다. 반도체 초호황으로 올해 3.8%·내년 3.9% 성장이 예상되지만 정부가 올해 취업자 증가 폭 전망을 15만 명에서 12만 명으로 낮추는 등 '고용 없는 성장'에 빠져 있다고 짚고, 1~11월 15~29세 고용률이 43.7%로 4년 연속 하락했다고 전했으며, 같은 날 지면에서 공공일자리 150만 개 중 130만 개가 고령자 몫이고 청년 지원 89만 명 중 취업 준비 사업이 약 60%를 차지해 기업 신규 채용 확대 대책이 미흡하다는 지적과 저신용자·청년 207만 명에게 31조 원 규모 자금을 지원하는 방안을 소개했다.","url":"https://news.nate.com/view/20261223n00691"},{"name":"동아일보","date":"2026-12-23","headline":"돈 풀어 양극화 해소… '3대 민생' 50조 투입","point":"정부 대책 상당수가 산업·노동 구조 개혁과 상관없는 단기 공공일자리와 현금성 지원에 그쳐 '대증요법'이라는 비판이 나온다고 전했다. 공공일자리 150만 개 중 노인 일자리 130만 개의 절반 이상(68%)이 10~11개월 단위의 저임금 복지 성격 일자리라는 점, 윤동열 건국대·강성진 고려대 교수의 '양질의 민간 일자리 창출 여력' 지적을 소개했다.","url":"https://www.donga.com/news/Economy/article/all/20261223/135251375/2"},{"name":"중앙일보","date":"2026-12-23","headline":"[사설] 청년 일자리 근본 대책 없는 내년 경제정책 방향","point":"중앙일보는 12월 23일 사설에서 정부가 2027년 경제정책 방향으로 3대 민생 프로젝트를 앞세웠지만 청년 일자리 창출로 이어질 구체적 해법을 보여주지 못했다고 밝혔다. 노인 일자리 130만 개를 포함한 공공일자리 150만 개와 89만 명 규모의 민간 일자리·훈련 대책도 재정지원 사업 확대가 대부분이며, 정부가 전망한 내년 취업자 증가 폭은 22만 명으로 올해보다 10만 명 늘어나는 데 그쳐 '쉬었음' 청년만 수십만 명에 이르는 현실에 비해 턱없이 부족하다고 지적했다.","url":"https://www.joongang.co.kr/article/25490009"}]},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"더불어민주당 이주희 원내대변인","source":"더불어민주당 논평브리핑·홈페이지","date":"2026-12-23","text":"\"국민의힘이 기어이 민생을 볼모로 잡았습니다… 무제한토론에 시간제한은 없어도 민생법안에는 시한이 있습니다. 국민의힘은 정쟁에 민생을 끌어들이지 마십시오. 당장 필리버스터를 중단하고 민생법안 처리에 협조하십시오.\" — 국민의힘이 조희대 대법원장 탄핵 반대에 반발해 본회의 상정 법안 전체에 필리버스터를 걸겠다고 한 데 대한 비판.","url":"https://theminjoo.kr/main/sub/news/view.php?brd=11&post=1225346&search=&sno=0"},{"who":"@Danwlfn","source":"X","date":"2026-12-23","text":"\"지금 부동산 투기를 뿌리부터 뽑을라는 유일한 대통령이 이재명… 아마 지지율 1프로가 나와서 가루가 되어도 이재명은 이룰거다. 하지만 희생 되겠지\"","url":"https://x.com/Danwlfn/status/2135692422432936243"},{"who":"@coco050906","source":"X","date":"2026-12-23","text":"\"대통령 지지율이 걱정되십니까?… 이재명 대통령은 다릅니다… 지지율 그깟 숫자에 일희일비하며 불안해 하거나 흔들리지 맙시다\" — 1,000명 안팎 표본의 여론조사 수치에 흔들리지 말고 대통령의 개혁을 지지하자는 장문의 게시물.","url":"https://x.com/coco050906/status/2135668405537579360"},{"who":"@hwangseongsu","source":"X","date":"2026-12-23","text":"\"조정식 국회의장이랑 한병도 원내대표도 결단을 좀 하자; 일몰법안도 국힘이 필리버스터 거는 마당에 필리버스터법 개정 해야지 뭐하냐? 민생법안 진짜 통과 안시킬거?\"","url":"https://x.com/hwangseongsu/status/2135659314807513507"}],"note":"확인된 진보 성향 공개 게시물·발언은 국정 지지율 하락을 둘러싼 여론조사·언론 보도 비판, 부동산 투기 규제 지지, 국민의힘 필리버스터 비판이 중심이다. 12월 23일 오후~저녁 시간대에 3대 민생 프로젝트 세부 내용을 논평하는 진보 성향 개별 게시물은 확인되지 않았고, 정부 부처(중소벤처기업부·금융위원회 등)의 정책 홍보 게시물과 정책 요약 공유가 다수를 차지했다 — 정책 자체에 대한 지지층 개별 평가는 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"국민의힘 박충권 수석대변인","source":"국민의힘 논평·파이낸셜뉴스 보도","date":"2026-12-23","text":"\"한겨울 국회로 행진하는 청년들 앞에, 이재명 정권은 부끄럽지 않습니까… 민주당은 대학생들을 만나기 전에 탄핵소추부터 철회하십시오. 이 대통령은 헌법 수호의 책무를 진 대통령으로서 분명한 입장을 밝히십시오.\" — 조희대 대법원장 탄핵 규탄 대학생 총궐기 집회에 관한 논평.","url":"https://www.fnnews.com/news/202612231344531345"},{"who":"국민의힘 정점식 원내대표","source":"국회 의원총회·연합뉴스","date":"2026-12-23","text":"\"지금 이재명 대통령은 부동산 문제에 대해 완전히 딴 세상에 살고 있다\" — 이 대통령의 '전월세 씨가 안 말랐다' 발언에 대해 \"시장에 대한 이해가 너무 부족하다는 것이 고스란히 드러나는 발언\"이라며 \"정부가 정책의 초점을 맞춰야 할 대상은 매물의 총량이 아니라 가격\"이라고 비판했다.","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"who":"@YOONAGAIN3102","source":"X","date":"2026-12-23","text":"\"이재명 지지율 10%대로 들어가면 그때부터 조심해야 될 것 같아요.\" — 국정 지지율 하락을 언급한 게시물.","url":"https://x.com/YOONAGAIN3102/status/2135684102107861285"},{"who":"@terence_won","source":"X","date":"2026-12-23","text":"\"과잠 입고 연세로에 앉은 학생들, 이게 동원해서 되는 그림인가 싶다. 조희대 탄핵 규탄 대학생 총궐기 오후 7시 개회, 주최 측 추산 약 4,100명. 오후 8시 공동시국선언문 발표 후 국회까지 행진한다. (동아일보·연합뉴스)\" — 총궐기 집회 소식을 공유하며 동원 여부에 의문을 제기한 게시물.","url":"https://x.com/terence_won/status/2135684532028473762"}],"note":"확인된 보수 성향 공개 게시물·발언은 국정 지지율 하락, 전월세 공방, 대학생 총궐기·탄핵 공방을 둘러싼 내용이 중심이다. 12월 23일 오후~저녁 시간대에 3대 민생 프로젝트 자체에 대한 보수 지지층의 개별 게시물은 확인된 것이 적어, 정책에 대한 보수 지지층의 평가는 미확인 부분이 있음(보수 매체 사설·보도에서 정책 비판은 확인됨)."}},"also":[{"title":"KSOI 여론조사: 국정 긍정 28.1%·부정 68.4%, 2주 새 9.6%p 급락","detail":"한국사회여론연구소가 12월 21~22일 전국 만 18세 이상 1,011명을 대상으로 조사해 23일 공표했다. 민주당 28.5%·국민의힘 41.1%로 격차가 12.6%p로 벌어졌고, 호남에서도 부정 평가(51.4%)가 처음으로 과반을 넘었다. 조희대 대법원장 탄핵심판은 기각 46.5%·각하 17.0%·인용 26.1% 전망이었다.","source":"한겨레·MBN (12월 23일)"},{"title":"이 대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 방안 논의","detail":"연합뉴스(12월 23일 19시 49분) 보도에 따르면 이 대통령은 이날 오후 4시 청와대에서 집값 띄우기·기획부동산 등 부동산 불법행위에 대한 기관별 대응 상황을 점검하고 부동산감독원 설립 방안을 논의했다. 회의에는 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장이 참석했고, 청와대는 후속 조치를 신속히 추진하고 이행 상황을 지속 점검하겠다고 밝혔다.","source":"연합뉴스·한겨레 (12월 23일)"},{"title":"조희대 대법원장 탄핵 규탄 대학생 총궐기…주최 측 4,600명 국회로 행진","detail":"연합뉴스(12월 23일 19시 56분) 보도에 따르면 전국 24개 대학이 참여한 '민주헌정질서 수호를 위한 전국 대학 총학생회 공동행동' 총궐기 집회에 오후 7시 30분 기준 주최 측 집계 약 4,600명이 모였다(서울시 실시간 도시데이터 기준 오후 7시 신촌 연세로 일대 6,500~7,000명). 참가자들은 32개 대학 총학생회가 이름을 올린 공동 시국선언문을 낭독한 뒤 오후 8시부터 서강대교를 건너 여의도 국회 앞으로 행진해 오후 9시 30분부터 국회의사당역 인근에서 본 집회를 열고 오후 11시께 마칠 예정이다.","source":"연합뉴스·한국경제·조선일보 (12월 23일)"},{"title":"이 대통령 \"국민통합은 시대적 과제\"…국민통합위원회 성과보고회","detail":"연합뉴스(12월 23일 17시 48분) 보도에 따르면 이 대통령은 국민통합위원회 성과보고회에 보낸 서면 축사에서 \"국민통합은 시대적 과제\"라며 \"성장의 과실을 모두가 함께 누리고 모든 국민이 존중받으며 생각과 지향이 달라도 함께 살아갈 수 있는 대한민국을 만들어가야 한다\"고 밝혔다. 국민통합위는 올해 151개 정책과제를 발굴·제안했고 2027년 10대 중점과제를 발표했으며, 한국일보(12월 23일)는 국민통합위원장 자리가 석 달 넘게 공석이라고 전했다.","source":"연합뉴스·한국일보 (12월 23일)"},{"title":"민주당 \"국민의힘, 민생 볼모로 필리버스터\" · 국민의힘 \"대학생 총궐기, 정치권 반성\"","detail":"더불어민주당 이주희 원내대변인은 12월 23일 브리핑에서 국민의힘이 본회의 상정 법안 전체에 필리버스터를 걸겠다고 하자 \"민생을 볼모로 잡았다\"며 즉각 중단을 촉구했다(YTN 12월 23일). 국민의힘 장동혁 대표는 대학생 총궐기와 관련해 \"지금 대학생들은 '정치'가 아닌 '정의'를 외치고 있다\"고, 정점식 원내대표는 \"정치의 실패와 무력함이 결국 학생들의 어깨 위에 짐을 지운 것은 아닌지 깊이 반성한다\"고 밝혔다(YTN·파이낸셜뉴스 12월 23일).","source":"YTN·파이낸셜뉴스·매일경제 (12월 23일)"}],"links":[{"outlet":"한겨레","title":"'일자리·서민금융·주거'에 50조 투입…3.9% 성장 전망에도 양극화 심화","url":"https://www.hani.co.kr/arti/economy/economy_general/1293087.html"},{"outlet":"한겨레","title":"이 대통령 국정 지지도 28.1%…2주 새 9.6%p 급락 [KSOI]","url":"https://www.hani.co.kr/arti/politics/politics_general/1293300.html"},{"outlet":"한겨레","title":"오늘 저녁 '탄핵 소추 규탄' 대학생 총궐기…다리 건너 국회로","url":"https://www.hani.co.kr/arti/society/society_general/1293282.html"},{"outlet":"한겨레","title":"이 대통령 “중소기업 흔들리면 국가 지속성장 어려워”","url":"https://www.hani.co.kr/arti/politics/politics_general/1293226.html"},{"outlet":"한겨레","title":"한국은행 세종 간다…공공기관 174곳 지역으로","url":"https://www.hani.co.kr/arti/politics/politics_general/1293275.html"},{"outlet":"경향신문","title":"'3대 민생' 50조 투입…'공적주택 21만호'에 30조5000억","url":"https://www.khan.co.kr/article/202612222102015/"},{"outlet":"오마이뉴스","title":"내년 3.9% 성장한다는데, 정부가 일자리·빚·집에 50조 원 쓰는 이유","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003296367"},{"outlet":"프레시안","title":"李대통령 \"눈앞의 혼돈과 시련에 흔들리지 않고…성과로 평가받아야\"","url":"https://www.pressian.com/pages/articles/2026122211045918291"},{"outlet":"연합뉴스","title":"李대통령 \"패러다임 전면 전환…민생 개선·양극화 완화 집중\"(종합)","url":"https://www.yna.co.kr/view/AKR20261222069951001"},{"outlet":"연합뉴스","title":"국힘, 李대통령 '전월세 씨 안 말랐다'에 \"완전히 딴 세상 살아\"","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"outlet":"연합뉴스","title":"한은→세종, 농협→전북, 코트라→부산…공공기관 174개 지방 이전(종합)","url":"https://www.yna.co.kr/view/AKR20261223050651001"},{"outlet":"연합뉴스","title":"李대통령 \"중소기업에 단결권·단체교섭권…힘의 균형 맞춰줘야\"(종합)","url":"https://www.yna.co.kr/view/AKR20261222142751001"},{"outlet":"대한민국 정책브리핑","title":"내년 민생에 50조 원 투입…소득·금융·주거 '3대 프로젝트' 추진","url":"https://www.korea.kr/news/policyNewsView.do?newsId=148978482"},{"outlet":"조선일보","title":"새해 3대 민생 프로젝트에 50조 투입","url":"https://news.nate.com/view/20261223n00691"},{"outlet":"조선일보","title":"순방·전월세·AI·태양광 언급했지만… 李, 대학가 탄핵 규탄엔 침묵","url":"https://archive.chosun.com/pdf/i_service/pdf_ReadBody_s.jsp?D=23&ID=2026122301005JH502&M=12&Y=2026"},{"outlet":"동아일보","title":"돈 풀어 양극화 해소… '3대 민생' 50조 투입","url":"https://www.donga.com/news/Economy/article/all/20261223/135251375/2"},{"outlet":"매일경제","title":"반도체로 번 돈, 50조 풀어 양극화 해소","url":"https://www.mk.co.kr/news/economy/12240627"},{"outlet":"디지털타임스 (사설)","title":"[사설] 내년 민생회복에 50조… 포퓰리즘 돈풀기여선 절대 안 돼","url":"https://www.dt.co.kr/article/12102033"},{"outlet":"TV조선","title":"국무회의서 '대학가 시국선언' 외면한 李…\"혼돈과 시련 흔들리지 않아야\"","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/23/2026122390044.html"},{"outlet":"문화일보","title":"李 “전월세 늘었다”는데… 실상은 전세 5%↓ 월세 8%↑","url":"https://www.munhwa.com/article/11640767"},{"outlet":"MBN","title":"이 대통령 지지율 28.1%…2주 새 10%p 가까이 빠져 [KSOI]","url":"https://mbn.co.kr/news/politics/5237865"},{"outlet":"뉴스핌","title":"정점식 \"시시콜콜 李대통령, 대법원장 탄핵과 청년들에는 비겁하게 침묵\"","url":"https://newspim.com/news/view/20261223000461"},{"outlet":"중앙일보","title":"탄핵·한준호 거리두는 李…‘재정지원’ 강조하며 ‘성과부족’ 질타","url":"https://www.joongang.co.kr/article/25489917"},{"outlet":"헤럴드경제","title":"대학가 ‘조희대 탄핵 규탄’ 확산하는데…침묵하는 李대통령","url":"https://biz.heraldcorp.com/article/10978161"},{"outlet":"뉴데일리","title":"李 '최악 지지율 28.1%' … '텃밭' 호남-'핵심 지지층' 4050 폭락","url":"https://www.newdaily.co.kr/site/data/html/2026/12/23/2026122350124.html"},{"outlet":"한겨레","title":"이 대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 논의","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"outlet":"연합뉴스","title":"李대통령, '집값 띄우기·기획부동산' 불법행위 대응 상황 점검","url":"https://www.yna.co.kr/view/AKR20261223172600001"},{"outlet":"연합뉴스","title":"'조희대 탄핵규탄' 대학생 등 4천600명 집결…고교생·노인까지(종합2보)","url":"https://www.yna.co.kr/view/AKR20261223152952004"},{"outlet":"연합뉴스","title":"李대통령 \"국민통합 시대적 과제…생각달라도 함께 살수 있어야\"(종합)","url":"https://www.yna.co.kr/view/AKR20261223116451001"},{"outlet":"연합뉴스","title":"李대통령, 전방부대 장병과 오찬…\"헌신 잊지 않겠다\"(종합)","url":"https://www.yna.co.kr/view/AKR20261223092851001"},{"outlet":"중앙일보","title":"[사설] 청년 일자리 근본 대책 없는 내년 경제정책 방향","url":"https://www.joongang.co.kr/article/25490009"},{"outlet":"경향신문","title":"[사설]50조원 'K 양극화 대책', 땜질 넘어 구조적 해법으로 이어져야","url":"https://news.nate.com/view/20261222n32362"},{"outlet":"세계일보","title":"[사설] 50조 민생대책, 민간 일자리 없인 양극화 해소 어렵다","url":"https://www.segye.com/newsView/20261222516423"},{"outlet":"YTN","title":"민주 \"국힘, 민생 볼모로 잡아...즉각 필버 중단해야\"","url":"https://www.ytn.co.kr/_ln/0101_202612231332142263"},{"outlet":"YTN","title":"국민의힘, 대학생 총궐기에 \"정치 실패 때문...깊이 반성\"","url":"https://www.ytn.co.kr/_ln/0101_202612231439566998"},{"outlet":"한국경제","title":"과잠 입고 거리 가득 메운 대학생들…정치 보복 반대","url":"https://www.hankyung.com/article/202612239007i"},{"outlet":"조선일보","title":"\"대법원장 탄핵소추, 정치 보복으로 규정\" 24개 대학, 신촌서 공동 시국선언","url":"https://www.chosun.com/national/national_general/2026/12/23/3FKMOHUSBRAFHNESSZHFOL3UDE/"},{"outlet":"더불어민주당","title":"[이주희 원내대변인] 국민의힘, 무제한토론에 시간제한은 없어도 민생법안에는 시한이 있습니다","url":"https://theminjoo.kr/main/sub/news/view.php?brd=11&post=1225346&search=&sno=0"},{"outlet":"파이낸셜뉴스","title":"대학생 총궐기에…장동혁 \"정치 아닌 정의\" 정점식 \"마음 먹먹\"","url":"https://www.fnnews.com/news/202612231344531345"},{"outlet":"매일경제","title":"민주당 \"민생인질 발목잡기 국민의힘 각성하라\"","url":"https://www.mk.co.kr/news/politics/12241295"},{"outlet":"뉴스1","title":"李대통령 '부동산 불법투기 대책회의' 주재…부동산감독원 설립 논의","url":"https://www.news1.kr/politics/president/6397163"},{"outlet":"동아일보","title":"총궐기 후에도 '曺탄핵 규탄' 계속…29일까지 학생총회 줄줄이","url":"https://www.donga.com/news/Society/article/all/20261223/135255942/1"}]},"us":{"updatedAt":"2026-12-22 08:05 ET","ko":{"headline":"트럼프 행정부, 적십자 본부 부지(감정가 1억 1,100만 달러↑)를 트럼프 도서관 재단에 2,500만 달러에 매각 합의…민주당 '저지하겠다'","summary":"워싱턴포스트가 12월 21일(현지시간) 보도한 바에 따르면, 미 연방 총무청(GSA)이 백악관 인근 한 블록 전체에 걸쳐 적십자 본부가 들어선 3개 동 건물을 도널드 트럼프 대통령의 대통령도서관 재단에 2,500만 달러에 팔기로 합의했다. 워싱턴DC 당국은 이 부지의 감정가를 1억 1,100만 달러 이상으로 책정했지만, GSA는 매각가가 자체 감정가보다 45% 높고 적법한 절차를 따랐으며 적십자도 계속 입주할 수 있다고 밝혔다. 1913년 의회가 적십자 영구 본부로 지정하고 미 정부가 소유권을 유지하도록 한 이 건물에 대해 적십자는 '협의받지 못했고 매각할 법적 근거가 없다'고 반발했으며(AP, 12월 22일), 트럼프 대통령은 워싱턴포스트와의 통화에서 이 부지를 '웨스트윙 확장' 또는 '도서관 박물관(트럼프 도서관 박물관)'으로 쓰는 방안을 검토 중이라고 말했다. 내년 1월 의회 권력을 넘겨받는 민주당 지도부는 거래를 저지하겠다고 밝혔다(워싱턴포스트·BBC, 12월 22일).","keyPoints":["매각가 2,500만 달러 vs 워싱턴DC 감정가 1억 1,100만 달러 이상 / GSA: 매각가는 자체 감정가보다 45% 높음","GSA는 2005년 통합세출법 제412조를 근거로 제시 / 1913년 제정된 연방법(36 U.S.C. § 300108)은 적십자 본부에 대해 미 정부가 '소유권을 유지해야 한다(shall retain ownership)'고 규정","12월 21일 계약 체결, 90일 안에 거래 종료 예정 / 적십자: 협의받지 못했으며 백악관과 회동 추진"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"워싱턴포스트","date":"2026-12-21","headline":"트럼프 행정부, 적십자 본부를 대통령 도서관 재단에 매각 합의","point":"트럼프 대통령이 임명한 인사들이 이끄는 GSA와 대통령 도서관 재단 간의 비공개 협상 끝에 2,500만 달러에 매각하기로 합의했다고 최초 보도했다. 트럼프 대통령이 해당 부지에 '웨스트윙 확장' 또는 '트럼프 도서관 박물관'을 구상 중이라고 전했다.","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"name":"워싱턴포스트","date":"2026-12-22","headline":"민주당, 트럼프 재단의 적십자 본부 2,500만 달러 거래 저지하겠다고 밝혀","point":"차기 하원 민주당 원내대표 해킴 제프리스가 '트럼프 행정부가 트럼프 가족에게 파는 이른바 매각은 부패한 자기거래의 전형'이라고 비판했고, 차기 법사위원장 제이미 래스킨은 '세출권·감독권·입법권을 모두 동원해 막겠다'고 말했다고 보도했다.","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"name":"CNN","date":"2026-12-22","headline":"민주당 지도부, 적십자 본부 매각 계획 저지 다짐","point":"민주당의 반대를 중심으로 보도하고, 래스킨 의원이 CNN에 출연해 '어느 수준에서도 용납되지 않을 것'이라고 말한 인터뷰와 보수 논평가 스콧 제닝스가 '법원과 의회의 판단을 지켜보겠다'고 말한 내용을 전했다.","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"}]},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"폭스뉴스 (LiveNOW from FOX)","date":"2026-12-22","headline":"트럼프 행정부, 감정가 밑으로 적십자 본부 매각 추진","point":"적십자가 '뜻밖의 소식에 당황했다(caught off guard)'는 입장을 전하면서도, GSA의 '매각가가 자체 감정가보다 45% 높고, GSA는 제412조 권한에 따라 행동했으며 적십자는 계속 건물에 남을 수 있다'는 해명을 함께 실었다.","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"name":"워싱턴이그재미너","date":"2026-12-22","headline":"적십자, 본부 매각 논의에서 협의받지 못했다고 밝혀","point":"적십자가 협의받지 못했고 매각할 '법적 근거가 없다'고 밝힌 데 초점을 맞췄다. 워싱턴포스트가 보도한 '2,500만 달러는 감정가(1억 1,100만 달러)의 25% 미만'이라는 내용도 인용했다.","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"name":"브라이트바트","date":"2026-12-21","headline":"MS NOW 스틸, 적십자 건물을 트럼프 도서관으로 바꾸는 것은 '혐오스러운 일'이라고 비판","point":"MS NOW 공동진행자 마이클 스틸의 '혐오스럽다(abomination)' 발언, 로자 델라우로 의원의 '트럼프가 건물을 훔치고 있다'는 비판 등 진보 진영의 반발을 전하면서, GSA가 '모든 거래에 경쟁 입찰이 필요한 것은 아니다'라고 밝혔다고 덧붙였다.","url":"https://www.beloud.com/news/153623495"}],"note":"12월 22일 오전(미 동부시간)까지 확인된 보수 매체 보도는 거래의 적법성에 관한 GSA 해명과 적십자 측 반발을 전하는 사실 보도 중심이었으며, 거래를 적극 옹호하는 사설·논평은 확인되지 않았습니다."},"reactions":{"left":{"label":"진보 성향·민주당 측 반응","items":[{"who":"해킴 제프리스 (차기 하원 민주당 원내대표)","source":"X 게시물 (워싱턴포스트 인용)","date":"2026-12-22","text":"\"트럼프 행정부가 트럼프 가족에게 파는 이른바 매각은 부패한 자기거래(self-dealing)의 전형입니다. 허용하지 않겠습니다.\""},{"who":"제이미 래스킨 (차기 하원 법사위원장)","source":"CNN","date":"2026-12-22","text":"\"자기 가족과 재단에 2,500만 달러에 팔 수 있다면 25달러에도 팔 수 있다… 법 밖의 일이다… 세출권과 감독권, 입법권을 모두 동원해 막겠다. 어느 수준에서도 용납되지 않을 것이다.\""},{"who":"퍼블릭 시티즌 (시민단체)","source":"성명","date":"2026-12-21","text":"\"불법적인 무입찰·시세 훨씬 이하 이전… 명백히 불법인 거래로, 법원과 의회가 막을 것이다.\""},{"who":"@BrittanyinTexas","source":"X","date":"2026-12-22","text":"트럼프가 미 적십자 본부를 '자기 자신의' 대통령도서관 재단에 단 2,500만 달러에 팔고 있다. 부지는 1억 1,100만 달러 이상의 가치다. 제이미 래스킨은 이것이 불법적이고 위헌적이라고 말한다.","url":"https://x.com/BrittanyinTexas/status/2135359141007048930"},{"who":"@BuckyNoseBest","source":"X","date":"2026-12-22","text":"트럼프 가족이 미국 국민에게서 남북전쟁 기념물을 22센트/달러에 사들이고 있다. 100년 넘게 그곳에 있어온 적십자는 신문을 보고서야 거래 사실을 알았다.","url":"https://x.com/BuckyNoseBest/status/2135358014500876329"}]},"right":{"label":"보수 성향 반응","items":[{"who":"스콧 제닝스 (보수 논평가)","source":"CNN (데일리비스트 인용)","date":"2026-12-22","text":"\"적십자가 그대로 남고 흥미로운 박물관이나 교육재단이 들어온다면, 그게 왜 문제인지 모르겠다.\" \"소송이 되겠지만, 오늘 밤에 사기라고 부르기엔 아직 이른 것 같다.\""},{"who":"마이클 태머로 (GSA 대변인)","source":"워싱턴포스트에 보낸 성명","date":"2026-12-21","text":"\"연방 재산 처분에 관한 모든 관련 법률을 준수했고, 적십자 영구 본부 지위를 보존하는 1913년 법률 조항과 이 재산에 관한 모든 역사적 보호 조치를 그대로 유지한다.\""},{"who":"도널드 트럼프 대통령","source":"워싱턴포스트","date":"2026-12-21","text":"이 부지에 \"웨스트윙 확장\" 또는 \"도서관 박물관(트럼프 도서관 박물관)\"을 고려 중이라고 말함."},{"who":"애덤 킨징거 (전 공화당 하원의원)","source":"X 게시물 (GoMcGillMedia 인용)","date":"2026-12-22","text":"새로 구성되는 민주당 의회에 적십자 본부가 있는 부지 매각을 중단해 달라고 촉구."}],"note":"12월 22일 오전(미 동부시간) 기준, 보수 성향 지지층의 이 거래 지지 공개 게시물은 X에서 확인되지 않음 — 미확인."}},"also":[{"title":"상원, 1조 1,500억 달러 국방수권법(NDAA) 56-42로 부결…65년 연속 통과 기록 깨져","detail":"트럼프 대통령은 12월 21일 트루스소셜에 '이란은 졌고 협상을 원한다. 민주당이 국방수권법을 막아 이란에 희망 증서(Hope Certificate)를 줬다'며 '시간과 생명을 잃게 될 것'이라고 썼다(알자지라·폭스뉴스 12월 21일).","source":"알자지라 · 폭스뉴스 · AP (12월 20~21일)"},{"title":"AI 칩 수출 제한 법안, 하원 331-0 통과…트럼프 서명만 남아","detail":"상원도 주말 회의에서 통과했고, 하원이 331-0으로 가결해 트럼프 대통령 책상으로 넘어갔다(NBC뉴스·허프포스트 12월 21일).","source":"NBC News · HuffPost (12월 21일)"},{"title":"의회, 트럼프의 '엡스타인 파일 공개법' 거부권을 연방의회 역사상 최대 표차로 무효화","detail":"하원 415-5, 상원도 수시간 뒤 뒤따라 무효화. 물러나는 마이크 존슨 하원의장은 CNN에서 '하원의 체면을 지키는 게 맞다고 판단했다'고 말했다(아이리시타임스 12월 21일).","source":"The Irish Times (12월 21일)"},{"title":"스페이스X 주식 2주, 수백만 명 아동의 '트럼프 계좌'에 도착","detail":"스페이스X가 계좌당 1주를 기부하고 일론 머스크가 1주를 더 얹었다. 재무부는 7,000만 개 넘는 계좌가 개설됐고 900만 개 넘게 청구됐다고 밝혔다(AP 12월 21일).","source":"AP (12월 21일)"},{"title":"트럼프, 22일 마러라고에서 이스라엘 새 총리 에이젠콧과 회담","detail":"이란 전쟁, 가자 평화 구상, 레바논·시리아 완충지대, 이스라엘-사우디 관계 정상화가 의제(아이리시타임스 12월 21일).","source":"The Irish Times (12월 21일)"}],"links":[{"outlet":"The Washington Post","title":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"outlet":"The Washington Post","title":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"outlet":"AP","title":"Red Cross says it will meet with White House following report its headquarters will be sold","url":"https://apnews.com/article/trump-library-red-cross-headquarters-sale-27a6939aa3258be9dc492d9846bba645"},{"outlet":"BBC","title":"Democrats vow to block reported sale of American Red Cross HQ to Trump library foundation","url":"https://www.bbc.com/news/articles/ck5yy3p0py7qo"},{"outlet":"CNN","title":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"},{"outlet":"Fox News (LiveNOW from FOX)","title":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"outlet":"Washington Examiner","title":"Red Cross says it was not consulted on reported GSA sale of headquarters","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"outlet":"The Hill","title":"Trump administration moves to sell Red Cross headquarters to presidential library","url":"https://thehill.com/homenews/administration/6296171-trump-library-buys-red-cross-hq/"},{"outlet":"The Daily Beast","title":"Kaitlan Collins Corners Scott Jennings on Trump's Brazen Land Grab","url":"https://www.thedailybeast.com/obsessed/kaitlan-collins-corners-scott-jennings-on-trumps-brazen-land-grab"},{"outlet":"Public Citizen","title":"Selling of Red Cross Building to Trump's Presidential Library 'Patently Illegal'","url":"https://www.citizen.org/news/selling-of-red-cross-building-to-trumps-presidential-library-patently-illegal/"},{"outlet":"Al Jazeera","title":"Trump says Iran given 'hope certificate' after Pentagon funding bill fails","url":"https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails"},{"outlet":"Fox News","title":"Senate's overnight scramble ends with historic Pentagon setback and last-minute wins for Trump","url":"https://www.foxnews.com/politics/senate-overnight-scramble-ends-historic-pentagon-setback-last-minute-wins-trump"},{"outlet":"AP","title":"Defense bill fails to advance despite a 6-decade streak of passage in Congress","url":"https://apnews.com/article/senate-approve-defense-bill-ndaa-iran-war-a05558a7b161da1850f05771858df0cc"},{"outlet":"NBC News","title":"House passes AI chip export restrictions, sending bill to Trump's desk","url":"https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847"},{"outlet":"The Irish Times","title":"US House speaker Mike Johnson defends decision to override Trump veto of Epstein files","url":"https://www.irishtimes.com/world/us/2026/12/21/us-house-speaker-mike-johnson-defends-decision-to-override-trump-veto-of-epstein-files/"},{"outlet":"AP","title":"2 SpaceX shares arrive in millions of Trump Accounts for children","url":"https://apnews.com/article/trump-accounts-spacex-61b3e0651c152c93bdcd662261932d46"}]},"en":{"headline":"Trump administration agrees to sell Red Cross headquarters block to his library foundation for $25M — Democrats vow to block","summary":"The Washington Post reported on Dec. 21 that the General Services Administration (GSA) agreed to sell a three-building complex on a full city block near the White House, home to the American Red Cross headquarters, to President Donald Trump's presidential library foundation for $25 million; the District assesses the property at more than $111 million, while the GSA says the price was 45% higher than its appraisal and that the sale followed applicable laws. The Red Cross, whose site Congress designated in 1913 as its permanent headquarters with the U.S. government retaining ownership, said it was not consulted and sees 'no legal basis' for the sale (AP, Dec. 22). Trump told The Washington Post he is considering 'an expansion of the West Wing' or 'a library museum, the Trump library museum,' and incoming Democratic leaders vowed to block the deal once they take control of Congress in January (The Washington Post and BBC, Dec. 22).","keyPoints":["Sale price $25 million vs. D.C. assessed value of more than $111 million; GSA says the price was 45% above its own appraisal","GSA cites Section 412 of the Consolidated Appropriations Act of 2005; 36 U.S.C. § 300108 says the U.S. government 'shall retain ownership' of the Red Cross headquarters","Deal signed Dec. 21, closing expected in 90 days; Red Cross says it was not consulted and is seeking a meeting with the White House"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"The Washington Post","date":"2026-12-21","headline":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","point":"Broke the story: the GSA agreed to sell the city block for $25 million after closed-door negotiations between an agency run by Trump's appointees and the president's library foundation, and reported that Trump is considering 'an expansion of the West Wing' or 'a library museum, the Trump library museum' there.","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"name":"The Washington Post","date":"2026-12-22","headline":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","point":"Quoted incoming House Minority Leader Hakeem Jeffries calling it 'the classic definition of corrupt self-dealing' and incoming Judiciary Chairman Jamie Raskin saying Democrats will use 'the appropriations power, the oversight power, and our lawmaking power' to shut it down.","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"name":"CNN","date":"2026-12-22","headline":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","point":"Focused on Democratic opposition; also aired a CNN interview in which Raskin said 'It will not stand at any level' and conservative commentator Scott Jennings said he would wait to see what 'the courts and the Congress' have to say.","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"}]},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Fox News (LiveNOW from FOX)","date":"2026-12-22","headline":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","point":"Reported the deal and the Red Cross saying it was 'caught off guard,' while carrying the GSA's response that the $25 million price was 45% higher than the property's appraised value, that GSA acted under Section 412 authority, and that the Red Cross would still be allowed to remain on the property.","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"name":"Washington Examiner","date":"2026-12-22","headline":"Red Cross says it was not consulted on reported GSA sale of headquarters","point":"Led with the Red Cross's statement that it was not informed and sees 'no legal basis' for the sale, citing The Washington Post's report that the $25 million price is less than 25% of the property's assessed value.","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"name":"Breitbart","date":"2026-12-21","headline":"MS NOW's Steele: Turning Red Cross Building into Library for Trump an 'Abomination'","point":"Covered liberal criticism of the deal, including MS NOW co-host Michael Steele calling it an 'abomination' and Rep. Rosa DeLauro (D-Conn.) saying Trump is 'stealing' the building, while noting the GSA's statement that competitive bidding is not required for every transaction.","url":"https://www.beloud.com/news/153623495"}],"note":"As of the morning of Dec. 22 (ET), the right-leaning coverage reviewed was mainly factual reporting on the GSA's legal defense and the Red Cross's objection; no editorials actively defending the deal were identified."},"reactions":{"left":{"label":"Progressive-leaning and Democratic reactions","items":[{"who":"Rep. Hakeem Jeffries (incoming House Speaker)","source":"X post (via The Washington Post)","date":"2026-12-22","text":"\"The so-called sale by the Trump administration to the Trump family is the classic definition of corrupt self-dealing. We will not let it stand.\""},{"who":"Rep. Jamie Raskin (incoming House Judiciary chair)","source":"CNN","date":"2026-12-22","text":"\"If he can sell it to his own family and foundation for $25 million, he can sell it to his own family and foundation for $25. It's outside of the law... We're going to use the appropriations power, the oversight power, and our lawmaking power to shut this down. It will not stand at any level.\""},{"who":"Public Citizen (advocacy group)","source":"Statement","date":"2026-12-21","text":"\"An illegal, no-bid, far-below-market transfer to the Trump Presidential Library Foundation... a patently illegal transaction that will be blocked by the courts and Congress.\""},{"who":"@BrittanyinTexas","source":"X","date":"2026-12-22","text":"Trump is selling the American Red Cross HQ to HIS OWN PRESIDENTIAL LIBRARY FOUNDATION for just $25M. The property is worth more than $111M. Jamie Raskin says this is ILLEGAL AND UNCONSTITUTIONAL.","url":"https://x.com/BrittanyinTexas/status/2135359141007048930"},{"who":"@BuckyNoseBest","source":"X","date":"2026-12-22","text":"The Trump family is buying a Civil War memorial from the American people for 22 cents on the dollar and the Red Cross, which has called it home for more than a century, had to read about the deal in the newspaper.","url":"https://x.com/BuckyNoseBest/status/2135358014500876329"}]},"right":{"label":"Conservative-leaning reactions","items":[{"who":"Scott Jennings (conservative commentator)","source":"CNN (via The Daily Beast)","date":"2026-12-22","text":"\"If the Red Cross gets to stay and some interesting museum or educational foundation goes in there, I don't know why that would be a problem.\" He also said, \"It sounds like there's going to be litigation... To call it fraudulent tonight might be a little soon.\""},{"who":"Michael Tammero (GSA spokesperson)","source":"Statement to The Washington Post","date":"2026-12-21","text":"The sale \"followed all applicable laws governing federal property disposal, retained the preexisting 1913 statute that preserves the facility as the permanent headquarters of the American Red Cross, and leaves in force all historic protections associated with this property.\""},{"who":"President Donald Trump","source":"The Washington Post","date":"2026-12-21","text":"Said he is considering \"an expansion of the West Wing\" or a \"library museum, the Trump library museum\" for the complex."},{"who":"Adam Kinzinger (former Republican congressman)","source":"X post (via GoMcGillMedia)","date":"2026-12-22","text":"Urged the incoming Democratic Congress to stop the sale of the city block where the Red Cross headquarters sits."}],"note":"No clearly supportive public posts from right-leaning supporters on this deal were identified on X as of Dec. 22 morning (ET) — marked unverified."}},"also":[{"title":"Senate blocks $1.15T NDAA in 56-42 vote, ending 65-year streak","detail":"Trump wrote on Truth Social on Dec. 21 that Iran was 'losing badly and desperate to surrender, or make a deal, and the Democrats have just given them a Hope Certificate by, incredibly, blocking the annual Defense Authorization Bill... This move will cost us time and lives' (Al Jazeera, Fox News; Dec. 21).","source":"Al Jazeera · Fox News · AP (Dec. 20-21)"},{"title":"House passes AI chip export limits 331-0, sending bill to Trump's desk","detail":"The Senate passed the narrower bill in a rare weekend session; the House followed 331-0, so it now goes to President Trump for his signature (NBC News, HuffPost; Dec. 21).","source":"NBC News · HuffPost (Dec. 21)"},{"title":"Congress overrides Trump's veto of Epstein Files Transparency Act","detail":"The House voted 415-5 and the Senate followed hours later — the biggest veto override vote in congressional history. Outgoing Speaker Mike Johnson defended the override on CNN (The Irish Times, Dec. 21).","source":"The Irish Times (Dec. 21)"},{"title":"Two SpaceX shares arrive in millions of Trump Accounts for children","detail":"SpaceX donated one share to each account and CEO Elon Musk matched it. Treasury Secretary Scott Bessent said more than 70 million accounts have been set up and more than 9 million claimed (AP, Dec. 21).","source":"AP (Dec. 21)"},{"title":"Trump to meet Israel's new PM Gadi Eisenkot at Mar-a-Lago on Tuesday","detail":"Agenda includes the war with Iran, the Gaza peace plan, Israel's buffer zones in Lebanon and Syria, and Israel-Saudi normalization (The Irish Times, Dec. 21).","source":"The Irish Times (Dec. 21)"}],"links":[{"outlet":"The Washington Post","title":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"outlet":"The Washington Post","title":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"outlet":"AP","title":"Red Cross says it will meet with White House following report its headquarters will be sold","url":"https://apnews.com/article/trump-library-red-cross-headquarters-sale-27a6939aa3258be9dc492d9846bba645"},{"outlet":"BBC","title":"Democrats vow to block reported sale of American Red Cross HQ to Trump library foundation","url":"https://www.bbc.com/news/articles/ck5yy3p0py7qo"},{"outlet":"CNN","title":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"},{"outlet":"Fox News (LiveNOW from FOX)","title":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"outlet":"Washington Examiner","title":"Red Cross says it was not consulted on reported GSA sale of headquarters","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"outlet":"The Hill","title":"Trump administration moves to sell Red Cross headquarters to presidential library","url":"https://thehill.com/homenews/administration/6296171-trump-library-buys-red-cross-hq/"},{"outlet":"The Daily Beast","title":"Kaitlan Collins Corners Scott Jennings on Trump's Brazen Land Grab","url":"https://www.thedailybeast.com/obsessed/kaitlan-collins-corners-scott-jennings-on-trumps-brazen-land-grab"},{"outlet":"Public Citizen","title":"Selling of Red Cross Building to Trump's Presidential Library 'Patently Illegal'","url":"https://www.citizen.org/news/selling-of-red-cross-building-to-trumps-presidential-library-patently-illegal/"},{"outlet":"Al Jazeera","title":"Trump says Iran given 'hope certificate' after Pentagon funding bill fails","url":"https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails"},{"outlet":"Fox News","title":"Senate's overnight scramble ends with historic Pentagon setback and last-minute wins for Trump","url":"https://www.foxnews.com/politics/senate-overnight-scramble-ends-historic-pentagon-setback-last-minute-wins-trump"},{"outlet":"AP","title":"Defense bill fails to advance despite a 6-decade streak of passage in Congress","url":"https://apnews.com/article/senate-approve-defense-bill-ndaa-iran-war-a05558a7b161da1850f05771858df0cc"},{"outlet":"NBC News","title":"House passes AI chip export restrictions, sending bill to Trump's desk","url":"https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847"},{"outlet":"The Irish Times","title":"US House speaker Mike Johnson defends decision to override Trump veto of Epstein files","url":"https://www.irishtimes.com/world/us/2026/12/21/us-house-speaker-mike-johnson-defends-decision-to-override-trump-veto-of-epstein-files/"},{"outlet":"AP","title":"2 SpaceX shares arrive in millions of Trump Accounts for children","url":"https://apnews.com/article/trump-accounts-spacex-61b3e0651c152c93bdcd662261932d46"}]}}},"2026-12-23":{"date":"2026-12-23","kr":{"updatedAt":"2026-12-23 07:45 ET","headline":"이재명 대통령, 청와대서 '부동산 불법투기 대책회의' 주재…'부동산감독원' 설립 방안 논의","summary":"연합뉴스·한겨레 보도에 따르면, 이재명 대통령은 12월 23일 오후 4시 청와대에서 '부동산 불법투기 대책회의'를 주재해 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장들과 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황을 점검하고 범정부 차원의 대응체계 강화 방안을 논의했다. 뉴시스·뉴스핌(12월 23일) 보도에 따르면 회의에서는 각 부처에 흩어진 부동산 불법행위 조사·수사 기능을 국무총리실 산하로 모으는 '부동산감독원' 설립 방안도 논의됐으며, 청와대는 \"이번 회의에서 논의된 내용을 바탕으로 후속 조치를 신속히 추진하고, 이행 상황을 지속 점검하겠다\"고 밝혔다. 매일경제(12월 23일) 보도에 따르면 부동산감독원은 이 대통령의 대선 공약으로, 관련 법안은 기존 기관과의 업무 중복, 개인정보·재산권 침해 논란 등으로 국회 정무위원회에 계류 중이다.","keyPoints":["회의: 12월 23일 오후 4시 청와대, 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장 참석 (청와대 보도자료·연합뉴스, 12월 23일)","안건: '집값 띄우기'·기획부동산 등 불법행위 대응 상황 점검, 범정부 대응체계 강화, 국무총리실 산하 '부동산감독원' 설립 방안 논의 (뉴시스·뉴스핌, 12월 23일)","부동산감독원법 4건(김현정·황운하·진성준·윤종오 의원 대표발의) 국회 정무위 계류 / 정부는 특사경 기능 이관으로 조사·수사 범위를 현행 3개에서 30개로 확대하겠다는 목표 (김성완 청와대 대변인 12월 14일 브리핑·매일경제 12월 23일)"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-23","headline":"이 대통령, 부동산 불법투기 대책회의 주재...‘부동산감독원’ 설립 논의","point":"청와대 보도자료를 인용해 이 대통령이 이날 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황과 부동산감독원 설립 방안을 논의했다고 전했다. 회의에는 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 관계 기관장이 참석했고, 정부는 논의 내용을 토대로 후속 조처를 신속히 추진하고 이행 상황을 지속 점검할 계획이라고 밝혔다.","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"name":"노컷뉴스","date":"2026-12-23","headline":"李대통령, 범정부 회의 주재하며 '부동산 불법투기 대책' 논의","point":"회의 내용과 함께 김성완 청와대 대변인의 12월 14일 '국민안전 플러스' 브리핑을 재인용해 부동산감독원이 국토교통부·지방자치단체의 부동산 특별사법경찰 기능을 넘겨받게 될 것이라고 전했다. 대변인의 '부정청약 의심 사례 354건 신속 수사', '부동산 범죄 3차 특별단속 강화' 언급도 함께 소개했다.","url":"https://www.nocutnews.co.kr/news/6626482"},{"name":"MBC","date":"2026-12-23","headline":"이 대통령 \"불법투기 대응 강화\"‥부동산 대책회의 주재","point":"청와대 설명을 인용해 회의가 시장 질서를 교란하고 주거 안정을 위협하는 부동산 불법행위에 대한 관계기관 대응 상황 점검과 범정부 대응체계 강화 방안 논의를 위해 마련됐다고 보도했다. 참석자들이 집값 띄우기·기획부동산 대응 상황을 점검하고 부동산감독원 설립 방안을 논의했으며, 정부가 후속 조치를 신속히 추진할 계획이라고 전했다.","url":"https://imnews.imbc.com/news/2026/politics/article/10002739_36911.html"}],"note":"12월 23일 21시 40분(KST)까지 확인된 진보 성향 매체 보도는 청와대 보도자료·브리핑을 중심으로 한 사실 보도 위주였으며, 부동산감독원 신설을 직접 옹호하거나 비판하는 사설·논평은 확인되지 않았습니다. 경향신문·오마이뉴스는 같은 시각 기준 이번 회의를 다룬 기사를 확인하지 못했습니다 — 미확인."},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"조선비즈","date":"2026-12-23","headline":"李, 부동산 불법 행위 단속 '부동산감독원 설립' 논의","point":"청와대 보도자료를 인용해 이 대통령이 이날 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황을 점검한 뒤 부동산감독원 설립 방안을 논의했다고 보도했다. 청와대가 밝힌 회의 취지와 '후속 조치 신속 추진·이행 상황 지속 점검' 방침을 그대로 전했다.","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/23/CDZN3LEKMZAPVFQQPOOJ5N7VNY/"},{"name":"중앙일보","date":"2026-12-23","headline":"李대통령, ‘집값 띄우기·기획부동산’ 불법행위 대응 상황 점검","point":"청와대 보도자료를 토대로 이 대통령이 이날 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 대응 상황 점검과 부동산감독원 설립 방안 논의가 이뤄졌다고 전했다. 회의에는 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장이 참석했다.","url":"https://www.joongang.co.kr/article/25490326"},{"name":"매일경제","date":"2026-12-23","headline":"대선 공약 ‘부동산감독원’, 다시 띄우는 李대통령","point":"회의 내용과 함께 부동산감독원이 이 대통령의 대선 공약으로 2021년 민주당 대선 경선 때부터 거론됐고, 정부가 지난해 11월 부동산감독추진단을 출범시켰다고 설명했다. 기존 관계기관과의 업무 중복 문제, 조사 및 수사 기능의 범위, 개인정보나 재산권 침해 논란 등으로 관련 법안이 국회에 계류 중이라고 전했다.","url":"https://www.mk.co.kr/news/politics/12241715"}],"note":"보수 성향 매체들은 이날 회의를 사실 보도 중심으로 전하면서 부동산감독원 법안이 업무 중복·개인정보 및 재산권 침해 논란 등으로 국회에 계류 중이라는 배경을 함께 짚었습니다. 회의나 감독원 신설을 직접 비판하는 사설·논평은 12월 23일 21시 40분(KST)까지 확인되지 않았습니다."},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"@cutejm818","source":"X","date":"2026-12-23","text":"\"16일 사실상 부동산감독원 설치법의 정부안을 대표 발의한 김현정 의원실에 따르면, 김 의원은 해당 법안의 조속한 처리를 희망하고 있다. 김 의원실의 희망과 달리 민주당 지도부는 현재 부동산감독원 설치에 적극적이지 않다.\" — 부동산감독원 법안 처리 지연과 여당 지도부의 소극적 태도를 지적한 게시물(이데일리 기사를 링크).","url":"https://x.com/cutejm818/status/2135687086858780702"},{"who":"@marmyung","source":"X","date":"2026-12-21","text":"\"전월세 힘든 거? 맞습니다. 서울 아파트가 1년 새 10% 넘게 올랐는데 안 힘들면 거짓말이죠. 규제 때문에 전세 매물 줄었다는 비판, 정부가 들어야 합니다. 근데 진짜 열받는 건 따로 있습니다. 집값 띄우기, 부정청약, 농지투기. 부동산범죄로 1년 동안 적발된 사람만 3,565명입니다…\" — 전월세난 비판은 인정하면서도 불법 투기 단속의 필요성을 강조한 게시물.","url":"https://x.com/marmyung/status/2134909270567366886"},{"who":"@Gentleman900419","source":"X","date":"2026-12-19","text":"\"부동산감독원 설치 대찬성.\" — 부동산감독원 신설을 지지하는 짧은 게시물.","url":"https://x.com/Gentleman900419/status/2134259880576029044"},{"who":"@sorryjamjam","source":"X","date":"2026-12-22","text":"\"부동산감독원 법안 통과 좀 부탁드립니다\" — 세 개의 계정(@ms2030·@dudehowru·@yesiksan)을 태그해 법안 통과를 촉구한 게시물.","url":"https://x.com/sorryjamjam/status/2135332701909491915"}],"note":"12월 23일 저녁(KST)까지 확인된 진보 성향 지지층·공개 게시물은 부동산감독원 신설 지지와 법안 처리 촉구, 단속 필요성 옹호가 주를 이뤘고, 일부 게시물은 12월 19~22일에 올라온 것입니다. 학계·시민사회 성명은 확인되지 않았습니다 — 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"정점식 국민의힘 원내대표","source":"국회 의원총회 (연합뉴스)","date":"2026-12-23","text":"\"시장에 대한 이해가 너무 부족하다는 것이 고스란히 드러나는 발언\"이라며 \"완전히 딴 세상에 살고 있다\"고 비판 — 이 대통령이 12월 22일 국무회의에서 전월세 물량이 늘고 있다고 말한 데 대한 반응. \"정부가 정책의 초점을 맞춰야 할 대상은 매물의 총량이 아니라 가격\"이라고 주장.","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"who":"박충권 국민의힘 수석대변인","source":"국민의힘 논평","date":"2026-12-23","text":"\"매매 사다리가 끊긴 서민들이 울며 겨자 먹기로 월세로 밀려나거나 외곽 지역 '생존 매수'에 내몰리는 마당에 대통령의 발언은 국민을 두 번 울리는 궤변일 뿐\" — 정부 대책을 \"근본 처방과는 거리가 먼 '쪼개 임대'와 '공공임대 문턱 낮추기'\"라고 규정하고 \"재개발·재건축 규제 완화를 비롯해 대출·실거주·세제 등 민간 공급을 가로막는 족쇄부터 과감히 풀어야 한다\"고 촉구.","url":"https://www.peoplepowerparty.kr/news/comment_view/BBSDD0001/117827"},{"who":"유승민 전 국민의힘 의원","source":"SNS (연합뉴스)","date":"2026-12-23","text":"\"대통령 혼자 따로 보는 통계가 있는 건지 황당하다\"며 \"정작 중요한 것은 전월세의 가격\"이라고 비판.","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"who":"@Tesla_Optimus_K","source":"X","date":"2026-12-15","text":"\"집값 띄우기 잡겠다고 수사권까지 들고 나오는 부동산감독원… 집값 못 잡으니까 수사권 슈퍼기구로 때우겠다는 거잖아. 금융계좌까지 들여다보겠다는 좌파 특유의 감시 본능이지… 개인정보 침해 우려로 법안은 국회에 아직 걸려 있고.\" — 부동산감독원 신설을 비판한 게시물.","url":"https://x.com/Tesla_Optimus_K/status/2132647989990838745"}],"note":"12월 23일 공개된 보수 진영 반응은 이날 부동산감독원 회의 자체보다 전날 국무회의의 전월세 발언과 정부 부동산 대책을 겨냥한 것이 대부분입니다. 부동산감독원 신설을 직접 비판하는 보수 성향 X 게시물은 12월 23일 기준 새로 확인되지 않아 가장 최근 확인된 관련 게시물(12월 15일)을 실었습니다 — 회의에 대한 보수 성향 X 게시물은 미확인."}},"also":[{"title":"국민의힘 \"李 '전월세 씨 안 말랐다'에 완전히 딴 세상 살아\"…민간 공급 규제 완화 촉구","detail":"국민의힘 정점식 원내대표는 12월 23일 의원총회에서 이 대통령의 전월세 물량 발언을 비판하며 12월 14일까지 서울 아파트 전셋값 상승률이 9.85%로 지난해 같은 기간의 세 배에 육박한다는 한국부동산원 통계를 근거로 들었다. 박충권 수석대변인은 논평에서 재개발·재건축 규제 완화와 대출·실거주·세제 규제 철폐를 촉구했다(연합뉴스 12월 23일).","source":"연합뉴스 (12월 23일)"},{"title":"국회, 일몰법안 처리 두고 필리버스터 공방…의사일정 합의 불발로 본회의 정회","detail":"국민의힘이 12월 23일 본회의에서 기업구조조정촉진법 처리 직후 예금자보호법·청년고용촉진특별법 등 일몰법안 8건에도 필리버스터를 예고하면서 여야 의사일정 협의가 불발돼 본회의가 정회됐다. 한병도 더불어민주당 원내대표는 \"국민의 삶을 볼모로 잡는 행위\"라고 비판했다(국민일보·연합뉴스 12월 23일).","source":"국민일보·연합뉴스 (12월 23일)"},{"title":"정부, 제2차 공공기관 지방이전 계획 발표…한국은행 세종, 농협 전북 등 174곳","detail":"한성숙 국무총리 주재 합동 브리핑에서 174개 기관의 지방 이전 계획이 발표됐다. 한국은행은 세종으로 옮기고 산업은행·수출입은행·기업은행·금융감독원 등은 서울에 남는다(프레시안·노컷뉴스 12월 23일).","source":"프레시안·노컷뉴스 (12월 23일)"},{"title":"국토부, 외국인 부동산 거래 위법 의심 543건 적발…미국 150건·중국 125건","detail":"국토교통부는 지난해 6월부터 올해 7월까지 신고된 외국인 부동산 거래 중 이상거래 840건을 조사해 계약일 거짓 신고·편법 증여·해외자금 불법 반입 등 위법 의심 행위 543건을 관계기관에 통보했다고 12월 22일 밝혔다(한겨레·노컷뉴스 12월 22일).","source":"한겨레·노컷뉴스 (12월 22일)"}],"links":[{"outlet":"한겨레","title":"이 대통령, 부동산 불법투기 대책회의 주재...‘부동산감독원’ 설립 논의","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"outlet":"연합뉴스","title":"李대통령, '집값 띄우기·기획부동산' 불법행위 대응 상황 점검","url":"https://www.yna.co.kr/view/AKR20261223172600001"},{"outlet":"노컷뉴스","title":"李대통령, 범정부 회의 주재하며 '부동산 불법투기 대책' 논의","url":"https://www.nocutnews.co.kr/news/6626482"},{"outlet":"MBC","title":"이 대통령 \"불법투기 대응 강화\"‥부동산 대책회의 주재","url":"https://imnews.imbc.com/news/2026/politics/article/10002739_36911.html"},{"outlet":"뉴스1","title":"李대통령 '부동산 불법투기 대책회의' 주재…부동산감독원 설립 논의","url":"https://www.news1.kr/politics/president/6397163"},{"outlet":"뉴시스","title":"이 대통령, '부동산 불법 투기 대책회의' 주재…범정부 대응 강화 논의","url":"https://www.newsis.com/view/NISX20261223_0003921961"},{"outlet":"뉴스핌","title":"李대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 방안 논의","url":"https://www.newspim.com/news/view/20261223001282"},{"outlet":"파이낸셜뉴스","title":"李대통령, 부동산 불법투기 대책회의 주재…부동산감독원 설립 방안 논의","url":"https://www.fnnews.com/news/202612231938076148"},{"outlet":"조선비즈","title":"李, 부동산 불법 행위 단속 '부동산감독원 설립' 논의","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/23/CDZN3LEKMZAPVFQQPOOJ5N7VNY/"},{"outlet":"중앙일보","title":"李대통령, ‘집값 띄우기·기획부동산’ 불법행위 대응 상황 점검","url":"https://www.joongang.co.kr/article/25490326"},{"outlet":"매일경제","title":"대선 공약 ‘부동산감독원’, 다시 띄우는 李대통령","url":"https://www.mk.co.kr/news/politics/12241715"},{"outlet":"한국일보","title":"이 대통령, 부동산 불법투기 대책회의 주재… 부동산감독원 설립 논의","url":"https://www.hankookilbo.com/news/article/A2026122319080000143"},{"outlet":"이데일리","title":"李대통령, 부동산 불법투기 대책회의 주재…감독원 설립 논의","url":"https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=05421846645681472"},{"outlet":"연합뉴스","title":"국힘, 李대통령 '전월세 씨 안 말랐다'에 \"완전히 딴 세상 살아\"","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"outlet":"국민일보","title":"김현정 “청년 대변한다면서 청년고용법 필리버스터…국힘 이중적”","url":"https://www.kmib.co.kr/article/20261223502147"},{"outlet":"프레시안","title":"한국은행 세종으로…정부, 공공기관 174곳 이전 발표","url":"https://www.pressian.com/pages/articles/2026122310531492700"}]},"us":{"updatedAt":"2026-12-23 07:45 ET","ko":{"headline":"트럼프 대통령, 이스라엘 새 총리 에이젠콧과 마러라고 첫 회담…이란 즉각 군사행동 '계획 없음', 하마스 비무장 실패 시 지원·대이스라엘 군사원조 종료 확인","summary":"AP·BBC(12월 22~23일) 보도에 따르면 도널드 트럼프 미국 대통령은 12월 22일 플로리다 마러라고에서 이스라엘의 새 총리 가디 에이젠콧과 취임 후 첫 대면 회담을 갖고, 이란에 대한 새 군사행동에 대해 \"즉각적인 계획은 없다\"고 말했다. 같은 보도에 따르면 트럼프 대통령은 하마스가 무장을 해제하지 않을 경우 이스라엘의 군사행동을 지원하겠다고 밝히고 이스라엘이 시리아에 영토를 반환할 것으로 예상한다고 말했으며, 미국의 대이스라엘 연간 군사원조(약 38억 달러)에 대해서는 \"그들은 더 이상 그 돈이 필요하지 않다\"며 종료를 확인했다. 워싱턴포스트(12월 22일)는 이 발언이 새 공습을 촉구해온 베냐민 네타냐후 전 총리에 대한 반박이자 에이젠콧 총리에 대한 지지였다고 전했고, 폭스뉴스(12월 22일)는 트럼프 대통령이 원조 종료 시점(즉시 종료인지 2028년까지 유지인지)은 명확히 하지 않았고 에이젠콧 총리는 원조 문제를 공개적으로 언급하지 않았다고 보도했다.","keyPoints":["회담: 12월 22일 플로리다 마러라고, 에이젠콧 총리 취임(12월 10일) 12일 뒤 첫 대면 회담 (폭스뉴스·AP, 12월 22일)","이란: 트럼프 \"즉각적인 계획은 없다\" / 이란이 '사실상 항복'하지 않으면 1월에 결정할 수 있다고 언급 / 에이젠콧은 핵무기 보유 저지가 최우선이라고 밝혀 (BBC·AP, 12월 22~23일)","미국 대이스라엘 군사지원: 2016년 10년 협정으로 연 38억 달러(2028 회계연도까지) / 트럼프 \"그들은 더 이상 필요하지 않다\" / 에이젠콧 \"2027년 갑작스러운 중단은 심각한 문제\" (폭스뉴스·워싱턴타임스·BBC, 12월 22~23일)"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"AP","date":"2026-12-22","headline":"트럼프, 이스라엘 에이젠콧과 이란 새 군사행동 '즉각적 계획 없음'","point":"1시간 넘는 회담 뒤 트럼프 대통령이 이란에 대한 새 군사행동이 당장은 필요하지 않다고 말하며 이란이 군사·경제적으로 압박을 받고 있다고 주장했다고 보도했다. 같은 날 회담 직전 네타냐후 전 총리가 트럼프 대통령과 에이젠콧 총리에게 이란에 대한 새 공습을 촉구했다고 전했다.","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"name":"워싱턴포스트","date":"2026-12-22","headline":"트럼프, 새 이스라엘 총리와 회담 후 이란에 '즉각적' 계획 없다고 밝혀","point":"회담을 에이젠콧 총리가 훼손된 미·이스라엘 관계를 재건하려는 자리로 보도하고, 트럼프 대통령의 발언을 새 공습을 요구해온 네타냐후 전 총리에 대한 반박으로 분석했다. 트럼프 대통령이 두 지도자가 이란에 똑같이 강경하다고 말해 에이젠콧 총리를 뒷받침했으며, 회담 몇 시간 전 이스라엘 기자와의 인터뷰에서는 네타냐후 전 총리를 비판했다고 전했다.","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"name":"Politico","date":"2026-12-22","headline":"에이젠콧과 첫 회담 뒤 트럼프, 지금은 이란 공습 계획 없다고 밝혀","point":"트럼프 대통령이 이란이 '사실상 항복'하지 않으면 1월에 결정을 내릴 것으로 예상한다고 말했고, 회담에서 무역·이란·하마스·헤즈볼라 등을 논의했다고 보도했다.","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"}],"note":"진보·리버럴 성향 보도는 회담의 '이란 즉각 행동 없음' 발표와 네타냐후 전 총리와의 결별, 군사원조 종료를 중심으로 보도했습니다."},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"폭스뉴스","date":"2026-12-22","headline":"트럼프, 에이젠콧 회담 뒤 이란에 '즉각적 계획 없음'…이스라엘 내부 불안도 언급","point":"트럼프 대통령이 회담에서 무역·이란·하마스·헤즈볼라 등을 논의했고 이란에 '즉각적인 계획은 전혀 없다(no immediate plan at all)'며 \"당장 뭔가를 찾고 있지 않다\"고 말했다고 보도했다. 대이스라엘 군사원조에 대해서는 트럼프가 즉시 종료인지 2028년까지 유지인지 명확히 하지 않았고 에이젠콧 총리는 이 문제를 공개적으로 언급하지 않았다고 전했다.","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"name":"뉴욕포스트","date":"2026-12-22","headline":"트럼프, 새 이스라엘 총리 에이젠콧과 36초 악수…군사원조에는 물러서지 않아","point":"36초 악수와 1시간 넘는 단독 회담이 있었다고 전하며, 트럼프 대통령이 이스라엘의 연 40억 달러 규모 군사원조 연장 요청을 받아들이지 않았다고 보도했다. 회담이 이란 전쟁, 가자 평화 구상, 무역, 역내 관계를 다뤘다고 전했다.","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"name":"워싱턴타임스","date":"2026-12-22","headline":"에이젠콧, 트럼프의 대이스라엘 군사원조 종료를 돌리지 못해…\"그들은 더 이상 필요하지 않다\"","point":"트럼프 대통령의 발언이 이스라엘의 기대를 꺾었다고 보도하며, 2016년 오바마 행정부 시절의 10년간 380억 달러 협정과 지난 11월 3일 트럼프 대통령의 원조 종료 발표를 배경으로 설명했다. 에이젠콧 총리가 트럼프 대통령을 '이스라엘의 가장 좋은 친구'라고 말했으나 원조의 미래는 공개 언급하지 않았다고 전했다.","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"}],"note":"미국 보수 매체들은 회담 결과와 군사원조 종료 발표, 트럼프 대통령의 발언을 사실 중심으로 전했습니다. 회담이나 트럼프 대통령을 직접 비판·옹호하는 사설·논평은 12월 23일 오전(ET)까지 확인된 바로는 뚜렷하지 않았습니다."},"reactions":{"left":{"label":"진보 성향·민주당 측 반응","items":[{"who":"잭 리드 상원의원 (민주당, 상원 군사위원장 내정자)","source":"성명 (The Hill)","date":"2026-12-22","text":"\"국방부 지도부에 대한 책임 규명은 필수적이며 오래 지체됐습니다. 이란과의 전쟁이 10개월째인데 의회는 전쟁의 명분, 비용, 수행 방식, 최종 목표에 대한 공개 청문회를 단 한 차례도 열지 않았습니다.\" — 헤그세스 국방장관 등에 1월 청문회 출석을 요구.","url":"https://thehill.com/homenews/6297562-trump-eisenkot-to-discuss-gaza-iran/"},{"who":"척 슈머 상원의원 (민주당, 차기 상원 원내대표)","source":"성명 (World Israel News)","date":"2026-12-22","text":"에이젠콧 총리에게 \"네타냐후의 참담한 노선에서 크게 방향을 전환해 이번 지도부 교체를 가자·서안지구·역내의 실질적이고 의미 있는 정책 변화로 이어가라\"고 촉구.","url":"https://worldisraelnews.com/democrats-attempt-arms-embargo-on-israel-uae/"},{"who":"샤라 제이콥스 하원의원 (캘리포니아, 민주당)","source":"X 게시물 (가디언 라이브 인용)","date":"2026-12-22","text":"\"트럼프가 휴일을 틈타 또 다른 불법 침공 — 이번엔 쿠바 — 을 준비하고 있는 것 같습니다. 쿠바를 침공해 정권을 무너뜨리거나 지도자를 납치하는 것은…\" — 같은 날 트럼프 대통령이 쿠바에 대한 임박한 군사행동설을 부인한 것을 두고 비판.","url":"https://www.theguardian.com/us-news/live/2026/dec/22/ai-chip-export-controls-china-trump-eisenkot-meeting-israel-red-cross-latest-news-updates"},{"who":"@jabarivocmedia","source":"X","date":"2026-12-23","text":"마러라고 회담을 두고 \"팔레스타인인들에 대한 계속되는 제노사이드의 책임자들\"이라며 미국의 군사원조 시점과 규모는 여전히 논쟁 중이라고 비판.","url":"https://x.com/jabarivocmedia/status/2135716298134782160"}],"note":"미국 민주당 지도부와 진보 성향 공개 게시물은 회담 결과 자체보다 이란 전쟁에 대한 의회 감독, 대이스라엘 무기·원조, 쿠바 개입 우려 등을 중심으로 반응했습니다."},"right":{"label":"보수 성향 반응","items":[{"who":"베냐민 네타냐후 전 이스라엘 총리 (리쿠드 대표)","source":"폭스뉴스 '폭스 앤 프렌즈' 인터뷰 (워싱턴이그재미너)","date":"2026-12-22","text":"\"이스라엘에 대한 위험이 너무 커서 실제로 '죽음의 위험(mortal peril)'이다… 시간이 흐르고 있다. 많은 시간이 이미 흘렀고, 때가 가까웠다. 우리는 행동해야 한다.\" — 이란에 대한 재공습을 촉구하며 미국과 함께하든 않든 단독 행동을 준비해야 한다고 말함.","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"who":"이스라엘 카츠 리쿠드 의원 (전 국방장관)","source":"X 게시물 (타임스 오브 이스라엘)","date":"2026-12-23","text":"\"어젯밤 회담으로 모든 것이 분명해졌다. 에이젠콧은 이란을 공격하기를 원하지 않았고, 지금도 원하지 않는다 — 핵 위협에 대해서도 화학 위협에 대해서도.\" — 회담 뒤 에이젠콧 총리가 이란 공격을 가로막았다고 비판.","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"마이크 허커비 주이스라엘 미국 대사","source":"X 게시물 (타임스 오브 이스라엘)","date":"2026-12-23","text":"\"회담은 내가 예상한 대로 진행됐다. 매우 따뜻한 관계가 형성됐고 미국·이스라엘 파트너십의 지속 가능성이 보인다.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"야코브 바르두고 리쿠드 의원","source":"채널14 인터뷰 (타임스 오브 이스라엘)","date":"2026-12-23","text":"\"에이젠콧의 방미는 한마디로 큰 망신이다\" \"오늘 아침 이스라엘 국민은 크게 걱정해야 한다 — 국가의 키가 무책임한 손에 있다.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"}],"note":"미국 보수 성향 지지층·논평가의 이번 회담 관련 공개 게시물은 12월 23일 오전(ET) 기준 X에서 뚜렷하게 확인되지 않았습니다 — 미확인. 위 반응은 이스라엘 우파 정치인과 트럼프 행정부 인사의 공개 발언입니다."}},"also":[{"title":"국토안보부, 소말리아 난민에 '2월 15일까지 자진 출국 아니면 추방' 통보","detail":"마크웨인 멀린 국토안보부 장관은 소말리아 국적 난민들에게 2월 15일까지 자진 출국해 3,000달러와 귀국 항공편을 받거나 즉시 추방당할 수 있다고 밝혔다. 마코 루비오 국무장관은 지난 18일 영주권을 취득하지 않은 소말리아인 수천 명이 잠재적 국가안보 위협이라고 판단했다(가디언 라이브 12월 23일).","source":"The Guardian (12월 23일)"},{"title":"트럼프, 재러드 아겐을 백악관 공보국장으로 지명","detail":"트럼프 대통령은 트루스소셜에서 국가에너지우위위원회 사무국장을 지낸 재러드 아겐을 새해부터 백악관 공보국장으로 임명한다고 발표했다(아나돌루 12월 23일).","source":"Anadolu Agency (12월 23일)"},{"title":"트럼프, FBI 반대 무릅쓰고 '러시아 문서' 대폭 비밀해제","detail":"트럼프 대통령은 FBI 문서 한 묶음을 '가능한 최대한 비밀해제'하도록 승인했다고 밝혔다(저스트 더 뉴스 12월 23일).","source":"Just The News (12월 23일)"},{"title":"트럼프 행정부, 새 의회 개원 전 군사행동 가능성 놓고 논쟁…쿠바 개입설은 부인","detail":"세마포어는 행정부 내 일부 인사가 민주당의 의회 장악을 앞두고 군사행동을 원한다고 전했다. 트럼프 대통령은 폴리티코에 쿠바에 대한 임박한 군사행동설을 부인하며 확대가 필요한 '즉각적 상황'이 없다고 말했다(세마포어 12월 23일).","source":"Semafor (12월 23일)"},{"title":"미 항공당국, 수십 년 만에 가장 붐비는 크리스마스 여행 주간 예고…대형 겨울 폭풍 겹쳐","detail":"FAA는 크리스마스 여행 주간이 수십 년 만에 가장 붐빌 것으로 예상했다. NPR은 폭설·강한 뇌우·강풍을 동반한 대형 겨울 폭풍이 미국 대부분 지역에 영향을 줄 것이라고 전했다(NPR 12월 23일).","source":"NPR (12월 23일)"}],"links":[{"outlet":"AP","title":"Trump says he and Israel's Eisenkot have 'no immediate plan' for new military action against Iran","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"outlet":"The Washington Post","title":"Trump says no 'immediate' Iran plan after meeting new Israeli premier","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"outlet":"Politico","title":"After first Eisenkot meeting, Trump says no plan to strike Iran now","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"},{"outlet":"NBC News","title":"Trump says no ‘immediate plan’ for military action against Iran after meeting with Israeli PM","url":"https://www.nbcnews.com/world/israel/trump-mar-a-lago-meeting-israel-new-prime-minister-eisenkot-iran-gaza-rcna615315"},{"outlet":"BBC","title":"No immediate plan for further military action in Iran, says Trump after Eisenkot meeting","url":"https://www.bbc.com/news/articles/cj3vvk1e9wd4o"},{"outlet":"CBS News","title":"Israel's new prime minister holds first face-to-face meeting with Trump","url":"https://www.cbsnews.com/news/gadi-eisenkot-president-trump-iran-regime-change-funding-first-meeting/"},{"outlet":"The Guardian","title":"Trump says ‘no immediate plan’ for Iran action after first meeting with Eisenkot","url":"https://www.theguardian.com/world/2026/dec/22/donald-trump-israel-gadi-eisenkot-mar-a-lago"},{"outlet":"NPR","title":"Israel's new PM Eisenkot meets Trump at Mar-a-Lago","url":"https://www.npr.org/2026/12/22/nx-s1-6088766/israels-new-pm-eisenkot-meets-trump-at-mar-a-lago"},{"outlet":"The Hill","title":"Trump warns Iran against escalation after meeting Israel's Eisenkot","url":"https://thehill.com/policy/defense/6298586-trump-eisenkot-meeting-iran-plans/"},{"outlet":"Fox News","title":"Trump says 'no immediate plan' on Iran after Eisenkot talks, leaders touch on Israel unrest","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"outlet":"New York Post","title":"Trump greets new Israeli PM Eisenkot with 36-second handshake — but won't budge on military aid","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"outlet":"The Washington Times","title":"Eisenkot can't sway Trump from ending Israel's military aid: 'They don't need it anymore'","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"},{"outlet":"Washington Examiner","title":"Trump on US aid to Israel: ‘They don’t need it anymore’","url":"https://www.washingtonexaminer.com/news/white-house/4843297/trump-us-aid-israel-they-dont-need-it-anymore/"},{"outlet":"Washington Examiner","title":"Netanyahu urges more attacks on Iran as Trump and Eisenkot meet","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"outlet":"The Times of Israel","title":"Lapid hails ‘historic’ Eisenkot-Trump meeting as right-wing opposition pans visit","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"outlet":"Just The News","title":"Trump says there is no 'immediate' plan on Iran after Israel talk","url":"https://justthenews.com/government/white-house/trump-says-there-no-immediate-plan-iran-after-israel-talk"}]},"en":{"headline":"Trump meets Israel's new PM Eisenkot at Mar-a-Lago: 'no immediate plan' on Iran, backs Israeli action if Hamas won't disarm, confirms end of US military aid","summary":"President Donald Trump met Israeli Prime Minister Gadi Eisenkot at Mar-a-Lago in Florida on Dec. 22 for their first face-to-face talks and said he has 'no immediate plan' for new military action against Iran (AP, BBC; Dec. 22-23). According to the same reports, Trump said he would support Israeli military action against Hamas if the group refuses to disarm, said he expected Israel to return territory to Syria, and confirmed that U.S. military aid to Israel — about $3.8 billion a year — is ending: 'They don't need it anymore.' The Washington Post reported on Dec. 22 that the remarks were a rebuke to former Prime Minister Benjamin Netanyahu, who had called for fresh strikes, and bolstered Eisenkot; Fox News reported on Dec. 22 that Trump did not clarify whether funding ends immediately or runs through 2028, and that Eisenkot did not publicly address military aid.","keyPoints":["Meeting: Dec. 22 at Mar-a-Lago, Florida — Trump's first in-person meeting with an Israeli prime minister other than Netanyahu; Eisenkot took office on Dec. 10 (Fox News, AP; Dec. 22)","Iran: Trump said there is 'no immediate plan' and that a decision could come in January unless Tehran 'virtually surrender[s]'; Eisenkot said preventing an Iranian nuclear weapon is his top priority (BBC, AP; Dec. 22-23)","U.S. military aid: $3.8 billion a year under the 2016 10-year, $38 billion MOU through fiscal 2028; Trump said 'They don't need it anymore'; Eisenkot said an abrupt halt in 2027 'would create a serious problem' (Fox News, Washington Times, BBC; Dec. 22-23)"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"AP","date":"2026-12-22","headline":"Trump says he and Israel's Eisenkot have 'no immediate plan' for new military action against Iran","point":"Reported that after more than an hour of talks Trump said new military action against Iran was not needed at the moment, describing Iran as being on its heels militarily and economically; noted that Netanyahu had urged Trump and Eisenkot earlier that day to carry out new strikes.","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"name":"The Washington Post","date":"2026-12-22","headline":"Trump says no 'immediate' Iran plan after meeting new Israeli premier","point":"Framed the meeting as Eisenkot's effort to rebuild a frayed U.S.-Israeli relationship and described Trump's remarks as a rebuke to Netanyahu, who had been calling for fresh strikes. It reported that Trump called both Israeli leaders equally tough on Iran and criticized Netanyahu in an interview with an Israeli reporter hours before the meeting.","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"name":"Politico","date":"2026-12-22","headline":"After first Eisenkot meeting, Trump says no plan to strike Iran now","point":"Reported that Trump said he expected to make a decision if Tehran does not 'virtually surrender,' and that he listed trade, Iran, Hamas and Hezbollah among the topics discussed.","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"}],"note":"Progressive-leaning coverage centered on Trump's announcement of 'no immediate plan' on Iran, his break with Netanyahu, and the end of military aid."},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Fox News","date":"2026-12-22","headline":"Trump says 'no immediate plan' on Iran after Eisenkot talks, leaders touch on Israel unrest","point":"Reported that Trump said the two discussed trade, Iran, Hamas and Hezbollah, and quoted him saying 'I'm not looking for anything immediate' and 'We have no immediate plan at all.' It noted he did not clarify whether military aid ends immediately or is honored through 2028, and that Eisenkot did not publicly address it.","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"name":"New York Post","date":"2026-12-22","headline":"Trump greets new Israeli PM Eisenkot with 36-second handshake — but won't budge on military aid","point":"Focused on the 36-second handshake and a more than hour-long private talk, reporting that Trump rejected Eisenkot's request to continue about $4 billion in annual military aid, and that the talks covered the Iran war, the Gaza peace plan, trade and regional relations.","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"name":"The Washington Times","date":"2026-12-22","headline":"Eisenkot can't sway Trump from ending Israel's military aid: 'They don't need it anymore'","point":"Reported that Trump's remarks appeared to dash Israeli hopes for continued aid, recapped the 2016 $38 billion 10-year agreement and Trump's Nov. 3 announcement ending the assistance, and noted that Eisenkot called Trump 'the best friend of Israel' without publicly addressing aid.","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"}],"note":"U.S. conservative outlets covered the meeting, the aid announcement and Trump's remarks mainly as factual reporting; no editorials directly attacking or defending the meeting were identified as of the morning of Dec. 23 (ET)."},"reactions":{"left":{"label":"Progressive-leaning and Democratic reactions","items":[{"who":"Sen. Jack Reed (D-R.I., incoming Senate Armed Services chair)","source":"Statement (The Hill)","date":"2026-12-22","text":"\"Accountability for Department of Defense leadership is imperative and long overdue. We are ten months into a war with Iran, and Congress has not held a single public hearing on its rationale, costs, conduct, or end state.\" — demanding Defense Secretary Hegseth and others testify in January.","url":"https://thehill.com/homenews/6297562-trump-eisenkot-to-discuss-gaza-iran/"},{"who":"Chuck Schumer (incoming Senate Majority Leader)","source":"Statement (via World Israel News)","date":"2026-12-22","text":"Urged PM Eisenkot \"to dramatically change course from Netanyahu's disastrous approach and translate this change in leadership into significant and meaningful policy change in Gaza, in the West Bank, and in the region.\"","url":"https://worldisraelnews.com/democrats-attempt-arms-embargo-on-israel-uae/"},{"who":"Rep. Sara Jacobs (D-Calif.)","source":"X post (via The Guardian live blog)","date":"2026-12-22","text":"\"It seems like Trump is preparing for another illegal invasion over the holidays — this time in Cuba. Invading Cuba to topple the regime or kidnap its leader would be...\" — posted the same day Trump dismissed talk of an imminent military move against Cuba.","url":"https://www.theguardian.com/us-news/live/2026/dec/22/ai-chip-export-controls-china-trump-eisenkot-meeting-israel-red-cross-latest-news-updates"},{"who":"@jabarivocmedia","source":"X","date":"2026-12-23","text":"Described the Mar-a-Lago meeting as \"between Trump and Israeli PM Eisenkot, the ones currently responsible for the continuing genocide of Palestinians,\" saying key facts on U.S. military aid and its timeline remain disputed.","url":"https://x.com/jabarivocmedia/status/2135716298134782160"}],"note":"U.S. Democratic leaders and progressive-leaning posts focused on congressional oversight of the Iran war, arms and aid to Israel, and concerns about action against Cuba rather than on the meeting outcome itself."},"right":{"label":"Conservative-leaning reactions","items":[{"who":"Benjamin Netanyahu (Likud leader, former prime minister)","source":"Fox & Friends interview (via Washington Examiner)","date":"2026-12-22","text":"\"The danger to Israel is so great that it's actually a mortal peril... But I think time is running out. In fact, a lot of time has run out. And the hour is near. We have to act.\" — urged renewed strikes on Iran and said Israel must be prepared to act alone, with or without the United States.","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"who":"Israel Katz (Likud MK, former defense minister)","source":"X post (via The Times of Israel)","date":"2026-12-23","text":"\"Now, following last night's meeting, everything is clear: Eisenkot did not want and does not want to strike Iran — neither against the nuclear threat nor against the chemical threat,\" accusing Eisenkot of acting out of political considerations.","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"Mike Huckabee (U.S. Ambassador to Israel)","source":"X post (via The Times of Israel)","date":"2026-12-23","text":"Said the meeting \"went as I expected, which was a very warm relationship established and prospects for continuity in US-Israel partnership.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"Jacob Bardugo (Likud MK)","source":"Channel 14 interview (via The Times of Israel)","date":"2026-12-23","text":"\"Eisenkot's trip to the US is one big embarrassment\" and \"very concerning\"; \"This morning, the citizens of Israel should be very worried — the helm of the state is in irresponsible hands.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"}],"note":"No clearly identifiable public posts from U.S. conservative grassroots accounts on this meeting were found on X as of the morning of Dec. 23 (ET) — unverified. The reactions above are public statements by Israeli right-wing politicians and a Trump administration official."}},"also":[{"title":"DHS orders Somali refugees to leave by Feb. 15 or face deportation","detail":"Homeland Security Secretary Markwayne Mullin said Somali nationals with refugee status have until Feb. 15 to self-deport, collect $3,000 and a free flight home, or face immediate deportation, after Secretary of State Marco Rubio determined on Friday that thousands of Somalis who have not acquired permanent residence may be deported (The Guardian live blog, Dec. 23).","source":"The Guardian (Dec. 23)"},{"title":"Trump names Jarrod Agen as White House communications director","detail":"Trump announced on Truth Social that Agen, executive director of the National Energy Dominance Council, will become White House communications director starting in the new year (Anadolu Agency, Dec. 23).","source":"Anadolu Agency (Dec. 23)"},{"title":"Trump formally declassifies Russia documents over FBI objections","detail":"Trump said he approved a binder of FBI documents \"be declassified to the maximum extent possible\" (Just The News, Dec. 23).","source":"Just The News (Dec. 23)"},{"title":"Trump officials debate military action ahead of new Congress; Trump dismisses Cuba rumors","detail":"Semafor reported that some in the administration want to act before Democrats take Congress in two weeks; asked by Politico on Tuesday, Trump dismissed talk of an imminent military move against Cuba, saying there was no \"immediate situation\" warranting escalation (Semafor, Dec. 23).","source":"Semafor (Dec. 23)"},{"title":"FAA expects busiest Christmas travel week in decades as winter storm hits","detail":"Millions are traveling and the FAA anticipates the busiest Christmas travel week in decades, with a major winter storm bringing heavy snow, severe thunderstorms and strong winds to much of the country (NPR, Dec. 23).","source":"NPR (Dec. 23)"}],"links":[{"outlet":"AP","title":"Trump says he and Israel's Eisenkot have 'no immediate plan' for new military action against Iran","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"outlet":"The Washington Post","title":"Trump says no 'immediate' Iran plan after meeting new Israeli premier","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"outlet":"Politico","title":"After first Eisenkot meeting, Trump says no plan to strike Iran now","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"},{"outlet":"NBC News","title":"Trump says no ‘immediate plan’ for military action against Iran after meeting with Israeli PM","url":"https://www.nbcnews.com/world/israel/trump-mar-a-lago-meeting-israel-new-prime-minister-eisenkot-iran-gaza-rcna615315"},{"outlet":"BBC","title":"No immediate plan for further military action in Iran, says Trump after Eisenkot meeting","url":"https://www.bbc.com/news/articles/cj3vvk1e9wd4o"},{"outlet":"CBS News","title":"Israel's new prime minister holds first face-to-face meeting with Trump","url":"https://www.cbsnews.com/news/gadi-eisenkot-president-trump-iran-regime-change-funding-first-meeting/"},{"outlet":"The Guardian","title":"Trump says ‘no immediate plan’ for Iran action after first meeting with Eisenkot","url":"https://www.theguardian.com/world/2026/dec/22/donald-trump-israel-gadi-eisenkot-mar-a-lago"},{"outlet":"NPR","title":"Israel's new PM Eisenkot meets Trump at Mar-a-Lago","url":"https://www.npr.org/2026/12/22/nx-s1-6088766/israels-new-pm-eisenkot-meets-trump-at-mar-a-lago"},{"outlet":"The Hill","title":"Trump warns Iran against escalation after meeting Israel's Eisenkot","url":"https://thehill.com/policy/defense/6298586-trump-eisenkot-meeting-iran-plans/"},{"outlet":"Fox News","title":"Trump says 'no immediate plan' on Iran after Eisenkot talks, leaders touch on Israel unrest","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"outlet":"New York Post","title":"Trump greets new Israeli PM Eisenkot with 36-second handshake — but won't budge on military aid","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"outlet":"The Washington Times","title":"Eisenkot can't sway Trump from ending Israel's military aid: 'They don't need it anymore'","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"},{"outlet":"Washington Examiner","title":"Trump on US aid to Israel: ‘They don’t need it anymore’","url":"https://www.washingtonexaminer.com/news/white-house/4843297/trump-us-aid-israel-they-dont-need-it-anymore/"},{"outlet":"Washington Examiner","title":"Netanyahu urges more attacks on Iran as Trump and Eisenkot meet","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"outlet":"The Times of Israel","title":"Lapid hails ‘historic’ Eisenkot-Trump meeting as right-wing opposition pans visit","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"outlet":"Just The News","title":"Trump says there is no 'immediate' plan on Iran after Israel talk","url":"https://justthenews.com/government/white-house/trump-says-there-no-immediate-plan-iran-after-israel-talk"}]}}}};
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
