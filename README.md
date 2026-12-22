# AUTOMO 금주 계획 (구 Memo_Jim 대체)

- 앱: `index.html` 한 파일. 기본은 **오프라인** — 브라우저 + 연결한 폴더(주간 json·md, 첨부, `_전체상태.json`)에 저장.
- **하루 1회** 설정한 시각(기본 18시) 이후 처음 열려 있을 때(며칠 쉬었으면 열자마자) Firestore 에 텍스트 데이터만 업로드.
  - 경로: `users/{uid}/automoPlanner/latest` 와 `d_YYYY-MM-DD` (최근 30일), 조각(`chunks`)으로 나눠 저장
  - 음성·첨부 파일은 올리지 않음 (폴더에만)
- 업로드·로그인은 **https 웹 주소**(https://memo-jim-b48ef.web.app)에서만 동작. 파일로 열면 오프라인 저장만.
- `sw.js`: 오프라인에서도 앱 화면이 열리도록 하는 캐시.
- `cleanup.html`: 기존 Memo_Jim 데이터 1회성 삭제 도구 (삭제 후 저장소에서 제거).

## Firestore 규칙 (콘솔 > Firestore > 규칙)
`users/{uid}/…` 에 본인 읽기/쓰기가 이미 허용돼 있으면 추가 작업 없음. 없다면:
```
match /users/{uid}/{document=**} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```
