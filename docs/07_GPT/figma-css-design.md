# Figma CSS Design 적용 기록

## 작업 기준

- 서버 파일과 API 로직은 수정하지 않았다.
- JSX 수정은 CSS Module import, 루트 className, 기존 영역 className 연결에 필요한 최소 범위로 제한했다.
- 디자인 값은 `*.module.css` 파일에 분리했다.
- Figma의 1280px 중앙 작업 영역, 연한 회색 배경, 둥근 입력창/버튼, 게시글 리스트 패널 구조를 기준으로 스타일을 구성했다.

## 추가/수정한 스타일 파일

- `Client/OutstagramClient/src/pages/LandingPage.module.css`
- `Client/OutstagramClient/src/pages/MainPage.module.css`
- `Client/OutstagramClient/src/pages/MyPage.module.css`
- `Client/OutstagramClient/src/pages/PostWritePage.module.css`
- `Client/OutstagramClient/src/pages/PostDetailPage.module.css`
- `Client/OutstagramClient/src/components/editprofile/EditProfilePage.module.css`
- `Client/OutstagramClient/src/pages/signup/Signup.module.css`
- `Client/OutstagramClient/src/components/signup/SignupForm.module.css`

## JSX 변경 범위

- `LandingPage.jsx`
  - CSS Module import 추가
  - 기존 `container`, `login-form`, `buttons`, `signupButton`, `error-message` 스타일 연결을 module class로 변경
  - inline title style 제거 후 module class 적용

- `MainPage.jsx`
  - CSS Module import 추가
  - 페이지 루트, 상단 툴바, 테이블 헤더, 게시글 영역, 글쓰기 버튼에 module class 연결

- `MyPage.jsx`
  - CSS Module side-effect import 추가
  - 기존 className 구조를 그대로 사용하고 CSS Module의 `:global` selector로 스타일 적용

- `PostWritePage.jsx`
  - CSS Module side-effect import 추가
  - 기존 className 구조를 그대로 사용하고 CSS Module의 `:global` selector로 스타일 적용

- `PostDetailPage.jsx`
  - CSS Module side-effect import 추가
  - 기존 id 구조를 그대로 사용하고 CSS Module의 `:global` selector로 스타일 적용

- `EditProfilePage.jsx`
  - CSS Module side-effect import 추가
  - 기존 className 구조를 그대로 사용하고 CSS Module의 `:global` selector로 스타일 적용

## 디자인 방향

- Figma는 화면의 대략적인 위치와 기능 구조만 참고했다.
- 기존 회색 중심 디자인은 제거하고, 따뜻한 배경색(`#fbf7ef`, `#fffaf2`), 진한 올리브(`#273f32`), 테라코타 포인트(`#b66a50`)로 전면 재구성했다.
- 로그인/회원가입/수정 화면은 중앙 폼 구조를 유지하되 반투명 카드, 부드러운 그림자, pill 버튼으로 정리했다.
- 메인 화면은 검색/액션 영역, 게시글 리스트, 플로팅 작성 버튼의 형태만 유지하고 리스트 패널과 버튼 색상을 새 톤으로 변경했다.
- 마이페이지는 좌측 로고 영역, 프로필 영역, 탭형 게시글/북마크 목록 구조를 유지하면서 사이드바와 카드형 본문 레이아웃으로 재구성했다.
- 게시글 상세는 프로필 헤더, 이미지 영역, 본문 패널, 댓글 패널의 위치만 유지하고 카드/패널 스타일을 새로 적용했다.
- 작성 화면은 제목 입력, 구분선, 넓은 본문 작성 영역, 하단 액션 버튼 구조를 유지하면서 문서 편집 카드처럼 보이도록 정리했다.

## 회원가입 유효성 표시

- `SignupForm.jsx`에 입력값 기반 유효성 계산을 추가했다.
- 아이디는 영문 소문자/숫자 4~12자 형식을 검사한다.
- 비밀번호는 영문, 숫자, 특수문자를 포함한 8자 이상 형식을 검사한다.
- 비밀번호 확인은 비밀번호와 일치하는지 검사한다.
- 이메일은 `id@domain` 전체 형식을 검사한다.
- 아이디/이메일은 형식이 맞더라도 서버 중복 확인 전에는 빨간 안내 문구를 유지하고, 중복 확인 성공 후 초록 문구로 바뀐다.
- 안내 문구는 `SignupForm.module.css`의 `validMessage`, `invalidMessage`로 작게 표시한다.

## 주의 사항

- 기존 동작 로직, API endpoint, 상태 관리 코드는 건드리지 않았다.
- CSS Module을 최대한 활용하되, 이미 많은 화면이 일반 문자열 className/id를 사용하고 있어 일부 파일은 `:global` selector로 기존 구조를 스타일링했다.
- 기존 `package.json`, `package-lock.json`의 수정 상태는 작업 전부터 존재했다.
