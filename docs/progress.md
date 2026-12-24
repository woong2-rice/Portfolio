# 진행 기록 (미구현 항목 정리)

브랜치: `claude/portfolio-roadmap-fixes` (main 병합은 웅 확인 후)
대상: 미구현 정리 문서(2026-12-14)의 포트폴리오 항목 3개. 재시작하면 여기서 끝난 항목은 건너뛰기.

| # | 항목 | 상태 |
|---|---|---|
| 1 | '재능은 애매하지 않다' 로드맵이 낡음 | 끝 |
| 2 | 검색 인증 값 google·naver 빈칸 | 질문으로 넘김 |
| 3 | 다른 작품들 로드맵의 진행·예정 항목 | 범위 밖, 질문으로 넘김 |
| - | 뮤즈용 안내 문서 `docs/muse-brief.md` | 끝 |

## 1. '재능은 애매하지 않다' 로드맵 (끝, 2026-12-16)

`data/projects.ts`의 same-age 로드맵만 고침. 근거는 `woong2-rice/potential` 저장소 main(2026-12-16 기준)을 직접 읽어 확인.

- v1.1 인물 늘리기: doing → done. 글을 "1,000명 넘게" → "5만 명 넘게"로. 사이트 데이터 `public/data/meta.json`의 people 값이 50,684명.
- v1.2 이미지·영상: next → done. `src/components/PersonMedia.tsx`에 위키미디어 사진, 유튜브(nocookie), 스포티파이 임베드가 있음. 글을 "작품 이미지" → "인물 사진과 영상·음악"으로(README 기준 앨범·책 표지는 화면에 띄우지 않아서).
- v2.0 생일 비교: next → done. `src/pages/Home.tsx`에 생일 입력과 날수 계산이 있음.
- 새로 추가: v2.1 밈이 된 장면 더 모으기(doing), v2.2 한국 인물 더 담기(next). potential의 `PLAN.md`에서 "지금 하는 일: 밈·바이럴 사례", "다음 2: 국내 인물 보강"을 옮긴 것.

우려
- 정리 문서는 "6만 명 넘음"이라고 했지만, 6만(67,524명)은 위키데이터에서 모은 수이고 사이트에 실린 수는 50,684명이라 "5만 명 넘게"로 적음.
- v2.1, v2.2 버전 번호는 실제 앱 버전이 아니라 로드맵 순서를 이어 붙인 것(기존 v1.1·v1.2·v2.0도 같은 방식). potential의 package.json 버전은 0.1.0.
- 빌드 확인: 패키지 설치는 웅 확인이 필요한 일이라 `npm install`/`npm run build`는 돌리지 않음. 바꾼 파일은 TypeScript 문법 검사만 통과.

## 2. 검색 인증 값 google·naver 빈칸 (질문으로 넘김, 2026-12-16)

- 인증 값은 웅님 계정(구글 서치 콘솔, 네이버 서치어드바이저)에서만 받을 수 있어서 코드로 채울 수 없음. 임시 값도 넣지 않음.
- `public/`에 두 곳의 인증 HTML 파일이 이미 있어서, 그 방식으로 등록이 끝났다면 빈칸은 문제가 아님. `lib/seo.ts`는 값이 비면 태그를 넣지 않게 되어 있어 지금 상태로도 오류는 없음.
- `docs/questions.md` 1번에 질문으로 적음. 코드 변경 없음.

## 3. 다른 작품들 로드맵의 진행·예정 항목 (범위 밖, 질문으로 넘김, 2026-12-16)

- 정리 문서가 이 항목을 "각 작품 저장소의 일"(크기: 대)로 분류함. 로드맵에 적힌 기능은 각 작품 저장소에서 만드는 것이라 포트폴리오 저장소에서 구현할 것이 없음.
- 포트폴리오 쪽에서 할 수 있는 일은 로드맵 글을 실제 상태와 맞추는 것뿐인데, 항목 1과 달리 문서가 낡았다고 짚은 근거가 없고 여섯 작품 저장소를 모두 읽어야 해서 웅님 확인 후로 미룸. `docs/questions.md` 2번.
- 코드 변경 없음.

