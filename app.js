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

  /* 2026-12-24 verified editions — inline fallback (also served from data/editions.json) */
  var FALLBACK_EDITIONS = {"2026-12-22":{"date":"2026-12-22","kr":{"updatedAt":"2026-12-23 06:26 ET","headline":"이재명 대통령, 귀국 첫 국무회의서 '3대 민생 프로젝트' 50조 원 확정…'체감 민생' 중심 국정 전환 선언","summary":"연합뉴스와 정책브리핑(12월 22일) 보도에 따르면, 이재명 대통령이 주재한 청와대 제54회 국무회의에서 정부가 내년 일자리·서민금융·주거 분야에 총 50조 원(올해보다 16조 원 증액)을 투입하는 '3대 민생 프로젝트'와 2027년 경제정책방향을 확정·발표했다. 한겨레·경향신문(12월 22일) 보도에 따르면 정부는 일자리·훈련 기회 239만 명+α, 서민금융 31조 원 공급(207만 명 이상), 공적주택 119만 호 공급(내년 21만 8천 호) 등을 제시하며 약 700만 명이 혜택을 볼 것으로 추산했고, 동아일보(12월 23일)는 단기 공공일자리·현금성 지원에 그쳐 '대증요법'이라는 비판이 나왔다고 전했다. 12월 23일 후속 보도로 연합뉴스(12월 23일)는 이 대통령이 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재해 부동산감독원 설립 방안을 논의했고, 국민통합위원회 성과보고회 서면 축사에서 \"국민통합은 시대적 과제\"라고 밝혔으며, 오후 7시 30분 기준 조희대 대법원장 탄핵 규탄 전국 대학생 총궐기 집회에 주최 측 집계 약 4,600명이 모였다고 전했고, 한겨레·MBN(12월 23일)은 한국사회여론연구소(KSOI) 조사(12월 21~22일, 1,011명)의 국정운영 긍정 평가가 28.1%로 2주 전보다 9.6%포인트 하락하고 부정 평가가 68.4%였다고 전했으며, 연합뉴스(12월 23일)는 이 대통령의 \"전월세 물량이 늘고 있다\"는 국무회의 발언을 두고 국민의힘 정점식 원내대표가 \"완전히 딴 세상에 살고 있다\"고 비판했다고 보도했다.","keyPoints":["3대 민생 프로젝트 재정: 일자리 11조 5,000억 원 · 서민금융 3조 7,000억 원 · 주거 35조 원 = 50조 원 (전년 대비 +16조 원), 수혜 약 700만 명 (기획재정부, 12월 22일)","12월 23일 후속: 이 대통령, 오후 4시 부동산 불법투기 대책회의 주재(부동산감독원 설립 방안 논의) · 국민통합위원회 성과보고회(올해 151개 정책과제 제안) · 오후 7시 30분 기준 전국 대학생 총궐기 집회 주최 측 집계 약 4,600명(24개 대학 참여) (연합뉴스, 12월 23일)","KSOI 조사(12월 21~22일, 1,011명): 긍정 28.1% / 부정 68.4% — 2주 전 대비 긍정 9.6%p 하락, 민주당 28.5% vs 국민의힘 41.1% (12월 23일 발표)"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-23","headline":"이 대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 논의","point":"한겨레(12월 23일 19시 19분) 보도에 따르면 이 대통령이 이날 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황을 점검하며 부동산감독원 설립 방안을 논의했고, 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 관계 기관장들이 참석했다. 한겨레는 앞선 12월 22일 보도에서 정부가 50조 원을 투입하는 '3대 민생 프로젝트'를 발표했지만 반도체 호황 속 실질임금 증가율이 0.6%에 그치고 청년 고용률이 1.3%포인트 하락하는 등 '성장의 온기'가 퍼지지 않고 있다는 정부의 문제의식을 전했다.","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"name":"경향신문","date":"2026-12-22","headline":"'3대 민생' 50조 투입…'공적주택 21만호'에 30조5000억","point":"정부가 'K자 양극화' 완화를 위해 내년 주거·일자리·금융 분야에 50조 원을 투입한다고 보도했다. 내년 30조5000억 원을 들여 공적주택 21만8000호를 공급하고 2030년까지 119만호를 공급하며, 저소득·저신용자에게 생활안정자금 100만 원을 저금리로 빌려주는 제도를 신설한다는 내용과 함께, 경향신문은 12월 22일 사설에서 'K자형 양극화' 완화에 정책 역량을 집중하는 취지는 시의적절하다고 평가하면서도 단기 생활안정 지원을 넘어 구조적 원인을 얼마나 해소할 수 있을지는 의문이라고 지적했다.","url":"https://www.khan.co.kr/article/202612222102015/"},{"name":"오마이뉴스","date":"2026-12-22","headline":"내년 3.9% 성장한다는데, 정부가 일자리·빚·집에 50조 원 쓰는 이유","point":"정부가 내년 성장률을 3.9%로 전망하면서도 '2027년 경제정책방향'의 첫머리에 일자리·빚·집 문제를 놓고 일자리·직업훈련 11조 원, 서민금융 4조 원, 주거 35조 원 등 약 50조 원을 투입한다고 보도했다. 이형일 부총리가 '성장 지표는 좋은데 왜 온기가 국민의 삶에 닿지 않는가, 반도체 호황이 지나가면 무엇으로 성장할 것인가'를 정책의 출발점으로 삼았다고 전했다.","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003296367"}]},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"조선일보","date":"2026-12-23","headline":"새해 3대 민생 프로젝트에 50조 투입","point":"성장에서 민생으로의 경제정책 전환을 1면 톱으로 보도했다. 반도체 초호황으로 올해 3.8%·내년 3.9% 성장이 예상되지만 정부가 올해 취업자 증가 폭 전망을 15만 명에서 12만 명으로 낮추는 등 '고용 없는 성장'에 빠져 있다고 짚고, 1~11월 15~29세 고용률이 43.7%로 4년 연속 하락했다고 전했으며, 같은 날 지면에서 공공일자리 150만 개 중 130만 개가 고령자 몫이고 청년 지원 89만 명 중 취업 준비 사업이 약 60%를 차지해 기업 신규 채용 확대 대책이 미흡하다는 지적과 저신용자·청년 207만 명에게 31조 원 규모 자금을 지원하는 방안을 소개했다.","url":"https://news.nate.com/view/20261223n00691"},{"name":"동아일보","date":"2026-12-23","headline":"돈 풀어 양극화 해소… '3대 민생' 50조 투입","point":"정부 대책 상당수가 산업·노동 구조 개혁과 상관없는 단기 공공일자리와 현금성 지원에 그쳐 '대증요법'이라는 비판이 나온다고 전했다. 공공일자리 150만 개 중 노인 일자리 130만 개의 절반 이상(68%)이 10~11개월 단위의 저임금 복지 성격 일자리라는 점, 윤동열 건국대·강성진 고려대 교수의 '양질의 민간 일자리 창출 여력' 지적을 소개했다.","url":"https://www.donga.com/news/Economy/article/all/20261223/135251375/2"},{"name":"중앙일보","date":"2026-12-23","headline":"[사설] 청년 일자리 근본 대책 없는 내년 경제정책 방향","point":"중앙일보는 12월 23일 사설에서 정부가 2027년 경제정책 방향으로 3대 민생 프로젝트를 앞세웠지만 청년 일자리 창출로 이어질 구체적 해법을 보여주지 못했다고 밝혔다. 노인 일자리 130만 개를 포함한 공공일자리 150만 개와 89만 명 규모의 민간 일자리·훈련 대책도 재정지원 사업 확대가 대부분이며, 정부가 전망한 내년 취업자 증가 폭은 22만 명으로 올해보다 10만 명 늘어나는 데 그쳐 '쉬었음' 청년만 수십만 명에 이르는 현실에 비해 턱없이 부족하다고 지적했다.","url":"https://www.joongang.co.kr/article/25490009"}]},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"더불어민주당 이주희 원내대변인","source":"더불어민주당 논평브리핑·홈페이지","date":"2026-12-23","text":"\"국민의힘이 기어이 민생을 볼모로 잡았습니다… 무제한토론에 시간제한은 없어도 민생법안에는 시한이 있습니다. 국민의힘은 정쟁에 민생을 끌어들이지 마십시오. 당장 필리버스터를 중단하고 민생법안 처리에 협조하십시오.\" — 국민의힘이 조희대 대법원장 탄핵 반대에 반발해 본회의 상정 법안 전체에 필리버스터를 걸겠다고 한 데 대한 비판.","url":"https://theminjoo.kr/main/sub/news/view.php?brd=11&post=1225346&search=&sno=0"},{"who":"@Danwlfn","source":"X","date":"2026-12-23","text":"\"지금 부동산 투기를 뿌리부터 뽑을라는 유일한 대통령이 이재명… 아마 지지율 1프로가 나와서 가루가 되어도 이재명은 이룰거다. 하지만 희생 되겠지\"","url":"https://x.com/Danwlfn/status/2135692422432936243"},{"who":"@coco050906","source":"X","date":"2026-12-23","text":"\"대통령 지지율이 걱정되십니까?… 이재명 대통령은 다릅니다… 지지율 그깟 숫자에 일희일비하며 불안해 하거나 흔들리지 맙시다\" — 1,000명 안팎 표본의 여론조사 수치에 흔들리지 말고 대통령의 개혁을 지지하자는 장문의 게시물.","url":"https://x.com/coco050906/status/2135668405537579360"},{"who":"@hwangseongsu","source":"X","date":"2026-12-23","text":"\"조정식 국회의장이랑 한병도 원내대표도 결단을 좀 하자; 일몰법안도 국힘이 필리버스터 거는 마당에 필리버스터법 개정 해야지 뭐하냐? 민생법안 진짜 통과 안시킬거?\"","url":"https://x.com/hwangseongsu/status/2135659314807513507"}],"note":"확인된 진보 성향 공개 게시물·발언은 국정 지지율 하락을 둘러싼 여론조사·언론 보도 비판, 부동산 투기 규제 지지, 국민의힘 필리버스터 비판이 중심이다. 12월 23일 오후~저녁 시간대에 3대 민생 프로젝트 세부 내용을 논평하는 진보 성향 개별 게시물은 확인되지 않았고, 정부 부처(중소벤처기업부·금융위원회 등)의 정책 홍보 게시물과 정책 요약 공유가 다수를 차지했다 — 정책 자체에 대한 지지층 개별 평가는 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"국민의힘 박충권 수석대변인","source":"국민의힘 논평·파이낸셜뉴스 보도","date":"2026-12-23","text":"\"한겨울 국회로 행진하는 청년들 앞에, 이재명 정권은 부끄럽지 않습니까… 민주당은 대학생들을 만나기 전에 탄핵소추부터 철회하십시오. 이 대통령은 헌법 수호의 책무를 진 대통령으로서 분명한 입장을 밝히십시오.\" — 조희대 대법원장 탄핵 규탄 대학생 총궐기 집회에 관한 논평.","url":"https://www.fnnews.com/news/202612231344531345"},{"who":"국민의힘 정점식 원내대표","source":"국회 의원총회·연합뉴스","date":"2026-12-23","text":"\"지금 이재명 대통령은 부동산 문제에 대해 완전히 딴 세상에 살고 있다\" — 이 대통령의 '전월세 씨가 안 말랐다' 발언에 대해 \"시장에 대한 이해가 너무 부족하다는 것이 고스란히 드러나는 발언\"이라며 \"정부가 정책의 초점을 맞춰야 할 대상은 매물의 총량이 아니라 가격\"이라고 비판했다.","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"who":"@YOONAGAIN3102","source":"X","date":"2026-12-23","text":"\"이재명 지지율 10%대로 들어가면 그때부터 조심해야 될 것 같아요.\" — 국정 지지율 하락을 언급한 게시물.","url":"https://x.com/YOONAGAIN3102/status/2135684102107861285"},{"who":"@terence_won","source":"X","date":"2026-12-23","text":"\"과잠 입고 연세로에 앉은 학생들, 이게 동원해서 되는 그림인가 싶다. 조희대 탄핵 규탄 대학생 총궐기 오후 7시 개회, 주최 측 추산 약 4,100명. 오후 8시 공동시국선언문 발표 후 국회까지 행진한다. (동아일보·연합뉴스)\" — 총궐기 집회 소식을 공유하며 동원 여부에 의문을 제기한 게시물.","url":"https://x.com/terence_won/status/2135684532028473762"}],"note":"확인된 보수 성향 공개 게시물·발언은 국정 지지율 하락, 전월세 공방, 대학생 총궐기·탄핵 공방을 둘러싼 내용이 중심이다. 12월 23일 오후~저녁 시간대에 3대 민생 프로젝트 자체에 대한 보수 지지층의 개별 게시물은 확인된 것이 적어, 정책에 대한 보수 지지층의 평가는 미확인 부분이 있음(보수 매체 사설·보도에서 정책 비판은 확인됨)."}},"also":[{"title":"KSOI 여론조사: 국정 긍정 28.1%·부정 68.4%, 2주 새 9.6%p 급락","detail":"한국사회여론연구소가 12월 21~22일 전국 만 18세 이상 1,011명을 대상으로 조사해 23일 공표했다. 민주당 28.5%·국민의힘 41.1%로 격차가 12.6%p로 벌어졌고, 호남에서도 부정 평가(51.4%)가 처음으로 과반을 넘었다. 조희대 대법원장 탄핵심판은 기각 46.5%·각하 17.0%·인용 26.1% 전망이었다.","source":"한겨레·MBN (12월 23일)"},{"title":"이 대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 방안 논의","detail":"연합뉴스(12월 23일 19시 49분) 보도에 따르면 이 대통령은 이날 오후 4시 청와대에서 집값 띄우기·기획부동산 등 부동산 불법행위에 대한 기관별 대응 상황을 점검하고 부동산감독원 설립 방안을 논의했다. 회의에는 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장이 참석했고, 청와대는 후속 조치를 신속히 추진하고 이행 상황을 지속 점검하겠다고 밝혔다.","source":"연합뉴스·한겨레 (12월 23일)"},{"title":"조희대 대법원장 탄핵 규탄 대학생 총궐기…주최 측 4,600명 국회로 행진","detail":"연합뉴스(12월 23일 19시 56분) 보도에 따르면 전국 24개 대학이 참여한 '민주헌정질서 수호를 위한 전국 대학 총학생회 공동행동' 총궐기 집회에 오후 7시 30분 기준 주최 측 집계 약 4,600명이 모였다(서울시 실시간 도시데이터 기준 오후 7시 신촌 연세로 일대 6,500~7,000명). 참가자들은 32개 대학 총학생회가 이름을 올린 공동 시국선언문을 낭독한 뒤 오후 8시부터 서강대교를 건너 여의도 국회 앞으로 행진해 오후 9시 30분부터 국회의사당역 인근에서 본 집회를 열고 오후 11시께 마칠 예정이다.","source":"연합뉴스·한국경제·조선일보 (12월 23일)"},{"title":"이 대통령 \"국민통합은 시대적 과제\"…국민통합위원회 성과보고회","detail":"연합뉴스(12월 23일 17시 48분) 보도에 따르면 이 대통령은 국민통합위원회 성과보고회에 보낸 서면 축사에서 \"국민통합은 시대적 과제\"라며 \"성장의 과실을 모두가 함께 누리고 모든 국민이 존중받으며 생각과 지향이 달라도 함께 살아갈 수 있는 대한민국을 만들어가야 한다\"고 밝혔다. 국민통합위는 올해 151개 정책과제를 발굴·제안했고 2027년 10대 중점과제를 발표했으며, 한국일보(12월 23일)는 국민통합위원장 자리가 석 달 넘게 공석이라고 전했다.","source":"연합뉴스·한국일보 (12월 23일)"},{"title":"민주당 \"국민의힘, 민생 볼모로 필리버스터\" · 국민의힘 \"대학생 총궐기, 정치권 반성\"","detail":"더불어민주당 이주희 원내대변인은 12월 23일 브리핑에서 국민의힘이 본회의 상정 법안 전체에 필리버스터를 걸겠다고 하자 \"민생을 볼모로 잡았다\"며 즉각 중단을 촉구했다(YTN 12월 23일). 국민의힘 장동혁 대표는 대학생 총궐기와 관련해 \"지금 대학생들은 '정치'가 아닌 '정의'를 외치고 있다\"고, 정점식 원내대표는 \"정치의 실패와 무력함이 결국 학생들의 어깨 위에 짐을 지운 것은 아닌지 깊이 반성한다\"고 밝혔다(YTN·파이낸셜뉴스 12월 23일).","source":"YTN·파이낸셜뉴스·매일경제 (12월 23일)"}],"links":[{"outlet":"한겨레","title":"'일자리·서민금융·주거'에 50조 투입…3.9% 성장 전망에도 양극화 심화","url":"https://www.hani.co.kr/arti/economy/economy_general/1293087.html"},{"outlet":"한겨레","title":"이 대통령 국정 지지도 28.1%…2주 새 9.6%p 급락 [KSOI]","url":"https://www.hani.co.kr/arti/politics/politics_general/1293300.html"},{"outlet":"한겨레","title":"오늘 저녁 '탄핵 소추 규탄' 대학생 총궐기…다리 건너 국회로","url":"https://www.hani.co.kr/arti/society/society_general/1293282.html"},{"outlet":"한겨레","title":"이 대통령 “중소기업 흔들리면 국가 지속성장 어려워”","url":"https://www.hani.co.kr/arti/politics/politics_general/1293226.html"},{"outlet":"한겨레","title":"한국은행 세종 간다…공공기관 174곳 지역으로","url":"https://www.hani.co.kr/arti/politics/politics_general/1293275.html"},{"outlet":"경향신문","title":"'3대 민생' 50조 투입…'공적주택 21만호'에 30조5000억","url":"https://www.khan.co.kr/article/202612222102015/"},{"outlet":"오마이뉴스","title":"내년 3.9% 성장한다는데, 정부가 일자리·빚·집에 50조 원 쓰는 이유","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003296367"},{"outlet":"프레시안","title":"李대통령 \"눈앞의 혼돈과 시련에 흔들리지 않고…성과로 평가받아야\"","url":"https://www.pressian.com/pages/articles/2026122211045918291"},{"outlet":"연합뉴스","title":"李대통령 \"패러다임 전면 전환…민생 개선·양극화 완화 집중\"(종합)","url":"https://www.yna.co.kr/view/AKR20261222069951001"},{"outlet":"연합뉴스","title":"국힘, 李대통령 '전월세 씨 안 말랐다'에 \"완전히 딴 세상 살아\"","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"outlet":"연합뉴스","title":"한은→세종, 농협→전북, 코트라→부산…공공기관 174개 지방 이전(종합)","url":"https://www.yna.co.kr/view/AKR20261223050651001"},{"outlet":"연합뉴스","title":"李대통령 \"중소기업에 단결권·단체교섭권…힘의 균형 맞춰줘야\"(종합)","url":"https://www.yna.co.kr/view/AKR20261222142751001"},{"outlet":"대한민국 정책브리핑","title":"내년 민생에 50조 원 투입…소득·금융·주거 '3대 프로젝트' 추진","url":"https://www.korea.kr/news/policyNewsView.do?newsId=148978482"},{"outlet":"조선일보","title":"새해 3대 민생 프로젝트에 50조 투입","url":"https://news.nate.com/view/20261223n00691"},{"outlet":"조선일보","title":"순방·전월세·AI·태양광 언급했지만… 李, 대학가 탄핵 규탄엔 침묵","url":"https://archive.chosun.com/pdf/i_service/pdf_ReadBody_s.jsp?D=23&ID=2026122301005JH502&M=12&Y=2026"},{"outlet":"동아일보","title":"돈 풀어 양극화 해소… '3대 민생' 50조 투입","url":"https://www.donga.com/news/Economy/article/all/20261223/135251375/2"},{"outlet":"매일경제","title":"반도체로 번 돈, 50조 풀어 양극화 해소","url":"https://www.mk.co.kr/news/economy/12240627"},{"outlet":"디지털타임스 (사설)","title":"[사설] 내년 민생회복에 50조… 포퓰리즘 돈풀기여선 절대 안 돼","url":"https://www.dt.co.kr/article/12102033"},{"outlet":"TV조선","title":"국무회의서 '대학가 시국선언' 외면한 李…\"혼돈과 시련 흔들리지 않아야\"","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/23/2026122390044.html"},{"outlet":"문화일보","title":"李 “전월세 늘었다”는데… 실상은 전세 5%↓ 월세 8%↑","url":"https://www.munhwa.com/article/11640767"},{"outlet":"MBN","title":"이 대통령 지지율 28.1%…2주 새 10%p 가까이 빠져 [KSOI]","url":"https://mbn.co.kr/news/politics/5237865"},{"outlet":"뉴스핌","title":"정점식 \"시시콜콜 李대통령, 대법원장 탄핵과 청년들에는 비겁하게 침묵\"","url":"https://newspim.com/news/view/20261223000461"},{"outlet":"중앙일보","title":"탄핵·한준호 거리두는 李…‘재정지원’ 강조하며 ‘성과부족’ 질타","url":"https://www.joongang.co.kr/article/25489917"},{"outlet":"헤럴드경제","title":"대학가 ‘조희대 탄핵 규탄’ 확산하는데…침묵하는 李대통령","url":"https://biz.heraldcorp.com/article/10978161"},{"outlet":"뉴데일리","title":"李 '최악 지지율 28.1%' … '텃밭' 호남-'핵심 지지층' 4050 폭락","url":"https://www.newdaily.co.kr/site/data/html/2026/12/23/2026122350124.html"},{"outlet":"한겨레","title":"이 대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 논의","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"outlet":"연합뉴스","title":"李대통령, '집값 띄우기·기획부동산' 불법행위 대응 상황 점검","url":"https://www.yna.co.kr/view/AKR20261223172600001"},{"outlet":"연합뉴스","title":"'조희대 탄핵규탄' 대학생 등 4천600명 집결…고교생·노인까지(종합2보)","url":"https://www.yna.co.kr/view/AKR20261223152952004"},{"outlet":"연합뉴스","title":"李대통령 \"국민통합 시대적 과제…생각달라도 함께 살수 있어야\"(종합)","url":"https://www.yna.co.kr/view/AKR20261223116451001"},{"outlet":"연합뉴스","title":"李대통령, 전방부대 장병과 오찬…\"헌신 잊지 않겠다\"(종합)","url":"https://www.yna.co.kr/view/AKR20261223092851001"},{"outlet":"중앙일보","title":"[사설] 청년 일자리 근본 대책 없는 내년 경제정책 방향","url":"https://www.joongang.co.kr/article/25490009"},{"outlet":"경향신문","title":"[사설]50조원 'K 양극화 대책', 땜질 넘어 구조적 해법으로 이어져야","url":"https://news.nate.com/view/20261222n32362"},{"outlet":"세계일보","title":"[사설] 50조 민생대책, 민간 일자리 없인 양극화 해소 어렵다","url":"https://www.segye.com/newsView/20261222516423"},{"outlet":"YTN","title":"민주 \"국힘, 민생 볼모로 잡아...즉각 필버 중단해야\"","url":"https://www.ytn.co.kr/_ln/0101_202612231332142263"},{"outlet":"YTN","title":"국민의힘, 대학생 총궐기에 \"정치 실패 때문...깊이 반성\"","url":"https://www.ytn.co.kr/_ln/0101_202612231439566998"},{"outlet":"한국경제","title":"과잠 입고 거리 가득 메운 대학생들…정치 보복 반대","url":"https://www.hankyung.com/article/202612239007i"},{"outlet":"조선일보","title":"\"대법원장 탄핵소추, 정치 보복으로 규정\" 24개 대학, 신촌서 공동 시국선언","url":"https://www.chosun.com/national/national_general/2026/12/23/3FKMOHUSBRAFHNESSZHFOL3UDE/"},{"outlet":"더불어민주당","title":"[이주희 원내대변인] 국민의힘, 무제한토론에 시간제한은 없어도 민생법안에는 시한이 있습니다","url":"https://theminjoo.kr/main/sub/news/view.php?brd=11&post=1225346&search=&sno=0"},{"outlet":"파이낸셜뉴스","title":"대학생 총궐기에…장동혁 \"정치 아닌 정의\" 정점식 \"마음 먹먹\"","url":"https://www.fnnews.com/news/202612231344531345"},{"outlet":"매일경제","title":"민주당 \"민생인질 발목잡기 국민의힘 각성하라\"","url":"https://www.mk.co.kr/news/politics/12241295"},{"outlet":"뉴스1","title":"李대통령 '부동산 불법투기 대책회의' 주재…부동산감독원 설립 논의","url":"https://www.news1.kr/politics/president/6397163"},{"outlet":"동아일보","title":"총궐기 후에도 '曺탄핵 규탄' 계속…29일까지 학생총회 줄줄이","url":"https://www.donga.com/news/Society/article/all/20261223/135255942/1"}]},"us":{"updatedAt":"2026-12-22 08:05 ET","ko":{"headline":"트럼프 행정부, 적십자 본부 부지(감정가 1억 1,100만 달러↑)를 트럼프 도서관 재단에 2,500만 달러에 매각 합의…민주당 '저지하겠다'","summary":"워싱턴포스트가 12월 21일(현지시간) 보도한 바에 따르면, 미 연방 총무청(GSA)이 백악관 인근 한 블록 전체에 걸쳐 적십자 본부가 들어선 3개 동 건물을 도널드 트럼프 대통령의 대통령도서관 재단에 2,500만 달러에 팔기로 합의했다. 워싱턴DC 당국은 이 부지의 감정가를 1억 1,100만 달러 이상으로 책정했지만, GSA는 매각가가 자체 감정가보다 45% 높고 적법한 절차를 따랐으며 적십자도 계속 입주할 수 있다고 밝혔다. 1913년 의회가 적십자 영구 본부로 지정하고 미 정부가 소유권을 유지하도록 한 이 건물에 대해 적십자는 '협의받지 못했고 매각할 법적 근거가 없다'고 반발했으며(AP, 12월 22일), 트럼프 대통령은 워싱턴포스트와의 통화에서 이 부지를 '웨스트윙 확장' 또는 '도서관 박물관(트럼프 도서관 박물관)'으로 쓰는 방안을 검토 중이라고 말했다. 내년 1월 의회 권력을 넘겨받는 민주당 지도부는 거래를 저지하겠다고 밝혔다(워싱턴포스트·BBC, 12월 22일).","keyPoints":["매각가 2,500만 달러 vs 워싱턴DC 감정가 1억 1,100만 달러 이상 / GSA: 매각가는 자체 감정가보다 45% 높음","GSA는 2005년 통합세출법 제412조를 근거로 제시 / 1913년 제정된 연방법(36 U.S.C. § 300108)은 적십자 본부에 대해 미 정부가 '소유권을 유지해야 한다(shall retain ownership)'고 규정","12월 21일 계약 체결, 90일 안에 거래 종료 예정 / 적십자: 협의받지 못했으며 백악관과 회동 추진"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"워싱턴포스트","date":"2026-12-21","headline":"트럼프 행정부, 적십자 본부를 대통령 도서관 재단에 매각 합의","point":"트럼프 대통령이 임명한 인사들이 이끄는 GSA와 대통령 도서관 재단 간의 비공개 협상 끝에 2,500만 달러에 매각하기로 합의했다고 최초 보도했다. 트럼프 대통령이 해당 부지에 '웨스트윙 확장' 또는 '트럼프 도서관 박물관'을 구상 중이라고 전했다.","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"name":"워싱턴포스트","date":"2026-12-22","headline":"민주당, 트럼프 재단의 적십자 본부 2,500만 달러 거래 저지하겠다고 밝혀","point":"차기 하원 민주당 원내대표 해킴 제프리스가 '트럼프 행정부가 트럼프 가족에게 파는 이른바 매각은 부패한 자기거래의 전형'이라고 비판했고, 차기 법사위원장 제이미 래스킨은 '세출권·감독권·입법권을 모두 동원해 막겠다'고 말했다고 보도했다.","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"name":"CNN","date":"2026-12-22","headline":"민주당 지도부, 적십자 본부 매각 계획 저지 다짐","point":"민주당의 반대를 중심으로 보도하고, 래스킨 의원이 CNN에 출연해 '어느 수준에서도 용납되지 않을 것'이라고 말한 인터뷰와 보수 논평가 스콧 제닝스가 '법원과 의회의 판단을 지켜보겠다'고 말한 내용을 전했다.","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"}]},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"폭스뉴스 (LiveNOW from FOX)","date":"2026-12-22","headline":"트럼프 행정부, 감정가 밑으로 적십자 본부 매각 추진","point":"적십자가 '뜻밖의 소식에 당황했다(caught off guard)'는 입장을 전하면서도, GSA의 '매각가가 자체 감정가보다 45% 높고, GSA는 제412조 권한에 따라 행동했으며 적십자는 계속 건물에 남을 수 있다'는 해명을 함께 실었다.","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"name":"워싱턴이그재미너","date":"2026-12-22","headline":"적십자, 본부 매각 논의에서 협의받지 못했다고 밝혀","point":"적십자가 협의받지 못했고 매각할 '법적 근거가 없다'고 밝힌 데 초점을 맞췄다. 워싱턴포스트가 보도한 '2,500만 달러는 감정가(1억 1,100만 달러)의 25% 미만'이라는 내용도 인용했다.","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"name":"브라이트바트","date":"2026-12-21","headline":"MS NOW 스틸, 적십자 건물을 트럼프 도서관으로 바꾸는 것은 '혐오스러운 일'이라고 비판","point":"MS NOW 공동진행자 마이클 스틸의 '혐오스럽다(abomination)' 발언, 로자 델라우로 의원의 '트럼프가 건물을 훔치고 있다'는 비판 등 진보 진영의 반발을 전하면서, GSA가 '모든 거래에 경쟁 입찰이 필요한 것은 아니다'라고 밝혔다고 덧붙였다.","url":"https://www.beloud.com/news/153623495"}],"note":"12월 22일 오전(미 동부시간)까지 확인된 보수 매체 보도는 거래의 적법성에 관한 GSA 해명과 적십자 측 반발을 전하는 사실 보도 중심이었으며, 거래를 적극 옹호하는 사설·논평은 확인되지 않았습니다."},"reactions":{"left":{"label":"진보 성향·민주당 측 반응","items":[{"who":"해킴 제프리스 (차기 하원 민주당 원내대표)","source":"X 게시물 (워싱턴포스트 인용)","date":"2026-12-22","text":"\"트럼프 행정부가 트럼프 가족에게 파는 이른바 매각은 부패한 자기거래(self-dealing)의 전형입니다. 허용하지 않겠습니다.\""},{"who":"제이미 래스킨 (차기 하원 법사위원장)","source":"CNN","date":"2026-12-22","text":"\"자기 가족과 재단에 2,500만 달러에 팔 수 있다면 25달러에도 팔 수 있다… 법 밖의 일이다… 세출권과 감독권, 입법권을 모두 동원해 막겠다. 어느 수준에서도 용납되지 않을 것이다.\""},{"who":"퍼블릭 시티즌 (시민단체)","source":"성명","date":"2026-12-21","text":"\"불법적인 무입찰·시세 훨씬 이하 이전… 명백히 불법인 거래로, 법원과 의회가 막을 것이다.\""},{"who":"@BrittanyinTexas","source":"X","date":"2026-12-22","text":"트럼프가 미 적십자 본부를 '자기 자신의' 대통령도서관 재단에 단 2,500만 달러에 팔고 있다. 부지는 1억 1,100만 달러 이상의 가치다. 제이미 래스킨은 이것이 불법적이고 위헌적이라고 말한다.","url":"https://x.com/BrittanyinTexas/status/2135359141007048930"},{"who":"@BuckyNoseBest","source":"X","date":"2026-12-22","text":"트럼프 가족이 미국 국민에게서 남북전쟁 기념물을 22센트/달러에 사들이고 있다. 100년 넘게 그곳에 있어온 적십자는 신문을 보고서야 거래 사실을 알았다.","url":"https://x.com/BuckyNoseBest/status/2135358014500876329"}]},"right":{"label":"보수 성향 반응","items":[{"who":"스콧 제닝스 (보수 논평가)","source":"CNN (데일리비스트 인용)","date":"2026-12-22","text":"\"적십자가 그대로 남고 흥미로운 박물관이나 교육재단이 들어온다면, 그게 왜 문제인지 모르겠다.\" \"소송이 되겠지만, 오늘 밤에 사기라고 부르기엔 아직 이른 것 같다.\""},{"who":"마이클 태머로 (GSA 대변인)","source":"워싱턴포스트에 보낸 성명","date":"2026-12-21","text":"\"연방 재산 처분에 관한 모든 관련 법률을 준수했고, 적십자 영구 본부 지위를 보존하는 1913년 법률 조항과 이 재산에 관한 모든 역사적 보호 조치를 그대로 유지한다.\""},{"who":"도널드 트럼프 대통령","source":"워싱턴포스트","date":"2026-12-21","text":"이 부지에 \"웨스트윙 확장\" 또는 \"도서관 박물관(트럼프 도서관 박물관)\"을 고려 중이라고 말함."},{"who":"애덤 킨징거 (전 공화당 하원의원)","source":"X 게시물 (GoMcGillMedia 인용)","date":"2026-12-22","text":"새로 구성되는 민주당 의회에 적십자 본부가 있는 부지 매각을 중단해 달라고 촉구."}],"note":"12월 22일 오전(미 동부시간) 기준, 보수 성향 지지층의 이 거래 지지 공개 게시물은 X에서 확인되지 않음 — 미확인."}},"also":[{"title":"상원, 1조 1,500억 달러 국방수권법(NDAA) 56-42로 부결…65년 연속 통과 기록 깨져","detail":"트럼프 대통령은 12월 21일 트루스소셜에 '이란은 졌고 협상을 원한다. 민주당이 국방수권법을 막아 이란에 희망 증서(Hope Certificate)를 줬다'며 '시간과 생명을 잃게 될 것'이라고 썼다(알자지라·폭스뉴스 12월 21일).","source":"알자지라 · 폭스뉴스 · AP (12월 20~21일)"},{"title":"AI 칩 수출 제한 법안, 하원 331-0 통과…트럼프 서명만 남아","detail":"상원도 주말 회의에서 통과했고, 하원이 331-0으로 가결해 트럼프 대통령 책상으로 넘어갔다(NBC뉴스·허프포스트 12월 21일).","source":"NBC News · HuffPost (12월 21일)"},{"title":"의회, 트럼프의 '엡스타인 파일 공개법' 거부권을 연방의회 역사상 최대 표차로 무효화","detail":"하원 415-5, 상원도 수시간 뒤 뒤따라 무효화. 물러나는 마이크 존슨 하원의장은 CNN에서 '하원의 체면을 지키는 게 맞다고 판단했다'고 말했다(아이리시타임스 12월 21일).","source":"The Irish Times (12월 21일)"},{"title":"스페이스X 주식 2주, 수백만 명 아동의 '트럼프 계좌'에 도착","detail":"스페이스X가 계좌당 1주를 기부하고 일론 머스크가 1주를 더 얹었다. 재무부는 7,000만 개 넘는 계좌가 개설됐고 900만 개 넘게 청구됐다고 밝혔다(AP 12월 21일).","source":"AP (12월 21일)"},{"title":"트럼프, 22일 마러라고에서 이스라엘 새 총리 에이젠콧과 회담","detail":"이란 전쟁, 가자 평화 구상, 레바논·시리아 완충지대, 이스라엘-사우디 관계 정상화가 의제(아이리시타임스 12월 21일).","source":"The Irish Times (12월 21일)"}],"links":[{"outlet":"The Washington Post","title":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"outlet":"The Washington Post","title":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"outlet":"AP","title":"Red Cross says it will meet with White House following report its headquarters will be sold","url":"https://apnews.com/article/trump-library-red-cross-headquarters-sale-27a6939aa3258be9dc492d9846bba645"},{"outlet":"BBC","title":"Democrats vow to block reported sale of American Red Cross HQ to Trump library foundation","url":"https://www.bbc.com/news/articles/ck5yy3p0py7qo"},{"outlet":"CNN","title":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"},{"outlet":"Fox News (LiveNOW from FOX)","title":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"outlet":"Washington Examiner","title":"Red Cross says it was not consulted on reported GSA sale of headquarters","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"outlet":"The Hill","title":"Trump administration moves to sell Red Cross headquarters to presidential library","url":"https://thehill.com/homenews/administration/6296171-trump-library-buys-red-cross-hq/"},{"outlet":"The Daily Beast","title":"Kaitlan Collins Corners Scott Jennings on Trump's Brazen Land Grab","url":"https://www.thedailybeast.com/obsessed/kaitlan-collins-corners-scott-jennings-on-trumps-brazen-land-grab"},{"outlet":"Public Citizen","title":"Selling of Red Cross Building to Trump's Presidential Library 'Patently Illegal'","url":"https://www.citizen.org/news/selling-of-red-cross-building-to-trumps-presidential-library-patently-illegal/"},{"outlet":"Al Jazeera","title":"Trump says Iran given 'hope certificate' after Pentagon funding bill fails","url":"https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails"},{"outlet":"Fox News","title":"Senate's overnight scramble ends with historic Pentagon setback and last-minute wins for Trump","url":"https://www.foxnews.com/politics/senate-overnight-scramble-ends-historic-pentagon-setback-last-minute-wins-trump"},{"outlet":"AP","title":"Defense bill fails to advance despite a 6-decade streak of passage in Congress","url":"https://apnews.com/article/senate-approve-defense-bill-ndaa-iran-war-a05558a7b161da1850f05771858df0cc"},{"outlet":"NBC News","title":"House passes AI chip export restrictions, sending bill to Trump's desk","url":"https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847"},{"outlet":"The Irish Times","title":"US House speaker Mike Johnson defends decision to override Trump veto of Epstein files","url":"https://www.irishtimes.com/world/us/2026/12/21/us-house-speaker-mike-johnson-defends-decision-to-override-trump-veto-of-epstein-files/"},{"outlet":"AP","title":"2 SpaceX shares arrive in millions of Trump Accounts for children","url":"https://apnews.com/article/trump-accounts-spacex-61b3e0651c152c93bdcd662261932d46"}]},"en":{"headline":"Trump administration agrees to sell Red Cross headquarters block to his library foundation for $25M — Democrats vow to block","summary":"The Washington Post reported on Dec. 21 that the General Services Administration (GSA) agreed to sell a three-building complex on a full city block near the White House, home to the American Red Cross headquarters, to President Donald Trump's presidential library foundation for $25 million; the District assesses the property at more than $111 million, while the GSA says the price was 45% higher than its appraisal and that the sale followed applicable laws. The Red Cross, whose site Congress designated in 1913 as its permanent headquarters with the U.S. government retaining ownership, said it was not consulted and sees 'no legal basis' for the sale (AP, Dec. 22). Trump told The Washington Post he is considering 'an expansion of the West Wing' or 'a library museum, the Trump library museum,' and incoming Democratic leaders vowed to block the deal once they take control of Congress in January (The Washington Post and BBC, Dec. 22).","keyPoints":["Sale price $25 million vs. D.C. assessed value of more than $111 million; GSA says the price was 45% above its own appraisal","GSA cites Section 412 of the Consolidated Appropriations Act of 2005; 36 U.S.C. § 300108 says the U.S. government 'shall retain ownership' of the Red Cross headquarters","Deal signed Dec. 21, closing expected in 90 days; Red Cross says it was not consulted and is seeking a meeting with the White House"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"The Washington Post","date":"2026-12-21","headline":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","point":"Broke the story: the GSA agreed to sell the city block for $25 million after closed-door negotiations between an agency run by Trump's appointees and the president's library foundation, and reported that Trump is considering 'an expansion of the West Wing' or 'a library museum, the Trump library museum' there.","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"name":"The Washington Post","date":"2026-12-22","headline":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","point":"Quoted incoming House Minority Leader Hakeem Jeffries calling it 'the classic definition of corrupt self-dealing' and incoming Judiciary Chairman Jamie Raskin saying Democrats will use 'the appropriations power, the oversight power, and our lawmaking power' to shut it down.","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"name":"CNN","date":"2026-12-22","headline":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","point":"Focused on Democratic opposition; also aired a CNN interview in which Raskin said 'It will not stand at any level' and conservative commentator Scott Jennings said he would wait to see what 'the courts and the Congress' have to say.","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"}]},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Fox News (LiveNOW from FOX)","date":"2026-12-22","headline":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","point":"Reported the deal and the Red Cross saying it was 'caught off guard,' while carrying the GSA's response that the $25 million price was 45% higher than the property's appraised value, that GSA acted under Section 412 authority, and that the Red Cross would still be allowed to remain on the property.","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"name":"Washington Examiner","date":"2026-12-22","headline":"Red Cross says it was not consulted on reported GSA sale of headquarters","point":"Led with the Red Cross's statement that it was not informed and sees 'no legal basis' for the sale, citing The Washington Post's report that the $25 million price is less than 25% of the property's assessed value.","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"name":"Breitbart","date":"2026-12-21","headline":"MS NOW's Steele: Turning Red Cross Building into Library for Trump an 'Abomination'","point":"Covered liberal criticism of the deal, including MS NOW co-host Michael Steele calling it an 'abomination' and Rep. Rosa DeLauro (D-Conn.) saying Trump is 'stealing' the building, while noting the GSA's statement that competitive bidding is not required for every transaction.","url":"https://www.beloud.com/news/153623495"}],"note":"As of the morning of Dec. 22 (ET), the right-leaning coverage reviewed was mainly factual reporting on the GSA's legal defense and the Red Cross's objection; no editorials actively defending the deal were identified."},"reactions":{"left":{"label":"Progressive-leaning and Democratic reactions","items":[{"who":"Rep. Hakeem Jeffries (incoming House Speaker)","source":"X post (via The Washington Post)","date":"2026-12-22","text":"\"The so-called sale by the Trump administration to the Trump family is the classic definition of corrupt self-dealing. We will not let it stand.\""},{"who":"Rep. Jamie Raskin (incoming House Judiciary chair)","source":"CNN","date":"2026-12-22","text":"\"If he can sell it to his own family and foundation for $25 million, he can sell it to his own family and foundation for $25. It's outside of the law... We're going to use the appropriations power, the oversight power, and our lawmaking power to shut this down. It will not stand at any level.\""},{"who":"Public Citizen (advocacy group)","source":"Statement","date":"2026-12-21","text":"\"An illegal, no-bid, far-below-market transfer to the Trump Presidential Library Foundation... a patently illegal transaction that will be blocked by the courts and Congress.\""},{"who":"@BrittanyinTexas","source":"X","date":"2026-12-22","text":"Trump is selling the American Red Cross HQ to HIS OWN PRESIDENTIAL LIBRARY FOUNDATION for just $25M. The property is worth more than $111M. Jamie Raskin says this is ILLEGAL AND UNCONSTITUTIONAL.","url":"https://x.com/BrittanyinTexas/status/2135359141007048930"},{"who":"@BuckyNoseBest","source":"X","date":"2026-12-22","text":"The Trump family is buying a Civil War memorial from the American people for 22 cents on the dollar and the Red Cross, which has called it home for more than a century, had to read about the deal in the newspaper.","url":"https://x.com/BuckyNoseBest/status/2135358014500876329"}]},"right":{"label":"Conservative-leaning reactions","items":[{"who":"Scott Jennings (conservative commentator)","source":"CNN (via The Daily Beast)","date":"2026-12-22","text":"\"If the Red Cross gets to stay and some interesting museum or educational foundation goes in there, I don't know why that would be a problem.\" He also said, \"It sounds like there's going to be litigation... To call it fraudulent tonight might be a little soon.\""},{"who":"Michael Tammero (GSA spokesperson)","source":"Statement to The Washington Post","date":"2026-12-21","text":"The sale \"followed all applicable laws governing federal property disposal, retained the preexisting 1913 statute that preserves the facility as the permanent headquarters of the American Red Cross, and leaves in force all historic protections associated with this property.\""},{"who":"President Donald Trump","source":"The Washington Post","date":"2026-12-21","text":"Said he is considering \"an expansion of the West Wing\" or a \"library museum, the Trump library museum\" for the complex."},{"who":"Adam Kinzinger (former Republican congressman)","source":"X post (via GoMcGillMedia)","date":"2026-12-22","text":"Urged the incoming Democratic Congress to stop the sale of the city block where the Red Cross headquarters sits."}],"note":"No clearly supportive public posts from right-leaning supporters on this deal were identified on X as of Dec. 22 morning (ET) — marked unverified."}},"also":[{"title":"Senate blocks $1.15T NDAA in 56-42 vote, ending 65-year streak","detail":"Trump wrote on Truth Social on Dec. 21 that Iran was 'losing badly and desperate to surrender, or make a deal, and the Democrats have just given them a Hope Certificate by, incredibly, blocking the annual Defense Authorization Bill... This move will cost us time and lives' (Al Jazeera, Fox News; Dec. 21).","source":"Al Jazeera · Fox News · AP (Dec. 20-21)"},{"title":"House passes AI chip export limits 331-0, sending bill to Trump's desk","detail":"The Senate passed the narrower bill in a rare weekend session; the House followed 331-0, so it now goes to President Trump for his signature (NBC News, HuffPost; Dec. 21).","source":"NBC News · HuffPost (Dec. 21)"},{"title":"Congress overrides Trump's veto of Epstein Files Transparency Act","detail":"The House voted 415-5 and the Senate followed hours later — the biggest veto override vote in congressional history. Outgoing Speaker Mike Johnson defended the override on CNN (The Irish Times, Dec. 21).","source":"The Irish Times (Dec. 21)"},{"title":"Two SpaceX shares arrive in millions of Trump Accounts for children","detail":"SpaceX donated one share to each account and CEO Elon Musk matched it. Treasury Secretary Scott Bessent said more than 70 million accounts have been set up and more than 9 million claimed (AP, Dec. 21).","source":"AP (Dec. 21)"},{"title":"Trump to meet Israel's new PM Gadi Eisenkot at Mar-a-Lago on Tuesday","detail":"Agenda includes the war with Iran, the Gaza peace plan, Israel's buffer zones in Lebanon and Syria, and Israel-Saudi normalization (The Irish Times, Dec. 21).","source":"The Irish Times (Dec. 21)"}],"links":[{"outlet":"The Washington Post","title":"Trump administration signs deal to sell Red Cross headquarters to president's library foundation","url":"https://www.washingtonpost.com/investigations/2026/12/21/trump-administration-signs-deal-sell-red-cross-headquarters-presidents-library-foundation/"},{"outlet":"The Washington Post","title":"Democrats vow to block Trump foundation's $25m deal for Red Cross headquarters","url":"https://www.washingtonpost.com/politics/2026/12/22/democrats-vow-block-trump-foundations-25m-deal-red-cross-headquarters/"},{"outlet":"AP","title":"Red Cross says it will meet with White House following report its headquarters will be sold","url":"https://apnews.com/article/trump-library-red-cross-headquarters-sale-27a6939aa3258be9dc492d9846bba645"},{"outlet":"BBC","title":"Democrats vow to block reported sale of American Red Cross HQ to Trump library foundation","url":"https://www.bbc.com/news/articles/ck5yy3p0py7qo"},{"outlet":"CNN","title":"Top Democrats vow to stop reported plans to sell historic Red Cross HQ to Trump's library foundation","url":"https://www.cnn.com/2026/12/21/politics/red-cross-building-sale-trump-library"},{"outlet":"Fox News (LiveNOW from FOX)","title":"Trump administration to sell Red Cross HQ to president's library foundation below assessed value, report says","url":"https://www.livenowfox.com/news/trump-administration-sell-red-cross-hq-presidents-library-foundation-below-assessed-value-report-says"},{"outlet":"Washington Examiner","title":"Red Cross says it was not consulted on reported GSA sale of headquarters","url":"https://www.washingtonexaminer.com/news/white-house/4842277/red-cross-not-consulted-gsa-sale-headquarters/"},{"outlet":"The Hill","title":"Trump administration moves to sell Red Cross headquarters to presidential library","url":"https://thehill.com/homenews/administration/6296171-trump-library-buys-red-cross-hq/"},{"outlet":"The Daily Beast","title":"Kaitlan Collins Corners Scott Jennings on Trump's Brazen Land Grab","url":"https://www.thedailybeast.com/obsessed/kaitlan-collins-corners-scott-jennings-on-trumps-brazen-land-grab"},{"outlet":"Public Citizen","title":"Selling of Red Cross Building to Trump's Presidential Library 'Patently Illegal'","url":"https://www.citizen.org/news/selling-of-red-cross-building-to-trumps-presidential-library-patently-illegal/"},{"outlet":"Al Jazeera","title":"Trump says Iran given 'hope certificate' after Pentagon funding bill fails","url":"https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails"},{"outlet":"Fox News","title":"Senate's overnight scramble ends with historic Pentagon setback and last-minute wins for Trump","url":"https://www.foxnews.com/politics/senate-overnight-scramble-ends-historic-pentagon-setback-last-minute-wins-trump"},{"outlet":"AP","title":"Defense bill fails to advance despite a 6-decade streak of passage in Congress","url":"https://apnews.com/article/senate-approve-defense-bill-ndaa-iran-war-a05558a7b161da1850f05771858df0cc"},{"outlet":"NBC News","title":"House passes AI chip export restrictions, sending bill to Trump's desk","url":"https://www.nbcnews.com/business/economy/house-passes-ai-chip-export-limits-trump-nvidia-rcna615847"},{"outlet":"The Irish Times","title":"US House speaker Mike Johnson defends decision to override Trump veto of Epstein files","url":"https://www.irishtimes.com/world/us/2026/12/21/us-house-speaker-mike-johnson-defends-decision-to-override-trump-veto-of-epstein-files/"},{"outlet":"AP","title":"2 SpaceX shares arrive in millions of Trump Accounts for children","url":"https://apnews.com/article/trump-accounts-spacex-61b3e0651c152c93bdcd662261932d46"}]}}},"2026-12-23":{"date":"2026-12-23","kr":{"updatedAt":"2026-12-23 07:45 ET","headline":"이재명 대통령, 청와대서 '부동산 불법투기 대책회의' 주재…'부동산감독원' 설립 방안 논의","summary":"연합뉴스·한겨레 보도에 따르면, 이재명 대통령은 12월 23일 오후 4시 청와대에서 '부동산 불법투기 대책회의'를 주재해 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장들과 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황을 점검하고 범정부 차원의 대응체계 강화 방안을 논의했다. 뉴시스·뉴스핌(12월 23일) 보도에 따르면 회의에서는 각 부처에 흩어진 부동산 불법행위 조사·수사 기능을 국무총리실 산하로 모으는 '부동산감독원' 설립 방안도 논의됐으며, 청와대는 \"이번 회의에서 논의된 내용을 바탕으로 후속 조치를 신속히 추진하고, 이행 상황을 지속 점검하겠다\"고 밝혔다. 매일경제(12월 23일) 보도에 따르면 부동산감독원은 이 대통령의 대선 공약으로, 관련 법안은 기존 기관과의 업무 중복, 개인정보·재산권 침해 논란 등으로 국회 정무위원회에 계류 중이다.","keyPoints":["회의: 12월 23일 오후 4시 청와대, 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장 참석 (청와대 보도자료·연합뉴스, 12월 23일)","안건: '집값 띄우기'·기획부동산 등 불법행위 대응 상황 점검, 범정부 대응체계 강화, 국무총리실 산하 '부동산감독원' 설립 방안 논의 (뉴시스·뉴스핌, 12월 23일)","부동산감독원법 4건(김현정·황운하·진성준·윤종오 의원 대표발의) 국회 정무위 계류 / 정부는 특사경 기능 이관으로 조사·수사 범위를 현행 3개에서 30개로 확대하겠다는 목표 (김성완 청와대 대변인 12월 14일 브리핑·매일경제 12월 23일)"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-23","headline":"이 대통령, 부동산 불법투기 대책회의 주재...‘부동산감독원’ 설립 논의","point":"청와대 보도자료를 인용해 이 대통령이 이날 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황과 부동산감독원 설립 방안을 논의했다고 전했다. 회의에는 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 관계 기관장이 참석했고, 정부는 논의 내용을 토대로 후속 조처를 신속히 추진하고 이행 상황을 지속 점검할 계획이라고 밝혔다.","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"name":"노컷뉴스","date":"2026-12-23","headline":"李대통령, 범정부 회의 주재하며 '부동산 불법투기 대책' 논의","point":"회의 내용과 함께 김성완 청와대 대변인의 12월 14일 '국민안전 플러스' 브리핑을 재인용해 부동산감독원이 국토교통부·지방자치단체의 부동산 특별사법경찰 기능을 넘겨받게 될 것이라고 전했다. 대변인의 '부정청약 의심 사례 354건 신속 수사', '부동산 범죄 3차 특별단속 강화' 언급도 함께 소개했다.","url":"https://www.nocutnews.co.kr/news/6626482"},{"name":"MBC","date":"2026-12-23","headline":"이 대통령 \"불법투기 대응 강화\"‥부동산 대책회의 주재","point":"청와대 설명을 인용해 회의가 시장 질서를 교란하고 주거 안정을 위협하는 부동산 불법행위에 대한 관계기관 대응 상황 점검과 범정부 대응체계 강화 방안 논의를 위해 마련됐다고 보도했다. 참석자들이 집값 띄우기·기획부동산 대응 상황을 점검하고 부동산감독원 설립 방안을 논의했으며, 정부가 후속 조치를 신속히 추진할 계획이라고 전했다.","url":"https://imnews.imbc.com/news/2026/politics/article/10002739_36911.html"}],"note":"12월 23일 21시 40분(KST)까지 확인된 진보 성향 매체 보도는 청와대 보도자료·브리핑을 중심으로 한 사실 보도 위주였으며, 부동산감독원 신설을 직접 옹호하거나 비판하는 사설·논평은 확인되지 않았습니다. 경향신문·오마이뉴스는 같은 시각 기준 이번 회의를 다룬 기사를 확인하지 못했습니다 — 미확인."},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"조선비즈","date":"2026-12-23","headline":"李, 부동산 불법 행위 단속 '부동산감독원 설립' 논의","point":"청와대 보도자료를 인용해 이 대통령이 이날 오후 4시 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 등 주요 불법행위에 대한 기관별 대응 상황을 점검한 뒤 부동산감독원 설립 방안을 논의했다고 보도했다. 청와대가 밝힌 회의 취지와 '후속 조치 신속 추진·이행 상황 지속 점검' 방침을 그대로 전했다.","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/23/CDZN3LEKMZAPVFQQPOOJ5N7VNY/"},{"name":"중앙일보","date":"2026-12-23","headline":"李대통령, ‘집값 띄우기·기획부동산’ 불법행위 대응 상황 점검","point":"청와대 보도자료를 토대로 이 대통령이 이날 청와대에서 부동산 불법투기 대책회의를 주재하고 집값 띄우기·기획부동산 대응 상황 점검과 부동산감독원 설립 방안 논의가 이뤄졌다고 전했다. 회의에는 국무조정실·국토교통부·경찰청·국세청·금융위원회·금융감독원 등 유관 기관장이 참석했다.","url":"https://www.joongang.co.kr/article/25490326"},{"name":"매일경제","date":"2026-12-23","headline":"대선 공약 ‘부동산감독원’, 다시 띄우는 李대통령","point":"회의 내용과 함께 부동산감독원이 이 대통령의 대선 공약으로 2021년 민주당 대선 경선 때부터 거론됐고, 정부가 지난해 11월 부동산감독추진단을 출범시켰다고 설명했다. 기존 관계기관과의 업무 중복 문제, 조사 및 수사 기능의 범위, 개인정보나 재산권 침해 논란 등으로 관련 법안이 국회에 계류 중이라고 전했다.","url":"https://www.mk.co.kr/news/politics/12241715"}],"note":"보수 성향 매체들은 이날 회의를 사실 보도 중심으로 전하면서 부동산감독원 법안이 업무 중복·개인정보 및 재산권 침해 논란 등으로 국회에 계류 중이라는 배경을 함께 짚었습니다. 회의나 감독원 신설을 직접 비판하는 사설·논평은 12월 23일 21시 40분(KST)까지 확인되지 않았습니다."},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"@cutejm818","source":"X","date":"2026-12-23","text":"\"16일 사실상 부동산감독원 설치법의 정부안을 대표 발의한 김현정 의원실에 따르면, 김 의원은 해당 법안의 조속한 처리를 희망하고 있다. 김 의원실의 희망과 달리 민주당 지도부는 현재 부동산감독원 설치에 적극적이지 않다.\" — 부동산감독원 법안 처리 지연과 여당 지도부의 소극적 태도를 지적한 게시물(이데일리 기사를 링크).","url":"https://x.com/cutejm818/status/2135687086858780702"},{"who":"@marmyung","source":"X","date":"2026-12-21","text":"\"전월세 힘든 거? 맞습니다. 서울 아파트가 1년 새 10% 넘게 올랐는데 안 힘들면 거짓말이죠. 규제 때문에 전세 매물 줄었다는 비판, 정부가 들어야 합니다. 근데 진짜 열받는 건 따로 있습니다. 집값 띄우기, 부정청약, 농지투기. 부동산범죄로 1년 동안 적발된 사람만 3,565명입니다…\" — 전월세난 비판은 인정하면서도 불법 투기 단속의 필요성을 강조한 게시물.","url":"https://x.com/marmyung/status/2134909270567366886"},{"who":"@Gentleman900419","source":"X","date":"2026-12-19","text":"\"부동산감독원 설치 대찬성.\" — 부동산감독원 신설을 지지하는 짧은 게시물.","url":"https://x.com/Gentleman900419/status/2134259880576029044"},{"who":"@sorryjamjam","source":"X","date":"2026-12-22","text":"\"부동산감독원 법안 통과 좀 부탁드립니다\" — 세 개의 계정(@ms2030·@dudehowru·@yesiksan)을 태그해 법안 통과를 촉구한 게시물.","url":"https://x.com/sorryjamjam/status/2135332701909491915"}],"note":"12월 23일 저녁(KST)까지 확인된 진보 성향 지지층·공개 게시물은 부동산감독원 신설 지지와 법안 처리 촉구, 단속 필요성 옹호가 주를 이뤘고, 일부 게시물은 12월 19~22일에 올라온 것입니다. 학계·시민사회 성명은 확인되지 않았습니다 — 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"정점식 국민의힘 원내대표","source":"국회 의원총회 (연합뉴스)","date":"2026-12-23","text":"\"시장에 대한 이해가 너무 부족하다는 것이 고스란히 드러나는 발언\"이라며 \"완전히 딴 세상에 살고 있다\"고 비판 — 이 대통령이 12월 22일 국무회의에서 전월세 물량이 늘고 있다고 말한 데 대한 반응. \"정부가 정책의 초점을 맞춰야 할 대상은 매물의 총량이 아니라 가격\"이라고 주장.","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"who":"박충권 국민의힘 수석대변인","source":"국민의힘 논평","date":"2026-12-23","text":"\"매매 사다리가 끊긴 서민들이 울며 겨자 먹기로 월세로 밀려나거나 외곽 지역 '생존 매수'에 내몰리는 마당에 대통령의 발언은 국민을 두 번 울리는 궤변일 뿐\" — 정부 대책을 \"근본 처방과는 거리가 먼 '쪼개 임대'와 '공공임대 문턱 낮추기'\"라고 규정하고 \"재개발·재건축 규제 완화를 비롯해 대출·실거주·세제 등 민간 공급을 가로막는 족쇄부터 과감히 풀어야 한다\"고 촉구.","url":"https://www.peoplepowerparty.kr/news/comment_view/BBSDD0001/117827"},{"who":"유승민 전 국민의힘 의원","source":"SNS (연합뉴스)","date":"2026-12-23","text":"\"대통령 혼자 따로 보는 통계가 있는 건지 황당하다\"며 \"정작 중요한 것은 전월세의 가격\"이라고 비판.","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"who":"@Tesla_Optimus_K","source":"X","date":"2026-12-15","text":"\"집값 띄우기 잡겠다고 수사권까지 들고 나오는 부동산감독원… 집값 못 잡으니까 수사권 슈퍼기구로 때우겠다는 거잖아. 금융계좌까지 들여다보겠다는 좌파 특유의 감시 본능이지… 개인정보 침해 우려로 법안은 국회에 아직 걸려 있고.\" — 부동산감독원 신설을 비판한 게시물.","url":"https://x.com/Tesla_Optimus_K/status/2132647989990838745"}],"note":"12월 23일 공개된 보수 진영 반응은 이날 부동산감독원 회의 자체보다 전날 국무회의의 전월세 발언과 정부 부동산 대책을 겨냥한 것이 대부분입니다. 부동산감독원 신설을 직접 비판하는 보수 성향 X 게시물은 12월 23일 기준 새로 확인되지 않아 가장 최근 확인된 관련 게시물(12월 15일)을 실었습니다 — 회의에 대한 보수 성향 X 게시물은 미확인."}},"also":[{"title":"국민의힘 \"李 '전월세 씨 안 말랐다'에 완전히 딴 세상 살아\"…민간 공급 규제 완화 촉구","detail":"국민의힘 정점식 원내대표는 12월 23일 의원총회에서 이 대통령의 전월세 물량 발언을 비판하며 12월 14일까지 서울 아파트 전셋값 상승률이 9.85%로 지난해 같은 기간의 세 배에 육박한다는 한국부동산원 통계를 근거로 들었다. 박충권 수석대변인은 논평에서 재개발·재건축 규제 완화와 대출·실거주·세제 규제 철폐를 촉구했다(연합뉴스 12월 23일).","source":"연합뉴스 (12월 23일)"},{"title":"국회, 일몰법안 처리 두고 필리버스터 공방…의사일정 합의 불발로 본회의 정회","detail":"국민의힘이 12월 23일 본회의에서 기업구조조정촉진법 처리 직후 예금자보호법·청년고용촉진특별법 등 일몰법안 8건에도 필리버스터를 예고하면서 여야 의사일정 협의가 불발돼 본회의가 정회됐다. 한병도 더불어민주당 원내대표는 \"국민의 삶을 볼모로 잡는 행위\"라고 비판했다(국민일보·연합뉴스 12월 23일).","source":"국민일보·연합뉴스 (12월 23일)"},{"title":"정부, 제2차 공공기관 지방이전 계획 발표…한국은행 세종, 농협 전북 등 174곳","detail":"한성숙 국무총리 주재 합동 브리핑에서 174개 기관의 지방 이전 계획이 발표됐다. 한국은행은 세종으로 옮기고 산업은행·수출입은행·기업은행·금융감독원 등은 서울에 남는다(프레시안·노컷뉴스 12월 23일).","source":"프레시안·노컷뉴스 (12월 23일)"},{"title":"국토부, 외국인 부동산 거래 위법 의심 543건 적발…미국 150건·중국 125건","detail":"국토교통부는 지난해 6월부터 올해 7월까지 신고된 외국인 부동산 거래 중 이상거래 840건을 조사해 계약일 거짓 신고·편법 증여·해외자금 불법 반입 등 위법 의심 행위 543건을 관계기관에 통보했다고 12월 22일 밝혔다(한겨레·노컷뉴스 12월 22일).","source":"한겨레·노컷뉴스 (12월 22일)"}],"links":[{"outlet":"한겨레","title":"이 대통령, 부동산 불법투기 대책회의 주재...‘부동산감독원’ 설립 논의","url":"https://www.hani.co.kr/arti/politics/assembly/1293419.html"},{"outlet":"연합뉴스","title":"李대통령, '집값 띄우기·기획부동산' 불법행위 대응 상황 점검","url":"https://www.yna.co.kr/view/AKR20261223172600001"},{"outlet":"노컷뉴스","title":"李대통령, 범정부 회의 주재하며 '부동산 불법투기 대책' 논의","url":"https://www.nocutnews.co.kr/news/6626482"},{"outlet":"MBC","title":"이 대통령 \"불법투기 대응 강화\"‥부동산 대책회의 주재","url":"https://imnews.imbc.com/news/2026/politics/article/10002739_36911.html"},{"outlet":"뉴스1","title":"李대통령 '부동산 불법투기 대책회의' 주재…부동산감독원 설립 논의","url":"https://www.news1.kr/politics/president/6397163"},{"outlet":"뉴시스","title":"이 대통령, '부동산 불법 투기 대책회의' 주재…범정부 대응 강화 논의","url":"https://www.newsis.com/view/NISX20261223_0003921961"},{"outlet":"뉴스핌","title":"李대통령, 부동산 불법투기 대책회의 주재…'부동산감독원' 설립 방안 논의","url":"https://www.newspim.com/news/view/20261223001282"},{"outlet":"파이낸셜뉴스","title":"李대통령, 부동산 불법투기 대책회의 주재…부동산감독원 설립 방안 논의","url":"https://www.fnnews.com/news/202612231938076148"},{"outlet":"조선비즈","title":"李, 부동산 불법 행위 단속 '부동산감독원 설립' 논의","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/23/CDZN3LEKMZAPVFQQPOOJ5N7VNY/"},{"outlet":"중앙일보","title":"李대통령, ‘집값 띄우기·기획부동산’ 불법행위 대응 상황 점검","url":"https://www.joongang.co.kr/article/25490326"},{"outlet":"매일경제","title":"대선 공약 ‘부동산감독원’, 다시 띄우는 李대통령","url":"https://www.mk.co.kr/news/politics/12241715"},{"outlet":"한국일보","title":"이 대통령, 부동산 불법투기 대책회의 주재… 부동산감독원 설립 논의","url":"https://www.hankookilbo.com/news/article/A2026122319080000143"},{"outlet":"이데일리","title":"李대통령, 부동산 불법투기 대책회의 주재…감독원 설립 논의","url":"https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=05421846645681472"},{"outlet":"연합뉴스","title":"국힘, 李대통령 '전월세 씨 안 말랐다'에 \"완전히 딴 세상 살아\"","url":"https://www.yna.co.kr/view/AKR20261223078700001"},{"outlet":"국민일보","title":"김현정 “청년 대변한다면서 청년고용법 필리버스터…국힘 이중적”","url":"https://www.kmib.co.kr/article/20261223502147"},{"outlet":"프레시안","title":"한국은행 세종으로…정부, 공공기관 174곳 이전 발표","url":"https://www.pressian.com/pages/articles/2026122310531492700"}]},"us":{"updatedAt":"2026-12-23 07:45 ET","ko":{"headline":"트럼프 대통령, 이스라엘 새 총리 에이젠콧과 마러라고 첫 회담…이란 즉각 군사행동 '계획 없음', 하마스 비무장 실패 시 지원·대이스라엘 군사원조 종료 확인","summary":"AP·BBC(12월 22~23일) 보도에 따르면 도널드 트럼프 미국 대통령은 12월 22일 플로리다 마러라고에서 이스라엘의 새 총리 가디 에이젠콧과 취임 후 첫 대면 회담을 갖고, 이란에 대한 새 군사행동에 대해 \"즉각적인 계획은 없다\"고 말했다. 같은 보도에 따르면 트럼프 대통령은 하마스가 무장을 해제하지 않을 경우 이스라엘의 군사행동을 지원하겠다고 밝히고 이스라엘이 시리아에 영토를 반환할 것으로 예상한다고 말했으며, 미국의 대이스라엘 연간 군사원조(약 38억 달러)에 대해서는 \"그들은 더 이상 그 돈이 필요하지 않다\"며 종료를 확인했다. 워싱턴포스트(12월 22일)는 이 발언이 새 공습을 촉구해온 베냐민 네타냐후 전 총리에 대한 반박이자 에이젠콧 총리에 대한 지지였다고 전했고, 폭스뉴스(12월 22일)는 트럼프 대통령이 원조 종료 시점(즉시 종료인지 2028년까지 유지인지)은 명확히 하지 않았고 에이젠콧 총리는 원조 문제를 공개적으로 언급하지 않았다고 보도했다.","keyPoints":["회담: 12월 22일 플로리다 마러라고, 에이젠콧 총리 취임(12월 10일) 12일 뒤 첫 대면 회담 (폭스뉴스·AP, 12월 22일)","이란: 트럼프 \"즉각적인 계획은 없다\" / 이란이 '사실상 항복'하지 않으면 1월에 결정할 수 있다고 언급 / 에이젠콧은 핵무기 보유 저지가 최우선이라고 밝혀 (BBC·AP, 12월 22~23일)","미국 대이스라엘 군사지원: 2016년 10년 협정으로 연 38억 달러(2028 회계연도까지) / 트럼프 \"그들은 더 이상 필요하지 않다\" / 에이젠콧 \"2027년 갑작스러운 중단은 심각한 문제\" (폭스뉴스·워싱턴타임스·BBC, 12월 22~23일)"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"AP","date":"2026-12-22","headline":"트럼프, 이스라엘 에이젠콧과 이란 새 군사행동 '즉각적 계획 없음'","point":"1시간 넘는 회담 뒤 트럼프 대통령이 이란에 대한 새 군사행동이 당장은 필요하지 않다고 말하며 이란이 군사·경제적으로 압박을 받고 있다고 주장했다고 보도했다. 같은 날 회담 직전 네타냐후 전 총리가 트럼프 대통령과 에이젠콧 총리에게 이란에 대한 새 공습을 촉구했다고 전했다.","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"name":"워싱턴포스트","date":"2026-12-22","headline":"트럼프, 새 이스라엘 총리와 회담 후 이란에 '즉각적' 계획 없다고 밝혀","point":"회담을 에이젠콧 총리가 훼손된 미·이스라엘 관계를 재건하려는 자리로 보도하고, 트럼프 대통령의 발언을 새 공습을 요구해온 네타냐후 전 총리에 대한 반박으로 분석했다. 트럼프 대통령이 두 지도자가 이란에 똑같이 강경하다고 말해 에이젠콧 총리를 뒷받침했으며, 회담 몇 시간 전 이스라엘 기자와의 인터뷰에서는 네타냐후 전 총리를 비판했다고 전했다.","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"name":"Politico","date":"2026-12-22","headline":"에이젠콧과 첫 회담 뒤 트럼프, 지금은 이란 공습 계획 없다고 밝혀","point":"트럼프 대통령이 이란이 '사실상 항복'하지 않으면 1월에 결정을 내릴 것으로 예상한다고 말했고, 회담에서 무역·이란·하마스·헤즈볼라 등을 논의했다고 보도했다.","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"}],"note":"진보·리버럴 성향 보도는 회담의 '이란 즉각 행동 없음' 발표와 네타냐후 전 총리와의 결별, 군사원조 종료를 중심으로 보도했습니다."},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"폭스뉴스","date":"2026-12-22","headline":"트럼프, 에이젠콧 회담 뒤 이란에 '즉각적 계획 없음'…이스라엘 내부 불안도 언급","point":"트럼프 대통령이 회담에서 무역·이란·하마스·헤즈볼라 등을 논의했고 이란에 '즉각적인 계획은 전혀 없다(no immediate plan at all)'며 \"당장 뭔가를 찾고 있지 않다\"고 말했다고 보도했다. 대이스라엘 군사원조에 대해서는 트럼프가 즉시 종료인지 2028년까지 유지인지 명확히 하지 않았고 에이젠콧 총리는 이 문제를 공개적으로 언급하지 않았다고 전했다.","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"name":"뉴욕포스트","date":"2026-12-22","headline":"트럼프, 새 이스라엘 총리 에이젠콧과 36초 악수…군사원조에는 물러서지 않아","point":"36초 악수와 1시간 넘는 단독 회담이 있었다고 전하며, 트럼프 대통령이 이스라엘의 연 40억 달러 규모 군사원조 연장 요청을 받아들이지 않았다고 보도했다. 회담이 이란 전쟁, 가자 평화 구상, 무역, 역내 관계를 다뤘다고 전했다.","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"name":"워싱턴타임스","date":"2026-12-22","headline":"에이젠콧, 트럼프의 대이스라엘 군사원조 종료를 돌리지 못해…\"그들은 더 이상 필요하지 않다\"","point":"트럼프 대통령의 발언이 이스라엘의 기대를 꺾었다고 보도하며, 2016년 오바마 행정부 시절의 10년간 380억 달러 협정과 지난 11월 3일 트럼프 대통령의 원조 종료 발표를 배경으로 설명했다. 에이젠콧 총리가 트럼프 대통령을 '이스라엘의 가장 좋은 친구'라고 말했으나 원조의 미래는 공개 언급하지 않았다고 전했다.","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"}],"note":"미국 보수 매체들은 회담 결과와 군사원조 종료 발표, 트럼프 대통령의 발언을 사실 중심으로 전했습니다. 회담이나 트럼프 대통령을 직접 비판·옹호하는 사설·논평은 12월 23일 오전(ET)까지 확인된 바로는 뚜렷하지 않았습니다."},"reactions":{"left":{"label":"진보 성향·민주당 측 반응","items":[{"who":"잭 리드 상원의원 (민주당, 상원 군사위원장 내정자)","source":"성명 (The Hill)","date":"2026-12-22","text":"\"국방부 지도부에 대한 책임 규명은 필수적이며 오래 지체됐습니다. 이란과의 전쟁이 10개월째인데 의회는 전쟁의 명분, 비용, 수행 방식, 최종 목표에 대한 공개 청문회를 단 한 차례도 열지 않았습니다.\" — 헤그세스 국방장관 등에 1월 청문회 출석을 요구.","url":"https://thehill.com/homenews/6297562-trump-eisenkot-to-discuss-gaza-iran/"},{"who":"척 슈머 상원의원 (민주당, 차기 상원 원내대표)","source":"성명 (World Israel News)","date":"2026-12-22","text":"에이젠콧 총리에게 \"네타냐후의 참담한 노선에서 크게 방향을 전환해 이번 지도부 교체를 가자·서안지구·역내의 실질적이고 의미 있는 정책 변화로 이어가라\"고 촉구.","url":"https://worldisraelnews.com/democrats-attempt-arms-embargo-on-israel-uae/"},{"who":"샤라 제이콥스 하원의원 (캘리포니아, 민주당)","source":"X 게시물 (가디언 라이브 인용)","date":"2026-12-22","text":"\"트럼프가 휴일을 틈타 또 다른 불법 침공 — 이번엔 쿠바 — 을 준비하고 있는 것 같습니다. 쿠바를 침공해 정권을 무너뜨리거나 지도자를 납치하는 것은…\" — 같은 날 트럼프 대통령이 쿠바에 대한 임박한 군사행동설을 부인한 것을 두고 비판.","url":"https://www.theguardian.com/us-news/live/2026/dec/22/ai-chip-export-controls-china-trump-eisenkot-meeting-israel-red-cross-latest-news-updates"},{"who":"@jabarivocmedia","source":"X","date":"2026-12-23","text":"마러라고 회담을 두고 \"팔레스타인인들에 대한 계속되는 제노사이드의 책임자들\"이라며 미국의 군사원조 시점과 규모는 여전히 논쟁 중이라고 비판.","url":"https://x.com/jabarivocmedia/status/2135716298134782160"}],"note":"미국 민주당 지도부와 진보 성향 공개 게시물은 회담 결과 자체보다 이란 전쟁에 대한 의회 감독, 대이스라엘 무기·원조, 쿠바 개입 우려 등을 중심으로 반응했습니다."},"right":{"label":"보수 성향 반응","items":[{"who":"베냐민 네타냐후 전 이스라엘 총리 (리쿠드 대표)","source":"폭스뉴스 '폭스 앤 프렌즈' 인터뷰 (워싱턴이그재미너)","date":"2026-12-22","text":"\"이스라엘에 대한 위험이 너무 커서 실제로 '죽음의 위험(mortal peril)'이다… 시간이 흐르고 있다. 많은 시간이 이미 흘렀고, 때가 가까웠다. 우리는 행동해야 한다.\" — 이란에 대한 재공습을 촉구하며 미국과 함께하든 않든 단독 행동을 준비해야 한다고 말함.","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"who":"이스라엘 카츠 리쿠드 의원 (전 국방장관)","source":"X 게시물 (타임스 오브 이스라엘)","date":"2026-12-23","text":"\"어젯밤 회담으로 모든 것이 분명해졌다. 에이젠콧은 이란을 공격하기를 원하지 않았고, 지금도 원하지 않는다 — 핵 위협에 대해서도 화학 위협에 대해서도.\" — 회담 뒤 에이젠콧 총리가 이란 공격을 가로막았다고 비판.","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"마이크 허커비 주이스라엘 미국 대사","source":"X 게시물 (타임스 오브 이스라엘)","date":"2026-12-23","text":"\"회담은 내가 예상한 대로 진행됐다. 매우 따뜻한 관계가 형성됐고 미국·이스라엘 파트너십의 지속 가능성이 보인다.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"야코브 바르두고 리쿠드 의원","source":"채널14 인터뷰 (타임스 오브 이스라엘)","date":"2026-12-23","text":"\"에이젠콧의 방미는 한마디로 큰 망신이다\" \"오늘 아침 이스라엘 국민은 크게 걱정해야 한다 — 국가의 키가 무책임한 손에 있다.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"}],"note":"미국 보수 성향 지지층·논평가의 이번 회담 관련 공개 게시물은 12월 23일 오전(ET) 기준 X에서 뚜렷하게 확인되지 않았습니다 — 미확인. 위 반응은 이스라엘 우파 정치인과 트럼프 행정부 인사의 공개 발언입니다."}},"also":[{"title":"국토안보부, 소말리아 난민에 '2월 15일까지 자진 출국 아니면 추방' 통보","detail":"마크웨인 멀린 국토안보부 장관은 소말리아 국적 난민들에게 2월 15일까지 자진 출국해 3,000달러와 귀국 항공편을 받거나 즉시 추방당할 수 있다고 밝혔다. 마코 루비오 국무장관은 지난 18일 영주권을 취득하지 않은 소말리아인 수천 명이 잠재적 국가안보 위협이라고 판단했다(가디언 라이브 12월 23일).","source":"The Guardian (12월 23일)"},{"title":"트럼프, 재러드 아겐을 백악관 공보국장으로 지명","detail":"트럼프 대통령은 트루스소셜에서 국가에너지우위위원회 사무국장을 지낸 재러드 아겐을 새해부터 백악관 공보국장으로 임명한다고 발표했다(아나돌루 12월 23일).","source":"Anadolu Agency (12월 23일)"},{"title":"트럼프, FBI 반대 무릅쓰고 '러시아 문서' 대폭 비밀해제","detail":"트럼프 대통령은 FBI 문서 한 묶음을 '가능한 최대한 비밀해제'하도록 승인했다고 밝혔다(저스트 더 뉴스 12월 23일).","source":"Just The News (12월 23일)"},{"title":"트럼프 행정부, 새 의회 개원 전 군사행동 가능성 놓고 논쟁…쿠바 개입설은 부인","detail":"세마포어는 행정부 내 일부 인사가 민주당의 의회 장악을 앞두고 군사행동을 원한다고 전했다. 트럼프 대통령은 폴리티코에 쿠바에 대한 임박한 군사행동설을 부인하며 확대가 필요한 '즉각적 상황'이 없다고 말했다(세마포어 12월 23일).","source":"Semafor (12월 23일)"},{"title":"미 항공당국, 수십 년 만에 가장 붐비는 크리스마스 여행 주간 예고…대형 겨울 폭풍 겹쳐","detail":"FAA는 크리스마스 여행 주간이 수십 년 만에 가장 붐빌 것으로 예상했다. NPR은 폭설·강한 뇌우·강풍을 동반한 대형 겨울 폭풍이 미국 대부분 지역에 영향을 줄 것이라고 전했다(NPR 12월 23일).","source":"NPR (12월 23일)"}],"links":[{"outlet":"AP","title":"Trump says he and Israel's Eisenkot have 'no immediate plan' for new military action against Iran","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"outlet":"The Washington Post","title":"Trump says no 'immediate' Iran plan after meeting new Israeli premier","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"outlet":"Politico","title":"After first Eisenkot meeting, Trump says no plan to strike Iran now","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"},{"outlet":"NBC News","title":"Trump says no ‘immediate plan’ for military action against Iran after meeting with Israeli PM","url":"https://www.nbcnews.com/world/israel/trump-mar-a-lago-meeting-israel-new-prime-minister-eisenkot-iran-gaza-rcna615315"},{"outlet":"BBC","title":"No immediate plan for further military action in Iran, says Trump after Eisenkot meeting","url":"https://www.bbc.com/news/articles/cj3vvk1e9wd4o"},{"outlet":"CBS News","title":"Israel's new prime minister holds first face-to-face meeting with Trump","url":"https://www.cbsnews.com/news/gadi-eisenkot-president-trump-iran-regime-change-funding-first-meeting/"},{"outlet":"The Guardian","title":"Trump says ‘no immediate plan’ for Iran action after first meeting with Eisenkot","url":"https://www.theguardian.com/world/2026/dec/22/donald-trump-israel-gadi-eisenkot-mar-a-lago"},{"outlet":"NPR","title":"Israel's new PM Eisenkot meets Trump at Mar-a-Lago","url":"https://www.npr.org/2026/12/22/nx-s1-6088766/israels-new-pm-eisenkot-meets-trump-at-mar-a-lago"},{"outlet":"The Hill","title":"Trump warns Iran against escalation after meeting Israel's Eisenkot","url":"https://thehill.com/policy/defense/6298586-trump-eisenkot-meeting-iran-plans/"},{"outlet":"Fox News","title":"Trump says 'no immediate plan' on Iran after Eisenkot talks, leaders touch on Israel unrest","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"outlet":"New York Post","title":"Trump greets new Israeli PM Eisenkot with 36-second handshake — but won't budge on military aid","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"outlet":"The Washington Times","title":"Eisenkot can't sway Trump from ending Israel's military aid: 'They don't need it anymore'","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"},{"outlet":"Washington Examiner","title":"Trump on US aid to Israel: ‘They don’t need it anymore’","url":"https://www.washingtonexaminer.com/news/white-house/4843297/trump-us-aid-israel-they-dont-need-it-anymore/"},{"outlet":"Washington Examiner","title":"Netanyahu urges more attacks on Iran as Trump and Eisenkot meet","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"outlet":"The Times of Israel","title":"Lapid hails ‘historic’ Eisenkot-Trump meeting as right-wing opposition pans visit","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"outlet":"Just The News","title":"Trump says there is no 'immediate' plan on Iran after Israel talk","url":"https://justthenews.com/government/white-house/trump-says-there-no-immediate-plan-iran-after-israel-talk"}]},"en":{"headline":"Trump meets Israel's new PM Eisenkot at Mar-a-Lago: 'no immediate plan' on Iran, backs Israeli action if Hamas won't disarm, confirms end of US military aid","summary":"President Donald Trump met Israeli Prime Minister Gadi Eisenkot at Mar-a-Lago in Florida on Dec. 22 for their first face-to-face talks and said he has 'no immediate plan' for new military action against Iran (AP, BBC; Dec. 22-23). According to the same reports, Trump said he would support Israeli military action against Hamas if the group refuses to disarm, said he expected Israel to return territory to Syria, and confirmed that U.S. military aid to Israel — about $3.8 billion a year — is ending: 'They don't need it anymore.' The Washington Post reported on Dec. 22 that the remarks were a rebuke to former Prime Minister Benjamin Netanyahu, who had called for fresh strikes, and bolstered Eisenkot; Fox News reported on Dec. 22 that Trump did not clarify whether funding ends immediately or runs through 2028, and that Eisenkot did not publicly address military aid.","keyPoints":["Meeting: Dec. 22 at Mar-a-Lago, Florida — Trump's first in-person meeting with an Israeli prime minister other than Netanyahu; Eisenkot took office on Dec. 10 (Fox News, AP; Dec. 22)","Iran: Trump said there is 'no immediate plan' and that a decision could come in January unless Tehran 'virtually surrender[s]'; Eisenkot said preventing an Iranian nuclear weapon is his top priority (BBC, AP; Dec. 22-23)","U.S. military aid: $3.8 billion a year under the 2016 10-year, $38 billion MOU through fiscal 2028; Trump said 'They don't need it anymore'; Eisenkot said an abrupt halt in 2027 'would create a serious problem' (Fox News, Washington Times, BBC; Dec. 22-23)"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"AP","date":"2026-12-22","headline":"Trump says he and Israel's Eisenkot have 'no immediate plan' for new military action against Iran","point":"Reported that after more than an hour of talks Trump said new military action against Iran was not needed at the moment, describing Iran as being on its heels militarily and economically; noted that Netanyahu had urged Trump and Eisenkot earlier that day to carry out new strikes.","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"name":"The Washington Post","date":"2026-12-22","headline":"Trump says no 'immediate' Iran plan after meeting new Israeli premier","point":"Framed the meeting as Eisenkot's effort to rebuild a frayed U.S.-Israeli relationship and described Trump's remarks as a rebuke to Netanyahu, who had been calling for fresh strikes. It reported that Trump called both Israeli leaders equally tough on Iran and criticized Netanyahu in an interview with an Israeli reporter hours before the meeting.","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"name":"Politico","date":"2026-12-22","headline":"After first Eisenkot meeting, Trump says no plan to strike Iran now","point":"Reported that Trump said he expected to make a decision if Tehran does not 'virtually surrender,' and that he listed trade, Iran, Hamas and Hezbollah among the topics discussed.","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"}],"note":"Progressive-leaning coverage centered on Trump's announcement of 'no immediate plan' on Iran, his break with Netanyahu, and the end of military aid."},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Fox News","date":"2026-12-22","headline":"Trump says 'no immediate plan' on Iran after Eisenkot talks, leaders touch on Israel unrest","point":"Reported that Trump said the two discussed trade, Iran, Hamas and Hezbollah, and quoted him saying 'I'm not looking for anything immediate' and 'We have no immediate plan at all.' It noted he did not clarify whether military aid ends immediately or is honored through 2028, and that Eisenkot did not publicly address it.","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"name":"New York Post","date":"2026-12-22","headline":"Trump greets new Israeli PM Eisenkot with 36-second handshake — but won't budge on military aid","point":"Focused on the 36-second handshake and a more than hour-long private talk, reporting that Trump rejected Eisenkot's request to continue about $4 billion in annual military aid, and that the talks covered the Iran war, the Gaza peace plan, trade and regional relations.","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"name":"The Washington Times","date":"2026-12-22","headline":"Eisenkot can't sway Trump from ending Israel's military aid: 'They don't need it anymore'","point":"Reported that Trump's remarks appeared to dash Israeli hopes for continued aid, recapped the 2016 $38 billion 10-year agreement and Trump's Nov. 3 announcement ending the assistance, and noted that Eisenkot called Trump 'the best friend of Israel' without publicly addressing aid.","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"}],"note":"U.S. conservative outlets covered the meeting, the aid announcement and Trump's remarks mainly as factual reporting; no editorials directly attacking or defending the meeting were identified as of the morning of Dec. 23 (ET)."},"reactions":{"left":{"label":"Progressive-leaning and Democratic reactions","items":[{"who":"Sen. Jack Reed (D-R.I., incoming Senate Armed Services chair)","source":"Statement (The Hill)","date":"2026-12-22","text":"\"Accountability for Department of Defense leadership is imperative and long overdue. We are ten months into a war with Iran, and Congress has not held a single public hearing on its rationale, costs, conduct, or end state.\" — demanding Defense Secretary Hegseth and others testify in January.","url":"https://thehill.com/homenews/6297562-trump-eisenkot-to-discuss-gaza-iran/"},{"who":"Chuck Schumer (incoming Senate Majority Leader)","source":"Statement (via World Israel News)","date":"2026-12-22","text":"Urged PM Eisenkot \"to dramatically change course from Netanyahu's disastrous approach and translate this change in leadership into significant and meaningful policy change in Gaza, in the West Bank, and in the region.\"","url":"https://worldisraelnews.com/democrats-attempt-arms-embargo-on-israel-uae/"},{"who":"Rep. Sara Jacobs (D-Calif.)","source":"X post (via The Guardian live blog)","date":"2026-12-22","text":"\"It seems like Trump is preparing for another illegal invasion over the holidays — this time in Cuba. Invading Cuba to topple the regime or kidnap its leader would be...\" — posted the same day Trump dismissed talk of an imminent military move against Cuba.","url":"https://www.theguardian.com/us-news/live/2026/dec/22/ai-chip-export-controls-china-trump-eisenkot-meeting-israel-red-cross-latest-news-updates"},{"who":"@jabarivocmedia","source":"X","date":"2026-12-23","text":"Described the Mar-a-Lago meeting as \"between Trump and Israeli PM Eisenkot, the ones currently responsible for the continuing genocide of Palestinians,\" saying key facts on U.S. military aid and its timeline remain disputed.","url":"https://x.com/jabarivocmedia/status/2135716298134782160"}],"note":"U.S. Democratic leaders and progressive-leaning posts focused on congressional oversight of the Iran war, arms and aid to Israel, and concerns about action against Cuba rather than on the meeting outcome itself."},"right":{"label":"Conservative-leaning reactions","items":[{"who":"Benjamin Netanyahu (Likud leader, former prime minister)","source":"Fox & Friends interview (via Washington Examiner)","date":"2026-12-22","text":"\"The danger to Israel is so great that it's actually a mortal peril... But I think time is running out. In fact, a lot of time has run out. And the hour is near. We have to act.\" — urged renewed strikes on Iran and said Israel must be prepared to act alone, with or without the United States.","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"who":"Israel Katz (Likud MK, former defense minister)","source":"X post (via The Times of Israel)","date":"2026-12-23","text":"\"Now, following last night's meeting, everything is clear: Eisenkot did not want and does not want to strike Iran — neither against the nuclear threat nor against the chemical threat,\" accusing Eisenkot of acting out of political considerations.","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"Mike Huckabee (U.S. Ambassador to Israel)","source":"X post (via The Times of Israel)","date":"2026-12-23","text":"Said the meeting \"went as I expected, which was a very warm relationship established and prospects for continuity in US-Israel partnership.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"who":"Jacob Bardugo (Likud MK)","source":"Channel 14 interview (via The Times of Israel)","date":"2026-12-23","text":"\"Eisenkot's trip to the US is one big embarrassment\" and \"very concerning\"; \"This morning, the citizens of Israel should be very worried — the helm of the state is in irresponsible hands.\"","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"}],"note":"No clearly identifiable public posts from U.S. conservative grassroots accounts on this meeting were found on X as of the morning of Dec. 23 (ET) — unverified. The reactions above are public statements by Israeli right-wing politicians and a Trump administration official."}},"also":[{"title":"DHS orders Somali refugees to leave by Feb. 15 or face deportation","detail":"Homeland Security Secretary Markwayne Mullin said Somali nationals with refugee status have until Feb. 15 to self-deport, collect $3,000 and a free flight home, or face immediate deportation, after Secretary of State Marco Rubio determined on Friday that thousands of Somalis who have not acquired permanent residence may be deported (The Guardian live blog, Dec. 23).","source":"The Guardian (Dec. 23)"},{"title":"Trump names Jarrod Agen as White House communications director","detail":"Trump announced on Truth Social that Agen, executive director of the National Energy Dominance Council, will become White House communications director starting in the new year (Anadolu Agency, Dec. 23).","source":"Anadolu Agency (Dec. 23)"},{"title":"Trump formally declassifies Russia documents over FBI objections","detail":"Trump said he approved a binder of FBI documents \"be declassified to the maximum extent possible\" (Just The News, Dec. 23).","source":"Just The News (Dec. 23)"},{"title":"Trump officials debate military action ahead of new Congress; Trump dismisses Cuba rumors","detail":"Semafor reported that some in the administration want to act before Democrats take Congress in two weeks; asked by Politico on Tuesday, Trump dismissed talk of an imminent military move against Cuba, saying there was no \"immediate situation\" warranting escalation (Semafor, Dec. 23).","source":"Semafor (Dec. 23)"},{"title":"FAA expects busiest Christmas travel week in decades as winter storm hits","detail":"Millions are traveling and the FAA anticipates the busiest Christmas travel week in decades, with a major winter storm bringing heavy snow, severe thunderstorms and strong winds to much of the country (NPR, Dec. 23).","source":"NPR (Dec. 23)"}],"links":[{"outlet":"AP","title":"Trump says he and Israel's Eisenkot have 'no immediate plan' for new military action against Iran","url":"https://apnews.com/article/trump-eisenkot-israel-iran-gaza-syria-661aee895953eaab69243c6b619f54e3"},{"outlet":"The Washington Post","title":"Trump says no 'immediate' Iran plan after meeting new Israeli premier","url":"https://www.washingtonpost.com/politics/2026/12/22/eisenkot-meet-trump-he-seeks-rebuild-frayed-us-israeli-relationship/"},{"outlet":"Politico","title":"After first Eisenkot meeting, Trump says no plan to strike Iran now","url":"https://www.politico.com/news/2026/12/22/eisenkot-israel-trump-iran-01225707"},{"outlet":"NBC News","title":"Trump says no ‘immediate plan’ for military action against Iran after meeting with Israeli PM","url":"https://www.nbcnews.com/world/israel/trump-mar-a-lago-meeting-israel-new-prime-minister-eisenkot-iran-gaza-rcna615315"},{"outlet":"BBC","title":"No immediate plan for further military action in Iran, says Trump after Eisenkot meeting","url":"https://www.bbc.com/news/articles/cj3vvk1e9wd4o"},{"outlet":"CBS News","title":"Israel's new prime minister holds first face-to-face meeting with Trump","url":"https://www.cbsnews.com/news/gadi-eisenkot-president-trump-iran-regime-change-funding-first-meeting/"},{"outlet":"The Guardian","title":"Trump says ‘no immediate plan’ for Iran action after first meeting with Eisenkot","url":"https://www.theguardian.com/world/2026/dec/22/donald-trump-israel-gadi-eisenkot-mar-a-lago"},{"outlet":"NPR","title":"Israel's new PM Eisenkot meets Trump at Mar-a-Lago","url":"https://www.npr.org/2026/12/22/nx-s1-6088766/israels-new-pm-eisenkot-meets-trump-at-mar-a-lago"},{"outlet":"The Hill","title":"Trump warns Iran against escalation after meeting Israel's Eisenkot","url":"https://thehill.com/policy/defense/6298586-trump-eisenkot-meeting-iran-plans/"},{"outlet":"Fox News","title":"Trump says 'no immediate plan' on Iran after Eisenkot talks, leaders touch on Israel unrest","url":"https://www.foxnews.com/world/trump-signals-strong-start-eisenkot-meeting-think-were-going-do-very-well"},{"outlet":"New York Post","title":"Trump greets new Israeli PM Eisenkot with 36-second handshake — but won't budge on military aid","url":"https://nypost.com/2026/12/22/us-news/trump-greets-new-israeli-pm-eisenkot-with-36-second-handshake-but-wont-budge-on-military-aid/"},{"outlet":"The Washington Times","title":"Eisenkot can't sway Trump from ending Israel's military aid: 'They don't need it anymore'","url":"https://www.washingtontimes.com/news/2026/dec/22/eisenkot-cant-sway-trump-ending-us-military-aid-israel-dont-need/"},{"outlet":"Washington Examiner","title":"Trump on US aid to Israel: ‘They don’t need it anymore’","url":"https://www.washingtonexaminer.com/news/white-house/4843297/trump-us-aid-israel-they-dont-need-it-anymore/"},{"outlet":"Washington Examiner","title":"Netanyahu urges more attacks on Iran as Trump and Eisenkot meet","url":"https://www.washingtonexaminer.com/news/world/4842464/netanyahu-warn-time-run-out-attack-iran-trump-eisenkot-meeting/"},{"outlet":"The Times of Israel","title":"Lapid hails ‘historic’ Eisenkot-Trump meeting as right-wing opposition pans visit","url":"https://www.timesofisrael.com/lapid-hails-historic-eisenkot-trump-meeting-as-right-wing-opposition-pans-visit/"},{"outlet":"Just The News","title":"Trump says there is no 'immediate' plan on Iran after Israel talk","url":"https://justthenews.com/government/white-house/trump-says-there-no-immediate-plan-iran-after-israel-talk"}]}}},"2026-12-24":{"date":"2026-12-24","kr":{"updatedAt":"2026-12-24 07:35 ET","headline":"이재명 대통령, 수석보좌관회의서 한은 세종 이전 반발 반박…\"독립성은 소재지로 결정되는 것 아냐\"·\"기득권 저항에 주저 말고 정책 추진\"","summary":"연합뉴스·한겨레 보도에 따르면, 이재명 대통령은 12월 24일 청와대에서 제57차 수석보좌관회의를 주재하고 \"업무의 독립성이라는 것은 법률과 제도, 의사결정 구조를 통해서 보장되는 것이지, 소재지가 어디냐에 따라 결정되는 것이 아님은 분명하다\"며 \"합리적인 의견은 충분히 수용하되, 기득권의 저항이나 부당한 압력에 주저하지 말고 다양하고 창의적인 정책 수단을 과감하게 발굴해 이를 꿋꿋하게 추진해야 한다\"고 말했다. 전날 정부가 발표한 제2차 공공기관 지방이전 계획(수도권 174개 기관·약 3만5,000명)에 한국은행 노조가 삭발식·청와대 행진·국정조사 요구로 반발한 데 대한 반박으로 풀이되며(조선비즈·오마이뉴스, 12월 24일), 이 대통령은 새해에는 \"임기를 새로 시작한다는 마음가짐\"으로 국정과제 추진에 속도를 내겠다고 밝혔다. 다만 조희대 대법원장 탄핵 추진을 규탄하는 대학생 시국선언과 한준호 행정안전부 장관 임명 논란에 대해서는 언급하지 않았고(연합뉴스·한겨레, 12월 24일), 이날 공표된 전국지표조사(NBS)에서 국정운영 긍정 평가는 36%로 2주 전보다 7%포인트 내려 취임 후 최저치를 기록했다(한겨레, 12월 24일).","keyPoints":["회의: 12월 24일 청와대 제57차 수석보좌관회의 / 제2차 공공기관 지방이전(12월 23일 발표): 수도권 174개 기관, 종사자 약 3만5,000명(가족·연관 인구 포함 약 7만5,000명 분산 효과) — 한국은행 세종, 농협중앙회 전북, KOTRA 부산, 금융감독원·산업은행·수출입은행·기업은행 서울 잔류 (국무총리실·프레시안, 12월 23일)","한국은행 노조: 23일 간부 2명 삭발·1,000여 명 청와대 야간 행진, 24일 본관 로비 집회에서 국정조사 요구·28일 요구서 제출 예정·총파업 밑작업 / 강준현 더불어민주당 의원 한은법 개정안(23일 발의) vs 송언석 국민의힘 의원 이전 금지 개정안(24일 발의) (연합뉴스·프레시안·동아일보, 12월 23~24일)","NBS(엠브레인퍼블릭·케이스탯리서치·코리아리서치·한국리서치, 12월 21~23일, 전국 18세 이상 1,000명 전화면접, ±3.1%p): 국정운영 긍정 36%·부정 56% — 2주 전보다 7%p 하락, 취임 후 최저 / 한국은행 이전 찬성 38%·반대 47% (한겨레·오마이뉴스, 12월 24일)"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-24","headline":"이 대통령 “업무 독립성, 소재지 따라 결정되는 것 아냐”…한은 겨냥한 듯","point":"한겨레(12월 24일 14시 48분 수정) 보도에 따르면 이 대통령은 이날 수석보좌관회의에서 “업무의 독립성은 법률과 제도, 의사결정 구조를 통해서 보장되는 것이지, 소재지가 어디냐에 따라 결정되는 것이 아니다”라고 말하고 “모든 공공기관은 국가 균형 발전이라는 시대적 과제의 실현에 책임 있는 자세로 동참해 주시기를 바란다”고 밝혔다. 한겨레는 이를 한국은행이 중앙은행의 독립성 등을 이유로 세종 이전에 반발하는 것을 겨냥한 발언으로 풀이했고, 이 대통령이 ‘이미 수명을 다한 수도권 1극 체제’에서 ‘다극 체제’로의 대전환을 ‘국가적, 시대적 과제’로 규정했다고 전했다.","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293523.html"},{"name":"오마이뉴스","date":"2026-12-24","headline":"'한은 반발'에 목소리 낸 대통령, 대학생 행진엔 거리두기","point":"오마이뉴스(12월 24일 17시 7분 최종 업데이트) 보도에 따르면 이 대통령은 대학생들의 조희대 대법원장 탄핵 규탄 움직임에는 또다시 침묵했고, 세종 이전에 반발하는 한국은행에는 “업무의 독립성이라는 것은 소재지가 어디냐에 결정되는 것이 아님은 분명하다”며 “책임있는 자세로 동참해주길 바란다”고 말했다. 오마이뉴스는 같은 날 공표된 전국지표조사(NBS)에서 이 대통령의 국정운영 긍정평가가 36%·부정평가 56%, 한국은행 이전은 찬성 38%·반대 47%로 나타났다고 함께 전했다.","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003297161"},{"name":"프레시안","date":"2026-12-24","headline":"李대통령 “공공기관 이전은 역사적 이정표…개별기관 이해관계 넘어야”","point":"프레시안(12월 24일 15시 28분) 보도에 따르면 이 대통령은 이날 회의에서 2차 공공기관 지방이전이 “지역별 성장 거점을 더욱 확충하고 국토 전체의 성장판을 한층 더 다양화하고 더 키우는 역사적인 이정표가 될 것”이라고 말하고, “업무의 독립성이라는 것은 법률과 제도, 의사결정 구조를 통해서 보장되는 것이지 소재지가 어디냐에 따라 결정되는 것이 아니”라며 한국은행의 반발을 반박했다. 프레시안은 전날 정부가 한국은행 등 수도권 공공기관 174곳을 내년부터 차례로 지방으로 이전하는 계획을 발표했다고 배경을 설명했다.","url":"https://www.pressian.com/pages/articles/2026122414292212638"}],"note":"12월 24일 저녁(KST)까지 확인된 진보 성향 매체 기사는 수석보좌관회의 모두발언과 한은 반발에 대한 대통령의 반박을 사실 중심으로 전하면서, 전날 공공기관 174곳 지방이전 계획의 배경과 후속 입법 필요성(한은법 개정 등)을 함께 짚었습니다. 한은 이전을 비판하는 진보 성향 매체 사설·논평은 확인되지 않았습니다."},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"조선비즈","date":"2026-12-24","headline":"李, 한국은행 겨냥 “업무 독립성, 소재지로 결정되는 것 아냐”","point":"조선비즈(12월 24일 14시 13분 입력·15시 39분 업데이트) 보도는 이 대통령이 ‘지방 이전에 반대하고 있는 한국은행을 겨냥해’ 해당 발언을 했다고 제목에 명시하고, 한은 노조가 삭발 투쟁에 나서는 등 강하게 반발하고 있으며 한은이 “독립적 기관으로 정부의 일방적인 정책 대상이 될 수 없다”, 통화정책의 독립성이 훼손될 수 있다는 점을 반대 이유로 내세운다고 전했다. 또 이 대통령이 참모진에게 ‘기득권 저항이나 부당한 압력에 주저하지 말고’ 창의적 정책 수단을 발굴해 꿋꿋하게 추진하라고 지시했다고 전했다.","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/24/RAEUS7NHLBE4DCJT24R7LRTZJ4/"},{"name":"뉴스핌","date":"2026-12-24","headline":"李 “새해엔 임기 새로 시작하는 마음가짐”…대학가 시국선언엔 또 침묵","point":"뉴스핌(12월 24일 15시 2분) 보도는 ‘57차 수석보좌관회의 주재…국정과제 속도전 주문’이라며 이 대통령이 공공기관 이전 반발에 “독립성, 소재지에 따라 결정되는 것 아냐”라고 말했고, 한은 노조가 전날 청와대까지 행진한 가운데 공공기관에 국가균형발전 동참을 주문했다고 전했다. 또 ‘32개 大 “정치 보복” 규탄에도 탄핵·시국선언 언급 없어’라는 취지로, 전날 32개 대학 총학생회가 신촌에서 공동시국선언을 발표하고 국회 앞 본집회에 주최 측 추산 약 8,500명이 모였다는 점과 이 대통령이 22일 국무회의에 이어 이날도 관련 언급을 하지 않았다는 점을 부각했다.","url":"https://newspim.com/news/view/20261224000746"},{"name":"매일경제","date":"2026-12-24","headline":"한은 이전 반발에 … 李 “독립성은 소재지와 무관”","point":"매일경제(12월 24일 17시 46분) 보도는 ‘국토균형발전 동참 바란다·속도감 있게 이전추진 주문’이라며, 한은이 중앙은행 독립성 침해라며 반발하는 가운데 이 대통령이 “(공공기관의) 업무 독립성이라는 것은 법률과 제도, 의사결정 구조를 통해 보장되는 것이지, 소재지가 어디냐에 따라 결정되는 것이 아님은 분명하다”고 반박했다고 전했다. 한은 노조가 한은 세종 이전 추진 과정에 대한 국정조사를 요구했고, 이 대통령은 “기득권의 저항이나 부당한 압력에 주저하지 말라”며 공공기관 이전을 비롯한 국정과제를 속도감 있게 추진하겠다는 의지를 밝혔다고 보도했다.","url":"https://www.mk.co.kr/news/politics/12242558"}],"note":"보수 성향 매체들은 대통령의 한은 겨냥 발언을 ‘또 한은 질타’로 요약하고, 한은 노조의 삭발·청와대 행진·국정조사 요구와 한은법 개정을 둘러싼 여야 맞불 법안 공방을 함께 전했습니다. 대통령이 대학생 시국선언에 침묵한 점과 국정 지지율 하락(36%)을 함께 부각한 기사(뉴스핌·한겨레 등)가 있었습니다."},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"@Lockyjoon","source":"X","date":"2026-12-24","text":"“지지율 하락 속에서도 국정 돌파 정면 선언 李대통령 기득권 저항 주저 말고 꿋꿋이 추진!! 이재명 대통령이 24일 청와대에서 열린 수석보좌관회의에서 기득권 저항이나 부당한 압력에 주저하지 말고 다양하고 창의적인 정책 수단을 과감히 발굴해 추진하겠다고 밝혔습니다…” — 대통령의 발언을 요약·공유하며 지지하는 게시물.","url":"https://x.com/Lockyjoon/status/2136010281600143668"},{"who":"@6308jhannes","source":"X","date":"2026-12-24","text":"“(속보) 이재명 ‘지방이전 거부 기득권 저항에 주저말고 추진’ 5극 3특 지방분권 대선공약 착착착 지방분권팔이한 것들과 비교불가 이재명은 합니다 적폐기득권 저항 무서워 아무것도 못하는것들과 비교하지마” — 공공기관 지방이전을 대선공약 이행으로 규정하며 지지한 게시물.","url":"https://x.com/6308jhannes/status/2135977228039274645"},{"who":"@gusim52","source":"X","date":"2026-12-24","text":"“‘독립성이 훼손된다’는 주장 — 독립성은 건물 위치의 문제가 아닙니다. 한국은행의 독립성은 금융통화위원회의 기준금리 결정권, 예산 편성 자율성, 인사 독립성 등 법적·제도적 장치로 보장되는 것이지, 본점이 서울에 있느냐 세종에 있느냐로 좌우되는 것이 아닙니다…” — 호주 중앙은행(캔버라) 사례 등을 들며 이 대통령 발언을 옹호한 장문 게시물.","url":"https://x.com/gusim52/status/2135909152002334969"},{"who":"한병도 더불어민주당 원내대표","source":"국회 정책조정회의 (한겨레)","date":"2026-12-24","text":"“국회도 제 일을 하겠다… 한국은행과 농협중앙회 등 기관 소재지 등을 규정한 관련 법률 개정에 착수하겠다” — 한겨레는 174개 기관 중 한은 등 18개 기관은 이전을 위해 법령 개정이 필요하다고 전했다.","url":"https://www.hani.co.kr/arti/politics/politics_general/1293612.html"}],"note":"12월 24일 확인된 진보 성향 공개 게시물은 ‘기득권 저항’ 발언과 공공기관 지방이전 추진을 지지하고 한은 노조의 독립성 주장을 반박하는 내용이 중심입니다. 한은 이전을 비판하거나 대통령의 침묵을 문제 삼는 진보 성향 개별 게시물은 확인되지 않았습니다 — 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"정점식 국민의힘 원내대표","source":"국회 발언 (동아일보)","date":"2026-12-24","text":"공공기관 지방 이전 계획에 대해 “공정하고 일관된 선정 기준이 없는 고무줄 잣대”라며 전면 백지화를 주장 — “정부는 불만이 있어도 참고 따르라는 식으로 밀어붙일 게 아니라 이전 대상 선정 및 평가 기준을 투명하게 공개해야 한다”고 요구.","url":"https://www.donga.com/news/Politics/article/all/20261224/135262738/1"},{"who":"최은석 국민의힘 원내수석대변인","source":"논평 (한겨레)","date":"2026-12-24","text":"금융감독원과 산업은행 등은 서울에 남고 한은은 세종으로 이전하는 것에 대해 “이 무슨 앞뒤가 맞지 않는 정책이냐”고 지적.","url":"https://www.hani.co.kr/arti/politics/politics_general/1293612.html"},{"who":"@Tesla_Optimus_K","source":"X","date":"2026-12-23","text":"“한은 세종 이전, 노조가 삭발하고 청와대로 간다 … 금감원이랑 국책은행은 빼고 한은만 보낸대. 이재명이 중앙은행 독립성 있는 쪽만 지방으로 쫓아내는 그림이야 … 중앙은행을 공공기관 취급하는 좌파 버릇 그대로야.” — 한은 이전 계획을 비판한 게시물.","url":"https://x.com/Tesla_Optimus_K/status/2135703924510449886"},{"who":"@kimnnyang2","source":"X","date":"2026-12-24","text":"“NBS에서도 지지율 폭락... 이런데도 정신 못 차리는 이재명 李대통령 국정 지지율 ‘최저치’ 36%…호남, 긍정평가 19%p 하락(종합)[NBS]” — 국정 지지율 최저치 보도를 공유한 게시물.","url":"https://x.com/kimnnyang2/status/2135970972851478582"},{"who":"@wes0805","source":"X","date":"2026-12-24","text":"“이재명 ‘기득권 저항 주저말고 정책 추진…대학생 집회 언급 無’ … 그렇게 대수롭지않게 여기다가 이대부터 시작해서 결국 박근혜도 쫓겨났다. 니놈은 다를줄 아냐?” — 대학생 시위 침묵을 비판한 게시물.","url":"https://x.com/wes0805/status/2136056895467405732"}],"note":"확인된 보수 성향 공개 게시물·발언은 한은 이전 반대(중앙은행 독립성·형평성), 국정 지지율 최저치, 대학생 시국선언 침묵 비판이 중심입니다. 정부의 공공기관 지방이전을 지지하는 보수 성향 개별 게시물은 확인되지 않았습니다 — 미확인."}},"also":[{"title":"이 대통령, 대미 현안 점검 회의 주재…트럼프 ‘무역적자 900억 달러·주한미군’ 압박 대응 논의","detail":"연합뉴스(12월 24일 19시 1분) 보도에 따르면 이 대통령은 이날 청와대에서 외교·안보 및 경제·통상 부처가 참석한 대미 현안 점검 회의를 주재했다. 지난 18일 마러라고 한미 정상회담에서 트럼프 대통령이 900억 달러 대(對)한국 무역적자를 여러 차례 언급하며 주한미군 철수 가능성까지 거론한 데 대한 대응 방안을 논의한 것으로 관측된다. 회의에는 위성락 국가안보실장·하준경 정책실장과 재정경제부·산업통상부·외교부 관계자가 참석한 것으로 알려졌고, 청와대는 회의 개최 여부에 대해 “확인할 수 없다”고 밝혔다. 한국경제TV(12월 24일)는 이날 매주 목요일 열리는 NSC 상임위원회가 취소됐고 임웅순 외교부 장관이 마코 루비오 국무장관과 20분간 통화했다고 전했다.","source":"연합뉴스·한국경제TV·뉴시스 (12월 24일)"},{"title":"한은 노조, 국정조사 요구…금융노조 ‘총력투쟁’ 예고","detail":"한국은행 노조는 12월 24일 본점 로비 집회에서 정부의 한은 지방 이전 추진 과정 전반에 대한 국정조사를 국회에 요구하는 결의문을 채택하고 28일부터 국회에 요구서를 전달하기로 했다. 총파업을 위한 밑작업에도 착수할 계획이다(프레시안·연합뉴스, 12월 24일). 전국금융산업노동조합은 청와대 앞 기자회견에서 농협·수협·산림조합·새마을금고 등 4개 협동조합 중앙회 이전을 규탄하며 전면 백지화까지 총력투쟁을 예고했고, 예금보험공사 노조는 예금보험위원회에 이전 결정 철회 안건 상정을 요구했다(중앙일보·KBS, 12월 24일). 중앙일보는 한은 이전 비용이 최소 9,600억 원, 농협 2조 원 이상, 수협 2,500억 원 이상으로 추산된다고 전했다.","source":"프레시안·연합뉴스·중앙일보·KBS (12월 24일)"},{"title":"이 대통령 “AI 활용 못하면 도태”…청와대, 내년 직원 AI 역량 테스트","detail":"김성완 청와대 대변인은 12월 24일 서면 브리핑에서 이 대통령이 “AI(인공지능) 시대에 ‘제2의 빅뱅’이라고 부를 만한 큰 변화가 온다”, “이를 제대로 활용하지 못하면 도태될 수밖에 없다”고 말했다고 밝혔다. 청와대는 새해부터 직원 대상 AI 맞춤형 교육을 실시하고 적절한 시기에 역량 테스트를 진행할 예정이다.","source":"머니투데이 the300·뉴스1 (12월 24일)"},{"title":"이 대통령, 신년 연하장 4만여 명에게 발송…주제 ‘모두가 잘사는 세상’","detail":"이 대통령은 12월 24일 각계 주요 인사와 국가유공자, 사회적 배려 계층, 외국 정상, 재외동포 등 4만여 명에게 신년 연하장을 보내 “국민 모두에게 선물 같은 나날이 되도록 보다 치열하게 임하고 보다 세심하게 살피겠다”고 밝혔다. 청와대에 따르면 이번 연하장의 주제는 ‘모두가 잘사는 세상’이다.","source":"머니투데이 the300 (12월 24일)"},{"title":"대학가, 조희대 탄핵 찬반 공방…‘탄핵 찬성’ 대학생 국회서 파면 촉구","detail":"조희대 대법원장 탄핵소추에 찬성하는 대학생들이 12월 24일 국회 의원회관에서 토론회를 열고 ‘헌법재판소는 조 대법원장을 파면하라’고 촉구했다(한겨레, 12월 24일). 한편 연세대·이화여대·한국외대 등에서는 조 대법원장 파면 촉구 연서명이 진행되고, 24일 새벽까지 전국 20개 대학이 학생총회에서 탄핵소추 규탄 결의안을 채택했으며, 전날 32개 대학 총학생회가 주최한 집회에는 주최 측 추산 약 8,500명이 모였다(연합뉴스·BBC 코리아, 12월 24일).","source":"한겨레·연합뉴스·BBC 코리아 (12월 24일)"}],"links":[{"outlet":"한겨레","title":"이 대통령 “기득권 저항·부당한 압력에 주저 말고 정책 추진”","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293526.html"},{"outlet":"한겨레","title":"이 대통령 “업무 독립성, 소재지 따라 결정되는 것 아냐”…한은 겨냥한 듯","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293523.html"},{"outlet":"한겨레","title":"위태로운 ‘대통령의 침묵’…점점 더 멀어지는 민심","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293609.html"},{"outlet":"한겨레","title":"이 대통령 “공공기관, 국가발전 동참을”…당·정, 후속조처 속도","url":"https://www.hani.co.kr/arti/politics/politics_general/1293612.html"},{"outlet":"한겨레","title":"‘탄핵 찬성’ 대학생들, 국회서 “조희대 대법원장 파면” 촉구","url":"https://www.hani.co.kr/arti/society/society_general/1293619.html"},{"outlet":"오마이뉴스","title":"'한은 반발'에 목소리 낸 대통령, 대학생 행진엔 거리두기","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003297161"},{"outlet":"프레시안","title":"李대통령 “공공기관 이전은 역사적 이정표…개별기관 이해관계 넘어야”","url":"https://www.pressian.com/pages/articles/2026122414292212638"},{"outlet":"프레시안","title":"삭발식에 국정조사 요구까지, '세종 이전' 반발 거세지는 한은","url":"https://www.pressian.com/pages/articles/2026122416015996945"},{"outlet":"프레시안","title":"한국은행 세종으로…정부, 공공기관 174곳 이전 발표","url":"https://www.pressian.com/pages/articles/2026122310531492700"},{"outlet":"연합뉴스","title":"李대통령 “기득권 저항·압력에 주저 말고 꿋꿋이 정책 추진”(종합)","url":"https://www.yna.co.kr/view/AKR20261224108051001"},{"outlet":"연합뉴스","title":"李대통령, 대미 현안 회의 주재…'트럼프 압박' 대응 논의","url":"https://www.yna.co.kr/view/AKR20261224163600001"},{"outlet":"연합뉴스","title":"한은 노조, 세종 이전 추진 과정 국정조사 요구","url":"https://www.yna.co.kr/view/AKR20261224088100002"},{"outlet":"연합뉴스","title":"대학가 '曺탄핵 찬성' 목소리도…견해 달라도 함께 토론·표결","url":"https://www.yna.co.kr/view/AKR20261224060700004"},{"outlet":"조선비즈","title":"李, 한국은행 겨냥 \"업무 독립성, 소재지로 결정되는 것 아냐\"","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/24/RAEUS7NHLBE4DCJT24R7LRTZJ4/"},{"outlet":"동아일보","title":"李 “업무 독립성은 소재지로 결정되는 것 아냐”…또 한은 질타","url":"https://www.donga.com/news/Politics/article/all/20261224/135262738/1"},{"outlet":"매일경제","title":"한은 이전 반발에 … 李 \"독립성은 소재지와 무관\"","url":"https://www.mk.co.kr/news/politics/12242558"},{"outlet":"뉴스핌","title":"李 \"새해엔 임기 새로 시작하는 마음가짐\"…대학가 시국선언엔 또 침묵","url":"https://newspim.com/news/view/20261224000746"},{"outlet":"중앙일보","title":"금융노조 “총력투쟁” 한은 노조 “국정조사”…지방이전 후폭풍 확산","url":"https://www.joongang.co.kr/article/25490613"},{"outlet":"TV조선","title":"李대통령 \"국가 균형 발전은 시대적 과제…모든 공공기관 동참해야\"","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/24/2026122490172.html"},{"outlet":"머니투데이 the300","title":"李대통령 \"AI 활용 못하면 도태\"…靑, 새해 직원들 'AI 역량 테스트'","url":"https://www.mt.co.kr/politics/2026/12/24/2026122418074296413"},{"outlet":"KBS","title":"한은 노조 “공공기관 이전, 국정조사하라”…금융권 반발 확산","url":"https://news.kbs.co.kr/news/pc/view/view.do?ncd=8747555"},{"outlet":"한국경제TV","title":"李, 극비 對美 현안회의…'마러라고 청구서' 대응 논의","url":"https://www.wowtv.co.kr/NewsCenter/News/Read?articleId=2026122413271"}]},"us":{"updatedAt":"2026-12-24 07:35 ET","ko":{"headline":"트럼프 대통령, 1조 4,000억 달러 2026 농업법 서명…SNAP 부정수급 단속 행정명령 동시 서명, 미중 무역휴전 6개월 연장도 발표","summary":"AP·워싱턴포스트 보도에 따르면, 도널드 트럼프 대통령은 12월 23일(현지시간) 플로리다 마러라고에서 5년짜리 ‘2026 농·식량·국가안보법’(10년간 약 1조 4,000억 달러)에 서명했다. 2018년 이후 첫 포괄 농업법으로 하원 376-43·상원 88-9로 통과했으며, 옥수수 유래 에탄올 E15의 연중 판매 허용, 수입 소고기 원산지 표시, 농업 대출 한도 인상, SNAP(식품지원) 주(州) 비용분담 의무 2년 유예 등을 담았다. 서명에 앞서 트럼프 대통령은 SNAP 부정수급 단속 행정명령에 서명해 주(州)에 오류·부정 지급분 전액 반환, 고오류 주의 적격성 표본 감사 확대(최대 10%), 자가신고 금지, 담당 공무원 연례 필기시험 등을 지시했다(백악관·The New York Times, 12월 23일). 같은 자리에서 트럼프 대통령은 미중 무역휴전(부산 합의)을 당초 2027년 1월 10일에서 2027년 7월 10일까지 6개월 연장한다고 발표했고, 베선트 재무장관과 그리어 USTR 대표는 공동 성명에서 “경제의 불필요한 혼란을 피한다”고 밝혔다(AP·The New York Times·Fox Business, 12월 23~24일). 대중국 AI 칩 수출통제 강화 법안은 하원 331-0·상원 만장일치로 통과돼 트럼프 대통령의 서명을 기다리고 있다(CNBC, 12월 23일).","keyPoints":["2026 농업법: 10년간 약 1조 4,000억 달러·1,370쪽, 2018년 이후 첫 5년 농업법 / 하원 376-43·상원 88-9 통과 — E15 연중 판매 허용, 수입 소고기 원산지 표시, 농업 대출 한도 인상, 작물보험 확대 (AP·CNBC·Washington Examiner, 12월 23일)","SNAP: 농업법이 고오류 주(州) 비용분담 의무를 2년 유예(2025년 ‘원 빅 뷰티풀 빌’의 향후 10년 1,870억 달러 삭감 전망 중 일부) / 트럼프 행정명령은 주에 부정·오류 지급분 전액 반환, 고오류 주 최대 10% 적격성 감사, 자가신고 금지, 담당 공무원 연례 필기시험 지시 — USDA 집계 2025회계연도 전국 SNAP 오류율 10.62%, 부정·오류 지급액 101억 달러 (AP·The Washington Post·New York Post·백악관, 12월 23일)","미중 무역휴전: 부산 합의를 2027년 7월 10일까지 6개월 연장(당초 2027년 1월 10일 만료) / 대중국 AI 칩 수출통제 강화법은 하원 331-0·상원 만장일치 통과 후 서명 대기, 베이징은 희토류 수출 제한 검토 (The New York Times·Fox Business·CNBC, 12월 23~24일)"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"The New York Times","date":"2026-12-23","headline":"Trump Signs Sweeping Farm Bill Into Law With SNAP Cuts Delayed","point":"The New York Times(12월 23일)는 이 법이 내년 1월 민주당의 의회 장악을 앞둔 공화당 3중 권력의 ‘가장 실질적인 양당 성과 중 하나’가 될 것이라며, SNAP 삭감을 둘러싼 수개월의 교착 끝에 2년 유예로 통과했다고 보도했다. 트럼프 대통령이 함께 서명한 행정명령에 대해 ‘연방정부 프로그램의 낭비·부정 근절을 위한 광범위한 추진의 일환으로, 민주당이 장악한 주(州)에 대해 당파적·징벌적이라는 비판을 받아 왔다’고 짚었고, 피터 웰치 상원의원(민주·버몬트)이 “다음 의회가 이번 의회의 공화당이 강요한 SNAP에 대한 극단적 삭감을 되돌릴 시간을 더 벌었다”고 밝혔다고 전했다.","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"},{"name":"The Washington Post","date":"2026-12-23","headline":"Trump signs farm bill, adding order aimed at food stamp fraud","point":"The Washington Post(12월 23일)는 트럼프 대통령이 ‘의회의 농업법 위에 자신의 정책을 얹었다’며 ‘일방적 권한을 행사하면서도 내년 1월 들어설 민주당 다수와의 협상을 원한다’고 말했다고 보도했다. 10년간 1조 4,000억 달러 규모의 법안과 함께, 민주당의 요구로 포함된 조항을 상쇄하려는 행정명령에 서명했다고 전했다. 별도 기사(12월 24일)에서는 스티븐 밀러 백악관 비서실장이 소수의 서언진에게 민주당과의 ‘뒷채널’을 허용했다고 보도했다.","url":"https://www.washingtonpost.com/politics/2026/12/23/trump-signs-farm-bill-adds-his-own-policy-aimed-rooting-out-fraud/"},{"name":"AP","date":"2026-12-23","headline":"A 5-year farm bill to expand ethanol in gasoline and delay SNAP changes becomes law","point":"AP(12월 23일)는 법안을 ‘옥수수 유래 에탄올 사용 확대와 식품지원 지급 변경 유예를 통해 농민과 저소득 가정의 안전망을 보강하는 5년 농업법’으로 요약했다. 양당의 강한 지지 속에 통과됐지만 일부 공화당 의원은 주(州) 비용분담 의무 유예에 반대했다고 전했고, 트럼프 대통령이 서명한 SNAP 행정명령이 ‘농업법으로 바뀐 식품지원 프로그램 규칙을 오히려 완화할 수 있다’고 짚었다. SNAP 변경은 향후 10년간 1,870억 달러 상당의 삭감이 예상됐던 조치였다고 설명했다.","url":"https://apnews.com/article/farm-bill-trump-signing-ethanol-labeling-1334fb1bff422873274ccdbed3045bc5"}],"note":"The New York Times·The Washington Post·AP는 모두 농업법 통과를 양당 타협의 결과로 전하면서, SNAP 비용분담 2년 유예가 민주당 요구로 이뤄졌고 공화당 강경파가 불만을 표시했다는 점, 트럼프 대통령의 SNAP 행정명령이 그 유예를 무력화할 수 있다는 점을 강조했습니다."},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"Washington Examiner","date":"2026-12-23","headline":"Trump signs farm bill, delaying SNAP cuts for two years","point":"Washington Examiner(12월 23일)는 ‘2018년 이후 처음으로 농업법이 전면 통과돼 농업계에 절실했던 승리를 안겼다’고 보도하고, 트럼프 대통령의 “오늘 우리 훌륭한 농민과 목축업자들은 이번 크리스마스 시즌에 기뻐할 이유가 하나 더 생겼다. 큰일이다”라는 발언을 인용했다. 하원 프리덤 코커스가 E15 연중 판매와 SNAP 비용분담 유예에 불만을 드러냈고, 민주당의 요구로 2년 유예가 이뤄졌다고 함께 전했다.","url":"https://www.washingtonexaminer.com/news/white-house/4843438/trump-signs-farm-bill-delaying-snap-cuts/"},{"name":"New York Post","date":"2026-12-23","headline":"Trump targets food stamp fraud after bipartisan farm bill gave NY a $2.3B reprieve","point":"New York Post(12월 23일)는 트럼프 대통령이 SNAP 부정수급 단속 행정명령에 서명해 뉴욕주에 수십억 달러 부담이 갈 수 있다고 보도했다. 뉴욕주의 SNAP 오류율은 2025회계연도 13.18%로 전국 평균 10.62%를 크게 웃돌며, 행정명령은 오류율 6% 이상 주에 부정 지급분 전액 반환을 요구한다고 전했다. 민주당이 확보한 2년 유예로 뉴욕주가 23억 달러를 아꼈고 뉴욕 주민 260만 명 이상이 매달 SNAP을 받는다고 설명했다.","url":"https://nypost.com/2026/12/23/us-news/trump-targets-food-stamp-fraud-after-bipartisan-farm-bill-gave-ny-a-2-3b-reprieve/"},{"name":"Fox Business","date":"2026-12-24","headline":"Trump extends China trade truce by 6 months as he weighs chip export curbs","point":"Fox Business(12월 24일 0시 1분)는 미중 무역휴전이 2027년 7월 10일까지 6개월 연장돼 ‘경제적 혼란을 피할 시간을 벌었다’고 보도하고, 베선트·그리어의 공동 성명 중 “미중 관계는 그 어느 때보다 강하다”는 부분을 인용했다. 트럼프 대통령이 “(엔비디아) 블랙웰 같은 가장 앞선 칩은 우리가 갖고, 다른 매우 좋은 칩은 전 세계에 수출할 것”이라고 말했다고 전했으며, 칩 수출통제 법안에 서명하면 중국이 희토류 수출 전면 금지까지 검토 중이라고 로이터를 인용해 보도했다.","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"}],"note":"보수 성향 매체들은 농업법을 농업계·농촌에 대한 ‘역사적 승리’로 프레이밍하고, SNAP 행정명령은 납세자 보호·부정수급 차단이라는 관점에서 다뤘습니다. 다만 하원 프리덤 코커스 등 일부 공화당 의원의 반대와 SNAP 비용분담 2년 유예에 대한 비판도 함께 전했습니다."},"reactions":{"left":{"label":"진보 성향·민주당 측 반응","items":[{"who":"척 슈머 상원 민주당 원내대표","source":"X 게시물 (KTTN/Nebraska Examiner 인용)","date":"2026-12-23","text":"“상원 민주당은 가정이 굶지 않도록 트럼프의 파괴적인 SNAP 삭감을 2년 유예하는 데 힘써 싸웠다. 이제 트럼프는 가정이 식탁에 음식을 올리기 더 어렵게 만드는 또 하나의 조치를 취하고 있다. 우리의 새 민주당 다수는 배고픈 아이들, 가정, 노인, 재향군인을 보호하기 위해 싸우기를 멈추지 않을 것이다.” — 서명식이 진행되는 동안 X에 올린 글.","url":"https://www.kttn.com/trump-signs-farm-bill-and-issues-order-affecting-snap-cost-delays/"},{"who":"앤지 크레이그 하원 농업위원회 간사(민주·미네소타)","source":"성명 (KTTN/Nebraska Examiner 인용)","date":"2026-12-23","text":"트럼프 행정명령을 “크리스마스 이틀 전에 서명된 또 하나의 미국의 배고픈 사람들에 대한 공격”이라고 규정하며 “이 행정명령은 SNAP 신청에 더 많은 관료적 절차를 더하고, 주 예산을 압박하며, 주·카운티 공무원들에게 불필요하고 모욕적인 시험을 지워 배고픈 노인·일하는 부모·재향군인·장애인에게 식사를 제공하는 데 새로운 장벽을 만들 것”이라고 비판.","url":"https://www.kttn.com/trump-signs-farm-bill-and-issues-order-affecting-snap-cost-delays/"},{"who":"피터 웰치 상원의원(민주·버몬트)","source":"성명 (The New York Times 인용)","date":"2026-12-23","text":"“이 법안은 다음 의회가 이번 의회의 공화당이 강요한 SNAP에 대한 극단적 삭감을 되돌릴 시간을 더 주는 것”이라며 “법안은 완벽하지 않고, 농민들이 농사를 이어가는 데 필요한 것을 갖추도록 앞으로 몇 년간 더 할 일이 있다”고 밝힘.","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"},{"who":"에이미 클로부샤르 상원의원(민주·미네소타)","source":"성명 (The New York Times 인용)","date":"2026-12-23","text":"“우리는 식품값 때문에 고통받는 주·카운티와 사람들을 SNAP 비용 전가에서 구했다. 동시에 농산물 시장에도 어느 정도 안정을 만들었다. 관세와 비료값, 이란 전쟁을 해결하지는 못하지만 안정은 만들 것이다”라고 말함.","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"}],"note":"확인된 진보 진영 반응은 민주당 지도부·의원들의 SNAP 행정명령 비판과 2년 유예 성과 강조가 중심이며, 진보 성향 개별 X 게시물은 확인된 것이 없습니다 — 미확인."},"right":{"label":"보수 성향·공화당 측 반응","items":[{"who":"도널드 트럼프 대통령","source":"마러라고 서명식 발언 (New York Post·Fox News)","date":"2026-12-23","text":"“내 행정부 아래서 우리는 사기꾼이 아니라 농민을 보호할 것이다”라며 행정명령이 주(州)에 “부정수급이 만연한 주는 매년 식품지원 명단의 최대 10%까지 적격성을 감사하고, 발견된 절도에 대해 납세자에게 환급하도록 요구”할 것이라고 말함. 또 “40년 만에 어느 대통령도 하지 못한 일, 두 번째 농업법을 통과시켰다”고 말함.","url":"https://nypost.com/2026/12/23/us-news/trump-targets-food-stamp-fraud-after-bipartisan-farm-bill-gave-ny-a-2-3b-reprieve/"},{"who":"브룩 롤린스 농무장관","source":"백악관 기자 통화 (Agri-Pulse)","date":"2026-12-23","text":"“지난 몇 년간 시스템에 너무나 극심한 부정이 있었다”며 “그에 대한 해결책을 찾기 위해 가능한 모든 수단을 동원하는 것이 이 행정부와 백악관의 현재 초점”이라고 말함.","url":"https://www.agri-pulse.com/articles/25695-trump-to-issue-executive-order-aimed-at-snap-after-signing-farm-bill"},{"who":"앨리슨 슈스터 백악관 대변인","source":"성명 (CNBC 인용)","date":"2026-12-23","text":"“이번 위대한 조치는 오늘 오후 농업법 서명과 함께, 미국인들이 그리고 범죄 사기꾼들이 아니라, 세계에서 가장 풍부하고 저렴한 식품 공급을 계속 누릴 수 있도록 싸우는 것을 그 무엇도 막을 수 없다는 것을 증명한다”고 밝힘.","url":"https://www.cnbc.com/2026/12/23/trump-farm-bill.html"},{"who":"@ConstitustionX","source":"X","date":"2026-12-24","text":"“사기꾼들에게 더 이상 공짜는 없다! 트럼프 대통령이 마러라고에서 역사적인 2026 농업법과 SNAP 부정수급에 대한 전면적 연방 단속을 시작하는 강력한 행정명령에 잇달아 서명했다… ‘내 행정부 아래서 우리는 사기꾼이 아니라 농민을 보호할 것이다!’” — 트럼프의 발언을 인용하며 행정명령을 지지한 게시물.","url":"https://x.com/ConstitustionX/status/2136064343892529535"},{"who":"@RichardSims","source":"X","date":"2026-12-24","text":"“이것은 농업법이 아니다. 이것은 SNAP 법이다. 나는 트럼프 대통령에게도 실망했고, 여러분이 이 쓰레기를 홍보하는 것에도 실망했다!” — SNAP 비용분담 유예 등에 반대하는 보수 성향 게시물.","url":"https://x.com/RichardSims/status/2136071075251503263"}],"note":"확인된 보수 성향 반응은 트럼프 대통령·롤린스 장관·백악관의 ‘부정수급과의 전쟁’ 프레이밍과 지지 게시물이 중심이며, 동시에 SNAP 비용분담 2년 유예를 두고 ‘공화당이 팔렸다’고 비판하는 보수 성향 X 게시물도 확인됩니다."}},"also":[{"title":"트럼프, 이란에 “행동 바꾸지 않으면 끝장낼 것” 경고","detail":"트럼프 대통령은 12월 23일 마러라고에서 농업법 서명을 앞두고 “잘 행동하길 바란다. 그렇지 않으면 우리가 끝장낼 것이다. 그들은 막다른 길 끝에 있다”고 이란을 경고했다. 같은 자리에서 “역사상 가장 위대한 해상 봉쇄”라며 호르무즈 해협 원유 수송이 전쟁 전보다 늘었다고 주장하기도 했다(아나돌루, 12월 24일).","source":"Anadolu Agency (12월 23~24일)"},{"title":"백악관, 민주당과 ‘뒷채널’ 가동…밀러 비서실장이 일부 참모에 허용","detail":"The Washington Post(12월 24일) 보도에 따르면 스티븐 밀러 백악관 비서실장이 소수의 서언진에게 민주당과의 비공식 접촉을 허용했으며, 백악관은 내년 1월 민주당이 의회를 장악한 뒤 성사 가능한 거래를 타진하고 있다. 다만 민주당은 우선 새로운 의회에서 표적 법안들을 발의해 시험에 나설 계획이어서 반응은 불확실하다고 전했다.","source":"The Washington Post (12월 24일)"},{"title":"플로리다 연방법원, 트럼프 마이애미 대통령도서관 소송 기각","detail":"플로리다 연방지방법원의 로돌포 루이스 판사는 12월 23일 트럼프 대통령의 마이애미 대통령도서관 건설을 막아달라는 소송을 ‘실제적이고 임박한 피해’를 입증하지 못했다며 기각했다. 판사는 “어떤 것이 마음에 들지 않는다고 해서 소송으로 막을 수 있는 것은 아니다”라고 썼다(로이터·NBC뉴스, 12월 24일).","source":"Reuters · NBC News (12월 23~24일)"},{"title":"UAE 측 투자자들, 트럼프 가문 가상화폐 업체 지분 49% 포기…미국 자선신탁에 기부","detail":"아랍에미리트(UAE) 정부는 12월 23일 셰이크 타흐눈 빈 자이드 알나흐얀 국가안보보좌관과 연계된 투자자들이 트럼프 가문이 공동 설립한 월드리버티파이낸셜 지분 49%를 미국 보건·교육 신탁에 취소 불가능한 방식으로 기부했다고 밝혔다. 2025년 1월 취임 직전 5억 달러에 인수한 지분으로, 민주당의 의회 조사가 예고된 가운데 이뤄진 처분이라고 WSJ·AP는 전했다(AP·NBC뉴스, 12월 23일).","source":"AP · NBC News · WSJ (12월 23일)"},{"title":"크리스마스 이브 겨울폭풍에 여행 차질…러시아·우크라이나 48시간 휴전 시작","detail":"NBC뉴스(12월 24일)에 따르면 강한 겨울폭풍이 중서부를 강타해 미네소타 등지에서 수백 건의 교통사고가 나고 크리스마스 이브 여행이 차질을 빚고 있다. 우크라이나는 러시아·우크라이나 휴전에 회의적인 반응을 보이면서도 48시간 휴전이 시작됐다고 전했다.","source":"NBC News (12월 24일)"}],"links":[{"outlet":"The New York Times","title":"Trump Signs Sweeping Farm Bill Into Law With SNAP Cuts Delayed","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"},{"outlet":"The Washington Post","title":"Trump signs farm bill, adding order aimed at food stamp fraud","url":"https://www.washingtonpost.com/politics/2026/12/23/trump-signs-farm-bill-adds-his-own-policy-aimed-rooting-out-fraud/"},{"outlet":"AP","title":"A 5-year farm bill to expand ethanol in gasoline and delay SNAP changes becomes law","url":"https://apnews.com/article/farm-bill-trump-signing-ethanol-labeling-1334fb1bff422873274ccdbed3045bc5"},{"outlet":"The Hill","title":"Donald Trump signs farm bill, order targeting food stamp fraud","url":"https://thehill.com/homenews/administration/6300512-trump-farm-bill-executive-order-fraud/"},{"outlet":"CNBC","title":"Trump signs farm bill into law on Wednesday","url":"https://www.cnbc.com/2026/12/23/trump-farm-bill.html"},{"outlet":"POLITICO","title":"Trump signs bipartisan farm bill into law","url":"https://www.politico.com/news/2026/12/23/trump-signs-bipartisan-farm-bill-into-law-01227162"},{"outlet":"Washington Examiner","title":"Trump signs farm bill, delaying SNAP cuts for two years","url":"https://www.washingtonexaminer.com/news/white-house/4843438/trump-signs-farm-bill-delaying-snap-cuts/"},{"outlet":"New York Post","title":"Trump targets food stamp fraud after bipartisan farm bill gave NY a $2.3B reprieve","url":"https://nypost.com/2026/12/23/us-news/trump-targets-food-stamp-fraud-after-bipartisan-farm-bill-gave-ny-a-2-3b-reprieve/"},{"outlet":"Fox Business","title":"Trump extends China trade truce by 6 months as he weighs chip export curbs","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"},{"outlet":"Washington Examiner","title":"Trump, Xi agree to six-month extension of US-China trade deal","url":"https://www.washingtonexaminer.com/news/white-house/4844039/trump-xi-agree-to-6-month-extension-of-us-china-trade-deal/"},{"outlet":"New York Post","title":"US trade truce with China extended for 6 months, Trump says","url":"https://nypost.com/2026/12/23/us-news/us-trade-truce-with-china-extended-for-6-months-trump-says/"},{"outlet":"AP","title":"US and China agree to extend their trade truce for 6 months","url":"https://apnews.com/article/china-us-trade-truce-trump-35c0c1d24eaae230333cc930de3d7061"},{"outlet":"CNBC","title":"Trump’s U.S.-China trade truce extended by six months, Bessent says","url":"https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html"},{"outlet":"The White House","title":"President Trump Signs Farm Bill Into Law, Delivering Historic Victory for American Farmers, Ranchers, and Agriculture","url":"https://www.whitehouse.gov/releases/2026/12/president-trump-signs-farm-bill-into-law-delivering-historic-victory-for-american-farmers-ranchers-and-agriculture/"},{"outlet":"The White House","title":"Fact Sheet: President Donald J. Trump Protects the Integrity of the Supplemental Nutrition Assistance Program","url":"https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-protects-the-integrity-of-the-supplemental-nutrition-assistance-program/"},{"outlet":"Anadolu Agency","title":"Trump warns Iran to 'behave' or face further US action","url":"https://www.aa.com.tr/en/us-israel-iran-war/trump-warns-iran-to-behave-or-face-further-us-action/4169242"},{"outlet":"The Washington Post","title":"White House opens back channel with Democrats as Trump faces new reality","url":"https://www.washingtonpost.com/politics/2026/12/24/white-house-staff-open-back-channel-democrats-possible-deals/"},{"outlet":"NBC News","title":"Judge dismisses lawsuit to block Trump’s presidential library in Florida","url":"https://www.nbcnews.com/politics/donald-trump/judge-dismisses-lawsuit-block-trumps-presidential-library-florida-rcna616263"},{"outlet":"AP","title":"UAE investors are pulling stake in Trump family-linked crypto firm","url":"https://apnews.com/article/trump-crypto-uae-fbdfe5a466c5b2edd042b62290bac7ed"},{"outlet":"NBC News","title":"Stormy Christmas Eve snarls travel plans and Russia-Ukraine holiday ceasefire begins","url":"https://www.nbcnews.com/news/us-news/winter-storm-us-russia-ukraine-christmas-ceasefire-morning-rundown-rcna616262"}]},"en":{"headline":"Trump signs $1.4 trillion 2026 farm bill and a SNAP fraud executive order at Mar-a-Lago — and announces a six-month extension of the U.S.–China trade truce","summary":"President Donald Trump signed a five-year, roughly $1.4 trillion farm bill — the Farm, Food, and National Security Act of 2026 — at his Mar-a-Lago club in Florida on Dec. 23, AP and The Washington Post reported. The first comprehensive farm bill since 2018 cleared the House 376-43 and the Senate 88-9; it allows year-round E15 ethanol sales, requires country-of-origin labels on imported beef, raises farm loan limits and delays for two years a requirement that states with high error rates share SNAP benefit costs. Moments before signing the bill, Trump signed an executive order directing the Agriculture Department to recover from states the full value of SNAP benefits improperly issued through negligence or fraud, expand quality-control sampling (up to 10% of rolls in high-error states), bar self-attestation by applicants and require annual written exams for state eligibility workers (The White House and The New York Times, Dec. 23). At the same event, Trump announced a six-month extension of the U.S.–China trade truce (the Busan Agreement) through July 10, 2027, from its Jan. 10 expiry; Treasury Secretary Scott Bessent and U.S. Trade Representative Jamieson Greer said in a joint statement that it 'avoids unnecessary disruption to the economy' (AP, The New York Times and Fox Business, Dec. 23–24). A bipartisan bill tightening AI chip export controls toward China passed the House 331-0 and the Senate unanimously and awaits Trump's signature (CNBC, Dec. 23).","keyPoints":["2026 farm bill: about $1.4 trillion over 10 years, 1,370 pages, first five-year farm bill since 2018 / passed the House 376-43 and the Senate 88-9 — year-round E15 ethanol sales, country-of-origin labels on imported beef, higher farm loan limits, expanded crop insurance (AP, CNBC, Washington Examiner, Dec. 23)","SNAP: the bill delays for two years a state cost-sharing requirement tied to error rates (part of the 2025 One Big Beautiful Bill law's projected $187 billion in 10-year SNAP cuts) / Trump's executive order requires states to repay improper payments, audits up to 10% of rolls in high-error states, bars self-attestation and requires annual written exams for eligibility staff — USDA put the FY2025 national SNAP error rate at 10.62% and improper payments at $10.1 billion (AP, The Washington Post, New York Post, The White House, Dec. 23)","U.S.–China trade truce: the Busan Agreement was extended six months through July 10, 2027 (it was set to expire Jan. 10) / the AI chip export-control bill passed the House 331-0 and the Senate unanimously and awaits Trump's signature; Beijing is weighing rare-earth export restrictions (The New York Times, Fox Business, CNBC, Dec. 23–24)"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"The New York Times","date":"2026-12-23","headline":"Trump Signs Sweeping Farm Bill Into Law With SNAP Cuts Delayed","point":"The New York Times (Dec. 23) described the law as likely to be 'one of the most substantial bipartisan achievements' of the GOP trifecta that ends when Democrats take Congress in January, and noted that it passed only after months of deadlock over SNAP cuts were resolved with a two-year delay. It said the accompanying executive order 'reflects a wider push by the Trump administration to root out fraud and waste in government programs, an effort that has been criticized as partisan and punitive against Democratic-controlled states,' and quoted Sen. Peter Welch (D-Vt.) saying the bill would give lawmakers 'more time to roll back the extreme cuts to SNAP imposed by Republicans this Congress.'","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"},{"name":"The Washington Post","date":"2026-12-23","headline":"Trump signs farm bill, adding order aimed at food stamp fraud","point":"The Washington Post (Dec. 23) reported that Trump 'added his own policy on top of Congress's farm bill ... asserting his unilateral authority while saying he wants to negotiate deals with the incoming Democratic majority,' and that he issued an executive order aimed at offsetting a provision included at Democrats' insistence. A separate story (Dec. 24) reported that White House Chief of Staff Stephen Miller has empowered a handful of West Wing staffers to back-channel with Democrats.","url":"https://www.washingtonpost.com/politics/2026/12/23/trump-signs-farm-bill-adds-his-own-policy-aimed-rooting-out-fraud/"},{"name":"AP","date":"2026-12-23","headline":"A 5-year farm bill to expand ethanol in gasoline and delay SNAP changes becomes law","point":"AP (Dec. 23) summarized the law as aiming 'to expand the use of corn-derived ethanol in gasoline and shore up the federal safety net for farmers and low-income families by delaying changes to food-assistance payments.' It noted strong bipartisan support though some Republicans opposed delaying the state cost-sharing requirement, and said Trump's SNAP executive order was 'potentially softening the food assistance program rules that were modified when the farm bill was passed.' The SNAP changes had been projected to cut $187 billion over 10 years.","url":"https://apnews.com/article/farm-bill-trump-signing-ethanol-labeling-1334fb1bff422873274ccdbed3045bc5"}],"note":"The New York Times, The Washington Post and AP all framed the farm bill as a bipartisan compromise while stressing that the two-year SNAP cost-shift delay was won by Democrats, that some conservative Republicans objected, and that Trump's SNAP order could undercut the delay."},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Washington Examiner","date":"2026-12-23","headline":"Trump signs farm bill, delaying SNAP cuts for two years","point":"Washington Examiner (Dec. 23) reported the bill 'hands the agriculture industry a much-needed win' as the first farm bill fully passed since 2018, quoting Trump: 'Today, our great farmers and ranchers have one more reason to be joyful this Christmas season, as I sign the 2026 farm bill into law.' It noted the House Freedom Caucus was displeased that the bill included year-round E15 sales and that some House Republicans were upset about the two-year delay in SNAP cost-sharing won by Democrats.","url":"https://www.washingtonexaminer.com/news/white-house/4843438/trump-signs-farm-bill-delaying-snap-cuts/"},{"name":"New York Post","date":"2026-12-23","headline":"Trump targets food stamp fraud after bipartisan farm bill gave NY a $2.3B reprieve","point":"New York Post (Dec. 23) led with Trump's executive order on SNAP fraud and its potential cost to New York, noting the state's SNAP payment error rate was 13.18% in fiscal 2025 versus a national average of 10.62%, and that the order requires states with error rates of 6% or higher to repay the full value of improper benefits. It said the two-year delay Democrats negotiated saved New York $2.3 billion, with more than 2.6 million New Yorkers relying on SNAP each month.","url":"https://nypost.com/2026/12/23/us-news/trump-targets-food-stamp-fraud-after-bipartisan-farm-bill-gave-ny-a-2-3b-reprieve/"},{"name":"Fox Business","date":"2026-12-24","headline":"Trump extends China trade truce by 6 months as he weighs chip export curbs","point":"Fox Business (Dec. 24, 12:01 a.m. EST) said the six-month truce extension through July 10, 2027 'buys time to avoid economic disruption' as Trump weighs the bipartisan chip bill, and quoted the Bessent–Greer statement that 'the US-China relationship is the strongest it has ever been.' It reported Trump saying the U.S. would 'keep the most advanced chips like the (Nvidia) Blackwell, etc., for ourselves while exporting other very good chips all throughout the world,' and cited Reuters that Beijing is weighing sweeping rare-earth restrictions, including a possible outright ban, if he signs the bill.","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"}],"note":"Conservative outlets framed the farm bill as a historic win for farmers and rural America and covered the SNAP order as taxpayer protection and anti-fraud enforcement, while also noting objections from the House Freedom Caucus and other Republicans to the two-year SNAP cost-sharing delay."},"reactions":{"left":{"label":"Progressive-leaning and Democratic reactions","items":[{"who":"Sen. Chuck Schumer (Senate Democratic leader)","source":"X post (quoted by KTTN/Nebraska Examiner)","date":"2026-12-23","text":"\"Senate Democrats fought hard to secure a 2-year delay to Trump's devastating SNAP cuts to help keep families fed. Now, Trump is taking yet another step to make it harder for families to put food on the table... Our new Democratic majority will not stop fighting to protect hungry children, families, seniors, and veterans.\" — posted on X as the signing ceremony was underway.","url":"https://www.kttn.com/trump-signs-farm-bill-and-issues-order-affecting-snap-cost-delays/"},{"who":"Rep. Angie Craig (ranking Democrat, House Agriculture Committee)","source":"Statement (quoted by KTTN/Nebraska Examiner)","date":"2026-12-23","text":"Called the executive order signed \"two days before Christmas\" \"another attack against America's hungry,\" adding: \"This executive order will add more red tape to SNAP applications, strain state budgets and burden state and county employees with unnecessary, demeaning exams – all to create new barriers to feeding hungry seniors, working parents, veterans and disabled Americans.\"","url":"https://www.kttn.com/trump-signs-farm-bill-and-issues-order-affecting-snap-cost-delays/"},{"who":"Sen. Peter Welch (D-Vt.)","source":"Statement (quoted by The New York Times)","date":"2026-12-23","text":"\"The bill gives lawmakers in the next Congress more time to roll back the extreme cuts to SNAP imposed by Republicans this Congress... The bill isn't perfect, and we have more work to do in the coming years to ensure farmers have what they need to keep farming.\"","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"},{"who":"Sen. Amy Klobuchar (D-Minn.)","source":"Statement (quoted by The New York Times)","date":"2026-12-23","text":"\"We saved the states, counties and people who are suffering because of food prices from these major cost shifts on SNAP. But we also created some stability in the farm market. It's not going to fix the tariffs and the fertilizer, or the war in Iran, but it is going to create that stability.\"","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"}],"note":"Verified progressive-leaning reactions are statements from Democratic leaders and lawmakers criticizing the SNAP order and crediting the two-year delay; no individual progressive-leaning X posts on the farm bill were verified — unconfirmed."},"right":{"label":"Conservative-leaning and Republican reactions","items":[{"who":"President Donald Trump","source":"Remarks at Mar-a-Lago signing (New York Post, Fox News)","date":"2026-12-23","text":"\"Under my administration, we will protect farmers, not fraudsters,\" saying the order would \"require states with rampant fraud to audit the eligibility of up to 10% of their food stamp rolls each year and force them to reimburse taxpayers for any theft that's discovered.\" He also said, \"I'm doing what no president has done in 40 years ... getting a second farm bill across the finish line. And this one is the best one ever approved.\"","url":"https://nypost.com/2026/12/23/us-news/trump-targets-food-stamp-fraud-after-bipartisan-farm-bill-gave-ny-a-2-3b-reprieve/"},{"who":"Agriculture Secretary Brooke Rollins","source":"White House press call (quoted by Agri-Pulse)","date":"2026-12-23","text":"\"I think what we've seen over the last couple of years is just such an extreme amount of fraud in the system, and so taking every tool and the potential toolkit to solve for that is the current focus of this administration and certainly this White House.\"","url":"https://www.agri-pulse.com/articles/25695-trump-to-issue-executive-order-aimed-at-snap-after-signing-farm-bill"},{"who":"White House spokesperson Allison Schuster","source":"Statement (quoted by CNBC)","date":"2026-12-23","text":"\"This major step, in combination with signing the Farm Bill this afternoon, proves that nothing will stop President Trump from fighting to guarantee Americans, not criminal fraudsters, can continue to enjoy the most abundant and affordable food supply in the world.\"","url":"https://www.cnbc.com/2026/12/23/trump-farm-bill.html"},{"who":"@ConstitustionX","source":"X","date":"2026-12-24","text":"\"NO MORE FREEBIES FOR FRAUDSTERS! President Trump just dropped the hammer at Mar-a-Lago — signing the historic 2026 Farm Bill AND a brutal new Executive Order launching an ALL-OUT federal crackdown on SNAP fraud! 'Under my administration, we will protect FARMERS, not FRAUDSTERS!'\" — post cheering the executive order.","url":"https://x.com/ConstitustionX/status/2136064343892529535"},{"who":"@RichardSims","source":"X","date":"2026-12-24","text":"\"This is not a farm bill. This is a snap bill. I'm disappointed in President Trump and I'm disappointed in you promoting this garbage!\" — conservative-leaning post objecting to the SNAP cost-sharing delay.","url":"https://x.com/RichardSims/status/2136071075251503263"}],"note":"Verified conservative-leaning reactions center on the Trump administration's anti-fraud framing and supportive X posts; some conservative-leaning X users also criticized the farm bill over the two-year SNAP cost-sharing delay."}},"also":[{"title":"Trump warns Iran to 'behave' or face further US action","detail":"Ahead of signing the farm bill at Mar-a-Lago on Dec. 23, Trump said: \"Hopefully, they'll behave. Otherwise, we'll just finish it off. They are at the end of the line.\" He also described the U.S. naval blockade as \"the single greatest naval blockade in history\" and claimed more oil was moving through the Strait of Hormuz than before the war (Anadolu Agency, Dec. 24).","source":"Anadolu Agency (Dec. 23–24)"},{"title":"White House opens back channel with Democrats; Miller empowers staffers","detail":"The Washington Post (Dec. 24) reported that White House Chief of Staff Stephen Miller has empowered a handful of West Wing staffers to back-channel with Democrats as the White House explores potential deals with a wary Congress. Democrats plan to introduce targeted bills first as a test, so their response remains uncertain.","source":"The Washington Post (Dec. 24)"},{"title":"Florida judge dismisses lawsuit to block Trump's Miami presidential library","detail":"U.S. District Judge Rodolfo Ruiz on Dec. 23 dismissed a lawsuit by a Miami nonprofit, a college student and two nearby residents seeking to block Trump's planned presidential library in downtown Miami, finding they had not shown 'actual and imminent harm.' \"Just because you dislike something doesn't mean you can sue to stop it from happening,\" he wrote (Reuters and NBC News, Dec. 24).","source":"Reuters · NBC News (Dec. 23–24)"},{"title":"UAE-linked investors donate 49% stake in Trump family's World Liberty Financial to U.S. trust","detail":"The UAE government said Dec. 23 that investors tied to national security adviser Sheikh Tahnoon bin Zayed Al Nahyan had donated their 49% stake in World Liberty Financial — bought for $500 million days before Trump's January 2025 inauguration — to the U.S. Health and Education Trust, overseen by former Sen. Tom Harkin, as Democrats prepare oversight. AP, NBC News and WSJ reported the move.","source":"AP · NBC News · WSJ (Dec. 23)"},{"title":"Stormy Christmas Eve snarls travel; Russia-Ukraine 48-hour holiday ceasefire begins","detail":"NBC News (Dec. 24) reported that a powerful winter storm hit the Midwest, causing hundreds of crashes in Minnesota and disrupting Christmas Eve travel, and that a 48-hour Russia-Ukraine ceasefire had begun even as Ukrainians remained skeptical.","source":"NBC News (Dec. 24)"}],"links":[{"outlet":"The New York Times","title":"Trump Signs Sweeping Farm Bill Into Law With SNAP Cuts Delayed","url":"https://www.nytimes.com/2026/12/23/us/politics/trump-farm-bill-signing.html"},{"outlet":"The Washington Post","title":"Trump signs farm bill, adding order aimed at food stamp fraud","url":"https://www.washingtonpost.com/politics/2026/12/23/trump-signs-farm-bill-adds-his-own-policy-aimed-rooting-out-fraud/"},{"outlet":"AP","title":"A 5-year farm bill to expand ethanol in gasoline and delay SNAP changes becomes law","url":"https://apnews.com/article/farm-bill-trump-signing-ethanol-labeling-1334fb1bff422873274ccdbed3045bc5"},{"outlet":"The Hill","title":"Donald Trump signs farm bill, order targeting food stamp fraud","url":"https://thehill.com/homenews/administration/6300512-trump-farm-bill-executive-order-fraud/"},{"outlet":"CNBC","title":"Trump signs farm bill into law on Wednesday","url":"https://www.cnbc.com/2026/12/23/trump-farm-bill.html"},{"outlet":"POLITICO","title":"Trump signs bipartisan farm bill into law","url":"https://www.politico.com/news/2026/12/23/trump-signs-bipartisan-farm-bill-into-law-01227162"},{"outlet":"Washington Examiner","title":"Trump signs farm bill, delaying SNAP cuts for two years","url":"https://www.washingtonexaminer.com/news/white-house/4843438/trump-signs-farm-bill-delaying-snap-cuts/"},{"outlet":"New York Post","title":"Trump targets food stamp fraud after bipartisan farm bill gave NY a $2.3B reprieve","url":"https://nypost.com/2026/12/23/us-news/trump-targets-food-stamp-fraud-after-bipartisan-farm-bill-gave-ny-a-2-3b-reprieve/"},{"outlet":"Fox Business","title":"Trump extends China trade truce by 6 months as he weighs chip export curbs","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"},{"outlet":"Washington Examiner","title":"Trump, Xi agree to six-month extension of US-China trade deal","url":"https://www.washingtonexaminer.com/news/white-house/4844039/trump-xi-agree-to-6-month-extension-of-us-china-trade-deal/"},{"outlet":"New York Post","title":"US trade truce with China extended for 6 months, Trump says","url":"https://nypost.com/2026/12/23/us-news/us-trade-truce-with-china-extended-for-6-months-trump-says/"},{"outlet":"AP","title":"US and China agree to extend their trade truce for 6 months","url":"https://apnews.com/article/china-us-trade-truce-trump-35c0c1d24eaae230333cc930de3d7061"},{"outlet":"CNBC","title":"Trump's U.S.-China trade truce extended by six months, Bessent says","url":"https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html"},{"outlet":"The White House","title":"President Trump Signs Farm Bill Into Law, Delivering Historic Victory for American Farmers, Ranchers, and Agriculture","url":"https://www.whitehouse.gov/releases/2026/12/president-trump-signs-farm-bill-into-law-delivering-historic-victory-for-american-farmers-ranchers-and-agriculture/"},{"outlet":"The White House","title":"Fact Sheet: President Donald J. Trump Protects the Integrity of the Supplemental Nutrition Assistance Program","url":"https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-protects-the-integrity-of-the-supplemental-nutrition-assistance-program/"},{"outlet":"Anadolu Agency","title":"Trump warns Iran to 'behave' or face further US action","url":"https://www.aa.com.tr/en/us-israel-iran-war/trump-warns-iran-to-behave-or-face-further-us-action/4169242"},{"outlet":"The Washington Post","title":"White House opens back channel with Democrats as Trump faces new reality","url":"https://www.washingtonpost.com/politics/2026/12/24/white-house-staff-open-back-channel-democrats-possible-deals/"},{"outlet":"NBC News","title":"Judge dismisses lawsuit to block Trump's presidential library in Florida","url":"https://www.nbcnews.com/politics/donald-trump/judge-dismisses-lawsuit-block-trumps-presidential-library-florida-rcna616263"},{"outlet":"AP","title":"UAE investors are pulling stake in Trump family-linked crypto firm","url":"https://apnews.com/article/trump-crypto-uae-fbdfe5a466c5b2edd042b62290bac7ed"},{"outlet":"NBC News","title":"Stormy Christmas Eve snarls travel plans and Russia-Ukraine holiday ceasefire begins","url":"https://www.nbcnews.com/news/us-news/winter-storm-us-russia-ukraine-christmas-ceasefire-morning-rundown-rcna616262"}]}}},"2026-12-25":{"date":"2026-12-25","kr":{"updatedAt":"2026-12-25 08:05 ET","headline":"이재명 대통령, 성탄 메시지로 “국민께 성과로 보답”…조희대 대법원장 탄핵·대학생 궐기엔 언급 없이 / 진도 해상 선박 충돌엔 해양오염 대응 긴급 지시","summary":"연합뉴스·한겨레 보도에 따르면, 이재명 대통령은 12월 25일 성탄절을 맞아 엑스(X)에 메시지를 올려 “모든 국민이 평화롭고 안전한 일상을 누리고, 오늘보다 더 나은 내일을 꿈꾸며 지낼 수 있는 나라를 만들기 위해 매 순간 더욱 치열하게 국정에 임하겠다”며 “언제나 국정의 나침반이 되어주신 국민 여러분께 성과로 보답할 수 있도록 최선을 다해 일하겠다”고 밝혔다. 이 대통령 부부는 이날 낮 서울 새문안교회 성탄 예배와 오후 명동대성당 성탄대축일 미사(정순택 대주교 집전)에 잇달아 참석해 국민의 평안과 화합을 기원하고 2027 세계청년대회에 대한 정부 지원을 약속했으며(청와대 브리핑·한겨레, 12월 25일), 같은 날 오전 진도 해상 선박 충돌 사고에는 해양오염 확산 방지에 가용 자원을 총동원하라고 지시했다(연합뉴스, 12월 25일). 그러나 조희대 대법원장 탄핵소추와 이를 규탄하는 대학생·시민의 움직임, 한준호 행정안전부 장관 임명 논란에 대해서는 이 메시지에서 언급하지 않았고(TV조선·매일경제, 12월 25일), 국민의힘은 “선택적 침묵”이라고 비판했다(JTBC·TV조선, 12월 24~25일).","keyPoints":["12월 25일 성탄 메시지(엑스) — 새문안교회 성탄 예배(낮)·명동대성당 성탄대축일 미사(오후, 정순택 대주교 집전, 2년 연속 참석), “2027 세계청년대회” 정부 지원 약속 (청와대 브리핑·연합뉴스, 12월 25일)","12월 23일 신촌~여의도 총궐기 집회 주최 측 추산 대학생·시민 8,500여 명 / 12월 25일까지 21개 대학 탄핵 규탄안 가결, 30여 개 대학 학생총회 예고, 12월 27일 중·고생 400여 명 교복 행진 예고(참석 확정 402명) (TV조선·JTBC·연합뉴스, 12월 23~25일)","12월 25일 오전 4시 20분께 진도군 동거차도 남쪽 3.7㎞ 해상에서 4,006톤급 케미컬 운반선과 7,333톤급 석유제품운반선 충돌 — 인명 피해 없음, 유류탱크 파공으로 벙커C유 유출(탱크 적재량 약 648㎘), 이 대통령 방제 총력·인원 안전·어민 연락 지시 (연합뉴스·CBS노컷뉴스, 12월 25일)"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-25","headline":"이 대통령, 성탄 메시지 “매 순간 더 치열하게 국정 임하겠다”","point":"한겨레(12월 25일 10시 22분 수정) 보도에 따르면 이 대통령은 엑스에 “가장 낮은 곳으로 오셔서 가장 약한 이들의 곁을 지키신 예수님의 크나큰 사랑을 되새기는 성탄절”이라며 “국민의 목소리에 귀 기울이고 소외된 이들의 삶을 보듬으며 모두가 사랑과 평화로 충만할 수 있는 세상을 만드는 것은 정치의 책임이기도 하다”고 밝혔다. 이어 “위대한 국민 여러분 덕분에 대한민국은 숱한 위기 속에서도 길을 잃지 않고 전진할 수 있었다”며 “국정의 나침반이 되어주신 국민 여러분께 성과로 보답할 수 있도록 최선을 다해 일하겠다”고 했다.","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293654.html"},{"name":"한겨레","date":"2026-12-25","headline":"이 대통령 부부, 성탄 미사·예배 참석…국민 평안과 화합 기원","point":"한겨레(12월 25일 19시 12분 수정) 보도에 따르면 이 대통령 부부는 이날 오후 명동대성당에서 정순택 대주교 집전 성탄대축일 미사에, 낮에는 서울 새문안교회 예배에 참석했다. 청와대 대변인은 “별도의 의전이나 특별한 순서 없이 오랜 세월 우리 사회와 함께해 온 개신교의 사랑과 봉사, 나눔의 정신을 기렸다”고 전했다. 환담에서 정 대주교가 2027 세계청년대회를 “역사상 가장 많은 외국인이 오는 행사”라고 소개하자 이 대통령은 “정부도 행사를 적극 지원해드리겠다”고 약속했다.","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293725.html"},{"name":"경향신문","date":"2026-12-25","headline":"성탄 메시지 낸 이 대통령 “더 나은 내일 꿈꿀 수 있게···매 순간 더 치열하게 국정 임하겠다”","point":"경향신문(12월 25일 10시 16분) 보도에 따르면 이 대통령은 엑스에 올린 성탄 메시지에서 “국민의 목소리에 귀 기울이고 소외된 이들의 삶을 보듬으며 모두가 사랑과 평화로 충만할 수 있는 세상을 만드는 것은 정치의 책임이기도 하다”며 “모든 국민이 평화롭고 안전한 일상을 누리고, 오늘보다 더 나은 내일을 꿈꾸며 지낼 수 있는 나라를 만들기 위해 매 순간 더욱 치열하게 국정에 임하겠다”고 밝혔다.","url":"https://news.nate.com/view/20261225n04140"}]},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"TV조선","date":"2026-12-25","headline":"李대통령 \"국정 나침반 되는 국민께 성과로 보답\"… 대학생 궐기 언급은 없어","point":"TV조선(12월 25일 11시 17분) 보도는 이 대통령이 엑스에 성탄 메시지를 올렸지만 조희대 대법원장 탄핵소추를 규탄하는 대학생들의 움직임에는 언급이 없었다고 짚었다. 앞서 12월 23일 전국 대학 총학생회 공동행동 주최로 대학생·시민 8,500여 명(주최 측 추산)이 신촌과 여의도 국회 앞에서 총궐기 집회를 열었고, 성탄절 이후에도 전국 30여 개 대학에서 학생총회가 열릴 예정이라고 전했다.","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/25/2026122590044.html"},{"name":"매일경제","date":"2026-12-25","headline":"성탄절에 침묵 깬 李대통령…\"국민에 귀 기울이는게 정치\"","point":"매일경제(12월 25일 19시 18분 업데이트) 보도는 이 대통령이 대학가 시국선언 정국에서 계속 침묵하다 성탄 메시지를 통해 “국민의 목소리에 귀 기울이는 것은 정치의 책임”이라고 우회적으로나마 입장을 밝혔다는 해석을 전했다. 보도는 여러 여론조사에서 국정 지지도가 20%대로 하락한 배경으로 조희대 대법원장 탄핵소추와 한준호 행정안전부 장관 임명 강행을 꼽고, 청와대가 국정 성과로 지지율 반전을 모색하고 있다고 전했다.","url":"https://www.mk.co.kr/news/politics/12243047"},{"name":"조선비즈","date":"2026-12-25","headline":"李대통령, 성탄절 미사·예배 참석… 靑 \"국민 화합 기원\"","point":"조선비즈(12월 25일 19시 1분) 보도에 따르면 이 대통령은 부인 김혜경 여사와 함께 이날 새문안교회 성탄 예배에 이어 명동대성당에서 정순택 대주교 집전 성탄대축일 미사에 참석했고, 청와대는 “사랑·나눔·평화의 의미를 되새기고 국민의 평안과 화합을 기원했다”고 밝혔다. 이 대통령은 2027 세계청년대회에 대해 “정부도 행사를 적극 지원하겠다”고 말했다.","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/25/GHB56S7G5EXVO474ZPNK7H6D4/"}],"note":"보수 매체 보도는 대통령의 성탄 메시지·교회 방문 자체와 함께, 대학생 궐기·탄핵 논란에 대한 언급 부재와 지지율 하락 맥락을 제목·본문에서 강조한 점이 특징이다."},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"@Lockyjoon","source":"X","date":"2026-12-25","text":"“성탄절 맞아 대국민 메시지 전한 이재명 대통령 국민이 국정의 나침반이라며 성과로 보답 다짐!! 이재명 대통령은 성탄절인 25일 소셜미디어 엑스를 통해 국민 목소리를 경청하고 소외된 이웃을 돌보며 사랑과 평화가 가득한 세상을 만드는 것이 정치의 본분이라고 밝혔습니다…” — 성탄 메시지를 요약·공유하며 지지하는 게시물.","url":"https://x.com/Lockyjoon/status/2136416702963568646"},{"who":"@joajoaseng","source":"X","date":"2026-12-25","text":"“지지율로 여론 조작하려는거 다 보임~~ 부패 기득권들이 죄다 걸리는 정책을 추진하는데 일반 국민들이 왜 싫어해? 지들끼리 카르텔로 명태균식 여론조사 하는거 다 보임~ 조희대 탄핵 반대한다는 대학생 빙자 인간들? 몇 대학 10% 정도 참여자들이 탄핵 소추안 제대로 읽지도 않고 무조건 반대? ㅋ” — 탄핵 반대 여론과 대학생 총회를 비판하는 게시물.","url":"https://x.com/joajoaseng/status/2136407445899796937"},{"who":"@hyunjun781","source":"X","date":"2026-12-25","text":"“중고생들, 교복 입고 윤석열 내란공범이 되고자 행진…27일 국회앞 집결 #국가전복세력 #친위쿠데타 #헌정질서파괴사범 #국기문란 #역적 #탄핵 #사법쿠데타 #조희대” — 중·고생 교복 행진을 비판하는 게시물.","url":"https://x.com/hyunjun781/status/2136426241964351624"},{"who":"@bagjungyong25","source":"X","date":"2026-12-25","text":"“쿠데타 세력 보호자 조희대 타핵 인용 찬성합니다! 제 2의 윤석열 조희대 탄핵 인용만이 답!!” — 조희대 대법원장 탄핵 인용을 촉구하는 게시물.","url":"https://x.com/bagjungyong25/status/2136440253363654707"}],"note":"확인된 진보 성향 공개 게시물은 성탄 메시지 지지, 탄핵 반대 대학생·중·고생 움직임 비판, 탄핵 인용 촉구가 중심이다. 대통령의 탄핵 관련 침묵이나 진도 선박 사고 대응을 직접 평가하는 진보 성향 개별 게시물은 12월 25일 오전(미 동부시간)까지 확인되지 않음 — 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"@eadpr","source":"X","date":"2026-12-25","text":"“윤석열 1년6개월차 지지율 37% 이재명 1년6개월차 지지율 28% 윤석열 1년6개월차 국민의 힘 지지율 34% 이재명 1년6개월차 민주당 지지율 30% 윤석열보다 안나오는게 정상이냐? 뉴잼들 이 시바드라.. 니들 이게 정상으로 보이냐?” — 대통령 지지율을 윤석열 전 대통령과 비교하며 비판한 게시물.","url":"https://x.com/eadpr/status/2136430831430447463"},{"who":"@CriticOptiMR","source":"X","date":"2026-12-25","text":"“조희대 지키려고 나온게 아니잖아요 다들. 이재명과 민주당이 자기들 마음에 안든다고 대법원장까지 탄핵시켜버리려는 독재스러움에 반대하기 위해 나온거잖아요. 그러면 나라 사랑하는 마음으로 나왔는데, 태극기를 같이 드는게 맞지 학교 깃발만 드는게 맞나요?” — 탄핵 반대 대학생 집회를 옹호한 게시물.","url":"https://x.com/CriticOptiMR/status/2136441038529245467"},{"who":"@joyro35","source":"X","date":"2026-12-25","text":"“지금 젊은이들에 비친 민주개혁 세력은 기득권세력이라는 것이다… 즉 믿음에 대한 배신감이 이번 조희대 탄핵소추가 결절점이 되었다고 보여진다.” — 청년층의 여당 이탈을 분석한 게시물.","url":"https://x.com/joyro35/status/2136441312782229643"},{"who":"@nannana1232","source":"X","date":"2026-12-25","text":"“국민을 얼마나 무시하면 이런 건방진 짓거리를... [단독] 조희대 탄핵안에 김혜경 여사 재판도 있었다… 탄핵안 가결 8일 뒤 ‘재판부 논의중’ … 전국 중·고생도 27일 서울로… 국회 앞 ‘탄핵 반대’ 교복 행진” — 탄핵안 관련 기사와 교복 행진 소식을 공유하며 비판한 게시물.","url":"https://x.com/nannana1232/status/2136428782554960176"}],"note":"확인된 보수 성향 공개 게시물·발언은 대통령 지지율 하락, 탄핵 반대 대학생 집회 옹호, 청년층의 여당 이탈, 탄핵안 관련 의혹 제기가 중심이다. 성탄 메시지 자체에 대한 보수 지지층의 개별 평가는 12월 25일 오전(미 동부시간)까지 확인된 것이 적음 — 미확인 부분 있음."}},"also":[{"title":"진도 해상 선박 충돌로 벙커C유 유출…이 대통령 “가용 자원 총동원” 방제 지시","detail":"연합뉴스·CBS노컷뉴스(12월 25일) 보도에 따르면 이날 오전 4시 20분께 진도군 동거차도 남쪽 3.7㎞ 해상에서 4,006톤급 케미컬 운반선(승선원 17명)과 7,333톤급 석유제품운반선(승선원 18명)이 충돌해 인명 피해 없이 유류탱크에 파공이 생기고 벙커C유가 유출됐다. 유류탱크에는 벙커C유 약 648㎘가 적재돼 있었고, 이 대통령은 해양수산부 등에 해양오염 확산 방지와 인원 안전, 어민 연락을 지시했으며 한성숙 국무총리·한준호 행정안전부 장관도 대응을 주문했다(아시아투데이, 12월 25일).","source":"연합뉴스·CBS노컷뉴스·아시아투데이 (12월 25일)"},{"title":"조희대 대법원장 탄핵 규탄, 21개 대학 가결·30여 개 대학 총회 예고…27일 중·고생 교복 행진","detail":"JTBC(12월 25일) 보도에 따르면 탄핵소추 규탄안을 가결한 대학은 21곳이며 30여 개 대학이 학생총회를 예고했다. 연합뉴스(12월 25일)는 12월 27일 중·고생 400여 명이 국회 앞에서 교복 행진을 열 계획이라고 전했으며, 주최 측 설문에서 610명 중 402명(65.9%)이 참석 의사를 밝혔고 행진이 국회의사당역에서 국민의힘 당사를 거쳐 더불어민주당 당사로 이어질 예정이라고 전했다.","source":"JTBC·연합뉴스 (12월 25일)"},{"title":"국회 탄핵소추단, 헌재에 ‘주 2~3회 집중심리’ 요청…조 대법원장 측은 ‘본안 전 각하’ 주장","detail":"연합뉴스(12월 25일 15시 57분) 보도에 따르면 민주당 주도 국회 탄핵소추위원단은 헌법재판소에 주 2~3회 집중심리를 요청하겠다고 밝혔다. 소추단 대변인 노종면 민주당 의원은 조 대법원장의 내년 6월 5일 정년퇴임 전에 결론이 나야 한다고 말했고, 조 대법원장 측은 신속한 심리에는 동의하면서도 소추권 남용을 이유로 본안 심리 전 각하를 주장했다(SBS, 12월 25일). 첫 변론준비기일은 12월 29일이다.","source":"연합뉴스·SBS·매일경제 (12월 25일)"},{"title":"여야 성탄 메시지…민주당 “권한엔 큰 책임” · 국민의힘 “헌정질서 돌아보게 된다”","detail":"연합뉴스 ‘뉴스와이드’(12월 25일)에 따르면 여야는 성탄절 메시지를 내고 민주당은 ‘권한에는 큰 책임’을, 국민의힘은 ‘헌정질서를 돌아보게 된다’는 취지를 밝혔다. 국민의힘 최수진 원내수석대변인은 논평에서 이 대통령이 “청년들의 외침 앞에 입을 닫았다”고 비판했고(JTBC, 12월 25일), 최보윤 수석대변인은 “헌정사상 첫 대법원장 탄핵소추 앞에서만 입을 닫았습니다”라고 말했다(TV조선, 12월 24일).","source":"연합뉴스·JTBC·TV조선 (12월 24~25일)"},{"title":"전남대 학생총회, 91%(2,103명 중 1,914명) 찬성으로 탄핵 규탄 공식 입장 의결","detail":"연합뉴스(12월 24일 1시 33분) 보도에 따르면 전남대 학생들은 12월 24일 새벽 학생총회에서 조희대 대법원장 탄핵소추 규탄을 공식 입장으로 의결했다. 참여 2,103명 중 1,914명(91%)이 찬성했고 반대 29명·기권 97명·무효 63명이었으며, 5·18광장에서 열린 총회는 소집 8시간 30분 만인 밤 9시 30분께 개회 정족수(1,523명)를 넘겼다.","source":"연합뉴스·SBS·노컷뉴스 (12월 24일)"}],"links":[{"outlet":"한겨레","title":"이 대통령, 성탄 메시지 “매 순간 더 치열하게 국정 임하겠다”","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293654.html"},{"outlet":"한겨레","title":"이 대통령 부부, 성탄 미사·예배 참석…국민 평안과 화합 기원","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293725.html"},{"outlet":"한겨레","title":"국회 조희대 탄핵소추위원단 “헌재에 주 2~3회 집중 심리 요청하겠다”","url":"https://www.hani.co.kr/arti/politics/politics_general/1293706.html"},{"outlet":"경향신문","title":"성탄 메시지 낸 이 대통령 “더 나은 내일 꿈꿀 수 있게···매 순간 더 치열하게 국정 임하겠다”","url":"https://news.nate.com/view/20261225n04140"},{"outlet":"연합뉴스","title":"李대통령 \"국정 나침반 되는 국민께 성과로 보답하도록 최선\"","url":"https://www.yna.co.kr/view/AKR20261225024000001"},{"outlet":"연합뉴스","title":"李대통령, 성탄 미사·예배 참석…靑 \"국민 평안·화합 기원\"","url":"https://www.yna.co.kr/view/AKR20261225054300001"},{"outlet":"대한민국 정책브리핑 (청와대)","title":"이재명 대통령 부부, 명동대성당 성탄 미사 및 새문안교회 성탄 예배 관련 김성완 대변인 서면브리핑","url":"https://www.korea.kr/briefing/presidentView.do?newsId=148978790"},{"outlet":"연합뉴스","title":"李대통령, 진도 해상 선박 충돌에 \"오염확산 방지…안전 유의\"","url":"https://www.yna.co.kr/view/AKR20261225010000001"},{"outlet":"CBS노컷뉴스","title":"진도 동거차도 해상서 화물선 충돌로 기름 유출…李 \"총력 대응\"","url":"https://www.nocutnews.co.kr/news/6627168"},{"outlet":"TV조선","title":"李대통령 \"국정 나침반 되는 국민께 성과로 보답\"… 대학생 궐기 언급은 없어","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/25/2026122590044.html"},{"outlet":"매일경제","title":"성탄절에 침묵 깬 李대통령…\"국민에 귀 기울이는게 정치\"","url":"https://www.mk.co.kr/news/politics/12243047"},{"outlet":"조선비즈","title":"李대통령, 성탄절 미사·예배 참석… 靑 \"국민 화합 기원\"","url":"https://biz.chosun.com/policy/politics/president_office/2026/12/25/GHB56S7G5EXVO474ZPNK7H6D4/"},{"outlet":"동아일보","title":"李대통령 부부, 2년째 명동성당 성탄미사…“사랑의 의미 되새겨”","url":"https://www.donga.com/news/Politics/article/all/20261225/135267629/1"},{"outlet":"JTBC","title":"이 대통령 성탄 메시지 \"국민 목소리 귀 기울이는 건 정치의 책임\"","url":"https://news.jtbc.co.kr/video/NB12334797"},{"outlet":"연합뉴스","title":"[뉴스와이드] 성탄절도 '조희대 탄핵' 여론전 계속…신경전 고조","url":"https://www.yna.co.kr/view/MYH20261225010800038"},{"outlet":"연합뉴스","title":"중고생들, 교복 입고 '조희대 탄핵반대' 행진…27일 국회앞 집결","url":"https://www.yna.co.kr/view/AKR20261225039100530"},{"outlet":"머니투데이","title":"대학생 이어 중·고교생도 27일 국회로… \"조희대 탄핵 규탄\" 교복 행진","url":"https://www.mt.co.kr/society/2026/12/25/2026122508532864079"},{"outlet":"연합뉴스","title":"'범여' 曺탄핵소추단, 헌재에 '주 2~3회 집중심리' 요청키로(종합)","url":"https://www.yna.co.kr/view/AKR20261225026051001"},{"outlet":"SBS","title":"\"주 2∼3회 집중 심리\" vs \"본안 심리 전 각하\"","url":"https://news.sbs.co.kr/news/endPage.do?news_id=N1008909933"},{"outlet":"매일경제","title":"與 탄핵 강공모드…헌재에 주2~3회 심리요청","url":"https://www.mk.co.kr/news/politics/12243043"},{"outlet":"연합뉴스","title":"전남대 학생총회서 曺 탄핵소추 규탄 의결…91％ 찬성(종합)","url":"https://www.yna.co.kr/view/AKR20261223179951054"},{"outlet":"TV조선","title":"李대통령, 진도 선박 사고에 \"가용한 자원 총동원해 오염 확산 방지\"","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/25/2026122590099.html"},{"outlet":"문화일보","title":"탄핵 사태 속 李대통령의 성탄 메시지…“치열하게 국정 임할 것”","url":"https://www.munhwa.com/article/11641229"}]},"us":{"updatedAt":"2026-12-25 08:05 ET","ko":{"headline":"트럼프 대통령, 중국에 대한 AI 칩 수출 통제 강화 법안에 서명 방침…미중 무역휴전은 2027년 7월 10일까지 6개월 연장","summary":"AP·NBC뉴스 보도에 따르면 도널드 트럼프 대통령은 12월 24일(현지시간) 플로리다 마러라고에서 NBC뉴스와의 전화 인터뷰에서 의회가 만장일치로 통과시킨 ‘수출통제 현대화법(Export Controls Modernization Act)’에 대해 “문제를 많이 일으킬 수 있는 법안이지만 서명하겠다. 거부권을 행사하지 않겠다”고 밝혔다. 같은 주 재무부와 무역대표부(USTR)는 12월 23일 중국과의 ‘부산 합의’ 무역휴전을 6개월 연장해 2027년 7월 10일까지 유지하기로 발표했고 중국 상무부가 12월 24일 이를 확인했으며, 중국 외교부는 칩 법안이 두 정상의 공동 이해에서 벗어났다며 “단호한 반제조치”로 맞서겠다고 경고했다(AP·폭스비즈니스, 12월 24~25일). 트럼프 대통령은 이번 주 초 월스트리트저널에 법안이 “대규모 무역전쟁을 유발할 수 있다”고 밝혔다가 하루 만에 서명 방침으로 돌아섰고, 하원은 12월 21일 331-0, 상원은 12월 20일 만장일치로 법안을 가결했다(워싱턴포스트·CNN, 12월 21~24일).","keyPoints":["법안: 수출통제 현대화법(S.6088) — 하원 12월 21일 331-0, 상원 12월 20일 무기명 동의 / Nvidia 블랙웰 등 ‘제한’ 등급 칩은 중국 기업 라이선스 금지, H200 등 ‘커버드’ 등급은 의회 15일 통고 후 허용 / 동맹국에 150일 내 칩 제조장비 수출통제 정렬 요구, 위치 검증·원격 클라우드 접근 규제 포함 (ABC뉴스·Fortune, 12월 24일)","무역휴전: 부산 합의 6개월 연장 — 2027년 1월 10일 만료 예정이던 것을 2027년 7월 10일까지 / 베센트 재무장관·그리어 USTR 대표 공동 성명 “미중 관계는 사상 최고” (폭스비즈니스·CNBC, 12월 23~24일)","중국 반발: 외교부 대변인 궈자쿤 “두 정상 공동 이해에서 심각하게 벗어나… 단호한 반제조치” / 중국은 희토류 수출 제한(전면 금지 포함)까지 검토 중 (NBC뉴스·로이터·폭스비즈니스, 12월 24~25일)"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"워싱턴포스트","date":"2026-12-24","headline":"Trump will sign chip export bill, but may seek to limit its reach","point":"워싱턴포스트(12월 24일) 보도에 따르면 트럼프 대통령은 첨단 컴퓨터 칩 수출을 제한하는 새 법안에 서명하겠다고 밝히면서도 시행을 완화할 수 있다는 뜻을 내비쳤다(“세부 사항은 대통령에게 달려 있다”). 보도는 법안이 하워드 러트닉 상무장관이 수출통제 강화에 소극적이었던 데 대한 의회의 반발 속에 331-0으로 통과됐고, 트럼프 대통령이 지난주 첫 거부권 무효화 이후 또 다른 충돌을 피했다고 전했다.","url":"https://www.washingtonpost.com/politics/2026/12/24/trump-says-hell-sign-chip-export-bill-suggests-hell-limit-it/"},{"name":"NBC뉴스","date":"2026-12-24","headline":"Trump will sign sweeping export controls bill despite reservations","point":"NBC뉴스(12월 24일) 보도는 트럼프 대통령이 “문제를 많이 일으킬 수 있는 법안이지만 서명하겠다”며 “거부권을 행사하지 않겠다”고 말했고, “중국과는 잘 지내고 있고 시진핑 주석과의 관계도 좋다. 필요하다고 생각하지 않지만 거부권을 쓰지 않겠다. 우리는 이 법안과 함께 살 수 있다”고 했다고 전했다. 보도는 그가 11월 중간선거 이후 1월 민주당이 양원 다수당을 차지하는 상황에서 이길 수 없는 싸움을 피한 것이라며, 중국이 희토류 수출 제한 등 보복 수단을 갖고 있다고 짚었다.","url":"https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312"},{"name":"가디언","date":"2026-12-24","headline":"Trump says he will approve crackdown on Chinese access to advanced AI chips","point":"가디언(12월 24일) 보도에 따르면 트럼프 대통령은 젠슨 황 엔비디아 CEO 스캔들로 촉발된 대중국 첨단 AI 칩·장비 수출 제한을 승인하겠다고 밝혔다. 보도는 법안이 의회에 첨단 칩 수출 권한을 부여하고, 기업에 칩 추적 규정을 부과하며, 동맹국에 칩 제조장비 판매 제한을 요구한다고 전했고, 같은 인터뷰에서 트럼프 대통령이 쿠바에 대한 군사행동 여부를 “향후 몇 주 안에” 결정하겠다고 말한 내용도 함께 보도했다.","url":"https://www.theguardian.com/us-news/2026/dec/24/trump-china-chip-crackdown-cuba-military"}]},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"폭스비즈니스","date":"2026-12-25","headline":"Trump plans to sign sweeping AI chip export bill as China threatens countermeasures","point":"폭스비즈니스(12월 25일) 보도는 중국이 “단호한 반제조치”로 맞서겠다고 위협하는 데 초점을 맞췄다. 보도는 중국이 희토류 수출 제한을 검토 중이라고 전하며, 트럼프 대통령이 “우리는 좋은 처지에 갈 것 같다. 중국과 나는 좋은 관계”라고 중국의 위협을 일축했다고 전했고, 고위 행정부 당국자는 로이터에 칩 법안이 무역휴전 연장의 요인이 아니었고 휴전은 수출통제를 다루지 않는다고 말했다고 덧붙였다. 또 엔비디아와 젠슨 황 CEO에 대한 조사, 메가스피드 관련 의혹을 소개했다.","url":"https://www.foxbusiness.com/politics/trump-ai-chip-export-bill-china-retaliation"},{"name":"뉴욕포스트","date":"2026-12-24","headline":"Trump caves to Congress, vows to sign China chip crackdown despite trade war fears","point":"뉴욕포스트(12월 24일)는 트럼프 대통령이 무역전쟁 우려에도 의회에 굴복해 대중국 칩 단속 법안에 서명하겠다고 약속했다고 제목을 달았다. 보도는 트럼프 대통령이 월스트리트저널에 “대규모 무역전쟁과 그 이상을 유발할 수 있다”고 했던 발언과 “우리는 블랙웰과 미래의 최첨단 칩만 막아야 한다. 나머지는 다 팔라. 중국에 강하되 존중하라”는 말을 인용했고, 이후 “중국과 매우 좋은 관계를 갖고 있다. 중국은 무슨 일이 벌어지는지 이해한다고 생각한다”고 말했다고 전했다.","url":"https://nypost.com/2026/12/24/us-news/trump-caves-to-congress-vows-to-sign-china-chip-crackdown-despite-trade-war-fears/"},{"name":"폭스비즈니스","date":"2026-12-24","headline":"Trump extends China trade truce by 6 months as he weighs chip export curbs","point":"폭스비즈니스(12월 24일) 보도에 따르면 재무부와 USTR은 부산 합의를 2027년 7월 10일까지 6개월 연장한다고 발표했고, 베센트·그리어는 공동 성명에서 미중 관계를 “사상 최고 수준”이라며 “상호 호혜성 증대가 미국의 번영을 촉진한다”고 밝혔다. 트럼프 대통령은 “가장 첨단 칩인 엔비디아 블랙웰 등은 우리가 챙기고, 다른 매우 좋은 칩은 전 세계에 수출하겠다”고 말했고, 보도는 중국이 법안 서명 시 희토류 수출 전면 금지까지 검토 중이라고 전했다.","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"}],"note":"보수 매체 보도는 무역휴전 연장과 중국의 희토류 보복 위험, 트럼프 대통령의 대중 협상력에 초점을 맞추면서, 법안 서명은 ‘의회에 굴복’ 또는 ‘중국의 반발 속 강행’으로 프레이밍하는 경향이었다."},"reactions":{"left":{"label":"진보 성향·민주당 측 반응","items":[{"who":"스하스 수브라마냠 연방하원의원(민주·버지니아)","source":"뉴스네이션 ‘온 밸런스’ (12월 24일 기사)","date":"2026-12-24","text":"“이것은 정말 중요한 법안입니다… 동맹국에 대한 제한이 없으면 실효성이 없습니다… 이 대통령은 무역전쟁의 왕, 관세의 왕입니다. 전 세계에 무역전쟁을 차례로 일으켰죠. 무역 불안을 줄이려면 전 세계의 불필요한 관세부터 없애면 됩니다.” — 칩 수출통제 법안을 옹호하고 트럼프 대통령의 관세 정책을 비판.","url":"https://www.newsnationnow.com/business/tech/ai/democrat-trump-ai-chip-bill-tariff/"},{"who":"@FurkanGozukara","source":"X","date":"2026-12-25","text":"“워싱턴은 미중 무역휴전을 2027년 7월까지 연장했다. 하루 뒤 트럼프는 ‘많은 문제를 일으킬 수 있다’고 인정한 칩 수출 법안에 서명하겠다고 말했다. 크리스마스 이브에 자기 자신의 합의를 불태워버리는 꼴이다.” — 트럼프 대통령의 칩 법안 서명 방침과 무역휴전의 모순을 비판.","url":"https://x.com/FurkanGozukara/status/2136409486680019306"},{"who":"@Michael68698236","source":"X","date":"2026-12-25","text":"“트럼프는 이미 엔비디아 칩을 중국에 팔도록 도와줬다.” — 가디언의 칩 단속 보도를 공유하며 비판.","url":"https://x.com/Michael68698236/status/2136443834099757337"},{"who":"민주당 지도부(차기 의회)","source":"Fortune","date":"2026-12-24","text":"“거부권을 행사하면 1월 새 의회에서 칩 법안을 신속히 다시 추진하겠다고 밝혔다” — 포춘 보도.","url":"https://fortune.com/2026/12/24/us-china-trade-truce-extended-july-2027-congress-chip-bills/"}],"note":"확인된 진보 성향 공개 게시물·발언은 칩 법안의 필요성을 옹호하면서 트럼프 대통령의 관세·무역 정책을 비판하는 내용이 중심이다. 톰 코튼 상원의원과 함께 S.6088을 공동 발의한 엘리자베스 워런 상원의원(민주) 등 법안 추진을 지지한 민주당 의원들의 발언은 확인되나(Chip Dispatch, 12월 24일), 12월 25일 오전(미 동부시간)까지 개별 민주당 의원의 서명 환영 논평은 확인되지 않음 — 미확인."},"right":{"label":"보수 성향·공화당 측 반응","items":[{"who":"도널드 트럼프 대통령","source":"NBC뉴스 전화 인터뷰","date":"2026-12-24","text":"“문제를 많이 일으킬 수 있는 법안이지만 서명하겠다. 거부권을 행사하지 않겠다… 중국과는 매우 잘 지내고 있고 시진핑 주석과의 관계도 좋다. 필요하다고 생각하지 않지만 거부권을 쓰지 않겠다. 우리는 이 법안과 함께 살 수 있다.”","url":"https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312"},{"who":"스콧 베센트 재무장관·제이미슨 그리어 무역대표부 대표","source":"공동 성명 (폭스비즈니스 보도)","date":"2026-12-24","text":"“미중 관계는 사상 최고 수준(the strongest it has ever been)… 관계에서의 상호 호혜성 증대는 미국의 번영을 촉진한다… 부산 합의를 2027년 7월 10일까지 6개월 연장한다. 이는 불필요한 경제 혼란을 피하면서 핵심 산업을 복원하는 노력을 강화하게 해준다.”","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"},{"who":"@TheEricTPodcast","source":"X","date":"2026-12-25","text":"“메리 크리스마스, 시진핑. 트럼프는 방금 중국과의 무역휴전을 2027년 7월 10일까지 연장하고 관세를 동결했다. 해석: 베이징이 말을 잘 들으면 망치가 다시 나온다. 협상 테이블 건너편의 남자가 눈을 깜빡이지 않으면 중국이 갑자기 합리적으로 변하는 게 재밌다. 현명한 딜인가, 아니면 우물쭈물 넘기는 건가?” — 트럼프의 무역휴전 연장을 긍정적으로 평가한 게시물.","url":"https://x.com/TheEricTPodcast/status/2136303425839305205"},{"who":"@Rmanning4","source":"X","date":"2026-12-23","text":"“중국 매파들, 너무 성급하다. 판세가 복잡해지고 있다. 트럼프가 이번 주 의회가 만장일치로 통과시킨 첨단 반도체·장비 대중 수출 제한 법안에 의문을 표명했다(WSJ).” — 트럼프의 거부권 가능성에 주목하며 법안 추진을 견제한 게시물.","url":"https://x.com/Rmanning4/status/2135758440178094110"}],"note":"확인된 보수 성향 반응은 트럼프 대통령의 칩 법안 서명 결정 자체보다 무역휴전 연장과 대중 협상력, 중국의 희토류 보복 위험에 초점을 맞추고 있다. S.6088은 톰 코튼 상원의원(공화·아칸소)이 12월 20일 초당파 의원들과 발의한 것으로 확인됐다(Chip Dispatch, 12월 24일)."}},"also":[{"title":"트럼프 “쿠바 군사행동 여부, 2주 안에 결정”…쿠바는 ‘실패한 국가’·이란엔 “행동 조심하라”","detail":"NBC뉴스·폭스뉴스·알자지라(12월 24~25일) 보도에 따르면 트럼프 대통령은 12월 24일 크리스마스 이브 NORAD 산타 추적 통화와 기자 문답에서 쿠바에 대한 군사행동 여부를 “향후 몇 주 안에 결정하겠다”고 말했고, 쿠바를 “실패한 국가”로 규정하며 루비오 국무장관이 쿠바와 “많이 대화하고 있다”고 밝혔다. 그는 이란에 대해서도 “행동을 조심해야 할 것”이라며 “그들은 오래 버티지 못할 것”이라고 경고했고, 우크라이나·러시아 휴전과 관련해 양국 정상과 통화했다고 말했다. 르몽드(AFP, 12월 24일)는 쿠바 대통령실이 X에 군복 차림으로 안보 브리핑을 받는 사진을 공개했고 유엔 사무총장이 전날 고조된 수사에 “깊은 우려”를 표명했다고 전했으며, 가디언(12월 24일)은 중국 외교부 대변인이 미국에 쿠바에 대한 무력 위협 중단을 촉구했다고 보도했다.","source":"NBC뉴스·폭스뉴스·알자지라·르몽드·가디언 (12월 24~25일)"},{"title":"트럼프, 해외 아웃소싱 억제 지시…연방 계약업체의 ‘화이트칼라 일자리 해외 이전’ 검토","detail":"로이터(12월 24일) 보도에 따르면 트럼프 대통령은 연방 계약업체·하청업체의 화이트칼라 일자리 해외 이전을 억제하거나 금지할 수 있는 대통령 권한을 파악하도록 행정부에 지시하는 메모에 서명했다. 메모는 45일 안에 경제 평가를, 90일 안에 권고안을 제출하도록 했고, 백악관은 크로거와 마이크로소프트를 사례로 들었다.","source":"로이터 (12월 24일)"},{"title":"트럼프, 무연탄 수입에 100% 관세 부과 서명","detail":"트럼프 대통령은 12월 25일 트루스소셜에 “무연탄(앤트러사이트) 수입에 100% 관세를 부과하는 문서에 방금 서명했다. 우리 탄광이 번성하고 국가 안보도 강화될 것”이라는 글을 올렸다(아나돌루 12월 25일, trump.fm 기록). 이번 조치는 12월 24일 칩 수출통제 법안 서명 방침과 별개로 발표됐다.","source":"트루스소셜·아나돌루 (12월 25일)"},{"title":"플로리다 연방법원, 트럼프 마이애미 대통령도서관 건립 저지 소송 기각","detail":"NBC뉴스(로이터, 12월 24일) 보도에 따르면 플로리다 연방지방법원의 로돌포 루이스 판사는 12월 23일 마이애미 시내 트럼프 대통령도서관 건립을 막아달라는 소송을 기각했다. 판사는 원고들이 실제적·임박한 피해를 입증하지 못했다며 “단지 싫다는 이유만으로 무언가를 막기 위해 소송할 수는 없다”고 밝혔다.","source":"NBC뉴스(로이터) (12월 24일)"},{"title":"트럼프, 농업법안 서명…SNAP 삭감 집행은 연기","detail":"가디언(12월 24일)·AP(12월 23일) 보도에 따르면 트럼프 대통령은 12월 23일 마러라고에서 5년짜리 농업법안(farm bill)에 서명했고, 영양보조프로그램(SNAP) 삭감 집행은 연기됐다.","source":"가디언·AP (12월 23~24일)"}],"links":[{"outlet":"The Washington Post","title":"Trump will sign chip export bill, but may seek to limit its reach","url":"https://www.washingtonpost.com/politics/2026/12/24/trump-says-hell-sign-chip-export-bill-suggests-hell-limit-it/"},{"outlet":"NBC News","title":"Trump will sign sweeping export controls bill despite reservations","url":"https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312"},{"outlet":"The Guardian","title":"Trump says he will approve crackdown on Chinese access to advanced AI chips","url":"https://www.theguardian.com/us-news/2026/dec/24/trump-china-chip-crackdown-cuba-military"},{"outlet":"AP","title":"Trump says he will sign a bill curbing China's access to advanced US computing chips","url":"https://apnews.com/article/trump-china-ai-chip-controls-congress-315ba62255081296ea4ecfecb404d7b1"},{"outlet":"AP","title":"US, China extend trade truce but Trump says he'll let controls on computer chip exports become law","url":"https://apnews.com/article/china-us-trade-truce-trump-35c0c1d24eaae230333cc930de3d7061"},{"outlet":"Reuters","title":"Trump to sign bill restricting China's access to AI chips","url":"https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/"},{"outlet":"CBS News","title":"Trump says he will sign export controls bill into law","url":"https://www.cbsnews.com/news/trump-says-he-will-sign-export-controls-bill-into-law/"},{"outlet":"The Hill","title":"Donald Trump says he will sign chip export bill despite warnings of trade war risks","url":"https://thehill.com/homenews/administration/6301568-trump-to-sign-chip-export-legislation/"},{"outlet":"Politico","title":"Trump tells NBC he will sign chip export control legislation","url":"https://www.politico.com/news/2026/12/24/trump-tells-nbc-he-will-sign-chip-export-control-legislation-01227849"},{"outlet":"Fox Business","title":"Trump plans to sign sweeping AI chip export bill as China threatens countermeasures","url":"https://www.foxbusiness.com/politics/trump-ai-chip-export-bill-china-retaliation"},{"outlet":"Fox Business","title":"Trump extends China trade truce by 6 months as he weighs chip export curbs","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"},{"outlet":"New York Post","title":"Trump caves to Congress, vows to sign China chip crackdown despite trade war fears","url":"https://nypost.com/2026/12/24/us-news/trump-caves-to-congress-vows-to-sign-china-chip-crackdown-despite-trade-war-fears/"},{"outlet":"Washington Examiner","title":"Trump signals veto on chip export controls as he warns of 'large-scale trade war'","url":"https://www.washingtonexaminer.com/news/white-house/4843423/trump-chip-export-controls-trade-war/"},{"outlet":"Fox News","title":"China could turn US chip crackdown against America's own military by cutting off rare earths","url":"https://www.foxnews.com/politics/china-turn-us-chip-crackdown-against-americas-military-cutting-rare-earths"},{"outlet":"Fortune","title":"Trump, Xi extend U.S.-China trade truce, even as Congress passes sweeping chip controls","url":"https://fortune.com/2026/12/24/us-china-trade-truce-extended-july-2027-congress-chip-bills/"},{"outlet":"CNBC","title":"Trump's U.S.-China trade truce extended by six months, Bessent says","url":"https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html"},{"outlet":"The Hill","title":"Trump says US will 'figure out' in next few weeks whether to take military action against Cuba","url":"https://thehill.com/homenews/administration/6301679-trump-reviews-cuba-military-action/"},{"outlet":"Fox News","title":"Trump weighs in on Iran, Cuba during Christmas Eve remarks after NORAD calls, warns Tehran 'better behave'","url":"https://www.foxnews.com/world/trump-weighs-iran-cuba-christmas-eve-remarks-following-norad-calls-warns-tehran-better-behave"}]},"en":{"headline":"Trump says he will sign sweeping China AI-chip export controls bill as U.S.–China trade truce is extended six months to July 10, 2027","summary":"President Donald Trump told NBC News in a phone interview on Dec. 24 that he will sign the Export Controls Modernization Act, which Congress passed unanimously, saying, “I think it’s a bill that can cause lots of problems but I’m going to sign it. I’m not going to do a veto.” The same week, the Treasury Department and the Office of the U.S. Trade Representative announced on Dec. 23 a six-month extension of the U.S.–China “Busan Agreement” trade truce through July 10, 2027, which China’s Commerce Ministry confirmed on Dec. 24; China’s Foreign Ministry warned that the chip bill departs from the two leaders’ common understanding and that Beijing will respond with “resolute countermeasures” (AP, Fox Business, Dec. 24–25). Trump had told The Wall Street Journal earlier in the week that the bill could “likely cause a large-scale trade war, and worse,” then returned to a commitment to sign; the House passed the bill 331–0 on Dec. 21 and the Senate approved it by unanimous consent on Dec. 20 (The Washington Post, CNN, Dec. 21–24).","keyPoints":["The bill: Export Controls Modernization Act (S.6088) — House 331–0 on Dec. 21, Senate unanimous consent Dec. 20 / creates a “restricted” tier (incl. Nvidia Blackwell) barred from licenses to companies in China and a “covered” tier (incl. H200) allowed with 15 days’ notice to Congress / requires allies to align chipmaking-equipment controls within 150 days, plus location-verification and remote cloud-access rules (ABC News, Fortune, Dec. 24)","Trade truce: the Busan Agreement extended six months — from a Jan. 10, 2027 expiry to July 10, 2027 / Treasury Secretary Scott Bessent and USTR Jamieson Greer called the U.S.–China relationship “the strongest it has ever been” (Fox Business, CNBC, Dec. 23–24)","China’s response: Foreign Ministry spokesperson Guo Jiakun said the bill is “a serious departure from the common understanding between the two Presidents” and that China “will respond with resolute countermeasures” / Beijing is reportedly weighing rare-earth export curbs, including a possible ban (NBC News, Reuters, Fox Business, Dec. 24–25)"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"The Washington Post","date":"2026-12-24","headline":"Trump will sign chip export bill, but may seek to limit its reach","point":"The Washington Post reported on Dec. 24 that Trump said he would sign the bill restricting advanced computer-chip exports but suggested he could soften its implementation (“a lot of the details are up to the president”). The report noted the bill passed 331–0 as lawmakers pushed back on Commerce Secretary Howard Lutnick’s reluctance to tighten export controls, and that Trump backed away from another confrontation after his first veto override the previous week.","url":"https://www.washingtonpost.com/politics/2026/12/24/trump-says-hell-sign-chip-export-bill-suggests-hell-limit-it/"},{"name":"NBC News","date":"2026-12-24","headline":"Trump will sign sweeping export controls bill despite reservations","point":"NBC News reported on Dec. 24 that Trump said, “I think it’s a bill that can cause lots of problems but I’m going to sign it. I’m not going to do a veto,” and that he added, “We’re doing very well with China… our relationship with President Xi is great. And I don’t think it’s necessary but I won’t veto it. We can live with it.” The report said his decision not to pick a losing fight with Congress reflects the shifting power dynamics as Democrats prepare to reclaim majorities in January, and noted Beijing’s leverage including rare-earth exports.","url":"https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312"},{"name":"The Guardian","date":"2026-12-24","headline":"Trump says he will approve crackdown on Chinese access to advanced AI chips","point":"The Guardian reported on Dec. 24 that Trump said he would approve new restrictions on AI-chip and chipmaking-equipment exports to China, prompted by the scandal involving Nvidia CEO Jensen Huang. It said the legislation gives Congress power over advanced chip exports, imposes chip-tracking rules on companies and requires allies to restrict equipment sales, and it also covered Trump saying he would decide in the “next couple of weeks” on military action against Cuba.","url":"https://www.theguardian.com/us-news/2026/dec/24/trump-china-chip-crackdown-cuba-military"}]},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Fox Business","date":"2026-12-25","headline":"Trump plans to sign sweeping AI chip export bill as China threatens countermeasures","point":"Fox Business reported on Dec. 25 with a focus on Beijing’s threat of “resolute countermeasures.” It said China is weighing rare-earth export restrictions, quoted Trump brushing off the threat (“I think we’re going to be in good shape. China and I have a good relationship”), and noted a senior administration official told Reuters the chip bill was not a factor in the truce extension, which does not cover export controls. It also covered the Nvidia/Jensen Huang investigation and the Megaspeed allegations.","url":"https://www.foxbusiness.com/politics/trump-ai-chip-export-bill-china-retaliation"},{"name":"New York Post","date":"2026-12-24","headline":"Trump caves to Congress, vows to sign China chip crackdown despite trade war fears","point":"The New York Post framed the decision on Dec. 24 as Trump caving to Congress, saying he vowed to sign the China chip crackdown despite fears of a trade war. It quoted his earlier warning to The Wall Street Journal that the bill could “likely cause a large-scale trade war, and worse,” and his line, “We should only be shielding the [Nvidia] Blackwell, and future elite chips. Sell them everything else. Be strong, but respectful of China,” followed later by “We have a very good relationship with China. I think they understand what’s happening.”","url":"https://nypost.com/2026/12/24/us-news/trump-caves-to-congress-vows-to-sign-china-chip-crackdown-despite-trade-war-fears/"},{"name":"Fox Business","date":"2026-12-24","headline":"Trump extends China trade truce by 6 months as he weighs chip export curbs","point":"Fox Business reported on Dec. 24 that the Treasury and USTR announced a six-month extension of the Busan Agreement through July 10, 2027, with Bessent and Greer saying in a joint statement that the U.S.–China relationship is “the strongest it has ever been” and that “the increased reciprocity in the relationship advances American prosperity.” It quoted Trump saying the U.S. would keep the most advanced chips like Nvidia’s Blackwell for itself while exporting other very good chips worldwide, and reported that Beijing was weighing rare-earth export restrictions, including a possible outright ban.","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"}],"note":"Right-leaning coverage focused on the truce extension, China’s rare-earth retaliation risk and Trump’s leverage with Beijing, while framing the signing as either a capitulation to Congress or a firm stand against Beijing."},"reactions":{"left":{"label":"Progressive-leaning and Democratic reactions","items":[{"who":"Rep. Suhas Subramanyam (D-Va.)","source":"NewsNation “On Balance” (article dated Dec. 24)","date":"2026-12-24","text":"“This is a really important bill… It has no teeth unless you have these restrictions in place for our allies, too… this president, he’s the king of trade wars. He’s the tariff king, right? He started trade war after trade war all across the world. So if he wants to lessen the trade anxiety, he can start by removing some of these unnecessary tariffs all around the world.” — defended the chip export-control bill and criticized Trump’s tariff policy.","url":"https://www.newsnationnow.com/business/tech/ai/democrat-trump-ai-chip-bill-tariff/"},{"who":"@FurkanGozukara","source":"X","date":"2026-12-25","text":"“Washington just extended the US-China trade truce to July 2027. A day later, Trump says he’ll sign a chip export bill he admits ‘can cause lots of problems.’ Torching your own deal on Christmas Eve is wild.” — criticized the contradiction between the truce extension and the chip-bill signing plan.","url":"https://x.com/FurkanGozukara/status/2136409486680019306"},{"who":"@Michael68698236","source":"X","date":"2026-12-25","text":"“Trump already helped sell nVidia chips to China.” — shared The Guardian’s chip-crackdown story with criticism.","url":"https://x.com/Michael68698236/status/2136443834099757337"},{"who":"Democratic leadership (incoming Congress)","source":"Fortune","date":"2026-12-24","text":"“Democrats, who take control of Congress in January, have said they’d quickly reintroduce the chip bill if he vetoes it.” — as reported by Fortune.","url":"https://fortune.com/2026/12/24/us-china-trade-truce-extended-july-2027-congress-chip-bills/"}],"note":"Verified progressive-leaning posts and statements centered on defending the bill’s necessity while criticizing Trump’s tariff and trade record. Statements from Democratic lawmakers who backed the bill, such as Sen. Elizabeth Warren (D-Mass.), a cosponsor of S.6088 alongside Republican Sen. Tom Cotton, were confirmed (Chip Dispatch, Dec. 24), but no individual Democratic lawmaker’s statement welcoming the signing was identified as of the morning of Dec. 25 (ET) — unverified."},"right":{"label":"Conservative and Republican reactions","items":[{"who":"President Donald Trump","source":"NBC News phone interview","date":"2026-12-24","text":"“I think it’s a bill that can cause lots of problems but I’m going to sign it. I’m not going to do a veto… We’re doing very well with China… our relationship with President Xi is great. And I don’t think it’s necessary but I won’t veto it. We can live with it.”","url":"https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312"},{"who":"Treasury Secretary Scott Bessent and USTR Jamieson Greer","source":"Joint statement (via Fox Business)","date":"2026-12-24","text":"“The U.S.-China relationship is the strongest it has ever been… The increased reciprocity in the relationship advances American prosperity… today, the U.S. and China have agreed to a six-month extension of the Busan Agreement to July 10, 2027. This avoids unnecessary disruption to the economy, while we intensify our efforts to restore critical industries.”","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"},{"who":"@TheEricTPodcast","source":"X","date":"2026-12-25","text":"“Merry Christmas, Xi. Trump just extended the China trade truce to July 10, tariffs frozen. Translation: Beijing behaves or the hammer comes back out. Funny how China gets real reasonable when the guy across the table doesn’t blink. Smart deal or kicking the can?” — a post praising Trump’s truce extension.","url":"https://x.com/TheEricTPodcast/status/2136303425839305205"},{"who":"@Rmanning4","source":"X","date":"2026-12-23","text":"“Not so fast China Hawks. The plot thickens. Trump expressed skepticism about legislation that Congress passed unanimously this week that would restrict the export of advanced microchips and manufacturing equipment to U.S. adversaries like China (WSJ).” — a post highlighting Trump’s veto threat and pushing back on the bill.","url":"https://x.com/Rmanning4/status/2135758440178094110"}],"note":"Verified conservative-leaning reactions focused less on the signing decision itself than on the truce extension, Trump’s leverage with Beijing and the risk of Chinese rare-earth retaliation. S.6088 was confirmed as introduced on Dec. 20 by Sen. Tom Cotton (R-Ark.) with bipartisan cosponsors (Chip Dispatch, Dec. 24)."}},"also":[{"title":"Trump says he will decide on Cuba military action “in the next couple of weeks” — calls Cuba a “failed nation,” warns Iran to “behave”","detail":"NBC News, Fox News and Al Jazeera (Dec. 24–25) reported that in Christmas Eve NORAD Santa-tracking calls and remarks to reporters, Trump said he would decide “over the next couple of weeks” whether military action against Cuba is needed, called Cuba a “failed nation,” and said Secretary of State Marco Rubio “has been speaking to Cuba a lot.” He also warned Iran that “they better behave” and “won’t be around very long,” and said he had spoken with the Ukrainian and Russian presidents about a holiday ceasefire. Le Monde (with AFP, Dec. 24) reported that the Cuban presidency posted photos on X of its president in military fatigues receiving a security briefing, and that the U.N. secretary-general voiced “deep concern over heightened rhetoric” the day before; The Guardian (Dec. 24) reported that China’s Foreign Ministry spokesman urged Washington to cease all threats of force against Cuba.","source":"NBC News, Fox News, Al Jazeera, Le Monde, The Guardian (Dec. 24–25)"},{"title":"Trump signs memo directing review of offshoring of white-collar jobs by federal contractors","detail":"Reuters (Dec. 24) reported that Trump signed a memorandum directing his administration to identify presidential authorities that could be used to discourage or prohibit the offshoring of white-collar jobs by federal contractors and subcontractors. The memo asks for an economic assessment within 45 days and recommendations within 90 days, and the White House cited Kroger and Microsoft as examples.","source":"Reuters (Dec. 24)"},{"title":"Trump signs order imposing a 100% tariff on anthracite coal imports","detail":"On Dec. 25, Trump posted on Truth Social that he had “just signed documents imposing a 100% Tariff on Anthracite Coal Imports that will make our coal mines BOOM, while at the same time providing additional National Security” (Anadolu, Dec. 25; trump.fm record). The move was announced separately from his plan to sign the chip export-control bill on Dec. 24.","source":"Truth Social, Anadolu Agency (Dec. 25)"},{"title":"Federal judge in Florida dismisses lawsuit seeking to block Trump’s Miami presidential library","detail":"NBC News (Reuters, Dec. 24) reported that U.S. District Judge Rodolfo Ruiz dismissed on Dec. 23 a lawsuit seeking to block Trump’s planned presidential library in downtown Miami, finding the challengers had not shown “actual and imminent harm” and writing, “Just because you dislike something doesn’t mean you can sue to stop it from happening.”","source":"NBC News (Reuters) (Dec. 24)"},{"title":"Trump signs sweeping farm bill into law as SNAP cuts delayed","detail":"The Guardian (Dec. 24) and AP (Dec. 23) reported that Trump signed a five-year farm bill at Mar-a-Lago on Dec. 23, with the implementation of SNAP cuts delayed.","source":"The Guardian, AP (Dec. 23–24)"}],"links":[{"outlet":"The Washington Post","title":"Trump will sign chip export bill, but may seek to limit its reach","url":"https://www.washingtonpost.com/politics/2026/12/24/trump-says-hell-sign-chip-export-bill-suggests-hell-limit-it/"},{"outlet":"NBC News","title":"Trump will sign sweeping export controls bill despite reservations","url":"https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312"},{"outlet":"The Guardian","title":"Trump says he will approve crackdown on Chinese access to advanced AI chips","url":"https://www.theguardian.com/us-news/2026/dec/24/trump-china-chip-crackdown-cuba-military"},{"outlet":"AP","title":"Trump says he will sign a bill curbing China's access to advanced US computing chips","url":"https://apnews.com/article/trump-china-ai-chip-controls-congress-315ba62255081296ea4ecfecb404d7b1"},{"outlet":"AP","title":"US, China extend trade truce but Trump says he'll let controls on computer chip exports become law","url":"https://apnews.com/article/china-us-trade-truce-trump-35c0c1d24eaae230333cc930de3d7061"},{"outlet":"Reuters","title":"Trump to sign bill restricting China's access to AI chips","url":"https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/"},{"outlet":"CBS News","title":"Trump says he will sign export controls bill into law","url":"https://www.cbsnews.com/news/trump-says-he-will-sign-export-controls-bill-into-law/"},{"outlet":"The Hill","title":"Donald Trump says he will sign chip export bill despite warnings of trade war risks","url":"https://thehill.com/homenews/administration/6301568-trump-to-sign-chip-export-legislation/"},{"outlet":"Politico","title":"Trump tells NBC he will sign chip export control legislation","url":"https://www.politico.com/news/2026/12/24/trump-tells-nbc-he-will-sign-chip-export-control-legislation-01227849"},{"outlet":"Fox Business","title":"Trump plans to sign sweeping AI chip export bill as China threatens countermeasures","url":"https://www.foxbusiness.com/politics/trump-ai-chip-export-bill-china-retaliation"},{"outlet":"Fox Business","title":"Trump extends China trade truce by 6 months as he weighs chip export curbs","url":"https://www.foxbusiness.com/politics/trump-extends-china-trade-truce-chip-export-curbs"},{"outlet":"New York Post","title":"Trump caves to Congress, vows to sign China chip crackdown despite trade war fears","url":"https://nypost.com/2026/12/24/us-news/trump-caves-to-congress-vows-to-sign-china-chip-crackdown-despite-trade-war-fears/"},{"outlet":"Washington Examiner","title":"Trump signals veto on chip export controls as he warns of 'large-scale trade war'","url":"https://www.washingtonexaminer.com/news/white-house/4843423/trump-chip-export-controls-trade-war/"},{"outlet":"Fox News","title":"China could turn US chip crackdown against America's own military by cutting off rare earths","url":"https://www.foxnews.com/politics/china-turn-us-chip-crackdown-against-americas-military-cutting-rare-earths"},{"outlet":"Fortune","title":"Trump, Xi extend U.S.-China trade truce, even as Congress passes sweeping chip controls","url":"https://fortune.com/2026/12/24/us-china-trade-truce-extended-july-2027-congress-chip-bills/"},{"outlet":"CNBC","title":"Trump's U.S.-China trade truce extended by six months, Bessent says","url":"https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html"},{"outlet":"The Hill","title":"Trump says US will 'figure out' in next few weeks whether to take military action against Cuba","url":"https://thehill.com/homenews/administration/6301679-trump-reviews-cuba-military-action/"},{"outlet":"Fox News","title":"Trump weighs in on Iran, Cuba during Christmas Eve remarks after NORAD calls, warns Tehran 'better behave'","url":"https://www.foxnews.com/world/trump-weighs-iran-cuba-christmas-eve-remarks-following-norad-calls-warns-tehran-better-behave"}]}}},"2026-12-26":{"date":"2026-12-26","kr":{"updatedAt":"2026-12-26 08:05 ET","headline":"이재명 대통령, X에 하루 8건 메시지…국민의힘에 ‘청년고용촉진법 등 일몰법안 필리버스터 철회’ 요청·한국은행 세종 이전 공개질의 / 조희대 대법원장 탄핵·대학생 시국선언엔 언급 없어","summary":"연합뉴스·한겨레·중앙일보 보도에 따르면, 이재명 대통령은 12월 26일 엑스(X)에 하루 8건의 글을 올려 국민의힘에 청년고용촉진법 등 연말 일몰법안 연장안에 대한 필리버스터(무제한 토론) 철회를 요청하고 “부부싸움을 아무리 심하게 하더라도 아이들을 때리거나 살림을 부수지는 말라는 말이 있다”며 여야 정쟁과 민생법안을 분리할 것을 촉구했다. 이 대통령은 이어 한국은행 세종 이전 반대 이유를 밝히라며 2022년 국민의힘 김진태 후보의 ‘한은 춘천 이전’ 공약을 거론한 공개질의를 했고, 핵추진잠수함 건조 절차 착수·‘모두의 AI’와 AI 교육 확대·공정위 과징금(4조7,853억원) 성과 격려·공공기관 지방이전 의지도 밝혔지만, 조희대 대법원장 탄핵소추와 대학생 시국선언에 대해서는 언급하지 않았다. 국민의힘 정점식 원내대표와 장동혁 대표 등은 “대법원장 탄핵에 대한 입장부터 밝혀라”며 반발했고, 같은 날 오후 국회 앞에서는 제2차 시국선언 만민공동회(주최 측 추산 1만5,000명)가 열렸으며, 헌법재판소는 12월 28일 재판관 회의와 12월 29일 첫 변론준비기일을 예고했다(뉴스1, 12월 26일).","keyPoints":["12월 26일 엑스(X) 게시글 8건 — 청년고용촉진특별법 등 일몰법안 8건 필리버스터 철회 요청, 한국은행 세종 이전 ‘공개질의’, 핵추진잠수함 상세설계·미국산 농축우라늄 도입 협의, ‘모두의 AI’·AI 학습비용 지급 구상, 공정위 과징금 4조7,853억원 격려 (연합뉴스·경향신문, 12월 26일)","청년고용촉진특별법(공공기관·지방공기업 정원의 3% 이상 청년 의무고용)은 12월 31일 효력 만료 예정 — 국민의힘은 12월 23일 의원총회에서 조희대 대법원장 탄핵소추에 항의해 남은 일몰법안 8건에 전면 필리버스터 방침, 더불어민주당은 12월 29일 본회의 처리 계획 (중앙일보·이데일리, 12월 26일)","12월 26일 국회 앞 제2차 시국선언 만민공동회 주최 측 추산 1만5,000명(한동훈 무소속 의원·국민의힘 의원 10명 참석) / 헌법재판소는 12월 28일 재판관 회의, 12월 29일 오후 3시 조희대 대법원장 탄핵심판 첫 변론준비기일 예정 (연합뉴스·뉴스1, 12월 26일)"],"left":{"label":"진보·좌파 측 보도","outlets":[{"name":"한겨레","date":"2026-12-26","headline":"이 대통령, 국힘에 “청년고용촉진법안 필리버스터 철회해달라”","point":"한겨레(12월 26일 12시 46분 송고·19시 9분 수정) 보도에 따르면, 이 대통령은 엑스에 ‘국민의힘 당 지도부에 요청드립니다’라는 제목의 글을 올려 “부부싸움을 아무리 심하게 하더라도 아이들을 때리거나 살림을 부수지는 말라는 말이 있다”며 “청년고용촉진법 등 늦어지면 실효되는 일몰법안 연장안에 대해서는 필버를 철회하여 주시기를 간절히 요청드린다”고 밝혔다. 대통령은 국민의힘이 청년을 대변한다면서 청년고용촉진법 필리버스터에 나선 것은 이중적이라는 김현정 더불어민주당 의원의 비판을 담은 기사도 함께 공유했다.","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293751.html"},{"name":"경향신문","date":"2026-12-26","headline":"이 대통령 ‘필리버스터 철회’ 요청에 국민의힘 “대법원장 탄핵 입장부터 밝혀라”","point":"경향신문(12월 26일 14시 9분) 보도에 따르면, 이 대통령이 오전·오후 두 차례에 걸쳐 필리버스터 철회를 요청하자 정점식 국민의힘 원내대표는 페이스북에 “대통령이 위헌불법 대법원장 탄핵에 대해선 철저히 침묵을 지키면서, 그로 인해 부수적으로 일어난 필리버스터를 멈추라고 야당에 요구하는 것은 너무나 염치가 없는 작태”라고 반박했다. 기사는 청년고용촉진특별법 개정안이 공공기관·지방공기업의 청년 3% 이상 의무고용 규정 유효기간을 올해 말에서 2029년 말까지 3년 연장하는 내용이라고 설명했다.","url":"https://www.khan.co.kr/article/202612261409001"},{"name":"오마이뉴스","date":"2026-12-26","headline":"이 대통령 “‘한은 춘천 이전 공약’ 국힘, 세종은 왜안되나”","point":"오마이뉴스(12월 26일 17시 28분, 연합뉴스 제공) 보도에 따르면, 이 대통령은 ‘국민의힘에 드리는 공개질의’라는 제목의 엑스 글에서 2022년 지방선거 당시 김진태 국민의힘 강원지사 예비후보의 한국은행 춘천 이전 공약을 거론하며 “춘천 이전은 되고 세종 이전은 안 되는 이유가 궁금하다”고 밝혔다. 기사는 같은 날 대통령이 핵추진잠수함 건조 절차 착수, ‘모두의 AI’ 독려, AI 학습비용 지급 구상 등 8건의 엑스 글을 올렸다고 전했다.","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003297586"}],"note":"진보·좌파 매체 보도는 대통령의 필리버스터 철회 요청과 청년고용촉진법 등 일몰 민생법안의 연내 처리 필요성, 한국은행 세종 이전 반대에 대한 대통령의 문제 제기를 중심으로 다뤘다."},"right":{"label":"보수·우파 측 보도","outlets":[{"name":"동아일보","date":"2026-12-26","headline":"‘曺탄핵 규탄’에 침묵하던 李, 국힘에 “필리버스터 철회 요청”","point":"동아일보(12월 26일 15시 25분) 보도는 제목에서 ‘대법원장 탄핵 규탄에 침묵하던’ 대통령이 국민의힘에 필리버스터 철회를 요청했다는 점을 강조했다. 기사는 대통령이 여야 극한 대치를 ‘부부싸움’에 빗댔고 약 2시간 뒤 재차 글을 올렸지만, 대여 투쟁을 촉발한 조 대법원장 탄핵소추에 대해서는 일절 언급하지 않았다고 전했다.","url":"https://www.donga.com/news/Politics/article/all/20261226/135269120/2"},{"name":"중앙일보","date":"2026-12-26","headline":"李대통령 “野, 필버 철회해달라…한은 세종 이전은 왜 안되나”","point":"중앙일보(12월 26일) 보도는 대통령의 필리버스터 철회 요청·한은 세종 이전 공개질의와 함께 국민의힘의 강한 반발을 비중 있게 실었다. 장동혁 대표는 용인 기흥역 시국선언에서 “범죄자인 줄만 알았는데 정말 찌질한 인간”이라며 대통령을 비판했고, 박성훈 수석대변인은 “얄팍한 프레임 전환이자 물타기”라고 주장했으며, 정점식 원내대표는 대통령의 침묵을 “비겁한 태도”라고 비판했다.","url":"https://www.joongang.co.kr/article/25490984"},{"name":"주간조선","date":"2026-12-26","headline":"대학생 시국선언엔 침묵한 李, 청년고용법엔 “필버 철회 간절히 요청”","point":"주간조선(12월 26일 16시 15분) 보도는 제목과 부제에서 ‘대학생 시국선언엔 침묵한 李’와 국민의힘의 “세상만사 다 간섭하면서 조희대 탄핵엔 침묵”이라는 반발을 대비시켰다. 기사는 정점식 원내대표·김미애 원내정책수석부대표의 페이스북 반박과 더불어민주당의 12월 29일 본회의 처리 방침을 전했다.","url":"https://weekly.chosun.com/news/articleView.html?idxno=61114"}],"note":"보수·우파 매체 보도는 대통령의 필리버스터 철회 요청 자체보다, 조희대 대법원장 탄핵소추와 대학생 시국선언에 대한 대통령의 침묵과 국민의힘 지도부의 반발(정점식·장동혁 등)을 제목·본문에서 강조하는 경향을 보였다."},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"@zoozooaein","source":"X","date":"2026-12-26","text":"“[성탄절 이튿날, 이재명 대통령이 전한 8건의 국정 메시지 총정리]…대통령의 X 원문과 관련 언론 보도를 종합해 정리해 본다…자주국방, 기술주권, 공정경제, 청년 일자리, 국가균형발전에 대한 국정 방향을 국민들에게 직접 설명했다.” — 대통령의 8건 메시지를 항목별로 정리·공유하며 지지하는 게시물.","url":"https://x.com/zoozooaein/status/2136777119166562610"},{"who":"@Lockyjoon","source":"X","date":"2026-12-26","text":"“이재명 대통령 살림 부수지 마라 국민의힘에 필리버스터 철회 요청!! … 연합뉴스TV 보도에 따르면 26일 이재명 대통령이 국민의힘 지도부에 연말에 효력이 끝나는 일몰 법안 필리버스터 철회를 요청했습니다…” — 대통령의 요청을 지지하며 전한 게시물.","url":"https://x.com/Lockyjoon/status/2136740045637791816"},{"who":"@HYeonsil80245","source":"X","date":"2026-12-26","text":"“‘부부싸움을 해도 살림을 부수진 말라’ 李 대통령 경고에도 일몰법 8건 필리버스터에 청년 일자리가 인질로 잡혔습니다. 청년 3% 의무고용엔 빗장을 걸고 ‘청년의 열망’을 운운하는 이율배반. #청년고용촉진법 #필리버스터 #이재명대통령 #국민의힘” — 국민의힘의 필리버스터를 비판한 게시물.","url":"https://x.com/HYeonsil80245/status/2136769181110710486"},{"who":"@withkimbyungjoo","source":"X","date":"2026-12-26","text":"“세계 5위 군사력, 독자 기술 핵추진잠수함. 국민과 함께 여는 자력방위 대한민국… 내 나라의 안보, 내 힘으로 지킵니다.” — 대통령의 핵추진잠수함·자력방위 메시지를 공유·지지하는 게시물.","url":"https://x.com/withkimbyungjoo/status/2136697039115424072"}],"note":"확인된 진보 성향 공개 게시물은 대통령의 필리버스터 철회 요청·핵잠·자력방위 메시지 지지와 국민의힘 필리버스터 비판이 중심이다. 대통령의 조희대 대법원장 탄핵 침묵을 직접 비판하는 진보 성향 개별 게시물은 12월 26일 오후(미 동부시간)까지 확인되지 않음 — 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"@jjong_hooo","source":"X","date":"2026-12-26","text":"“오늘 이재명 대통령이 국민의힘에 ‘부부싸움 심해도 살림은 부수지 말라’며 일몰법 필리버스터 철회를 요청했다. 묻고 싶다. 이 나라 ‘살림’을 먼저 부순 건 누구인가? 헌정사상 처음으로 대법원장 탄핵을 밀어붙여 삼권분립을 흔들어 놓고, 정작 대학생들까지 거리로 나온 탄핵 민심에는 입을 닫았다. 불을 먼저 지른 쪽이 이제 와서 야당 보고만 불 끄라고 하는 꼴 아닌가.” — 대통령의 요청을 비판한 게시물.","url":"https://x.com/jjong_hooo/status/2136729736994857429"},{"who":"@retrojoa_yoon","source":"X","date":"2026-12-26","text":"국회법에 보장된 필리버스터 권한을 두고 더불어민주당과 이 대통령을 격하게 비판하며 “대법원장 탄핵소추 이것만 쏙 빼놓고 엉뚱한 걸로 선동질”이라고 주장한 게시물(원문에 비속어 포함).","url":"https://x.com/retrojoa_yoon/status/2136736060663337018"},{"who":"@Tesla_Optimus_K","source":"X","date":"2026-12-26","text":"“이재명, 한은 세종 이전 반대하면 설명이나 하라네… 국책은행이랑 금감원은 서울에 남겨두고 통화정책 심장인 한은만 지방으로 떼네… 반발 없으면 정책이 아니라며 밀어붙이겠다는 이재명.” — 한국은행 세종 이전과 대통령의 공개질의를 비판한 게시물.","url":"https://x.com/Tesla_Optimus_K/status/2136736812198715417"},{"who":"한동훈 무소속 의원","source":"국회 앞 제2차 시국선언 만민공동회·연합뉴스","date":"2026-12-26","text":"“표 많이 얻었다고 뭐든 맘대로 하는 건 독재다. 입법·행정·사법까지 장악해 3권 통폐합을 하고 있다… 이재명 당신 때문에 생긴 일인데 어딜 도망가느냐”며 “이 대통령이 결자해지해야 한다. 본인이 탄핵 취소를 말해야 한다”고 말했다. — 조희대 대법원장 탄핵 취소를 촉구한 발언.","url":"https://www.yna.co.kr/view/AKR20261226041100001"}],"note":"확인된 보수 성향 게시물·발언은 대법원장 탄핵소추·대학생 시국선언에 대한 대통령의 침묵 비판과 한국은행 세종 이전 등 정책 추진 방식 비판이 중심이다. 대통령의 필리버스터 철회 요청을 지지하는 보수 성향 개별 게시물은 확인된 것이 적음 — 미확인 부분 있음."}},"also":[{"title":"헌재, 12월 28일 재판관 회의…29일 조희대 대법원장 탄핵심판 첫 변론준비기일","detail":"헌법재판소는 12월 28일 재판관 회의를 열고 12월 29일 오후 3시 첫 변론준비기일을 진행할 예정이다. 조 대법원장 측은 본안 전 각하를 주장하고, 국회 탄핵소추단은 12월 26일 격려금·업무추진비 관련 사실조회·문서송부 촉탁 24건을 헌재에 신청했다.","source":"뉴스1·연합뉴스 (12월 26일)"},{"title":"국회 앞 제2차 시국선언 만민공동회 — 주최 측 추산 1만5,000명","detail":"시민단체 사법파괴저지국민행동이 12월 26일 오후 2시 국회 본청 앞에서 개최한 집회에 한동훈 무소속 의원과 국민의힘 의원 10명 등이 참석했다. 주최 측은 1만5,000명이 모였다고 잠정 집계했다.","source":"연합뉴스 (12월 26일)"},{"title":"진도 해상 선박 충돌 벙커C유 약 422㎘ 유출 추산…선장·삼등항해사 입건","detail":"해양경찰은 12월 25일 진도 동거차도 남쪽 해상 충돌 사고 석유제품 운반선의 기름탱크에 223㎘가 남아 있어 약 422㎘가 유출된 것으로 추산했다. 12월 26일 정오까지 양식장·해안 오염 피해 신고는 없었고, 해경은 방제 대응 3단계를 발령했다.","source":"연합뉴스·SBS (12월 26일)"},{"title":"이 대통령, 공정위 과징금 4조7,853억원 격려…‘모두의 AI’·AI 교육 확대 구상","detail":"이 대통령은 12월 26일 엑스에서 공정위가 올해 부과한 과징금이 직전 8년치를 넘어섰다며 인력 증원을 약속했고, 국민 AI 역량 교육과 AI 학습비용 지급 구상, 핵추진잠수함 상세설계 착수 등을 밝혔다.","source":"연합뉴스·이데일리 (12월 26일)"},{"title":"청년 고용률 43.2%, 31개월 연속 하락…공공부문 청년 의무고용 12월 31일 일몰 위기","detail":"이데일리에 따르면 지난 11월 15~29세 청년 고용률은 전년 동월 대비 1.1%포인트 하락한 43.2%로 31개월 연속 내림세다. 청년고용촉진특별법의 공공기관 청년 3% 의무고용 조항은 12월 31일 효력을 잃을 예정이다.","source":"이데일리 (12월 26일)"}],"links":[{"outlet":"한겨레","title":"이 대통령, 국힘에 “청년고용촉진법안 필리버스터 철회해달라”","url":"https://www.hani.co.kr/arti/politics/bluehouse/1293751.html"},{"outlet":"경향신문","title":"이 대통령 ‘필리버스터 철회’ 요청에 국민의힘 “대법원장 탄핵 입장부터 밝혀라”","url":"https://www.khan.co.kr/article/202612261409001"},{"outlet":"오마이뉴스","title":"이 대통령 “‘한은 춘천 이전 공약’ 국힘, 세종은 왜안되나”","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003297586"},{"outlet":"오마이뉴스","title":"이 대통령 “핵잠 건조절차 이미 시작... 강력한 자력방위 시대열 것”","url":"https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003297543"},{"outlet":"동아일보","title":"‘曺탄핵 규탄’에 침묵하던 李, 국힘에 “필리버스터 철회 요청”","url":"https://www.donga.com/news/Politics/article/all/20261226/135269120/2"},{"outlet":"중앙일보","title":"李대통령 “野, 필버 철회해달라…한은 세종 이전은 왜 안되나”","url":"https://www.joongang.co.kr/article/25490984"},{"outlet":"중앙일보","title":"李 “부부싸움 해도 아이 때리진 말아야”…국힘에 필버 철회 요청","url":"https://www.joongang.co.kr/article/25490960"},{"outlet":"주간조선","title":"대학생 시국선언엔 침묵한 李, 청년고용법엔 “필버 철회 간절히 요청”","url":"https://weekly.chosun.com/news/articleView.html?idxno=61114"},{"outlet":"연합뉴스","title":"李대통령, 국힘에 ‘필버 철회’ 요청…‘한은 이전 반대’ 비판도(종합2보)","url":"https://www.yna.co.kr/view/AKR20261226028452001"},{"outlet":"연합뉴스","title":"韓 “李대통령이 탄핵 취소 말해야…이리 가면 끌려내려 올 것”","url":"https://www.yna.co.kr/view/AKR20261226041100001"},{"outlet":"연합뉴스","title":"曺탄핵소추단, ‘격려금·업추비’ 사실조회 등 24건 헌재에 신청","url":"https://www.yna.co.kr/view/AKR20261226039600001"},{"outlet":"연합뉴스","title":"진도 선박 충돌로 벙커C유 422㎘ 해상 누출…선장·항해사 입건(종합)","url":"https://www.yna.co.kr/view/AKR20261226023151054"},{"outlet":"뉴스1","title":"'조희대 탄핵심판' 다음주 첫 변론준비기일…'본안 전 각하' 가능성에 주목","url":"https://www.news1.kr/society/court-prosecution/6399041"},{"outlet":"매일경제","title":"이 대통령 “핵잠 건조절차 이미 시작…강력한 자력방위 시대열것”","url":"https://www.mk.co.kr/news/politics/12243187"},{"outlet":"파이낸셜뉴스","title":"이 대통령, 국힘에 ‘청년고용촉진법 등 일몰법안 필버 철회’ 요청…‘한은 세종 이전 반대’ 질의도(종합)","url":"https://www.fnnews.com/news/202612262055329205"},{"outlet":"이데일리","title":"'인기는 됐다'는 李…‘폭풍 트윗’으로 국정성과 승부수","url":"https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=01459606645682456"},{"outlet":"TV조선","title":"李대통령 “부부싸움 해도 아이들 때리지 말아야” 국힘에 필버 철회 요청","url":"https://news.tvchosun.com/site/data/html_dir/2026/12/26/2026122690039.html"}]},"us":{"updatedAt":"2026-12-26 08:05 ET","ko":{"headline":"미 해군함정, 크리스마스 연휴 쿠바 북부 해상서 포착…트럼프 “향후 몇 주 안에” 대쿠바 군사행동 여부 판단 / FAA, ‘특수작전’ 사유로 남부 플로리다 항로 우회","summary":"로이터·ABC뉴스 보도에 따르면, 유람선 MS 볼렌담 승객이 12월 24일 쿠바 북부 해안 플라야 코바루비아스 12㎞ 해상에서 미 해군 원정기지함 USS 허셜 ‘우디’ 윌리엄스를 촬영했고 로이터가 영상을 검증했다. 미 남부사령부는 쿠바 관타나모만 미 해군기지 부근에서 해상·상륙 훈련을 진행 중이라고 밝혔으며, 트럼프 대통령은 12월 24일 NBC뉴스 통화에서 쿠바가 무기를 만드는지 모르지만 “향후 몇 주 안에 판단하겠다”며 군사행동 가능성을 열어 두었다. FAA는 ‘특수작전’을 사유로 마이애미 국제공항 등 남부 플로리다 도착 항공편 일부를 12월 26일 오후 9시(현지시간)까지 우회시키고 있고(쿠바와의 연관성은 공식 확인되지 않음), 쿠바는 방어 태세를 강화했으며 트리니다드토바고는 12월 25일 주쿠바 외교관을 철수했다.","keyPoints":["12월 24일 유람선 승객이 쿠바 플라야 코바루비아스 12㎞ 해상에서 USS 허셜 ‘우디’ 윌리엄스(원정기지함) 촬영 — 로이터 검증, 미 남부사령부는 관타나모만 부근 해상·상륙 훈련이라고 설명 (로이터·ABC뉴스, 12월 25~26일)","트럼프 대통령, 12월 24일 NBC 통화에서 ‘향후 몇 주 안에’ 대쿠바 군사행동 필요 여부 판단하겠다고 밝혀 — 쿠바 디아스카넬 대통령은 침략자에게 ‘지옥 같은 땅’이 될 것이라며 방어 태세 강화 (NBC뉴스·AFP, 12월 24~26일)","FAA, ‘특수작전’을 사유로 마이애미 국제공항·홈스테드 공군예비기지 등 남부 플로리다행 국제선 항로를 12월 26일 오후 9시(ET)까지 우회 — FAA 고시에는 쿠바 언급 없음 (FAA 고시·알자지라, 12월 26일)"],"left":{"label":"진보·리버럴 측 보도","outlets":[{"name":"ABC News","date":"2026-12-25","headline":"US warship spotted headed for Cuba","point":"ABC뉴스(12월 25일 오후 10시 34분) 보도에 따르면, USS 허셜 ‘우디’ 윌리엄스가 12월 24일 유람선에서 촬영됐고, 미 남부사령부는 카리브해·관타나모만 부근에서 해상·상륙 훈련을 하고 있다고 밝혔다. 미 관리 2명에 따르면 펜타곤 고위 관계자들은 지난주 대쿠바 군사 작전 계획을 검토·업데이트하는 회의를 열었다.","url":"https://abcnews.com/International/us-warship-spotted-headed-cuba/story?id=139182986"},{"name":"The Washington Post","date":"2026-12-25","headline":"Trump has spent two years weakening Cuba's government. Now what?","point":"워싱턴포스트(12월 25일)는 분석 기사에서 트럼프 행정부가 쿠바에 대한 압박은 높이면서도 새 정부에 무엇을 원하는지, 어떻게·언제 달성할지 결정하지 못했다고 보도했다. 고위 관리들의 안전한 망명 제안, 관타나모 증원, 펜타곤의 군사 개입 논의, 경제 압박이 모두 ‘공산 정권의 종말이 가깝다’는 인상을 높이고 있다고 전했다.","url":"https://www.washingtonpost.com/national-security/2026/12/25/trump-has-spent-two-years-weakening-cubas-government-now-what/"},{"name":"NBC News","date":"2026-12-24","headline":"Trump says ‘we’ll figure out’ over the next few weeks whether to take military action against Cuba","point":"NBC뉴스(12월 24일)는 트럼프 대통령이 전화 통화에서 “향후 몇 주 안에” 대쿠바 군사행동 필요 여부를 검토하겠다고 말했다고 보도했다. 기사는 트럼프 대통령과 측근들이 최근 몇 주 사이 쿠바 군사 개입 가능성에 관한 발언 수위를 높여 왔다고 전했다.","url":"https://www.nbcnews.com/politics/donald-trump/trump-decide-military-action-cuba-weapons-rcna616313"}],"note":"진보·리버럴 매체 보도는 함정 포착이라는 사실과 함께, 트럼프 행정부의 대쿠바 압박이 목표·출구 전략 없이 확대되는 점과 의회 승인·인도적 영향을 짚는 데 초점을 맞추는 경향을 보였다."},"right":{"label":"보수·컨서버티브 측 보도","outlets":[{"name":"Fox News","date":"2026-12-25","headline":"Cuba braces for possible US military strike with air-raid drills, school exercises","point":"폭스뉴스(12월 25일 오후 8시 9분)는 쿠바가 공습 대피 훈련과 학교 대피 훈련, 병력 배치 등 군사 준비를 강화하고 있다고 보도했다(시버쿠바·월스트리트저널 인용). 미 관리들은 관타나모만 해병대 배치가 쿠바 지도부를 권좌에서 밀어내려는 압박 캠페인의 일부라고 폭스뉴스에 밝혔다.","url":"https://www.foxnews.com/world/cuba-braces-possible-us-military-strike-air-raid-drills-school-exercises"},{"name":"New York Post","date":"2026-12-25","headline":"US warship spotted off Cuba over Christmas amid potential military strike","point":"뉴욕포스트(12월 25일 오후 10시 33분, 로이터) 보도는 유람선 승객이 촬영한 영상과 선박 추적 데이터로 USS 허셜 ‘우디’ 윌리엄스의 위치를 확인했다고 전했다. 기사는 트럼프 행정부가 침공 가능성을 거듭 시사했지만 성공 시 쿠바를 어떻게 통치할지 공개한 청사진은 없다고 덧붙였다.","url":"https://nypost.com/2026/12/25/world-news/us-warship-spotted-off-cuba-over-christmas-amid-potential-military-strike/"},{"name":"Washington Examiner","date":"2026-12-24","headline":"Trump plans to ‘figure out’ need for military action against Cuba over next few weeks","point":"워싱턴이그재미너(12월 24일)는 트럼프 대통령이 NBC 통화에서 “우리는 모른다. 하지만 향후 몇 주 안에 판단할 것”이라고 말했다고 보도했다. 같은 매체의 12월 24일 논평 ‘이란에 데인 뒤에도, 트럼프는 쿠바를 공격할 가능성이 크다’는 관타나모 해병대 배치를 쿠바 공산 정권에 대한 압박으로 평가했다.","url":"https://www.washingtonexaminer.com/policy/defense/4844511/trump-plans-figure-out-need-military-action-cuba-next-few-weeks/"}],"note":"보수 매체 보도는 쿠바의 군사 준비와 미국의 압박·군사 옵션을 사실 중심으로 전하며, 일부 논평은 정권 교체 압박을 지지하는 시각을 보였다. 한편 National Review는 12월 24일 사설 ‘쿠바를 두 번 생각하라’에서 군사 개입의 위험을 경고해, 보수 진영 안에서도 견해가 갈린다."},"reactions":{"left":{"label":"진보 성향 지지층·공개 게시물","items":[{"who":"프라밀라 자야팔 미 하원의원(민주당)","source":"X (The Hill 인용)","date":"2026-12-25","text":"“쿠바는 미국에 임박한 위협이 아니다. 의회 승인 없는 쿠바에 대한 군사행동은 위헌이다. 더 이상의 영원한 전쟁은 없다.” — 로이터의 함정 포착 보도에 반응한 게시물.","url":"https://x.com/RepJayapal/status/2136660556018864193"},{"who":"@niehaus_carl","source":"X","date":"2026-12-26","text":"“도널드 트럼프, 마코 루비오와 미국이 주권국 쿠바 공화국에 가하는 범죄적 봉쇄, 군사적 위협, 자원 약탈을 가능한 가장 강력한 표현으로 규탄한다. 이것은 외교가 아니라 계산된 경제전쟁이다.” — 미국의 대쿠바 압박을 비판한 게시물.","url":"https://x.com/niehaus_carl/status/2136734573283164181"},{"who":"@Akidnamedryan4","source":"X","date":"2026-12-26","text":"“쿠바 침공을 환호하는 미국인은 대부분 부유한 공화당 엘리트와 쿠바계 조상들뿐이다… 인구의 5%가 대통령을 설득해 전쟁을 일으킬 수 있다면 그것이 ‘민주주의’인가.” — 쿠바 침공 논의를 비판한 게시물.","url":"https://x.com/Akidnamedryan4/status/2136792059121922465"},{"who":"@thomaspower4","source":"X","date":"2026-12-26","text":"“미국은 또 다른 전쟁/침공으로 무법성을 반복하고 있다” — 프랑스24의 미 함정 보도 링크와 함께 올린 게시물.","url":"https://x.com/thomaspower4/status/2136787702548742277"}],"note":"확인된 진보 성향 반응은 의회 승인 없는 군사행동 반대, 봉쇄·군사 위협 비판이 중심이다. 쿠바 정권 교체를 지지하는 진보 성향 게시물은 확인되지 않음 — 미확인."},"right":{"label":"보수 성향 지지층·공개 게시물","items":[{"who":"빌 캐시디 미 상원의원(공화당)","source":"X (The Hill 인용)","date":"2026-12-25","text":"“선제 공격은 미국에 대한 임박한 위협이 없는 한 의회의 승인을 받아야 한다. 쿠바가 미국에 중대한 국가안보 위협이라는 주장을 하려는 노력은 전혀 없었다.” — 양당 의원들의 군사행동 비판을 전한 The Hill이 인용.","url":"https://x.com/SenBillCassidy/status/2136599473031889039"},{"who":"@TrumpAF2024","source":"X","date":"2026-12-26","text":"“산타가 쿠바 국민에게 뒤늦은 크리스마스 선물로 자유를 줄 수도 있겠다?? 트럼프와 루비오가 마음만 먹으면 가능한 일이다.” — 쿠바 정권 교체를 기대하는 게시물.","url":"https://x.com/TrumpAF2024/status/2136776845563736127"},{"who":"@RetiredPitBoss","source":"X","date":"2026-12-26","text":"“쿠바가 크리스마스에 자유를 얻기 직전인 것 같다… 크리스마스에 워싱턴과 하바나 간 긴장이 고조되는 가운데 미국이 플로리다와 쿠바 사이 3만5,000피트까지 군사 경고 공역을 설정할 준비를 하고 있다는 보도가 나왔다.” — 쿠바에 대한 군사 압박을 지지하는 게시물.","url":"https://x.com/RetiredPitBoss/status/2136722919933845971"},{"who":"@WilliamScott54","source":"X","date":"2026-12-26","text":"“트럼프와 루비오는 쿠바에서 원하는 어떤 작전이든 하기 위해 의회 승인이 필요 없다. 1962년 제정된 공법 87-733이 무력 사용을 포함해 필요한 모든 수단으로 막을 권한을 미국에 부여하고 있다.” — 의회 승인 불필요를 주장한 게시물.","url":"https://x.com/WilliamScott54/status/2136757954149839328"}],"note":"확인된 보수 성향 반응은 ‘쿠바의 자유’·정권 교체 기대와 의회 승인 불필요 주장이 있는 한편, 공화당 빌 캐시디 상원의원처럼 선제 공격은 의회 승인이 필요하고 쿠바가 임박한 위협이라는 설명이 없다는 신중론도 나와 견해가 갈린다."}},"also":[{"title":"트럼프, 트루스소셜 성탄 메시지서 이민·범죄 공세…‘노상강도·살인자 빼고 모두 메리 크리스마스’","detail":"트럼프 대통령은 12월 25일 트루스소셜에 “노상강도·살인자들을 제외한 모든 이에게 메리 크리스마스를”이라며 뉴욕·시카고·로스앤젤레스 등 민주당 지역의 범죄와 불법이민을 비판하고 대량 추방을 옹호했다. 그는 지난달 중간선거 참패에 대해 “나는 투표용지에 없었다”고 말하기도 했다.","source":"NBC뉴스·폭스뉴스·알자지라 (12월 25일)"},{"title":"중국, 미국의 AI 칩 수출규제 법안에 ‘단호한 대응’ 경고…‘공급망 대혼란’ 우려","detail":"중국 상무부는 12월 25일 성명에서 트럼프 대통령이 서명하겠다고 밝힌 AI 칩 수출규제 법안이 시행되면 ‘국제 공급망의 대규모 혼란’을 초래할 것이라며 “단호히 대응하겠다”고 경고했다. 법안은 의회 양원을 만장일치로 통과했으며, 트럼프 대통령은 서명하겠다고 밝혔다.","source":"BBC·로이터·AP (12월 25~26일)"},{"title":"카타이브 헤즈볼라, 쿠웨이트 미군기지 드론 공격 주장…쿠웨이트 ‘위험한 도발’","detail":"이라크의 친이란 무장단체 카타이브 헤즈볼라가 12월 24일 쿠웨이트의 미군기지에 드론 공격을 했다고 25일 주장했다. 쿠웨이트는 이라크 영토에서 발사된 드론 공격이라며 강력히 규탄했다. 이 단체가 공격을 주장한 것은 4월 이후 처음이다.","source":"로이터·AFP (12월 25일)"},{"title":"미 하원 군사위원장, ‘1조1,500억 달러 국방수권법’ 재논의 위해 28일 의회 복귀 촉구","detail":"마이크 로저스 하원 군사위원장(공화·앨라배마)은 이란 전쟁 제한 조항을 둘러싼 대립으로 하원(12월 16일 205-216)과 상원(12월 20일 56-42)에서 잇달아 부결된 1조1,500억 달러 규모 국방수권법(NDAA)을 다시 처리하자며 12월 28일 의회 복귀를 촉구했다.","source":"AP (12월 26일)"},{"title":"러·우크라 ‘크리스마스 휴전’ 25일 만료…양측 위반 주장, 추가 휴전 2차례 예정","detail":"트럼프 대통령의 12월 11일 중재로 성사된 이틀간의 크리스마스 휴전이 12월 25일 만료됐다. 양측은 서로 휴전 위반을 주장했고, 새해와 정교회 크리스마스에 맞춰 두 차례 더 휴전이 예정돼 있다.","source":"아나돌루 (12월 26일)"}],"links":[{"outlet":"ABC News","title":"US warship spotted headed for Cuba","url":"https://abcnews.com/International/us-warship-spotted-headed-cuba/story?id=139182986"},{"outlet":"The Washington Post","title":"Trump has spent two years weakening Cuba's government. Now what?","url":"https://www.washingtonpost.com/national-security/2026/12/25/trump-has-spent-two-years-weakening-cubas-government-now-what/"},{"outlet":"NBC News","title":"Trump says ‘we’ll figure out’ over the next few weeks whether to take military action against Cuba","url":"https://www.nbcnews.com/politics/donald-trump/trump-decide-military-action-cuba-weapons-rcna616313"},{"outlet":"Fox News","title":"Cuba braces for possible US military strike with air-raid drills, school exercises","url":"https://www.foxnews.com/world/cuba-braces-possible-us-military-strike-air-raid-drills-school-exercises"},{"outlet":"New York Post","title":"US warship spotted off Cuba over Christmas amid potential military strike","url":"https://nypost.com/2026/12/25/world-news/us-warship-spotted-off-cuba-over-christmas-amid-potential-military-strike/"},{"outlet":"Washington Examiner","title":"Trump plans to ‘figure out’ need for military action against Cuba over next few weeks","url":"https://www.washingtonexaminer.com/policy/defense/4844511/trump-plans-figure-out-need-military-action-cuba-next-few-weeks/"},{"outlet":"National Review","title":"The Risks of Trump Pursuing Military Regime Change in Cuba","url":"https://www.nationalreview.com/article/think-twice-about-cuba1"},{"outlet":"The Hill","title":"US Navy warship spotted off the coast of Cuba","url":"https://thehill.com/policy/defense/6302499-us-navy-warship-spotted-cuba/"},{"outlet":"Al Jazeera","title":"US warship spotted off Cuban coast as fears of a strike grow","url":"https://www.aljazeera.com/news/2026/12/26/us-warship-spotted-off-cuban-coast-as-fears-of-strike-grow"},{"outlet":"Reuters","title":"US warship spotted off Cuba as fears of military strike mount","url":"https://www.reuters.com/world/americas/us-warship-spotted-off-cuba-fears-military-strike-mount-2026-12-26/"},{"outlet":"NBC News","title":"Trump posts Christmas message focused on crime, immigration and the midterm elections","url":"https://www.nbcnews.com/politics/donald-trump/president-posts-christmas-message-focused-crime-immigration-midterms-rcna616410"},{"outlet":"Fox News","title":"Trump Christmas message excludes ‘sickos’ who rob, murder, kill innocents","url":"https://www.foxnews.com/politics/trump-says-america-is-great-again-calling-out-blue-state-crime-christmas-post"},{"outlet":"BBC","title":"China warns of global economic chaos over US chip law","url":"https://www.bbc.com/news/articles/c9x22ny8pjpno"},{"outlet":"Reuters (via Investing.com)","title":"Iran-backed Iraq militia says it attacked US base in Kuwait","url":"https://www.investing.com/news/commodities-news/iranbacked-iraq-militia-says-it-attacked-us-base-in-kuwait-5104115"},{"outlet":"AP (Alabama Public Radio)","title":"Alabama U.S. House member tries to rally Congress to pass the Pentagon budget","url":"https://www.apr.org/news/2026-12-26/alabama-u-s-house-member-tries-to-rally-congress-to-pass-the-pentagon-budget"},{"outlet":"Anadolu Agency","title":"Morning Briefing: Dec. 26, 2026","url":"https://www.aa.com.tr/en/world/morning-briefing-dec-26-2026/4171471"}]},"en":{"headline":"U.S. warship spotted off Cuba as Trump weighs military action — FAA reroutes South Florida flights citing ‘special operations’","summary":"Reuters and ABC News reported that passengers aboard the cruise ship MS Volendam filmed the U.S. Navy expeditionary sea base USS Hershel “Woody” Williams about 12 km off Playa Covarrubias on Cuba’s northern coast on Dec. 24, and Reuters verified the video. U.S. Southern Command said it is conducting maritime and amphibious training in the Caribbean, including near the U.S. naval base at Guantánamo Bay, while President Trump told NBC News on Dec. 24 that “we’ll figure it out” over the next couple of weeks whether military action against Cuba is necessary. The FAA has rerouted some international arrivals to South Florida, including Miami International Airport, until 9 p.m. ET Saturday citing “special operations” (no official link to Cuba has been confirmed); Cuba has stepped up its defense preparations and Trinidad and Tobago withdrew its diplomats from Havana on Dec. 25.","keyPoints":["Dec. 24: cruise passengers filmed the USS Hershel “Woody” Williams, an expeditionary sea base, 12 km off Playa Covarrubias, Cuba — Reuters verified the footage; U.S. Southern Command described maritime and amphibious training near Guantánamo Bay (Reuters, ABC News, Dec. 25–26)","Trump told NBC News on Dec. 24 he would decide “over the next couple of weeks” whether military action against Cuba is needed; Cuban President Miguel Díaz-Canel said the island would become “a living hell on earth for any invader” (NBC News, AFP, Dec. 24–26)","The FAA rerouted some international arrivals to Miami International Airport and Homestead Air Reserve Base until 9 p.m. ET Dec. 26, citing “special operations”; the notice does not mention Cuba (FAA advisory, Al Jazeera, Dec. 26)"],"left":{"label":"Left / progressive coverage","outlets":[{"name":"ABC News","date":"2026-12-25","headline":"US warship spotted headed for Cuba","point":"ABC News (Dec. 25, 10:34 p.m.) reported that the USS Hershel “Woody” Williams was filmed from a cruise ship on Dec. 24 and that U.S. Southern Command described “maritime and amphibious training events” in the Caribbean near Guantánamo Bay. Two U.S. officials told ABC that senior Pentagon officials met last week to review and update plans for a potential military operation targeting Cuba.","url":"https://abcnews.com/International/us-warship-spotted-headed-cuba/story?id=139182986"},{"name":"The Washington Post","date":"2026-12-25","headline":"Trump has spent two years weakening Cuba's government. Now what?","point":"The Washington Post (Dec. 25) reported that the administration is ramping up pressure on Cuba but has yet to decide what it wants from a new government there, or how and when it plans to get it — citing offers of safe exile for top Cuban officials, additional troops at Guantánamo Bay, Pentagon discussions of a possible intervention and an ever-tightening economic squeeze.","url":"https://www.washingtonpost.com/national-security/2026/12/25/trump-has-spent-two-years-weakening-cubas-government-now-what/"},{"name":"NBC News","date":"2026-12-24","headline":"Trump says ‘we’ll figure out’ over the next few weeks whether to take military action against Cuba","point":"NBC News (Dec. 24) reported Trump’s phone-interview remarks that his administration would review whether military action is needed and “figure it out” within a few weeks, noting that the president and his top aides have escalated their rhetoric about a potential military incursion into Cuba in recent weeks.","url":"https://www.nbcnews.com/politics/donald-trump/trump-decide-military-action-cuba-weapons-rcna616313"}],"note":"Left-leaning coverage paired the facts of the sighting with scrutiny of an expanding pressure campaign that has not publicly defined its objective or exit, congressional authorization, and the humanitarian impact on the island."},"right":{"label":"Right / conservative coverage","outlets":[{"name":"Fox News","date":"2026-12-25","headline":"Cuba braces for possible US military strike with air-raid drills, school exercises","point":"Fox News (Dec. 25, 8:09 p.m. EST) reported that Cuba is stepping up military preparations for a possible U.S. strike — air-raid drills, school duck-and-cover exercises and nationwide troop deployments — citing CiberCuba and The Wall Street Journal. U.S. officials previously told Fox News that personnel moved to Guantánamo Bay for training as part of a broader pressure campaign aimed at pushing Cuba’s leadership out of power.","url":"https://www.foxnews.com/world/cuba-braces-possible-us-military-strike-air-raid-drills-school-exercises"},{"name":"New York Post","date":"2026-12-25","headline":"US warship spotted off Cuba over Christmas amid potential military strike","point":"The New York Post (Dec. 25, 10:33 p.m. ET, Reuters) reported that cruise passengers filmed the warship and that ship-tracking data confirmed its position. It noted that the Trump administration has repeatedly hinted at a possible invasion but has offered no public blueprint for governing Cuba if it succeeds.","url":"https://nypost.com/2026/12/25/world-news/us-warship-spotted-off-cuba-over-christmas-amid-potential-military-strike/"},{"name":"Washington Examiner","date":"2026-12-24","headline":"Trump plans to ‘figure out’ need for military action against Cuba over next few weeks","point":"The Washington Examiner (Dec. 24) reported Trump’s NBC remarks that “over the next couple of weeks we’ll figure it out.” A separate Dec. 24 opinion piece, “Burned by Iran, Trump still likely to attack Cuba,” argued that the Marine deployment to Guantánamo Bay is designed to pressure Cuba’s communist regime into political and economic reform.","url":"https://www.washingtonexaminer.com/policy/defense/4844511/trump-plans-figure-out-need-military-action-cuba-next-few-weeks/"}],"note":"Right-leaning coverage was mainly factual reporting on Cuba’s military preparations and the administration’s pressure campaign, with some commentary supporting the push for change. National Review’s Dec. 24 editorial, “Think Twice About Cuba,” warned of the risks of military intervention — showing that conservative opinion is split."},"reactions":{"left":{"label":"Progressive-leaning reactions","items":[{"who":"Rep. Pramila Jayapal (D-Wash.)","source":"X (quoted by The Hill)","date":"2026-12-25","text":"“Cuba poses no imminent threat to the U.S. Military action in Cuba without congressional approval is unconstitutional. No more forever wars.” — posted in response to Reuters’ report on the warship sighting.","url":"https://x.com/RepJayapal/status/2136660556018864193"},{"who":"@niehaus_carl","source":"X","date":"2026-12-26","text":"“I condemn, in the strongest and most uncompromising terms possible, the criminal blockade, military intimidation and resource plunder being waged by Donald Trump, Marco Rubio and the United States of America against the sovereign Republic of Cuba. This is not diplomacy. It is calculated economic warfare.”","url":"https://x.com/niehaus_carl/status/2136734573283164181"},{"who":"@Akidnamedryan4","source":"X","date":"2026-12-26","text":"“Only Americans largely cheering for an invasion of Cuba are the wealthy republican elite and ancestral Cubans... What does it say about a ‘democracy’ when 5% could potentially convince the president to launch a war.”","url":"https://x.com/Akidnamedryan4/status/2136792059121922465"},{"who":"@thomaspower4","source":"X","date":"2026-12-26","text":"“America repeats its Lawlessness with another War/Invasion” — posted with a link to France 24’s report on the warship.","url":"https://x.com/thomaspower4/status/2136787702548742277"}],"note":"Verified progressive-leaning reactions centered on opposing military action without congressional approval and criticizing the blockade and military threats. No progressive-leaning posts supporting regime change in Cuba were identified — unconfirmed."},"right":{"label":"Conservative-leaning reactions","items":[{"who":"Sen. Bill Cassidy (R-La.)","source":"X (quoted by The Hill)","date":"2026-12-25","text":"“A preemptive attack on Cuba should be approved by Congress unless there is an imminent threat to the United States. There has been zero effort to make the case that Cuba represents a significant national security risk to the U.S.”","url":"https://x.com/SenBillCassidy/status/2136599473031889039"},{"who":"@TrumpAF2024","source":"X","date":"2026-12-26","text":"“Could Santa be giving the people of Cuba freedom for a belated Christmas gift?? It could be if Trump and Rubio have anything to say about it.”","url":"https://x.com/TrumpAF2024/status/2136776845563736127"},{"who":"@RetiredPitBoss","source":"X","date":"2026-12-26","text":"“It sounds like Cuba is about to get FREEDOM for Christmas... Tensions between Washington and Havana are escalating on Christmas Day as the United States prepares to activate military warning airspace extending up to 35,000 feet between Florida and Cuba...”","url":"https://x.com/RetiredPitBoss/status/2136722919933845971"},{"who":"@WilliamScott54","source":"X","date":"2026-12-26","text":"“No, Trump & Rubio do not need Congressional approval to do any operation they want in Cuba. We have a policy statement of national determination from 1962 on the books that is called Public Law 87-733. It states that the USA is authorized to prevent, by whatever means necessary, including the use of arms...”","url":"https://x.com/WilliamScott54/status/2136757954149839328"}],"note":"Verified conservative-leaning reactions split between hopes for ‘freedom’ and regime change (and arguments that congressional approval is not needed) and a cautionary view from Republican Sen. Bill Cassidy that a preemptive attack needs Congress’s approval and that no case has been made that Cuba is an imminent threat."}},"also":[{"title":"Trump’s Christmas message targets immigration and crime: ‘Merry Christmas to everyone, except…’","detail":"On Dec. 25 Trump posted a lengthy Truth Social message wishing “MERRY CHRISTMAS TO EVERYONE, except for those who rob, murder, and kill innocent people,” criticizing Democratic-led New York, Chicago and Los Angeles and defending mass deportations. He also said Republicans would have fared better in last month’s midterms “if I was on the Ballot.”","source":"NBC News, Fox News, Al Jazeera (Dec. 25, 2026)"},{"title":"China vows ‘resolute countermeasures’ against U.S. AI chip export bill","detail":"China’s Commerce Ministry said on Dec. 25 that the bill Trump says he will sign would trigger “massive disruption and chaos in international supply chains” and vowed “resolute countermeasures.” The bill passed both chambers unanimously.","source":"BBC, Reuters, AP (Dec. 25–26, 2026)"},{"title":"Kataib Hezbollah claims drone attack on U.S. base in Kuwait","detail":"The Iran-backed Iraqi militia claimed on Dec. 25 it attacked a U.S. base in Kuwait the previous day in retaliation for a strike in southern Iraq. Kuwait condemned the “dangerous escalation.” It was the group’s first claimed attack since April.","source":"Reuters, AFP (Dec. 25, 2026)"},{"title":"House Armed Services chair urges Congress to return Monday for stalled $1.15T defense bill","detail":"Rep. Mike Rogers (R-Ala.) is pushing lawmakers to return Dec. 28 to reconsider the National Defense Authorization Act after the House rejected it 205–216 on Dec. 16 and the Senate 56–42 on Dec. 20 over Democrats’ push to restrict offensive operations against Iran.","source":"AP (Dec. 26, 2026)"},{"title":"Russia-Ukraine Christmas ceasefire expires; two more truces scheduled","detail":"The two-day truce brokered after Trump’s Dec. 11 calls with the Russian and Ukrainian presidents expired Dec. 25, with both sides accusing each other of repeated violations. Further truces are set for New Year’s and Orthodox Christmas.","source":"Anadolu Agency (Dec. 26, 2026)"}],"links":[{"outlet":"ABC News","title":"US warship spotted headed for Cuba","url":"https://abcnews.com/International/us-warship-spotted-headed-cuba/story?id=139182986"},{"outlet":"The Washington Post","title":"Trump has spent two years weakening Cuba's government. Now what?","url":"https://www.washingtonpost.com/national-security/2026/12/25/trump-has-spent-two-years-weakening-cubas-government-now-what/"},{"outlet":"NBC News","title":"Trump says ‘we’ll figure out’ over the next few weeks whether to take military action against Cuba","url":"https://www.nbcnews.com/politics/donald-trump/trump-decide-military-action-cuba-weapons-rcna616313"},{"outlet":"Fox News","title":"Cuba braces for possible US military strike with air-raid drills, school exercises","url":"https://www.foxnews.com/world/cuba-braces-possible-us-military-strike-air-raid-drills-school-exercises"},{"outlet":"New York Post","title":"US warship spotted off Cuba over Christmas amid potential military strike","url":"https://nypost.com/2026/12/25/world-news/us-warship-spotted-off-cuba-over-christmas-amid-potential-military-strike/"},{"outlet":"Washington Examiner","title":"Trump plans to ‘figure out’ need for military action against Cuba over next few weeks","url":"https://www.washingtonexaminer.com/policy/defense/4844511/trump-plans-figure-out-need-military-action-cuba-next-few-weeks/"},{"outlet":"National Review","title":"The Risks of Trump Pursuing Military Regime Change in Cuba","url":"https://www.nationalreview.com/article/think-twice-about-cuba1"},{"outlet":"The Hill","title":"US Navy warship spotted off the coast of Cuba","url":"https://thehill.com/policy/defense/6302499-us-navy-warship-spotted-cuba/"},{"outlet":"Al Jazeera","title":"US warship spotted off Cuban coast as fears of a strike grow","url":"https://www.aljazeera.com/news/2026/12/26/us-warship-spotted-off-cuban-coast-as-fears-of-strike-grow"},{"outlet":"Reuters","title":"US warship spotted off Cuba as fears of military strike mount","url":"https://www.reuters.com/world/americas/us-warship-spotted-off-cuba-fears-military-strike-mount-2026-12-26/"},{"outlet":"NBC News","title":"Trump posts Christmas message focused on crime, immigration and the midterm elections","url":"https://www.nbcnews.com/politics/donald-trump/president-posts-christmas-message-focused-crime-immigration-midterms-rcna616410"},{"outlet":"Fox News","title":"Trump Christmas message excludes ‘sickos’ who rob, murder, kill innocents","url":"https://www.foxnews.com/politics/trump-says-america-is-great-again-calling-out-blue-state-crime-christmas-post"},{"outlet":"BBC","title":"China warns of global economic chaos over US chip law","url":"https://www.bbc.com/news/articles/c9x22ny8pjpno"},{"outlet":"Reuters (via Investing.com)","title":"Iran-backed Iraq militia says it attacked US base in Kuwait","url":"https://www.investing.com/news/commodities-news/iranbacked-iraq-militia-says-it-attacked-us-base-in-kuwait-5104115"},{"outlet":"AP (Alabama Public Radio)","title":"Alabama U.S. House member tries to rally Congress to pass the Pentagon budget","url":"https://www.apr.org/news/2026-12-26/alabama-u-s-house-member-tries-to-rally-congress-to-pass-the-pentagon-budget"},{"outlet":"Anadolu Agency","title":"Morning Briefing: Dec. 26, 2026","url":"https://www.aa.com.tr/en/world/morning-briefing-dec-26-2026/4171471"}]}}}};
  var FALLBACK_DEFAULT_DATE = '2026-12-24';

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
