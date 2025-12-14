# 🚀 Vercel 배포 완전 초보자 가이드

이 가이드는 프로그래밍을 처음 시작하는 분들을 위한 상세한 배포 가이드입니다.
각 단계를 차근차근 따라하시면 됩니다!

---

## 📋 준비물

1. **GitHub 계정** (없으시면 만들어야 합니다)
   - https://github.com 접속 → "Sign up" 클릭

2. **Git 설치** (컴퓨터에 설치되어 있어야 합니다)
   - 설치 확인: 아래 "1단계: Git 설치 확인" 참고

---

## 1단계: Git 설치 확인하기

### Windows에서 확인하는 방법

1. **시작 메뉴**에서 "PowerShell" 또는 "명령 프롬프트" 검색 후 실행
2. 아래 명령어 입력하고 Enter 키 누르기:
   ```
   git --version
   ```
3. 버전 번호가 나오면 설치된 것입니다!
   - 예: `git version 2.40.0` 같은 숫자가 나오면 OK ✅

### Git이 없으면 설치하기

1. https://git-scm.com/download/win 접속
2. "Download for Windows" 클릭
3. 다운로드된 파일 실행
4. 설치 중 "Next" 계속 클릭 (기본 설정 그대로 사용해도 됩니다)
5. 설치 완료 후 컴퓨터 재시작

---

## 2단계: GitHub에 레포지토리 만들기

### 2-1. GitHub 가입 (이미 있으면 건너뛰기)

1. https://github.com 접속
2. 오른쪽 위 "Sign up" 클릭
3. 이메일, 비밀번호 입력하여 계정 만들기
4. 이메일 인증 완료

### 2-2. 새 레포지토리 만들기

1. GitHub에 로그인한 상태에서
2. 오른쪽 위 **플러스(+)** 아이콘 클릭 → "New repository" 선택
3. 레포지토리 이름 입력: 예) `closet-fashion-website`
4. 설명(Description)은 선택사항 (빈칸으로 둬도 됩니다)
5. **Public** 선택 (무료로 사용하려면 Public이어야 합니다)
6. **"Add a README file" 체크박스는 선택하지 마세요!** (이미 코드가 있으므로)
7. "Create repository" 버튼 클릭

---

## 3단계: 프로젝트 폴더를 Git으로 관리하기

### 3-1. PowerShell 또는 명령 프롬프트 열기

1. **Windows 탐색기**에서 `my-awesome-shoppingmall` 폴더 열기
2. 폴더 경로창에 `powershell` 입력 후 Enter
   - 또는 폴더 안에서 **Shift + 우클릭** → "PowerShell 창에서 열기" 선택

### 3-2. Git 초기화 (첫 번째 명령어!)

PowerShell 창에 아래 명령어를 **하나씩** 입력하고 Enter 키 누르기:

```
git init
```

화면에 `Initialized empty Git repository...` 같은 메시지가 나오면 성공! ✅

### 3-3. 모든 파일 추가하기

```
git add .
```

(아무 메시지가 안 나와도 정상입니다. 조용히 실행되는 것입니다.)

### 3-4. 첫 번째 커밋(저장) 만들기

```
git commit -m "Initial commit"
```

처음 실행하면 이름과 이메일을 설정하라고 나올 수 있습니다. 그럼 아래 명령어로 설정하세요:

```
git config --global user.name "당신의 이름"
git config --global user.email "당신의 이메일"
```

그 다음 다시 `git commit -m "Initial commit"` 실행

---

## 4단계: GitHub에 코드 업로드하기

### 4-1. GitHub 레포지토리 주소 확인

아까 만든 GitHub 레포지토리 페이지로 가서:
- 초록색 "Code" 버튼 클릭
- "HTTPS" 탭 선택 (기본값)
- URL 복사하기 (예: `https://github.com/사용자명/closet-fashion-website.git`)

### 4-2. 원격 저장소 연결하기

PowerShell에서 아래 명령어 실행 (URL은 본인의 것으로 바꾸세요):

```
git remote add origin https://github.com/사용자명/레포지토리명.git
```

예시:
```
git remote add origin https://github.com/john/closet-fashion-website.git
```

### 4-3. 코드 업로드하기

```
git branch -M main
git push -u origin main
```

**중요**: 처음 푸시할 때 GitHub 로그인 창이 뜰 수 있습니다.
- GitHub 사용자명과 **Personal Access Token**을 입력해야 합니다
- 비밀번호가 아닌 Token이 필요합니다! (아래 4-4 참고)

### 4-4. GitHub Personal Access Token 만들기

1. GitHub 로그인 → 오른쪽 위 프로필 아이콘 클릭
2. **Settings** 클릭
3. 왼쪽 메뉴 맨 아래 **"Developer settings"** 클릭
4. **"Personal access tokens"** → **"Tokens (classic)"** 클릭
5. **"Generate new token"** → **"Generate new token (classic)"** 클릭
6. Note에 아무 이름 입력 (예: "Vercel 배포용")
7. Expiration: "90 days" 또는 원하는 기간 선택
8. 아래 권한 체크박스 중 **"repo"** 선택 (전체 repo 권한)
9. 맨 아래 "Generate token" 클릭
10. **생성된 토큰을 복사해두세요!** (한 번만 보여줍니다)
11. PowerShell에서 비밀번호 입력할 때 이 토큰을 붙여넣기