## 뮤즈용 안내 문서 (끝, 2026-12-16)

- `docs/muse-brief.md`: 사이트가 하는 일, 화면 구성, 작품 7개와 고유 색, 컨셉, 전체 무드, 그림이 쓰이는 곳. 그림·스타일 시안은 만들지 않음.
- 발견: `README.md` 첫 줄의 "작품 다섯 개"가 지금 7개와 다름. 고치지 않고 기록만 함.

---

# 진행 기록 (다른 작품 로드맵 점검, 2026-12-17~)

브랜치: `claude/portfolio-roadmap-others` (main 병합은 웅 확인 후)
기준: `claude/portfolio-roadmap-fixes`는 이미 main에 병합돼 있어서(병합 커밋 cea8f82), 그보다 앞선 main(5c4c6e9)에서 갈라 만듦. roadmap-fixes의 문서·변경은 모두 들어 있음.
판단 기준: 각 작품 저장소의 main. main에 병합되지 않은 브랜치 기능은 '완료'로 치지 않음. 확인 못 한 항목은 바꾸지 않고 여기 적음.
재시작하면 아래 표에서 '끝'인 작품은 건너뛰기.

| # | 작품 (data/projects.ts id) | 저장소 | 상태 |
|---|---|---|---|
| 0 | 질문 1 검색 인증 | - | 끝 (HTML 파일 두 개 확인, 값은 빈칸 유지) |
| 1 | 여행 기록장 (travel-log) | Travel-log | 끝 |
| 2 | Langsplit (langsplit) | langtrail | 끝 (바꿀 것 없음) |
| 3 | 운세주막 (unse-jumak) | 찾지 못함 | 확인 못 함 (바꾸지 않음) |
| 4 | 세계 어딘가의 나 (history-regression) | history-regression | 끝 |
| 5 | 삼국지 (sangokushi) | samguk-classic | 끝 |
| 6 | 다이아몬드 (diamond) | diamond-manager | 끝 |

## 1. 여행 기록장 (끝, 2026-12-17)

근거: `woong2-rice/Travel-log` main(20f5c90, 2026-12-17)의 README·`docs/progress.md`·코드.
- v2.0 '새 디자인과 여행 결산': doing → done. README '2026-12 업데이트 (v3)'에 새 디자인(흰 면, 알약 탭 바, 테마 6개)이 main에 있고, 결산 화면 `js/views/AnalyticsView.js`도 main에 있음.
- 새로 추가 v2.1 '비행과 탑승권 읽기, 기차·배 같은 다른 이동, 수첩' (done). README에 탑승권 바코드·애플 지갑 파일 읽기, 다른 이동수단, 수첩 탭이 있고 해당 파일(`js/lib/pkpass.js`, `js/views/FlightsView.js`, `NotebookView.js`)이 main에 있음. 미구현 브랜치(feature/unbuilt-items)의 기록도 main에 들어와 있음.
- '누구나 쓰는 앱으로 공개': v2.1 → v2.2로 번호만 밀고 next 그대로.

우려
- '누구나 쓰는 앱으로 공개'는 판단이 어려워 그대로 둠. 이메일 코드 로그인·SNS 로그인·회원 탈퇴·휴면 계정 정리, 구글·네이버·saaskr 인증 파일(12/17)이 있어 공개 준비 중으로 보이지만, 공개했다는 기록은 찾지 못함. 네이버 로그인과 개인정보 처리방침은 Travel-log 질문 목록에서 웅님 답 대기.
- v2.1처럼 버전 번호는 앱 버전이 아니라 로드맵 순서(기존 방식과 같음).

## 2. Langsplit (끝, 바꿀 것 없음, 2026-12-17)

근거: `woong2-rice/langtrail` main(34284eb, 2026-12-16)의 `LAUNCH.md`·`TODO.md`. 배포 주소 langsplit.pages.dev가 포트폴리오 url과 같음.
- v1.3 '새 이야기 계속 추가'(doing): 맞음. 웹에 대통령·벙커·학생회장편과 신입사원·여행·기장·유치원편이 공개돼 있고 계속 늘리는 중.
- v2.0 '음성과 플레이스토어 출시'(next): 맞음. Azure 음성 파일은 아직 만들지 않았고, 플레이스토어 출시 체크리스트는 모두 안 됨(개발자 계정부터).
- 상태 '테스트 공개 중'도 맞음(친구 공유용 웹 버전).
- 코드 변경 없음.

