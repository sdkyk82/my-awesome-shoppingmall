# 배포 가이드 (Deployment Guide)

이 문서는 CLOSET 프로젝트를 무료로 배포하는 방법을 안내합니다.

## 🚀 추천 배포 플랫폼

### 1. Vercel (가장 추천 ⭐)

**장점:**
- Next.js 제작사에서 만든 플랫폼으로 최적화됨
- 완전 무료 (개인 프로젝트)
- 자동 HTTPS, CDN, CI/CD 포함
- GitHub 연동 시 자동 배포
- 이미 Vercel Analytics가 설치되어 있음

**무료 플랜 제한사항:**
- 월 100GB 대역폭
- 서버리스 함수 실행 시간 제한
- 개인 프로젝트용 (상업적 사용 가능)

**배포 방법:**

#### 방법 1: Vercel 웹 인터페이스 (가장 쉬움)

1. **GitHub에 코드 푸시**
   ```bash
   cd my-awesome-shoppingmall
   git init
   git add .
   git commit -m "Initial commit"
   # GitHub에 새 레포지토리 생성 후
   git remote add origin https://github.com/사용자명/레포지토리명.git
   git push -u origin main
   ```

2. **Vercel 가입 및 배포**
   - https://vercel.com 접속
   - "Sign Up" 클릭 (GitHub 계정으로 로그인 추천)
   - "Add New Project" 클릭
   - GitHub 레포지토리 선택
   - 프로젝트 설정:
     - Framework Preset: Next.js (자동 감지됨)
     - Root Directory: `my-awesome-shoppingmall` (또는 `.`로 설정)
     - Build Command: `npm run build` (자동 감지됨)
     - Output Directory: `.next` (자동 감지됨)
   - "Deploy" 클릭
   - 약 1-2분 후 배포 완료!

3. **배포 후**
   - 자동으로 `https://프로젝트명.vercel.app` URL 생성
   - 커스텀 도메인 추가 가능
   - 코드 푸시 시 자동 재배포

#### 방법 2: Vercel CLI

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 디렉토리에서 실행
cd my-awesome-shoppingmall
vercel

# 대화형 설정 후 배포 완료
# 이후 업데이트는 vercel --prod
```

---

### 2. Netlify

**장점:**
- 무료 플랜 제공
- 쉬운 설정
- GitHub 연동 가능

**배포 방법:**

1. **GitHub에 코드 푸시** (위와 동일)

2. **Netlify 배포**
   - https://netlify.com 접속
   - "Sign up" 클릭
   - "Add new site" > "Import an existing project"
   - GitHub 레포지토리 선택
   - 빌드 설정:
     - Base directory: `my-awesome-shoppingmall`
     - Build command: `npm run build`
     - Publish directory: `.next`
   - "Deploy site" 클릭

---

### 3. Railway

**장점:**
- 서버리스 및 전통적 서버 배포 모두 지원
- 무료 크레딧 제공 ($5/월)

**배포 방법:**

1. https://railway.app 접속
2. GitHub로 로그인
3. "New Project" > "Deploy from GitHub repo"
4. 레포지토리 선택
5. 자동 감지된 Next.js 설정 확인 후 배포

---

### 4. Render

**장점:**
- 무료 플랜 제공
- 자동 SSL
- GitHub 연동

**배포 방법:**

1. https://render.com 접속
2. "Get Started" 클릭
3. "New Web Service" 선택
4. GitHub 레포지토리 연결
5. 설정:
   - Build Command: `cd my-awesome-shoppingmall && npm install && npm run build`
   - Start Command: `cd my-awesome-shoppingmall && npm start`
   - Environment: Node

---

## 📋 배포 전 체크리스트

### 필수 확인사항

- [ ] `package.json`에 빌드 스크립트가 있는지 확인 ✅ (이미 있음)
- [ ] `.gitignore`에 `.next`, `node_modules` 등이 포함되어 있는지 확인
- [ ] 환경 변수가 있다면 플랫폼에 설정
- [ ] 로컬에서 `npm run build`가 성공하는지 테스트

### 로컬 빌드 테스트

```bash
cd my-awesome-shoppingmall
npm install
npm run build
npm start
```

빌드가 성공하고 `http://localhost:3000`에서 정상 작동하는지 확인하세요.

---

## 🔧 배포 후 설정

### 커스텀 도메인 연결

**Vercel:**
1. 프로젝트 > Settings > Domains
2. 도메인 추가
3. DNS 설정 안내에 따라 설정

**Netlify:**
1. Site settings > Domain management
2. Custom domain 추가
3. DNS 설정 안내에 따라 설정

### 환경 변수 설정

환경 변수가 필요한 경우:

**Vercel:**
- Project > Settings > Environment Variables

**Netlify:**
- Site settings > Build & deploy > Environment variables

---

## 💡 권장사항

1. **Vercel 추천**: Next.js 프로젝트이므로 Vercel이 가장 최적화되어 있습니다.
2. **GitHub 연동**: 코드 푸시 시 자동 배포되어 편리합니다.
3. **프로덕션 빌드 확인**: 배포 전 로컬에서 빌드 테스트를 꼭 해보세요.

---

## ❓ 문제 해결

### 빌드 실패 시

1. 로컬에서 `npm run build` 테스트
2. 에러 메시지 확인
3. 의존성 문제인 경우 `rm -rf node_modules package-lock.json && npm install`

### 404 에러 발생 시

- Next.js App Router를 사용 중이므로 대부분 자동 처리됩니다.
- 커스텀 라우팅이 있다면 플랫폼별 설정 확인

---

## 📚 추가 리소스

- [Vercel 문서](https://vercel.com/docs)
- [Netlify 문서](https://docs.netlify.com)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)

