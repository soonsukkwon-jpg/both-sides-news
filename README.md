# 양쪽 시선 뉴스 — Web Edition (Both Sides News)

좌우 언론의 보도와 지지층 반응을 나란히 보여주는 **독립 실행형 정적 웹 페이지**입니다.
빌드 단계가 없고, GitHub Pages가 `main` 브랜치 루트(`/`)를 그대로 서빙합니다.

- 라이브 사이트: https://soonsukkwon-jpg.github.io/both-sides-news/
- 저장소: https://github.com/soonsukkwon-jpg/both-sides-news
- 배포 브랜치: `gh-pages` (배포 미러) · 원본 소스: `main`

---

## 1. 무엇을 제공하나요?

| 기능 | 내용 |
| --- | --- |
| 3개 탭 | 🇰🇷 **이재명 대통령** · 🇺🇸 **트럼프 대통령**(`한글 \| EN` 즉시 전환) · 🔍 **키워드·링크 분석** |
| 미리 실린 에디션 | 2026-12-22 검증 에디션을 `data/editions.json`으로 불러오고, `app.js`에도 인라인 폴백으로 내장 (네트워크/파일 프로토콜에서도 동일하게 동작) |
| 날짜 선택 | `◀ 2026-12-22 ▶` — `data/editions.json`에 날짜를 추가하면 자동으로 선택 가능 |
| 출처 표기 | 모든 매체·반응 항목에 매체명·날짜를 표기하고, 기사 링크는 새 탭으로 열리는 클릭 가능한 외부 링크(`target="_blank" rel="noopener noreferrer"`) |
| AI 설정 (BYOK) | 방문자가 **자신의 Google Gemini 또는 OpenAI API 키**를 직접 연결해 실시간 양쪽 분석 실행 |
| 키 없는 사용 | `📋 질문 복사 + ChatGPT 열기` / `📋 질문 복사 + Gemini 열기` — 중립 프롬프트를 클립보드에 복사하고 해당 AI를 새 탭에서 엽니다 |
| 내 브라우저 저장 | 분석 기록·업데이트·설정은 방문자의 `localStorage`에만 저장 |

## 2. 파일 구성

```
index.html            페이지 마크업 (외부 스크립트·스타일 없음)
styles.css            Warm Paper 테마 (#F7F6F2 / #FFFFFF / #111318, 좌 #2563EB · 우 #B91C1C), 다크 모드 포함
app.js                렌더링 + BYOK AI 호출 + localStorage 저장 (인라인 폴백 에디션 포함)
data/editions.json    날짜별 에디션 데이터 {"defaultDate","editions":{"YYYY-MM-DD": {...}}}
.nojekyll             GitHub Pages에서 Jekyll 처리 없이 정적 파일을 그대로 서빙
README.md             이 문서
```

## 3. GitHub Pages 동작 방식

1. 이 저장소의 **`gh-pages` 브랜치 루트(`/`)** 에 `index.html`이 있습니다. `main`은 원본 소스 브랜치이고, `gh-pages`는 배포 미러입니다(현재 두 브랜치는 같은 커밋).
2. 저장소 **Settings → Pages → Build and deployment**: Deploy from a branch → `gh-pages` / `/` 로 설정되어 있습니다(빈 저장소에 `gh-pages` 브랜치를 처음 푸시할 때 GitHub Pages가 자동으로 켜졌습니다).
3. GitHub Pages는 정적 파일을 HTTPS로 전 세계 CDN에서 서빙합니다. **서버 코드·데이터베이스·백엔드가 없습니다.**
4. 사이트를 갱신할 때는 `main`을 수정·커밋한 뒤 두 브랜치를 함께 푸시합니다:
   ```bash
   git push origin main
   git push origin main:gh-pages
   ```
   (Settings → Pages에서 배포 브랜치를 `main` / `/`로 바꾸면 `main`만 푸시해도 됩니다.)
5. `data/editions.json`은 페이지가 `fetch('data/editions.json')`로 읽고, 실패하면 `app.js`의 인라인 폴백을 사용합니다.
6. `.nojekyll`이 있어 Jekyll 처리 없이 정적 파일을 그대로 서빙합니다.