## 3. 운세주막 (확인 못 함, 바꾸지 않음, 2026-12-17)

- 이 작업 환경에서 볼 수 있는 woong2-rice 저장소 13개(munong-upload, sns-boost, underbody, portnote-jp-upload, woong2-rice.github.io, Travel-log, samguk-classic, langtrail, potential, Danjang-s, diamond-manager, Portfolio, history-regression) 가운데 운세주막 저장소가 없음. 배포 주소(unsejumak.pages.dev)도 이 환경에서 접속이 막혀 열어 보지 못함.
- 그래서 v2.1 '안 행수의 객주와 분야별 사주'(doing), v3.0 '앱으로 출시'(next), 'Closed beta' 표시는 그대로 둠.
- 다음에 할 일: 운세주막 저장소가 다른 계정이나 다른 이름에 있다면 그 저장소 main으로 같은 점검을 하면 됨. 질문 목록 3번에 적음.

## 4. 세계 어딘가의 나 (끝, 2026-12-17)

근거: `woong2-rice/history-regression` main(1e2d51f, 2026-12-16)의 README·`docs/progress.md`·`wrangler.jsonc`·코드.
- v1.2 '보유 자산 화면, 결산 등급과 노년 초상': doing → done. `js/ui.js`에 보유 자산 보기 창, 결산 등급(S~D), 노년 초상(`js/scene.js` portrait)이 main에 있음.
- 새로 추가 v1.3 '다른 사람과 견주는 순위와 결과마다 다른 공유 그림' (doing). 미구현 브랜치에서 만든 서버 코드(`functions/api/rank.js`, `functions/api/og.js`)가 main에 들어와 있지만, `wrangler.jsonc` 주석대로 지금 배포(Workers 정적 파일)에서는 functions가 돌지 않고, 켜는 일은 history-regression 질문 Q1(웅님 계정 설정) 대기라서 '진행 중'으로 둠.
- v2.0 '더 정교한 도트 그림과 나라별 소품'(next): 그대로. 도트 그림 고퀄화는 그쪽 진행표에서 '뮤즈 몫, 건너뜀'.

우려
- v1.3은 원래 로드맵에 없던 줄을 저장소 진행표에서 옮긴 것. 서버를 켜지 않기로 하면 빼야 함.

## 5. 삼국지 (끝, 2026-12-17)

근거: `woong2-rice/samguk-classic` main(910c54c)의 `games/classic/CLAUDE.md` '단계' 줄, `docs/review/` 단계별 보고, `docs/progress.md`, 코드.
- C1 '전략 턴'(doing → done), C2 '전쟁'(next → done). CLAUDE.md 단계 줄에 C1·C2 모두 '완료', 보고서 `docs/review/C1_보고.md`·`C2_보고.md`. 코드에 출진·전장·포로 화면(`Sortie.tsx`, `Battle.tsx`, `Captives.tsx`)이 있고 잠긴 명령(`LOCKED`)은 비어 있음.
- 새로 추가 'C3·C4 외교, 계략, 역사 이벤트와 밸런스'(done). 단계 줄과 `C3_보고.md`·`C4_보고.md` 기준.
- 1.0 '천하통일까지 완주': next → doing. '1.0 준비'(천하통일 엔딩 `Ending.tsx`, 난이도, 완주 검사)는 완료됐지만 단계 줄의 마지막 '→ 1.0'은 아직 완료 표시가 없고, 저장소 진행표에 '사람이 한 판 끝내 보기'가 웅님 몫으로 남아 있어서 '진행 중'으로 둠.
- 'II·III 군주제, 장수제'(next): 그대로. `games/`에 classic만 있음. 시리즈 안의 상태 표기(클래식 '개발 중', 군주제·장수제 '화면 설계 완료')도 맞음.

