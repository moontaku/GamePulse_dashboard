# GamePulse 대시보드 (합성 데이터)

**▶ 대시보드 바로 보기: https://moontaku.github.io/GamePulse_dashboard/**

가상 모바일 게임 ‘Project A’의 합성 데이터로, 가상 업데이트(2026-11-23) 전후 1주의 결제 전환율 변화를 나눠 본 대화형 대시보드입니다.

- 모든 수치는 가상의 게임을 가정해 만든 **합성 데이터**에서 나왔습니다. 실제 게임·회사 데이터가 아닙니다.
- 두 기간의 차이는 관찰 결과이며, 업데이트의 효과(인과)를 뜻하지 않습니다.
- 화면의 값은 브라우저가 `data/`의 원본 합성 CSV에서 직접 계산합니다. 기본 비교 기간에서는 분석 스크립트 결과와 31개 항목이 일치하는지 화면에서 함께 확인합니다.

## 구성
- `index.html`, `js/runtime.js`: 화면과 계산
- `data/`: 합성 로그(가입·접속·결제)와 분석 결과 CSV
- `vendor/d3.min.js`: 차트 라이브러리 d3 v7 (ISC, `vendor/d3-LICENSE.txt`)
- `fonts/PretendardVariable.woff2`: Pretendard 1.3.9 (SIL OFL 1.1, `fonts/Pretendard-LICENSE.txt`)

## 로컬에서 보기
CSV를 불러오기 때문에 파일을 직접 열지 말고 간단한 웹 서버로 엽니다.

```
python -m http.server 8000
```

그다음 브라우저에서 `http://localhost:8000`을 엽니다.