### 날짜 추가하기

`data/editions.json`의 `editions` 객체에 새 날짜 키를 추가하면 날짜 선택기(`◀ ▶`)에 자동으로 나타납니다.

```json
{
  "defaultDate": "2026-12-22",
  "editions": {
    "2026-12-22": { "date": "2026-12-22", "kr": { }, "us": { "ko": { }, "en": { } } }
  }
}
```

에디션 스키마: `headline`, `summary`, `keyPoints[]`, `left{label,outlets[]}` · `right{label,outlets[],note?}`,
`reactions{left{label,items[]}, right{label,items[]}}`, `also[]`, `links[]`.
(`outlets[]`: `{name,date,headline?,point,url?}`, `items[]`: `{who,source,date,text,url?}`, `also[]`: `{title,detail,source}`, `links[]`: `{outlet,title,url}`)

## 4. BYOK: 내 API 키로 실시간 양쪽 분석

### 왜 BYOK인가요?

이 페이지는 정적 사이트라서 서버가 없고, **ChatGPT · Gemini · Pickle 같은 AI 앱의 소비자용 웹 구독 로그인은 외부 웹사이트에 노출되지 않습니다.**
그래서 여기서는 방문자가 직접 발급받은 **API 키**를 브라우저에 입력해 호출합니다.

### 설정 방법

1. 페이지 오른쪽 위 **⚙️ AI 설정** 클릭.
2. 제공자 선택:
   - **Google Gemini (기본)** — 모델 `gemini-2.5-flash`, **Google Search 그라운딩** 옵션 켜짐(최신 기사 검색). 키 발급: Google AI Studio (`aistudio.google.com/apikey`).
   - **OpenAI** — 모델 `gpt-4o-mini` (Chat Completions API). 키 발급: `platform.openai.com/api-keys`. 이 페이지는 OpenAI 호출 시 웹 검색 도구를 함께 보낼 수 없어 **실시간 웹 브라우징이 제한**되며, 모델이 아는 범위 밖의 오늘 기사·반응은 `미확인`으로 표시될 수 있습니다.
3. **테스트 연결**로 키·모델이 동작하는지 확인(요청 한도 절약을 위해 짧은 JSON 응답만 요청).
4. **저장** 후 **🔍 양쪽 분석 실행** 또는 각 기사 상단의 **🔄 최신 반응 업데이트**를 누르면 선택한 제공자로 요청이 나갑니다.
5. **키 삭제**를 누르면 이 브라우저에 저장된 API 키가 즉시 지워집니다.

### 키는 어디에 저장되나요?

- 오직 방문자의 브라우저 `localStorage` 키 **`bsn_web_ai_config`** 에만 저장됩니다.
- **이 페이지 운영자나 제3자 서버로는 전송되지 않습니다.** AI 호출은 방문자의 브라우저에서 선택한 제공자 엔드포인트로 **직접** 전송됩니다.
  - Gemini: `https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
  - OpenAI: `https://api.openai.com/v1/chat/completions`
- 브라우저에서 API를 직접 호출하므로, 방문자의 요청은 해당 제공자의 CORS 허용 정책(둘 다 지원)에 따라 나갑니다.
- 같은 브라우저·프로필을 쓰는 사람은 DevTools/네트워크 탭에서 요청을 볼 수 있으니 **공용 컴퓨터에서는 키를 입력하지 마세요.** 회사·학교 네트워크에서 차단된다면 브라우저 콘솔에 CORS/네트워크 오류가 표시되고, 페이지는 “브라우저에서 … 연결하지 못했습니다”라는 안내를 보여줍니다.
- API 사용료는 방문자의 제공자 계정에 청구됩니다(무료 등급/유료 등급은 제공자 정책에 따름).

### 저장되는 localStorage 키