우려
- 1.0을 '완료'로 볼지(엔딩까지 기능은 다 있음)는 웅님 판단. 지금은 사람이 끝까지 해 본 기록이 없어서 '진행 중'.

## 6. 다이아몬드 (끝, 2026-12-17)

근거: `woong2-rice/diamond-manager` main(2a75bcb, 2026-12-16, 남은 기능 브랜치를 합친 커밋)의 `docs/progress.md`·`docs/개발기록.md`·코드.
- 새로 추가 v0.3 '저장과 불러오기, 포스트시즌, 국제대회, 새 시즌 넘기기'(done). 남은 기능 진행표에서 완료된 항목(게임 저장·불러오기·자동 저장, 포스트시즌·우천·더블헤더, 국제대회, 새 시즌 전환, 연봉조정·FA 협상 등)이 main 코드에 있음(`diamond/db/franchise_store.py`, `diamond/ui/franchise_save.py`, `diamond/ui/franchise.py`).
- '새 화면 설계와 다시 짓기': v0.3 → v0.4로 번호만 밀고 doing 그대로. 화면 디자인(목업) 적용은 그쪽 진행표에서 '뮤즈 담당'으로 아직 안 됨.
- v1.0 '첫 시즌을 끝까지 플레이'(next): 그대로. 창 없이 한 시즌을 끝까지 도는 검사(`m11_smoke.py`)는 있지만, 사람이 화면으로 한 시즌을 끝낸 기록은 없고 실측 데이터(그쪽 Q5·Q6, 웅님 PC 작업) 대기.

우려
- 상태 표기 '만드는 중'은 맞음. `data/projects.ts`의 '다이아몬드는 아직 만들 가능성이 낮아서 늘 맨 아래' 주석은 12월에 기능이 많이 들어온 지금과 결이 다르지만, 정렬은 웅님이 정한 것이라 건드리지 않음.

## 끝난 뒤 정리 (2026-12-17)

- 고친 작품 4개(여행 기록장, 세계 어딘가의 나, 삼국지, 다이아몬드). 상태를 바꾼 줄 5개(여행 v2.0, 세계 v1.2, 삼국지 C1·C2·1.0), 새로 넣은 줄 4개(여행 v2.1, 세계 v1.3, 삼국지 C3·C4, 다이아몬드 v0.3), 번호만 민 줄 2개(여행 '공개' v2.2, 다이아몬드 '화면' v0.4).
- 바꿀 것 없음: Langsplit. 확인 못 함: 운세주막(질문 3).
- 바꾼 파일은 `data/projects.ts`의 roadmap 배열뿐. 소개 글·기능 설명·상태 표기(statusLabel)·디자인은 건드리지 않음.
- 검사: `npm install`/`npm run build`는 돌리지 않음(패키지 설치는 웅 확인 필요). 대신 Node 22의 타입 지우기로 `data/projects.ts`를 읽어 문법 확인과 로드맵 목록 출력까지 함. 'C3·C4' 버전 글자는 기존 'II·III'과 길이가 비슷해 표의 버전 칸(4.5rem)에 들어갈 것으로 봄(화면으로는 못 봄).
- 여행 기록장은 이제 '진행 중' 줄이 없음(다 끝났고 다음은 '공개'만 남음). 화면은 진행 중 줄이 없어도 그려짐(state별 색만 다름).

## 2026-12-24 로드맵 다시 맞추기 (브랜치 `claude/roadmap-refresh-1224`, main 기준)
- `claude/portfolio-roadmap-others`(12/17)를 지금 main 위에 합침. 충돌 1곳(여행 기록장 로드맵): main은 v2.0 완료·v2.1 '누구나 쓰는 앱' 예정, 12/17 브랜치는 v2.1 비행·탑승권·다른 이동·수첩 완료 + v2.2 공개 예정 → 브랜치 쪽을 씀(탑승권·다른 이동은 12/14 Travel-log main에 들어감).
- 운세주막(질문 3): v2.1 완료, v3.0 진행 중으로.
- main 병합은 웅님 확인 뒤.