---

## 5단계: Vercel에 배포하기

### 5-1. Vercel 가입하기

1. https://vercel.com 접속
2. 오른쪽 위 **"Sign Up"** 클릭
3. **"Continue with GitHub"** 선택 (GitHub 계정으로 로그인하는 것이 가장 쉬움)
4. GitHub 계정으로 로그인하면 자동으로 Vercel 계정 생성됨

### 5-2. 프로젝트 추가하기

1. Vercel 대시보드에서 **"Add New..."** → **"Project"** 클릭
2. GitHub 레포지토리 목록에서 방금 만든 레포지토리 찾기
   - 찾기 어렵다면 검색창에 레포지토리 이름 입력
3. 레포지토리 이름 옆 **"Import"** 버튼 클릭

### 5-3. 프로젝트 설정 (대부분 자동으로 설정됨)

다음 화면에서 확인할 것들:

- **Framework Preset**: Next.js (자동 선택됨) ✅
- **Root Directory**: 
  - 만약 `my-awesome-shoppingmall` 폴더가 루트에 있다면
  - `./my-awesome-shoppingmall` 또는 그냥 `.` (현재 디렉토리)
  - 보통은 자동으로 잘 감지됩니다
- **Build Command**: `npm run build` (자동 설정됨) ✅
- **Output Directory**: `.next` (자동 설정됨) ✅
- **Install Command**: `npm install` (자동 설정됨) ✅

**수정이 필요한 경우:**
- Root Directory가 잘못 인식되면 수동으로 입력:
  - 프로젝트가 루트에 있으면: `.`
  - 하위 폴더에 있으면: `./my-awesome-shoppingmall`

### 5-4. 배포 시작!

1. 설정 확인 후 **"Deploy"** 버튼 클릭
2. 배포가 시작되면 진행 상황이 보입니다
3. 약 1-3분 정도 기다리기
4. **"Congratulations!"** 또는 **"Ready"** 메시지가 나오면 성공! 🎉

---

## 6단계: 배포 완료 후 확인하기

### 배포된 사이트 확인

1. Vercel 대시보드에서 프로젝트 클릭
2. **"Visit"** 버튼 클릭하면 배포된 사이트가 열립니다!
3. URL 형식: `https://프로젝트명.vercel.app`

### 이후 업데이트 방법

코드를 수정하고 다시 배포하려면:

1. 코드 수정
2. PowerShell에서:
   ```
   git add .
   git commit -m "변경 내용 설명"
   git push
   ```
3. Vercel이 자동으로 감지해서 다시 배포해줍니다! ✨

---

## ❓ 문제 해결 (Troubleshooting)

### "git: 'git' is not recognized" 오류

→ Git이 설치되지 않았습니다. "1단계: Git 설치 확인" 다시 보기

### "fatal: not a git repository" 오류

→ `git init`을 먼저 실행해야 합니다. "3-2. Git 초기화" 다시 보기

### GitHub 로그인이 안 될 때

→ Personal Access Token을 사용해야 합니다. "4-4. GitHub Personal Access Token" 다시 보기

### Vercel 빌드 실패할 때

1. Vercel 대시보드 → 프로젝트 → "Deployments" 탭
2. 실패한 배포 클릭 → "Logs" 확인
3. 에러 메시지 확인
4. 로컬에서 먼저 테스트:
   ```
   npm install
   npm run build
   ```
   - 이게 성공해야 Vercel에서도 성공합니다

### Root Directory 오류

→ Root Directory를 `.` 또는 `./my-awesome-shoppingmall`로 수정

---

## 💡 팁

1. **자동 배포**: GitHub에 푸시하면 Vercel이 자동으로 재배포해줍니다
2. **커스텀 도메인**: Vercel에서 무료로 커스텀 도메인 연결 가능합니다
3. **환경 변수**: 나중에 필요하면 Vercel 프로젝트 설정에서 추가 가능
4. **무료 플랜**: 개인 프로젝트는 완전 무료입니다!

---

## ✅ 체크리스트

배포 전 확인사항:

- [ ] Git 설치되어 있음
- [ ] GitHub 계정 있음
- [ ] GitHub에 레포지토리 만들었음
- [ ] `git init` 실행했음
- [ ] `git add .` 실행했음
- [ ] `git commit` 실행했음
- [ ] `git push` 성공했음
- [ ] Vercel 계정 만들었음
- [ ] Vercel에서 레포지토리 연결했음
- [ ] 배포 성공했음!

---

## 🎉 완료!

축하합니다! 이제 전 세계 어디서든 당신의 웹사이트에 접속할 수 있습니다!

문제가 있으면 위의 "문제 해결" 섹션을 확인하거나, 에러 메시지를 복사해서 검색해보세요.