| 키 | 내용 |
| --- | --- |
| `bsn_web_ai_config` | `{provider, geminiKey, geminiModel, geminiSearch, openaiKey, openaiModel}` — 방문자의 API 설정 |
| `bsn_web_lookups_v1` | 저장된 키워드·링크 분석 배열 (`{id, kind, query, title, date, updatedAt, ko, en}`) |
| `bsn_web_day.<YYYY-MM-DD>` | `업데이트`로 받은 에디션 덮어쓰기 (`{date, kr?, us?}`) |
| `bsn_web_lang` | `ko` 또는 `en` |
| `bsn_web_tab` | `kr` · `us` · `lookup` |

### 중립 · 출처 프롬프트

모든 AI 요청에는 다음을 명시하는 시스템 프롬프트가 붙습니다:
- 어느 쪽 편도 들지 말 것, 모든 주장·수치·인용에 매체명과 날짜를 붙일 것
- 확인할 수 없는 내용은 `미확인`, 기사 제목·인용·수치·URL을 지어내지 말 것
- 사실 보도와 여론 반응을 구분할 것
- **JSON만** 출력 (스키마 지정)
- 한국 이슈는 한국어, 미국·국제 이슈는 `ko` + `en`

### 키 없이 쓰기 (Zero-Key Fallback)

- 키워드·링크 분석 탭과 각 기사의 `🔄 최신 반응 업데이트` 패널에는 **📋 질문 복사 + ChatGPT 열기** / **📋 질문 복사 + Gemini 열기** 버튼이 있습니다.
- 누르면 현재 키워드/URL/헤드라인과 중립 규칙·JSON 스키마가 채워진 질문을 클립보드에 복사하고 `chatgpt.com` 또는 `gemini.google.com/app`을 새 탭으로 엽니다. 붙여넣고 전송하면 됩니다.

## 5. 프라이버시 · 보안 원칙

- 이 저장소와 페이지에는 **개인정보(이름·이메일·전화번호·가족 정보)와 하드코딩된 API 키가 없습니다.**
- 페이지는 외부 스크립트·분석 도구·트래커를 로드하지 않습니다. (Google Fonts 등 외부 리소스도 쓰지 않습니다.)
- 서버가 없으므로 방문자의 입력·분석 기록을 운영자가 수집하지 않습니다.
- AI가 생성한 요약은 부정확할 수 있으므로, 중요한 내용은 각 항목의 원문 기사 링크에서 확인하세요.

## 6. 중립 고지 · 출처

- 이 페이지는 진보·좌파와 보수·우파 언론의 보도를 나란히 비교하기 위한 도구이며, **특정 정당·정치인·진영을 지지하거나 반대하지 않습니다.**
- 모든 보도·반응 요약에는 출처(매체명·날짜)를 표기하고, 확인되지 않은 내용은 `미확인`으로 표시합니다.
- 기사 제목·인용의 저작권은 원 언론사에 있으며, 링크는 각 언론사 원문으로 연결됩니다.

## 7. English summary

**Both Sides News (Web Edition)** is a dependency-free static site hosted on GitHub Pages.
It shows progressive/left vs. conservative/right coverage and supporter reactions side by side for
(i) South Korea's President Lee Jae-myung, (ii) U.S. President Donald Trump (with an instant `한글 | EN` toggle),
and (iii) any keyword or news URL.

- **BYOK**: visitors connect their own Google Gemini (default `gemini-2.5-flash`, optional Google Search grounding) or OpenAI (`gpt-4o-mini`) API key. The key is stored **only** in the visitor's `localStorage` (`bsn_web_ai_config`) and is sent **only** to the chosen provider's API endpoint from the visitor's browser — never to any server of this site.
- **Zero-key**: one-tap "copy neutral prompt + open ChatGPT / Gemini" buttons.
- API keys and analysis stay in the visitor's browser; clearing site data removes them. Consumer subscription logins for ChatGPT / Gemini / Pickle are not exposed to external websites, which is why BYOK or the copy-prompt flow is used.
- **Neutrality**: prompts require outlet names and dates for every claim, mark unverifiable items as "미확인", forbid invented quotes/URLs, and never take sides. AI output may still contain errors — verify at the linked original articles.
- No personal information, no hardcoded API keys, no trackers, no external assets.
