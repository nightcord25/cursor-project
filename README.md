# 게시판 풀스택 애플리케이션

게시판 기능을 제공하는 Node.js 백엔드와 React 프론트엔드 풀스택 애플리케이션입니다.

## 기능

- 게시글 목록 조회 (페이지네이션 지원)
- 게시글 상세 조회 (조회수 자동 증가)
- 게시글 작성
- 게시글 수정
- 게시글 삭제
- 반응형 웹 UI

## 기술 스택

### 백엔드
- Node.js
- Express.js
- MongoDB

### 프론트엔드
- React
- React Router
- Vite
- Axios

### 인프라
- Docker
- Docker Compose
- Nginx

## API 엔드포인트

### 게시글 목록 조회
```
GET /api/boards?page=1&limit=10
```

### 게시글 상세 조회
```
GET /api/boards/:id
```

### 게시글 작성
```
POST /api/boards
Content-Type: application/json

{
  "title": "제목",
  "content": "내용",
  "author": "작성자 (선택)"
}
```

### 게시글 수정
```
PUT /api/boards/:id
Content-Type: application/json

{
  "title": "수정된 제목",
  "content": "수정된 내용",
  "author": "작성자 (선택)"
}
```

### 게시글 삭제
```
DELETE /api/boards/:id
```

## Docker로 실행하기

### Docker Compose 사용 (권장)

```bash
# 전체 스택 빌드 및 실행 (백엔드 + 프론트엔드 + MongoDB)
docker-compose up -d

# 로그 확인
docker-compose logs -f

# 특정 서비스 로그만 확인
docker-compose logs -f app      # 백엔드
docker-compose logs -f frontend # 프론트엔드
docker-compose logs -f mongo    # MongoDB

# 중지
docker-compose down

# 볼륨까지 삭제하며 중지
docker-compose down -v
```

실행 후:
- 프론트엔드: http://localhost
- 백엔드 API: http://localhost:3000
- MongoDB: localhost:27017

## 로컬 개발 환경

### 백엔드 개발

```bash
# 백엔드 디렉토리에서
npm install

# 개발 모드 실행 (nodemon 필요)
npm run dev

# 프로덕션 모드 실행
npm start
```

### 프론트엔드 개발

```bash
# 프론트엔드 디렉토리에서
cd frontend
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

프론트엔드 개발 서버는 `http://localhost:5173`에서 실행됩니다.

## 프로젝트 구조

```
.
├── frontend/              # React 프론트엔드
│   ├── src/
│   │   ├── components/    # React 컴포넌트
│   │   ├── api/          # API 호출 함수
│   │   └── App.jsx       # 메인 앱 컴포넌트
│   ├── Dockerfile        # 프론트엔드 Docker 이미지
│   └── nginx.conf        # Nginx 설정
├── models/               # MongoDB 모델
├── routes/               # Express 라우터
├── server.js             # 백엔드 서버 진입점
├── Dockerfile            # 백엔드 Docker 이미지
└── docker-compose.yml    # 전체 스택 설정
```

## 환경 변수

### 백엔드

`.env` 파일을 생성하여 다음 변수를 설정할 수 있습니다:

```
PORT=3000
MONGODB_URI=mongodb://mongo:27017/boarddb
```

### 프론트엔드

`frontend/.env` 파일을 생성하여 다음 변수를 설정할 수 있습니다:

```
VITE_API_URL=http://localhost:3000/api
```

Docker 환경에서는 nginx가 자동으로 프록시하므로 환경 변수 설정이 필요 없습니다.

## API 엔드포인트

모든 API는 `/api/boards` 경로를 사용합니다.

## Health Check

```
GET /health
```

서버 상태를 확인할 수 있습니다.

