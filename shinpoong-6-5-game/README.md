# Game Archive

교실에서 쓰는 게임 아카이브입니다. 누구나 로그인 없이 게임을 할 수 있어요.

- 게임 목록은 Firebase Firestore(`games` 컬렉션)에서 실시간으로 불러옵니다.
- 관리자 모드는 비밀번호로 들어갑니다. 비밀번호는 원문 대신 SHA-256 해시로만 저장·비교합니다(`settings/admin`의 `passwordHash`).
- 오른쪽 위 버튼으로 다크 모드를 켜고 끌 수 있습니다.
