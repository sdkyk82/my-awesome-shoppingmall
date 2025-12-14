# 📤 GitHub에 업로드하기 - 단계별 가이드

당신의 GitHub 레포지토리: `https://github.com/sdkyk82/my-awesome-shoppingmall.git`

---

## 📋 준비사항 확인

✅ GitHub 레포지토리: https://github.com/sdkyk82/my-awesome-shoppingmall

이제 아래 명령어들을 순서대로 실행하면 됩니다!

---

## 🚀 업로드 절차

### 1단계: PowerShell 열기

1. `my-awesome-shoppingmall` 폴더를 Windows 탐색기에서 열기
2. 폴더 안에서 **Shift + 우클릭** → **"PowerShell 창에서 열기"** 선택
   - 또는 폴더 경로창에 `powershell` 입력 후 Enter

### 2단계: Git 초기화

PowerShell 창에 아래 명령어를 입력하고 Enter:

```powershell
git init
```

**결과**: `Initialized empty Git repository...` 같은 메시지가 나오면 성공!

### 3단계: 모든 파일 추가

```powershell
git add .
```

(메시지가 안 나와도 정상입니다)

### 4단계: Git 사용자 정보 설정 (처음 한 번만)

아직 설정하지 않았다면:

```powershell
git config --global user.name "sdkyk82"
git config --global user.email "당신의이메일@example.com"
```

(이메일은 실제 이메일 주소로 바꾸세요. GitHub에 등록한 이메일을 사용하시면 좋습니다)

### 5단계: 첫 번째 커밋 (저장)

```powershell
git commit -m "Initial commit: CLOSET 패션 웹사이트"
```

**결과**: `[main (or master) xxxxxxx] Initial commit...` 같은 메시지가 나오면 성공!

### 6단계: GitHub 레포지토리 연결

```powershell
git remote add origin https://github.com/sdkyk82/my-awesome-shoppingmall.git
```

(메시지가 안 나와도 정상입니다. 이미 연결되어 있다는 오류가 나오면 다음 단계로 넘어가세요)

### 7단계: 기본 브랜치를 main으로 설정

```powershell
git branch -M main
```

### 8단계: GitHub에 업로드 (푸시)

```powershell
git push -u origin main
```

**중요**: 이 단계에서 GitHub 로그인을 요구할 수 있습니다!

#### GitHub 인증 방법

**옵션 1: Personal Access Token 사용 (권장)**

1. GitHub → 오른쪽 위 프로필 → **Settings**
2. 왼쪽 메뉴 맨 아래 **"Developer settings"**
3. **"Personal access tokens"** → **"Tokens (classic)"**
4. **"Generate new token"** → **"Generate new token (classic)"**
5. Note: "Vercel 배포용" (아무 이름)
6. Expiration: 원하는 기간 선택
7. **"repo"** 체크박스 선택 (repo 전체 권한)
8. 맨 아래 **"Generate token"** 클릭
9. 생성된 토큰 복사 (한 번만 보여줍니다!)
10. PowerShell에서 비밀번호 입력할 때:
    - Username: `sdkyk82`
    - Password: **복사한 토큰 붙여넣기** (일반 비밀번호가 아닙니다!)

**옵션 2: GitHub Desktop 사용 (더 쉬움)**

1. https://desktop.github.com 에서 GitHub Desktop 다운로드
2. GitHub 계정으로 로그인
3. File → Add Local Repository
4. `my-awesome-shoppingmall` 폴더 선택
5. 왼쪽 상단 "Publish repository" 클릭
6. "Keep this code private" 체크 해제 (Public으로)
7. "Publish repository" 클릭

---

## ✅ 성공 확인

업로드가 성공하면:

1. https://github.com/sdkyk82/my-awesome-shoppingmall 접속
2. 모든 파일들이 보이면 성공! 🎉

---

## ❓ 문제 해결

### "fatal: remote origin already exists" 오류

→ 이미 연결되어 있습니다. 아래 명령어로 기존 연결 제거 후 다시 연결:

```powershell
git remote remove origin
git remote add origin https://github.com/sdkyk82/my-awesome-shoppingmall.git
```

### "Authentication failed" 오류

→ Personal Access Token을 사용해야 합니다. 위의 "옵션 1" 참고

### "Permission denied" 오류

→ GitHub 계정이 `sdkyk82`인지 확인하고, Personal Access Token이 올바른지 확인

### "Large files" 경고

→ 큰 파일이 있으면 Git LFS를 사용하거나 .gitignore에 추가해야 합니다

---

## 🎉 다음 단계

GitHub 업로드가 완료되면:

1. Vercel 가입: https://vercel.com
2. "Add New Project" 클릭
3. GitHub 레포지토리 `sdkyk82/my-awesome-shoppingmall` 선택
4. "Deploy" 클릭
5. 완료! 🚀

---

## 💡 빠른 참고: 전체 명령어 한 번에

```powershell
# 1. Git 초기화
git init

# 2. 사용자 정보 설정 (처음 한 번만)
git config --global user.name "sdkyk82"
git config --global user.email "이메일주소"

# 3. 파일 추가
git add .

# 4. 커밋
git commit -m "Initial commit: CLOSET 패션 웹사이트"

# 5. GitHub 연결
git remote add origin https://github.com/sdkyk82/my-awesome-shoppingmall.git

# 6. 브랜치 설정
git branch -M main

# 7. 업로드
git push -u origin main
```

각 명령어를 하나씩 실행하고, 에러가 나오지 않으면 다음 단계로 진행하세요!

